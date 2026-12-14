import {cam,V,clamp,mix,sin,cos,PI,max,clearDistance} from './world.js'
import {tours} from './procession.js'
import {base,surface,ease,centerOf} from './course.js'
import {wrapAngle} from './look.js'

// Keep the chase camera above the terrain on steep pitches and lap seams.
function clearBoom(eye,x,y,z){
 for(let j=1;j<=8;j++){
  const f=j/8
  const ground=surface(mix(x,eye.x,f),mix(z,eye.z,f))
  eye.y=max(eye.y,y+1.2+(ground-y)/f+1.48*f)
 }
}

// Follow the skis into the bend. The crane move is driven by angle, not
// time, so braking and pausing also slow or freeze the reveal.
function lakeView(s,c,view,gaze,center,foot){
 const {orbit,pitch,zoom,focusMix}=gaze
 const f=s.revolution,m=s.meters
 const first=view===1,side=view===2
 const exit=1-ease((m-c.to)/48)
 const reveal=view===0?ease((f-.36)/.14)*exit:0
 const lift=mix(reveal,1,focusMix)
 const ring=ease((m-c.from+24)/32)*exit
 const phase=f*2*PI
 // Use a continuous heading across the south-facing tangent. Turn toward
 // the ice before rising, then align the star with the top of the screen.
 const blend=ease(m/18)*ease((c.length-m)/18)
 const trail=wrapAngle(s.yaw+phase)*blend-phase
 const inward=ring*(.34+.98*ease((f-.13)/.23))
 const heading=first?s.yaw:side?s.yaw-.99:trail-inward
 const align=view===0?ease((f-.29)/.21)*exit:0
 const yaw=wrapAngle(mix(heading+2*PI,0,align))*(1-focusMix)
 const boom=first?0:side?5:10+ring*2
 const above=first?1.56:side?2.6:4.3+ring*1.6
 const target=foot.clone().add(V(0,first?1.56:side?1.7:2.9,0))
 const pull=lift*lift
 target.lerp(center,pull)
 const eye=cam.position
 const distance=boom*(1-lift)
 eye.set(target.x-distance*sin(yaw),mix(foot.y+above,center.y+83,lift),target.z+distance*cos(yaw))
 if(!first)clearBoom(eye,foot.x,foot.y,foot.z)
 let down=first?mix(-.13,-PI/2,lift):Math.atan2(target.y-eye.y,distance)
 if(blend<1&&!first){
  const slope=Math.atan2(base(-foot.z+11)-base(-foot.z),11)
  const road=-.13+slope*.57
  const limit=Math.atan2(foot.y-eye.y,boom)+Math.atan(.681*Math.tan((cam.aspect<1?78:58)*PI/360))
  down=mix(side?road:Math.min(road,limit),down,max(blend,focusMix))
 }
 cam.rotation.set(down,-yaw,0,'YXZ')
 // Allow for the skier being closer to the lens than the frozen surface.
 const radius=46/Math.min(1,cam.aspect)
 let fov=mix(first?84:cam.aspect<1?78:58,2*Math.atan2(radius,83)*180/PI,ease(lift*1.35))
 if(view===0){
  const p=foot.clone().sub(eye).applyQuaternion(cam.quaternion.clone().invert())
  const fit=2*Math.atan2(max(Math.abs(p.x)/cam.aspect,Math.abs(p.y)),-.875*p.z)*180/PI
  fov=mix(max(fov,fit),fov,focusMix)
 }
 cam.rotateY(-orbit*(1-lift))
 cam.rotateZ(orbit*lift-s.lean*.019*(1-lift))
 cam.rotateX(pitch)
 cam.fov=clamp(fov/zoom,12,114)
 cam.updateProjectionMatrix()
 clearDistance.value=distance
 return first||focusMix>.48||zoom>1.5
}

// On approach show the full silhouette. During the spiral, track the
// skier at branch level, opening the view again on the descent.
export function sightline(s,view,gaze){
 const c=tours[s.section],m=s.meters,i=c.i
 const {orbit,pitch,zoom,focusMix}=gaze
 const center=centerOf(i),tx=c.x,tz=-center+c.z,ty=base(center)
 const x=s.x,y=surface(x,s.z)+s.air,z=s.z
 if(i===8)return lakeView(s,c,view,gaze,V(tx,ty,tz),V(x,y,z))
 const enter=ease((m-c.launch+32)/(c.from-c.launch+32))
 const exit=ease((m-c.to)/(c.passage?19:40))
 const around=enter*(1-exit)
 const approach=ease(m/34)*(1-ease((m-c.to)/(c.passage?15:37)))
 const look=1-(1-approach)*(1-focusMix)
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
 const lift=(i===7?1.2:2.45)*(1-cos(phase))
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
 eye.lerp(scenic,around)
 if(!first||focusMix>0)clearBoom(eye,x,y,z)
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
 {
  const nearFov=(side?58:53)+11*narrow+5*diving
  const pitchAtSkis=Math.atan2(y-eye.y,max(.1,(x-eye.x)*sin(targetYaw)+(eye.z-z)*cos(targetYaw)))
  const aboveBoots=Math.atan(.45*Math.tan(nearFov*PI/360))
  tilt=mix(tilt,pitchAtSkis+aboveBoots,fly)
  fov=mix(fov,nearFov,fly)
 }
 if(focusMix>0){
  const lower=Math.atan2(ty-eye.y,range)
  tilt=mix(tilt,(top+lower)/2,focusMix)
  fov=mix(fov,max(horizontal,(top-lower)*1.2)*180/PI,focusMix)
 }
 if(first){fov=mix(84,fov,focusMix);tilt=mix(tilt,-.19-.13*diving,fly*(1-focusMix))}
 // Keep the boots above the controls on steep exits.
 if(view===0){
  const depth=(x-eye.x)*sin(yaw-orbit)+(eye.z-z)*cos(yaw-orbit)
  const bottom=Math.atan2(y-eye.y,depth)
  tilt=mix(Math.min(tilt,bottom+Math.atan(.681*Math.tan(fov*PI/360))),tilt,focusMix)
 }
 const a=clamp(tilt+pitch,-1.52,1.5)
 cam.lookAt(eye.clone().add(V(sin(yaw)*cos(a),sin(a),-cos(yaw)*cos(a))))
 cam.fov=clamp(fov/zoom,12,100+14*narrow)
 cam.rotateZ(-s.lean*.019)
 clearDistance.value=0
 cam.updateProjectionMatrix()
 return first||focusMix>.48||zoom>1.5
}
