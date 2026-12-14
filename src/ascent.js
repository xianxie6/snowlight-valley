import {clamp,abs,min,max,cos,sin,floor} from './world.js'
import {onPath,deckY,deckZ,length} from './skywalk.js'

export function level(s){return s.zone==='hallway'?floor(s.x,s.z):s.elevation}
export function resetAscent(s){
 Object.assign(s,{zone:'hallway',arc:0,lane:0,elevation:0,heading:0,way:1,approach:false})
}
export function startTour(s,direction=1){
 s.auto=true;s.way=direction
 s.approach=s.zone!=='stairs'
 s.running=false
}
function face(s,target,dt){
 const delta=target-s.yaw
 s.yaw+=Math.atan2(sin(delta),cos(delta))*min(1,dt*10)
}
export function join(s,way){
 s.zone='stairs';s.arc=way>0?0:length;s.lane=0;s.way=way
 s.approach=false;s.arrived=false;s.speed=0
 Object.assign(s,position(s))
}
function position(s){
 const p=onPath(s.arc,s.lane)
 return {x:p.x,z:p.z,elevation:p.y,heading:p.heading}
}
function approach(s,dt,x,z){
 const dx=x-s.x,dz=z-s.z
 const dist=Math.hypot(dx,dz),speed=min(dist/dt,3.1)
 if(dist<.025){s.x=x;s.z=z;return true}
 face(s,Math.atan2(dx,-dz),dt)
 s.speed=speed;s.x+=dx/dist*speed*dt;s.z+=dz/dist*speed*dt
 return false
}
export function travel(s,dt,input,view){
 if(!s.auto)s.approach=false
 if(s.zone==='hallway'){
  if(!s.approach)return false
  if(abs(s.z+7.6)>.03){
   // The centre aisle is clear of both the bookshelf and the stair stringer.
   if(abs(s.x)>.06)approach(s,dt,0,s.z)
   else approach(s,dt,0,-7.6)
  }else if(approach(s,dt,1.65,-7.6))join(s,1)
  return true
 }
 if(s.zone==='deck'){
  if(s.auto){
   if(s.way<0){
    if(approach(s,dt,0,deckZ))join(s,-1)
   }else if(approach(s,dt,.03,deckZ+4.82)){
    s.auto=s.approach=false;s.speed=0;s.yaw=Math.PI
   }
   return true
  }
  view+=Math.PI
  const dx=input.left*cos(view)+input.forward*sin(view),dz=input.left*sin(view)-input.forward*cos(view)
  const k=dt*2.88/max(1,Math.hypot(dx,dz))
  const x=clamp(s.x+dx*k,-4.45,4.45),z=clamp(s.z+dz*k,deckZ,deckZ+5.8)
  s.speed=Math.hypot(x-s.x,z-s.z)/dt
  if(s.speed>.01)face(s,Math.atan2(dx,-dz),dt)
  s.x=x;s.z=z
  if(z===deckZ&&abs(x)<.98&&dz<-.1){
   join(s,-1);s.lane=-x
  }
  return true
 }
 const prev=s.arc,oldLane=s.lane
 const slope=s.arc<22||s.arc>length-4
 const forward=s.auto?s.way:input.forward
 if(abs(forward)>.05)s.way=Math.sign(forward)
 s.arc=clamp(s.arc+dt*forward*(slope?2.38:s.auto?4.45:3.3),0,length)
 const limit=s.arc<24?.58:.86
 s.lane=s.auto?s.lane*Math.exp(-dt*5):clamp(s.lane+input.left*dt*1.61,-limit,limit)
 s.speed=Math.hypot(s.arc-prev,s.lane-oldLane)/dt
 Object.assign(s,position(s))
 face(s,s.heading+(s.way<0?Math.PI:0),dt)
 if(s.arc>=length&&forward>0){
  s.zone='deck';s.elevation=deckY;s.z=deckZ+.02;s.approach=s.auto;s.speed=0
 }else if(s.arc<=0&&forward<0){
  resetAscent(s);s.auto=false;s.speed=0;s.arrived=true;s.x=1.6;s.z=-7.6
 }
 return true
}
