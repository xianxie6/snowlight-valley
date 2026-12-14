import {cam,V,clamp,cos,sin,min,max,abs,smooth,PI,floor} from './world.js'
import {level} from './ascent.js'
import {length} from './skywalk.js'

let heading=0,prev='hallway'
const wrap=a=>Math.atan2(sin(a),cos(a))

// Retract the boom before the lens reaches the doorway, ceiling or trunk.
// The real rear doorway is at -19, far from the entrance at z=0.
function solid(p){
 const r=Math.hypot(p.x,p.z+10)
 if(p.y<6.7){
  if(p.z<.66&&p.z>-2.3&&abs(p.x)>1.25)return true
  if(p.z<=-2.3&&r>7.7&&r<10.4)return true
  if(p.z< -16&&abs(p.x)<2.59)return true
  if(p.x< -3.65&&p.z< -10.15&&p.z> -11.8&&p.y<3.3)return true
  return false
 }
 if(p.z< -17.1&&p.z> -20.5&&abs(p.x)<1.05&&p.y<10.2)return false
 if(p.y<10.8&&r<7.7)return false
 return r<10.32-.079*p.y
}

export function follow(s,view,orbit,pitch,dt){
 const deck=s.zone==='deck',stairs=s.zone==='stairs'
 const top=deck||stairs,side=view===2,first=view===1
 const {x,z,walk,speed,yaw}=s,y=level(s)
 const tunnel=stairs&&s.arc<22
 const vista=walk||first||side?0:smooth(117,177,z)
 const ahead=stairs?s.heading+(s.way<0?PI:0):deck?PI:walk?0:clamp(yaw*.41,-.42,.42)
 if(s.zone==='hallway'&&z>=182&&!s.walk)heading=0
 heading=wrap(heading+wrap(ahead-heading)*(1-Math.exp(-dt*(top?8:5))))
 prev=s.zone
 const sideAngle=stairs&&s.way<0?1.37:-1.37
 const a=orbit+(side?sideAngle:0)+heading
 const aim=first?1.6:deck?1.74:stairs?1.45:walk?1.46:side?1.22:2.07+.99*vista
 const uphill=stairs?s.way*(tunnel?.19:.11):0
 const angle=pitch+(deck?-.14:stairs?uphill-.09:first?-.13:side?-.15:walk?-.058:-.081+vista*.101)
 const dir=V(sin(a)*cos(angle),sin(angle),-cos(a)*cos(angle))
 const target=V(x,y+aim,z)
 let distance=first?0:stairs?(3.65*smooth(21.8,25,s.arc)):deck?5.5:walk?4.65:side?4.5:6.52+1.92*vista+speed*.048
 const camDir=dir.clone()
 if(top&&!first){
  // Lift behind the shoulders and look past the next railing.
  camDir.y-=stairs?.014:.009
  camDir.normalize()
 }
 if((top||z<9)&&!first){
  for(let d=.12;d<distance;d+=.1){
   const pt=target.clone().addScaledVector(camDir,-d)
   if(solid(pt)||!top&&pt.y>6.6||top&&pt.y<y+.5){
    distance=max(0,d-.11);break
   }
  }
 }
 cam.position.copy(target).addScaledVector(camDir,-distance)
 if(!top)cam.position.y=max(cam.position.y,floor(cam.position.x,cam.position.z)+.39)
 if(top||first||distance<.38||pitch>.05)cam.lookAt(cam.position.clone().add(dir))
 else cam.lookAt(target)
 cam.fov=(cam.aspect<.92?72:56)+(walk?0:min(6,speed*.39))+vista*3.4+(tunnel?9:0)
 cam.updateProjectionMatrix()
 return distance<.99
}
