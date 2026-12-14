import {cam,V,clamp,mix,sin,cos,PI,max,clearDistance} from './world.js'
import {tours} from './procession.js'
import {base,surface,ease,centerOf,sceneAt} from './course.js'
import {wrapAngle} from './look.js'

// On approach show the full silhouette. During the spiral, track the
// skier at branch level, opening the view again on the descent.
export function sightline(s,view,gaze){
 const c=tours[s.section],m=s.meters,i=c.i
 const {orbit,pitch,zoom,focusMix}=gaze
 const center=centerOf(i),tx=c.x,tz=-center+c.z,ty=base(center)
 const x=s.x,y=surface(x,s.z)+s.air,z=s.z
 const enter=ease((m-c.launch+32)/(c.from-c.launch+32))
 const exit=ease((m-c.to)/(c.passage?19:40))
 const around=enter*(1-exit)
 const opening=i===sceneAt(0)&&s.lap===0
 const approach=(opening?1:ease(m/34))*(1-ease((m-c.to)/(c.passage?15:37)))
 const look=1-(1-approach)*(1-focusMix)
 const ice=i===8
 // Frame the full lake and the skier together at the start. Once the
 // skier reaches the rim the usual orbital framing takes over.
 const lead=ice&&opening?max(0,z-tz-c.r)*.52*ease((c.launch-m)/36):0
 const altitude=83+lead*1.5
 const aerial=ice?(opening?1:ease((m-c.from+85)/68))*(1-ease((m-c.to)/65))*(view===1?focusMix:1):0
 const first=view===1,side=view===2
 const phase=s.revolution*c.turns*2*PI
 const high=s.air/c.summit
 const fly=ease((s.air-c.lift)/(c.summit*.46-c.lift))
 const diving=ease((s.revolution-c.apex)/.16)*fly
 const narrow=ease((.78-cam.aspect)/.34)
 const bearing=Math.atan2(x-tx,z-tz)
 const sweep=c.start+c.direction*phase
 const phi=sweep+wrapAngle(bearing-sweep)*(m<c.to?1:1-exit)
 const h=i===10?10:i===0?7:i===7?3.8:5
 const lift=ice?0:(i===7?1.2:2.45)*(1-cos(phase))
 const reach=mix(i===10?26:i===0?31:21,9.4+2.2*high+3*narrow,fly*(1-focusMix))
 const arm=mix(.34,.61-.31*narrow,fly)*c.direction
 const eye=cam.position
 const sample=c.at(Math.min(c.length,m+11)),previous=c.at(max(0,m-5))
 const forward=Math.atan2(sample.x-previous.x,previous.z-sample.z)*ease(m/15)*ease((c.length-m)/15)
 const towards=wrapAngle(Math.atan2(tx-x,z-tz)-forward)
 const heading=side?forward-.99:forward+clamp(towards,-1.35,1.35)*look*(1-around)*(cam.aspect<1?.84:.43)
 const tail=side?5:10
 eye.set(x-tail*sin(heading),y+(side?2.6:4.3),z+tail*cos(heading))
 const angle=phi-arm
 // Rise with the skier, then trail behind one shoulder at ornament level.
 const rise=mix(h+lift,2.35+2.45*high+2.6*diving,fly)
 const scenic=V(x+reach*sin(angle),y+rise,z+reach*cos(angle))
 if(ice){
  const offset=14+17*fly
  scenic.set(tx+offset*sin(phi),ty+altitude,tz+lead+offset*cos(phi))
 }
 eye.lerp(scenic,ice?aerial:around)
 // A long downhill runout can put the boom inside the uphill bank.
 if(first)eye.lerp(V(x,y+1.56,z),1-focusMix)
 if(!first||focusMix>0){
  for(let j=1;j<=8;j++){
   const f=j/8
   const ground=surface(mix(x,eye.x,f),mix(z,eye.z,f))
   eye.y=max(eye.y,y+1.2+(ground-y)/f+1.48*f)
  }
 }
 const dx=tx-eye.x,dz=eye.z-tz
 const range=Math.hypot(dx,dz)
 const targetYaw=Math.atan2(dx,dz)
 const roadYaw=first?s.yaw:heading
 const aimWeight=first?around*.92:look*mix(.71,1,around)
 const delta=wrapAngle(targetYaw-roadYaw)
 const yaw=roadYaw+delta*aimWeight+orbit
 const top=Math.atan2(ty+c.top-eye.y,max(1,range-(i===7?11:0)))
 const foot=Math.atan2(y-eye.y,max(1,Math.hypot(x-eye.x,z-eye.z)))
 const horizontal=2*Math.atan2(c.width*(1.14+.21*narrow),max(1,range)*cam.aspect)
 const tight=.73+.065*(.5-.5*cos(phase))
 const field=clamp(max(horizontal,(top-foot)/tight),.63,1.69+.29*narrow)
 const locked=mix(foot+Math.atan(.64*Math.tan(field/2)),(top+foot)*.5-.012,around)
 const hill=Math.atan2(base(-z+11)-base(-z),11)
 const roadTilt=-.13+hill*.57
 const gazeUp=first?top*.41:locked
 let fov=mix(cam.aspect<1?78:58,field*180/PI,look)
 let tilt=mix(roadTilt,gazeUp,look)
 if(!ice){
  const nearFov=(side?58:53)+11*narrow+5*diving
  const pitchAtSkis=Math.atan2(y-eye.y,max(.1,(x-eye.x)*sin(targetYaw)+(eye.z-z)*cos(targetYaw)))
  const aboveBoots=Math.atan(.45*Math.tan(nearFov*PI/360))
  tilt=mix(tilt,pitchAtSkis+aboveBoots,fly)
  fov=mix(fov,nearFov,fly)
 }
 if(focusMix>0){
  const lower=Math.atan2(ty-eye.y,range)
  tilt=mix(tilt,ice?Math.atan2(ty-2-eye.y,range):(top+lower)/2,focusMix)
  if(!ice)fov=mix(fov,max(horizontal,(top-lower)*1.2)*180/PI,focusMix)
 }
 if(first){fov=mix(84,fov,focusMix);if(!ice)tilt=mix(tilt,-.19-.13*diving,fly*(1-focusMix))}
 // During the transition to the ice panorama and on steep exits, use
 // the skier's *projected* depth to keep the boots above the controls.
 if(view===0){
  const depth=(x-eye.x)*sin(yaw-orbit)+(eye.z-z)*cos(yaw-orbit)
  const bottom=Math.atan2(y-eye.y,depth)
  tilt=mix(Math.min(tilt,bottom+Math.atan(.681*Math.tan(fov*PI/360))),tilt,focusMix)
 }
 const a=clamp(tilt+pitch,-1.52,1.5)
 cam.lookAt(eye.clone().add(V(sin(yaw)*cos(a),sin(a),-cos(yaw)*cos(a))))
 // The skier and camera both orbit the ice. Align the top of the
 // aerial frame with the star, independent of the bearing of the skier.
 if(aerial>0){
  const road=cam.quaternion.clone()
  const radius=mix(43.8,41.8,high)/Math.min(1,cam.aspect)+lead
  cam.up.set(0,0,-1)
  cam.lookAt(tx,ty,tz+lead)
  cam.up.set(0,1,0)
  cam.rotateZ(orbit)
  cam.rotateX(pitch)
  cam.quaternion.slerp(road,1-aerial)
  fov=mix(fov,2*Math.atan2(radius,altitude)*180/PI,aerial)
 }
 if(ice&&view===0){
  // Check both axes in the final camera frame, including the banked
  // move from a chase view to a north-up aerial view.
  const local=V(x,y,z).sub(eye).applyQuaternion(cam.quaternion.clone().invert())
  const fit=2*Math.atan2(max(Math.abs(local.x)/cam.aspect,Math.abs(local.y)),.874*-local.z)*180/PI
  fov=mix(max(fov,fit),fov,max(focusMix,ease(Math.hypot(orbit,pitch)/.18)))
 }
 cam.fov=clamp(fov/zoom,12,100+14*narrow)
 cam.rotateZ(-s.lean*.019)
 clearDistance.value=0
 cam.updateProjectionMatrix()
 return first||focusMix>.48||zoom>1.5
}
