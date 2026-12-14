import {sightseeing} from './circuit.js'
import * as T from 'three'
import {V,mat,basic,rod,ball,PI,sin,cos,canvasTex} from './world.js'
import {line,base,ease} from './course.js'

// Separate seeds keep the surrounding forest unchanged when the effects change.
function seed(n){
 return ()=>{n=n*16807%2147483647;return n/2147483647}
}
function instances(parent,geometry,material,n){
 const batch=new T.InstancedMesh(geometry,material,n)
 batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
 batch.frustumCulled=false
 parent.add(batch)
 const pose=new T.Object3D()
 return (j,x,y,z,w,h,l,rx=0,ry=0,rz=0)=>{
  pose.position.set(x,y,z);pose.scale.set(w,h,l);pose.rotation.set(rx,ry,rz)
  pose.updateMatrix();batch.setMatrixAt(j,pose.matrix)
  if(j===n-1)batch.instanceMatrix.needsUpdate=true
 }
}

// A curved, tapered blade with a curled rim. Each petal has its own tumble
// axis, fall speed and sway. Fade its size as it lands or enters the canopy.
export function roses(parent,d,updates){
 const random=seed(225),g=new T.PlaneGeometry(1,1,5,6),p=g.attributes.position
 const tones=[]
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),v=p.getY(j)+.5
  p.setXYZ(j,x*(.22+.81*Math.sin(2.54*v)),v-.5-x*x*.42,x*x*.77+.46*v*v-.31*v)
  tones.push(.49+v*.76,.22+v*.86,.24+.76*v)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 g.computeVertexNormals()
 const silk=mat(0xffffff,{roughness:.63,side:T.DoubleSide,vertexColors:true,emissive:0x270007})
 const petals=new T.InstancedMesh(g,silk,1620)
 const colors=[0xcc0525,0xfd1538,0xfb3651,0xb90417,0xeb0425,0xff8390].map(v=>new T.Color(v))
 const path=Array.from({length:petals.count},(_,j)=>{
  const q=sightseeing?d-44+random()*88:d-96+random()*153
  petals.setColorAt(j,colors[Math.floor(random()*colors.length)])
  return [sightseeing?-14+78*(random()-.5):line(q)+30*(random()-.5),base(q),-q,random(),.037+random()*.042,random()*6.28,.093+.13*random()]
 })
 petals.frustumCulled=false;parent.add(petals)
 const o=new T.Object3D()
 updates.push((u,t)=>{
  if(Math.abs(u)>170){petals.visible=false;return}
  petals.visible=true
  for(let j=0;j<path.length;j++){
   const [x,y,z,k,rate,phase,r]=path[j],v=(k+rate*t)%1,a=phase+t*(.69+4*rate)
   const b=r*ease(v*9)*ease((1-v)*10)
   o.position.set(x+1.33*sin(a)+5*v-2.5,y+13*(1-v)+.19*cos(2.1*a),z+1.8*cos(a*.73))
   o.rotation.set(a*.74+sin(3*a),a*.48+phase,phase+.93*cos(2*a))
   o.scale.set(b*.81,b,b);o.updateMatrix();petals.setMatrixAt(j,o.matrix)
  }
  petals.instanceMatrix.needsUpdate=true
 })
}

