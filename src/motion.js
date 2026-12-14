import {resetAscent,join,travel} from './ascent.js'
import {ground,floor,clamp,mix,abs,min,max,sin,cos,path,start,blocks,smooth} from './world.js'
export const state={}
export function reset(){
 resetAscent(state)
 Object.assign(state,{x:path(start),z:start,offset:0,yaw:0,lean:0,speed:0,running:false,walk:false,auto:false,arrived:false,vx:0,braking:false})
}
reset()
export function boots(){
 const s=state
 if(s.zone!=='hallway'||s.walk&&s.z<26.1)return false
 s.walk=!s.walk;s.auto=false;s.running=false;s.vx=s.speed=s.lean=0
 s.offset=s.x-path(s.z)
 if(!s.walk){s.offset=clamp(s.offset,-5.5,5.5);s.x=path(s.z)+s.offset;s.yaw=0}
 return true
}
export function step(dt,input,view){
 const s=state
 const {left,forward,brake}=input
 const steer=left
 if(s.walk){
  if(travel(s,dt,input,view))return
  let dx=steer*cos(view)+forward*sin(view),dz=steer*sin(view)-forward*cos(view)
  if(s.auto){
   dx=clamp(-s.x,-1,1);dz=-1
   if(s.z< -7.2){s.auto=false;dx=dz=0}
  }
  const len=Math.hypot(dx,dz),k=dt*3.9/max(1,len)
  let x=s.x+dx*k,z=clamp(s.z+dz*k,-15.01,start+8)
  if(z<26&&z>6.8){
   if(abs(s.x)>2.04&&s.z>=26)z=26.02
   else if(abs(s.x)>2.04&&s.z<=6.8)z=6.8
   else x=clamp(x,-2.01,2.01)
  }
  if(z<=6.8&&z>-2.24){
   const limit=clamp(1.33+(z-.72)*.66,1.32,4.45)
   if(abs(x)>limit&&abs(s.x)>limit+.005){z=s.z;x=s.x+dx*k}
   x=clamp(x,-clamp(1.33+(z-.72)*.66,1.32,4.45),clamp(1.33+(z-.72)*.66,1.32,4.45))
  }
  if(z<=-2.24){
   if(!s.auto&&x>1.65&&s.x<=1.65&&abs(z+7.6)<.75&&dx>.1){
    join(s,1);return
   }
   if(z< -6.38&&z> -11.65)x=min(x,1.65)
   const lim=Math.sqrt(max(0,7.96**2-(z+10)**2))+.42
   x=clamp(x,-lim,lim)
   if(z< -7&&z> -12.4)x=clamp(x,-3.36,3.36)
   if(z<=-12.4)x=clamp(x,-1.46,1.46)
  }
  if(z>26){
   x=clamp(x,path(z)-6.13,path(z)+6.13)
   for(const o of blocks)if((x-o.x)**2+(z-o.z)**2<o.r**2){x=s.x;z=s.z;break}
  }
  s.speed=Math.hypot(x-s.x,z-s.z)/dt
  if(s.speed>.05){
   let angle=Math.atan2(x-s.x,s.z-z)-s.yaw
   s.yaw+=Math.atan2(sin(angle),cos(angle))*min(1,11*dt)
  }
  s.x=x;s.z=z;s.arrived=z< -3
  return
 }
 if(forward>.15&&!brake&&s.z>26.4)s.running=true
 const stopping=brake||forward<-.3
 s.braking=stopping
 if(s.running){
  const slope=clamp((ground(s.x,s.z+.65)-ground(s.x,s.z-.65))/1.3,0,.47)
  s.speed+=dt*(stopping?-14:(3.2+8*slope-.021*s.speed**2-.65*abs(steer)))
  s.speed=clamp(s.speed,0,min(15.1,Math.sqrt(max(0,13.6*(s.z-26.38)))))
  if(!s.speed||s.z<=26.4){s.speed=0;s.running=false}
 }
 if(s.speed>0){
  const old=s.x,oldZ=s.z
  s.vx=mix(s.vx,steer*min(7,s.speed*.67),dt*6)
  const drift=(path(s.z-1)-path(s.z+1))*.5
  s.z-=dt*s.speed/Math.hypot(1,drift+s.vx/max(.1,s.speed))
  const half=s.walk?10:5.22*smooth(26,45,s.z)+.72
  s.offset=clamp(s.offset+s.vx*dt,-half,half)
  if(s.auto||!steer)s.offset*=Math.exp(-dt*(s.auto?1.9:.16))
  s.x=path(s.z)+s.offset
  const turn=Math.atan2(s.x-old,oldZ-s.z)
  s.yaw=mix(s.yaw,turn,dt*9)
  s.lean=mix(s.lean,clamp((turn-s.yaw)*2+steer*.35,-.91,.91),dt*7)
 }else{s.lean*=Math.exp(-9*dt);s.vx=0}
 if(s.z<26.5&&s.auto){
  s.walk=true;s.speed=0;s.running=false;s.lean=0
 }
}
