import * as T from 'three'
import {total,grade} from './course.js'
import {scene,V,cam,rnd,mesh,cos,sin,abs,min,max,ground,floor,PI,clamp} from './world.js'
export function trails(){
 const capacity=7200,coords=new Float32Array(3*capacity*8),indexes=[]
 const g=new T.BufferGeometry(),colors=[]
 for(let i=0;i<capacity;i++)for(let j=0;j<2;j++){
  const n=i*8+j*4
  for(let k=0;k<3;k++)indexes.push(n+k,n+k+8,n+k+1,n+k+1,n+k+8,n+k+9)
  colors.push(.9,.92,1,.29,.39,.56,.33,.42,.58,1,1,1)
 }
 g.setAttribute('position',new T.BufferAttribute(coords,3));g.setIndex(indexes);g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const track=mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.59,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}))
 track.frustumCulled=false;g.setDrawRange(0,0)
 let count=0,lastX=1e5,lastZ=1e5,gap=false
 const breaks=new Set()
 const dot=document.createElement('canvas');dot.width=dot.height=32;const c=dot.getContext('2d');const gradient=c.createRadialGradient(16,16,0,16,16,16);gradient.addColorStop(0,'white');gradient.addColorStop(1,'#ffffff00');c.fillStyle=gradient;c.fillRect(0,0,32,32);const sprite=new T.CanvasTexture(dot)
 const flakes=850, dust=new Float32Array(flakes*3),speed=new Float32Array(flakes)
 function points(arr,size,opacity){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(arr,3))
  const obj=new T.Points(g,new T.PointsMaterial({size,map:sprite,transparent:true,color:0xfffaf3,opacity,depthWrite:false}));scene.add(obj);obj.frustumCulled=false;return obj
 }
 const snow=points(dust,.026,.7),spray=new Float32Array(600*3),vel=new Float32Array(spray.length),plume=points(spray,.164,.42)
 for(let i=0;i<flakes;i++){dust[3*i]=rnd()*36-18;dust[3*i+1]=rnd()*24-12;dust[3*i+2]=rnd()*36-18;speed[i]=rnd()+.3}
 let cursor=0
 return {
  // Rebase visible tracks and airborne powder with the end-of-lap world shift.
  nextLap(){
   const keep=Math.min(440,count)
   coords.copyWithin(0,(count-keep)*24,count*24)
   count=keep
   for(const [a,n] of [[coords,count*24],[spray,spray.length]]){
    for(let i=0;i<n;i+=3){a[i+1]+=total*grade;a[i+2]+=total}
   }
   lastZ+=total
   g.attributes.position.needsUpdate=true;g.setDrawRange(0,Math.max(0,count-1)*36)
  },
  breakLine(){gap=count>0;lastZ=1e5},
  clear(){for(const offset of breaks)g.index.array.set(indexes.slice(offset,offset+36),offset);if(breaks.size)g.index.needsUpdate=true;breaks.clear();gap=false;count=0;lastZ=1e5;g.setDrawRange(0,0);spray.fill(-100)},
  update(s,dt){
   if(s.continuous&&count>capacity-2){
    coords.copyWithin(0,(count-300)*24,count*24);count=300
   }
   if(s.air)gap=count>0
   if(!s.air&&!s.walk&&Math.hypot(s.x-lastX,s.z-lastZ)>.087&&count<capacity){
    let j=count*24
    for(const k of [-1,1])for(const q of [-.117,-.062,.059,.106]){
     const l=k*(.183+.037*abs(s.lean))+q
     const x=s.x+l*cos(s.yaw)-.51*sin(s.yaw),z=s.z+l*sin(s.yaw)+.51*cos(s.yaw)
     coords[j++]=x;coords[j++]=ground(x,z)+.019;coords[j++]=z
    }
    if(count>0&&gap){
     const offset=(count-1)*36
     g.index.array.fill(0,offset,offset+36);breaks.add(offset);g.index.needsUpdate=true
    }
    gap=false;g.attributes.position.needsUpdate=true;g.setDrawRange(0,count++*36);lastZ=s.z;lastX=s.x
   }
   snow.position.set(cam.position.x,cam.position.y,cam.position.z)
   if(s.continuous){
    const c=Math.cos(-s.z*.0112)
    snow.material.opacity=.36+.17*c
    plume.material.opacity=.34+.14*Math.abs(s.lean)
    track.material.opacity=.36+.14*Math.abs(s.lean)
   }
   snow.visible=s.continuous||s.zone==='deck'||s.arc>22||s.z>1
   for(let i=0;i<flakes;i++){dust[i*3+1]-=speed[i]*dt;if(dust[i*3+1]<-12)dust[i*3+1]+=24}
   snow.geometry.attributes.position.needsUpdate=true
   if(!s.air&&!s.walk&&s.speed>1){
    for(let i=0;i<dt*s.speed*(s.braking||s.impact>.27?190:63);i++){
     const j=(cursor++%600)*3,k=rnd()>.5?1:-1
     spray[j]=s.x-.54*sin(s.yaw)+k*.21*cos(s.yaw)
     spray[j+1]=floor(s.x,s.z)+.18
     spray[j+2]=s.z+.54*cos(s.yaw)+k*.21*sin(s.yaw)
     vel[j]=(k*rnd()*.163-s.lean*.32)*s.speed;vel[j+1]=rnd()*(s.braking?4:2.3);vel[j+2]=rnd()*1.9
    }
   }
   for(let j=0;j<spray.length;j+=3){vel[j+1]-=dt*10;for(let i=0;i<3;i++)spray[j+i]+=vel[j+i]*dt}
   plume.geometry.attributes.position.needsUpdate=true
  }
 }
}
let sound
export async function toggleSound(){
 if(sound){sound.active=!sound.active;await sound.ctx[sound.active?'resume':'suspend']();return sound.active}
 const ctx=new AudioContext(),buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
 const data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 function channel(hz){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
  filter.frequency.value=hz;amp.gain.value=0;src.buffer=buf;src.loop=true;src.connect(filter).connect(amp).connect(ctx.destination);src.start()
  return amp.gain
 }
 sound={active:true,ctx,wind:channel(460),ski:channel(2600),water:channel(1300)}
 await ctx.resume();return true
}
export function audio(s){
 if(!sound?.active)return
 const {wind,ski,water,ctx}=sound,t=ctx.currentTime
 wind.setTargetAtTime((s.continuous?.05:s.arc>22?.139:s.z<0?.01:.055)+.016*s.speed,t,.18)
 ski.setTargetAtTime(s.walk||s.air?0:s.speed*(s.braking?.023:.005),t,.055)
 if(!s.continuous)water.setTargetAtTime((s.arc>0?0:.12)*Math.exp(-abs(s.z-16)/7),t,.17)
}

let lastNote=-1
export function bells(s,i,u){
 if(!sound?.active)return
 const nearby=Math.exp(-abs(u+16)/32)
 sound.water.setTargetAtTime(nearby*(i===3?.23:i===6?.058:0),sound.ctx.currentTime,.38)
 if(u< -87||u>46||(!s.running&&i!==2&&i!==9))return
 const id=s.running?Math.floor((u+87)/(i===9?8:16)):Math.floor(sound.ctx.currentTime/(i===9?2.8:4.6))
 const note=i+'-'+s.running+'-'+id
 if(lastNote===note)return
 lastNote=note
 const {ctx}=sound
 const root=[220,330,164.81,440,329.63,261.63,293.66,392,246.94,523.25,196][i]
 const pitch=root*2**([0,7,12,16,14,7,4,9,12,19][id%10]/12)
 for(const k of [1,2.01,3.98]){
  const voice=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
  voice.frequency.value=pitch*k
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime((s.running?1:.33)*(i===9||i===2?.067:.028)/k,t+.015)
  gain.gain.exponentialRampToValueAtTime(.0001,t+2.1)
  voice.connect(gain).connect(ctx.destination);voice.start();voice.stop(t+2.2)
 }
}