let vapor
function wispMap(){
 if(!vapor)vapor=canvasTex(128,(ctx,n)=>{
  const random=seed(37)
  for(let j=0;j<125;j++){
   const a=random()*PI*2,r=33*random(),x=n/2+cos(a)*r,y=n/2+sin(a)*r
   const grad=ctx.createRadialGradient(x,y,0,x,y,8+random()*20)
   grad.addColorStop(0,'rgba(255,255,255,.18)');grad.addColorStop(1,'rgba(255,255,255,0)')
   ctx.fillStyle=grad;ctx.fillRect(0,0,n,n)
  }
 })
 return vapor
}
// One draw call per emitting area. The steam inherits the train's motion at
// emission, then the air advects it away from the moving chimney.
export function wisps(parent,sources,kind,updates){
 const waterfall=kind==='spray',train=kind==='train'
 const per=waterfall?22:train?36:12
 const m=basic(waterfall?0xc5e8ff:0xc8c9de,{map:wispMap(),transparent:true,depthWrite:false,opacity:waterfall?.19:train?.34:.23,side:T.DoubleSide})
 m.forceSinglePass=true
 const puff=instances(parent,new T.PlaneGeometry(),m,sources.length*per)
 updates.push((u,t)=>{
  if(Math.abs(u)>183)return
  sources.forEach(({x,y,z},k)=>{
   for(let j=0;j<per;j++){
    const a=k*per+j,v=(t*(train?.33:waterfall?.21:.112)+j/per+k*.43)%1
    const h=waterfall?4.3:train?6:10
    const r=(.6+(waterfall?10:train?6:7)*Math.sqrt(v))*ease(2.2*(1-v))
    puff(a,x+v*(train?-19:waterfall?-6:5)+v*sin(a*6.18+t),y+h*v,z+v*2*cos(a*.51),r,r,1,0,train?0:.48*sin(a),a+v)
   }
  })
 })
}

export function bellsInWind(parent,anchors,updates,metal,shape){
 const tubes=!shape
 const body=instances(parent,shape||rod,metal,anchors.length)
 const end=instances(parent,ball,basic(tubes?0xa9fff6:0xffb654),anchors.length)
 const thread=instances(parent,rod,metal,anchors.length)
 updates.push((u,t)=>{
  if(Math.abs(u)>174)return
  anchors.forEach(({x,y,z,length},j)=>{
   const a=.14*sin(t*2.2+z*.13)+.073*cos(3.1*t+j*.67)
   const c=cos(a),s=sin(a),l=tubes?length*.5+.39:1.06
   const r=tubes?.09:1.1,b=tubes?length+.39:1.51
   thread(j,x+.22*s,y-.22*c,z,.018,.46,.018,0,0,a)
   body(j,x+l*s,y-l*c,z,r,tubes?length:r,r,0,0,a)
   end(j,x+b*s,y-b*c,z,.116,.146,.116)
  })
 })
}

export function flock(parent,d,updates){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.55,.14,.04,-1.31,.05,.27,-.61,-.04,.32,0,0,.26],3))
 g.setIndex([0,1,3,1,2,3,0,3,4])
 const wing=instances(parent,g,basic(0x493843,{side:T.DoubleSide}),18)
 updates.push((u,t)=>{
  const phase=t*.066
  for(let j=0;j<9;j++){
   const k=Math.ceil(j/2),x=74*sin(phase)-k*3.8*cos(phase)
   const z=-d-33+36*cos(phase)+(j%2?1:-1)*k*3.4
   const y=base(d)+26+sin(j*2.36)+4*sin(phase*2)-k*.76
   const a=.13+.62*sin(8.2*t+j)*ease(1.9*cos(t*1.51+j*.58))
   for(let w=0;w<=1;w++)wing(j*2+w,x,y,z,w?1:-1,1,1,0,phase-PI/2,w?-a:a)
  }
 })
}

export function lakeCandles(parent,d,updates){
 const n=52,y=base(d)-4
 const hull=instances(parent,rod,mat(0x743122),n)
 const candle=instances(parent,rod,basic(new T.Color(3,1.12,.19)),n)
 const ring=instances(parent,new T.RingGeometry(.973,1,32),basic(0xffcd82,{transparent:true,opacity:.27,depthWrite:false}),n)
 updates.push((u,t)=>{
  if(Math.abs(u)>180)return
  for(let j=0;j<n;j++){
   const a=j*2.39996,r=14+12*(.5+.5*sin(j*4.757)),v=(t*.36+j*.73)%1
   const x=-37+r*cos(a)+.57*sin(t*.4+j),z=-d+r*sin(a)+.81*cos(t*.29+j)
   const h=y+.082+.036*sin(j+t*2),s=.35+.035*cos(t*5+j)
   hull(j,x,h,z,.33,.14,.33,0,a,.061*sin(j+t))
   candle(j,x,h+.22,z,.166,s,.166)
   const q=.23+v*1.31
   ring(j,x,y+.03,z,q,q,1,-PI/2)
  }
 })
}

