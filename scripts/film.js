// Separate page for the film. Resample the original ski splines and
// powder tracks at one revolution before the route tables are built.
import * as T from 'three'
import {circuits,useCircuits} from '../src/circuit.js'
import {cam,scene,sun,sky,load,usePiste,V,mix,clamp,PI,sin,cos} from '../src/world.js'
import {sceneAt,centerOf,base,surface,ease} from '../src/course.js'
import {optics} from '../src/optics.js'
import {trails} from '../src/effects.js'
useCircuits(true)
usePiste(surface)
for(const c of circuits){c.turns=1;c.apex=.52}
const {tours,routePose,resetTour}=await import('../src/procession.js')
const {descent}=await import('../src/descent.js')
const {skier}=await import('../src/skier.js')
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
await load()
const bg=sky(),ride=descent(bg),person=skier(),effects=trails(),draw=optics(renderer)
const still={orbit:0,pitch:0,zoom:1,focusMix:0}
const s={}
resetTour(s)
let time=0,prior=-1
const cuts=[8,10,12,8,8,8,10,10,8,8,12].map((length,n)=>{
 const id=sceneAt(n),start=time
 time+=length
 return {n,id,start,length,orbit:length-(tours[id].passage?2:id===10?3:0)}
})
function resize(w,h){
 renderer.setSize(w,h)
 cam.aspect=w/h
 cam.updateProjectionMatrix()
}
resize(innerWidth,innerHeight)
function aim(eye,target,angle,roll=0){
 cam.position.copy(eye)
 cam.lookAt(target)
 cam.rotateZ(roll)
 cam.fov=angle
 cam.updateProjectionMatrix()
}
function frame(shot,k){
 const {id:i,start,orbit}=cuts[shot],c=tours[i],t=k/30
 const u=clamp(t/orbit,0,1),out=Math.max(0,t-orbit)
 // Hold the summit a moment, and carve faster through the middle banks.
 const f=u-(i===8?.018:.029)*sin(4*PI*u)
 const d=centerOf(i),origin=V(c.x,base(d),-d+c.z)
 if(prior!==shot){effects.clear();prior=shot}
 s.speed=13;s.running=true;s.section=i;s.offset=0
 s.meters=c.atFraction(f)+(c.passage?out*(c.r+12)/2:0)
 routePose(s)
 const clock=2.25+start+t
 ride(s,0,i===8?{...still,focusMix:1}:still,clock,renderer.domElement.height)
 const foot=V(s.x,surface(s.x,s.z)+s.air,s.z)
 const a=c.start+c.direction*2*PI*f
 const radial=b=>V(sin(b),0,cos(b))
 const eyeAt=(distance,arm,height)=>foot.clone().addScaledVector(radial(a-c.direction*arm),distance).add(V(0,height,0))
 const level=foot.y-origin.y
 if(i===8){
  cam.fov*=.94+.064*sin(PI*u)
  cam.updateProjectionMatrix()
 }else if(out>0&&c.passage){
  // Cut from the landing to the entrance, tracking along the tunnel axis.
  const b=out/2
  const eye=foot.clone().add(V(-s.x*.72,2.25+1.1*(1-b),7.1-2*b))
  aim(eye,V(s.x*.18,foot.y+1.55+2.7*(1-b),s.z-6),72-11*b)
 }else if(i===10&&t>=8){
  const r=ease((t-8)/4)
  aim(origin.clone().add(V(75+24*r,38+25*r,49+23*r)),origin.clone().add(V(-5,31,0)),49-6*r)
 }else{
  const chop=i===0||i===4?2.5:2
  const close=(t>=chop&&t<orbit*.5)||(t>=orbit*.5+2&&t<orbit-1)
  const peak=t>=orbit*.5&&t<orbit*.5+2
  const giant=i===0||i===10
  const sign=[1,-1,1,1,-1,1,-1,1,0,1,1][i]
  const top=c.top
  if(i===1||i===9||i===3){
   // A single sweeping move through the morning light, ice and aurora.
   const pulse=sin(PI*u)**2
   const near=i===3?ease((t-1)/2)*ease((7-t)/2):pulse
   const reach=mix(32,i===3?11:17,near)
   const eye=eyeAt(reach,.42*sign+.32*sin(2*PI*u),mix(7,i===9?-.8:7,near))
   const target=origin.clone().lerp(foot,.18+.29*near)
   target.y=origin.y+mix(17,level+1.8,near)
   aim(eye,target,mix(58,i===9?45:51,near),.028*sin(2*PI*u))
  }else if(i===7&&peak){
   const b=(t-orbit*.5)/2
   const eye=eyeAt(12+3*b,.45,2.8)
   aim(eye,origin.clone().add(V(0,level-2,0)),72-10*b,-.035)
  }else if(i===6&&t<2){
   const eye=eyeAt(24,.34,1.35+6*ease(t/2))
   aim(eye,origin.clone().add(V(0,14+t*2,0)),56-3*t)
  }else if(i===4&&t>=5&&t<8){
   const b=(t-5)/3
   const eye=eyeAt(17+12*b,.45,6+22*b)
   aim(eye,origin.clone().add(V(0,level*.76,0)),51+10*b,.04)
  }else if(i===10&&t<2){
   const eye=eyeAt(30-9*t,.46,13+3*t)
   aim(eye,origin.clone().add(V(0,26,0)),58-5*t)
  }else if(close){
   const b=t<orbit*.5?(t-chop)/(orbit*.5-chop):(t-orbit*.5-2)/(orbit*.5-3)
   const reach=9.3+4.1*b
   const eye=eyeAt(reach,.78*sign,3.5+1.65*sin(b*PI))
   const target=foot.clone().lerp(origin.clone().add(V(0,level+1.4,0)),.25).add(V(0,1.85,0))
   aim(eye,target,54-4*b,.036*c.direction)
  }else if(peak){
   const b=(t-orbit*.5)/2
   const eye=eyeAt((giant?23:16)+6*b,.44,6+13*b)
   aim(eye,origin.clone().add(V(0,level*.79,0)),49+8*b,-.028*c.direction)
  }else{
   const startWide=t<chop
   const b=startWide?t/chop:1-(orbit-t)
   const dist=(giant?48:30)*(startWide?1-.41*b:.56+.35*b)
   const eye=eyeAt(dist,.43*sign,dist*(startWide?.28:.49)+3)
   const bottom=foot.clone().add(V(0,-1,0)),star=origin.clone().add(V(0,top+1.35,0))
   const angle=p=>Math.atan2(p.y-eye.y,Math.hypot(eye.x-p.x,eye.z-p.z))
   const low=angle(bottom),high=angle(star)
   const target=origin.clone().lerp(foot,.26)
   target.y=eye.y+Math.hypot(eye.x-target.x,eye.z-target.z)*Math.tan((low+high)*.5)
   aim(eye,target,Math.max(42,(high-low)*180/PI*1.32))
  }
 }
 bg.position.copy(cam.position)
 sun.position.copy(foot).add(V(-55,58,-37));sun.target.position.copy(foot)
 person(s,1/30,false)
 effects.update(s,1/30)
 draw()
}
window.film={cuts,resize,frame,grab(n,k,quality=.955){
 frame(n,k)
 return renderer.domElement.toDataURL('image/jpeg',quality).split(',')[1]
}}
frame(0,0)
