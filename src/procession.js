import {circuits} from './circuit.js'
import {span,mark,slotOf,sceneAt,ease,resetRun,stopRun} from './course.js'

const {sin,cos,PI,min,max,hypot}=Math
const tau=2*PI
const lerp=(a,b,f)=>a+(b-a)*f
const point=(x,z,h=0)=>({x,z,h})
const blend=(a,b,t)=>point(lerp(a.x,b.x,t),lerp(a.z,b.z,t))
function cubic(a,b,c,d,t){
 const p=blend(a,b,t),q=blend(b,c,t),r=blend(c,d,t)
 return blend(blend(p,q,t),blend(q,r,t),t)
}
// The way down flares out a little. Leave a clear margin around the
// snow-laden lower branches, even at the giant's broad skirt.
function flightRadius({i,r},height,fraction,descending){
 const out=descending?3.8*sin(PI*fraction)**2:0
 if(i===0)return r+10*ease(height/12)-25*ease((height-16)/54)+out
 if(i===7)return r-4*sin(PI*fraction)+fraction*2+out*.32
 if(i===8)return r-9*fraction
 if(i===10)return r-27*fraction+out
 const clearance=i===5?12:i===2?13:10.5
 return r-(r-clearance)*ease((fraction-.06)/.94)+out*.75
}

function section(config){
 const {x,z,r,i,direction:k,start,passage}=config
 const {apex,turns,summit,seconds}=config
 const lift=Math.min(4,summit*.1)
 const ring=t=>{
  const f=ease(t<=apex?t/apex:(1-t)/(1-apex))
  const h=summit*f+(t<apex?lift*(1-f):0)
  const radius=flightRadius(config,summit*f,f,t>apex)
  const a=start+k*tau*turns*t
  return point(x+radius*sin(a),z+radius*cos(a),h)
 }
 const joint=ring(0)
 const handle=n=>point(joint.x+n*k*cos(start),joint.z-n*k*sin(start))
 const first=point(0,mark),last=point(0,mark-span)
 const bend=[8,-10,13,-12,11,-8,14,-8,-16,-9,11][i]
 const mid=point(bend,87)
 // Approach the lake outside the bank lights before joining the tangent.
 const approach=point(bend,i===8?69:61)
 const enter=t=>t<.4?
  cubic(first,point(0,113),point(bend,103),mid,t/.4):
  cubic(mid,approach,handle(passage?-25:i===8?-39:-32),joint,(t-.4)/.6)
 const leave=t=>passage?
  (t<.4?cubic(joint,handle(r*.37),point(0,17),point(0,10),t/.4):
   cubic(point(0,10),point(0,-21),point(0,-49),last,(t-.4)/.6)):
  cubic(joint,handle(26),point(0,-45),last,t)
 function table(curve,n=400){
  let p=curve(0),length=0
  const dist=[0]
  for(let j=1;j<=n;j++){
   const q=curve(j/n)
   length+=hypot(q.x-p.x,q.z-p.z,q.h-p.h)
   dist.push(length);p=q
  }
  function fraction(m){
   let l=0,h=n
   while(h-l>1){const c=(l+h)>>1;if(dist[c]>m)h=c;else l=c}
   return (l+(m-dist[l])/(dist[h]-dist[l]))/n
  }
  return {length,fraction,at:m=>curve(fraction(m)),distance(t){
   const u=min(n,max(0,t*n)),j=min(n-1,Math.floor(u))
   return lerp(dist[j],dist[j+1],u-j)
  }}
 }
 // Lift off on the banked approach. Measure the extra vertical travel
 // separately so ground speed and the three full turns stay independent.
 const ground=table(enter),ramp=ground.length-30
 const incoming=table(t=>{
  const m=t*ground.length,p=ground.at(m)
  p.h=lift*ease((m-ramp)/30)
  return p
 }),outgoing=table(leave)
 const sweep=table(ring,turns*720)
 const launch=incoming.distance(ramp/ground.length)
 const from=incoming.length,to=from+sweep.length,length=to+outgoing.length
 const fraction=m=>sweep.fraction(max(0,min(m-from,sweep.length)))
 const atFraction=t=>from+sweep.distance(t)
 // Hold angular speed steady over the narrow crown, varying the speed
 // along the measured 3D curve, including the climb and descent.
 const pace=m=>{
  const t=fraction(m),a=max(0,t-.002),b=min(1,t+.002)
  return (sweep.distance(b)-sweep.distance(a))/((b-a)*seconds)
 }
 function at(m){
  return m<from?incoming.at(m):m>to?outgoing.at(m-to):sweep.at(m-from)
 }
 return {...config,at,lift,launch,from,to,length,fraction,atFraction,pace}
}
export const tours=circuits.map(section)
export function routePose(s){
 const {section:i,meters:m}=s,c=tours[i]
 const {from,to,length}=c
 const p=c.at(m),a=c.at(m-.05),b=c.at(m+.05)
 const yaw=Math.atan2(b.x-a.x,a.z-b.z)
 const f=c.fraction(m)
 const local=m<from?100*m/from:m>to?151+49*(m-to)/(length-to):100+51*f
 const free=1-ease((m-c.launch+40)/40)
 const offset=s.offset*free
 const start=slotOf(i)*span
 s.station=start+local
 s.x=p.x+offset*cos(yaw);s.z=p.z-start-mark+offset*sin(yaw)
 s.yaw=yaw
 s.circling=m>=c.launch&&m<to
 s.revolution=f
 s.air=p.h
 s.flightPitch=Math.atan2(b.h-a.h,hypot(b.x-a.x,b.z-a.z))
 s.vy=s.speed*sin(s.flightPitch)
 s.nearCircle=ease((m-c.launch+18)/46)*ease((to+32-m)/32)
 s.lean=s.nearCircle*c.direction*.54+s.vx*.09*free
}
export function resetTour(s){
 resetRun(s,false)
 const section=sceneAt(0)
 Object.assign(s,{section,meters:Math.max(0,tours[section].launch-59)})
 routePose(s)
}
export function tourStep(s,dt,input){
 if(!(input.forward>.12)){stopRun(s);return}
 const c=tours[s.section],m=s.meters
 const cruise=input.fast?16:10.8
 const speed=lerp(cruise,c.pace(m),ease((m-c.from+28)/28)*ease((c.to+22-m)/22))
 s.braking=!!input.brake;s.running=true
 const target=speed*(s.braking?.45:1)
 s.speed+=(target-s.speed)*(1-Math.exp(-dt*2.4))
 s.vx+=((input.left||0)*4-s.vx)*(1-Math.exp(-dt*6))
 s.offset=max(-3,min(3,s.offset+s.vx*dt))
 if(!input.left)s.offset*=Math.exp(-dt*.83)
 if(m>c.launch)s.vx=s.offset=0
 s.meters+=dt*s.speed;s.travelled+=dt*s.speed
 if(s.meters>=c.length){
  s.meters-=c.length
  s.section=sceneAt(slotOf(s.section)+1)
  if(s.section===sceneAt(0))s.lap++
 }
 routePose(s)
}