// Sparkle, snow shed, glacial drips, air beneath the ice and distant fireworks.
export function drift(parent,i,d,updates){
 const n=({0:850,3:510,7:620,8:460,10:1350})[i]
 if(!n)return
 const random=seed(975+i),g=new T.BufferGeometry()
 const points=new T.BufferAttribute(new Float32Array(n*3),3)
 const strength=new T.BufferAttribute(new Float32Array(n),1)
 const seeds=Array.from({length:n},()=>[random(),random(),random(),random()])
 g.setAttribute('position',points);g.setAttribute('intensity',strength)
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{tint:{value:new T.Color([0xffe1b3,0,0,0xc3ecff,0,0,0,0x6adfff,0x77ddee,0,0xffad41][i])},size:{value:i===10?760:i===8?183:196}},
  vertexShader:`attribute float intensity;varying float light;uniform float size;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
    light=intensity*smoothstep(1.,5.,-p.z)*(1.-smoothstep(125.,215.,-p.z));
    gl_PointSize=clamp(size*projectionMatrix[1].y/max(1.,-p.z),1.4,42.);}`,
  fragmentShader:`varying float light;uniform vec3 tint;
   void main(){float r=length(gl_PointCoord-.5);
    float glow=exp(-11.*r)+.13*exp(-6.*r);
    ${i===8?'glow=.42*exp(-abs(r-.28)*32.)+.1*glow;':''}
    gl_FragColor=vec4(tint*glow*light,1.);}`})
 const cloud=new T.Points(g,material);cloud.frustumCulled=false;parent.add(cloud)
 const y=base(d)
 updates.push((u,t)=>{
  cloud.visible=Math.abs(u)<174
  if(!cloud.visible)return
  for(let j=0;j<n;j++){
   const [a,b,c,e]=seeds[j],v=(t*(.1+.093*c)+a)%1,k=b*6.283
   const fade=ease(v*8)*ease(6*(1-v))
   let bright=fade
   if(i===0){
    const h=(t*.26+Math.floor(j/85)*.314+c*.17)%1
    const angle=Math.floor(j/85)*2.4
    points.setXYZ(j,15*sin(angle)+5*(b-.5)+3*h,y+22*(1-h*h)+2*e,-d+15*cos(angle)+6*(a-.5))
    bright=1.4*sin(PI*h)
   }else if(i===3){
    points.setXYZ(j,7+16*b-6*v,y+2+c*31,-d+45*e-7+sin(t+k))
    bright=fade*(.31+8*Math.pow(Math.max(0,cos(t*3+k*17)),32))
   }else if(i===7){
    const q=d+112*b-64
    points.setXYZ(j,line(q)+(c-.5)*25,base(q)+36*(1-v*v),-q)
    bright=fade*(.57+1.8*e)
   }else if(i===8){
    const q=d-57+b*83
    points.setXYZ(j,16*(c-.5)+.22*sin(k+t),base(q)-.16-5*(1-v),-q)
    bright=fade*(.59+1.7*e)
   }else{
    const group=j%3,h=(t*.177+group*.333)%1,age=h*4.5
    const r=(1-Math.exp(-age*1.51))*(10+7*a),f=Math.sqrt(1-(c*2-1)**2)*r
    points.setXYZ(j,-58-group*27+f*cos(k),y+50+group*7+r*(c*2-1)-age*age*1.82,-d-54+group*38+f*sin(k))
    bright=ease(38*h)*ease(2.4-4*h)*(.66+.66*cos(t*12+e*19))*4.2
   }
   strength.setX(j,bright)
  }
  points.needsUpdate=strength.needsUpdate=true
 })
}
