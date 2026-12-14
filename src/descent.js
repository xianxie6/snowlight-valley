import {snowstream} from './snowstream.js'
import {sightline} from './sightline.js'
import {sightseeing} from './circuit.js'
import {raceFlags} from './flags.js'
import {trees,frameTree,wrapAngle} from './look.js'
import * as T from 'three'
import {clearDistance,scene,cam,sun,V,flush,sin,cos,abs,PI,mix,min,max,clamp} from './world.js'
import {snowfields} from './snowfield.js'
import {festivals} from './festivals.js'
import {surface,base,line,grade,total,centerOf,nodes,locate,slotOf,sceneAt,ease} from './course.js'

export function descent(sky){
 const night={value:0},aurora={value:0},dawn={value:0},sunset={value:0}
 const snow=snowfields(night),tree=festivals(night),flags=raceFlags()
 const size={value:800},time={value:0}
 const fields=nodes.map((_,i)=>{
  const group=new T.Group(),pts=[],cols=[],radii=[],band=[]
  scene.add(group)
  function bulb(x,y,z,r,c,b=-1){
   pts.push(x,y,z);cols.push(...new T.Color(c).toArray());radii.push(r);band.push(b)
  }
  snow(group,i,bulb)
  const update=tree(group,i,bulb)
  flush(group)
  const gates=flags(group,i)
  const g=new T.BufferGeometry()
  for(const [k,data,n] of [['position',pts,3],['tint',cols,3],['radius',radii,1],['band',band,1]])g.setAttribute(k,new T.Float32BufferAttribute(data,n))
  const progress={value:0}
  const lights=new T.Points(g,new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{size,time,progress},
   vertexShader:`attribute vec3 tint;attribute float radius,band;uniform float size,time,progress;varying vec3 col;varying float starburst;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
     float f=1.-smoothstep(115.,227.,-p.z);
     col=tint*(1.19+.19*sin(time*2.+position.y*3.+position.x))*f;
     starburst=0.;
     if(band< -3.5){
      starburst=1.;
      col*=1.84+.42*sin(time*2.71);
      gl_Position.z-=.000035*gl_Position.w;
     }else if(band< -1.5){
      float h=-band-2.;
      float front=progress*.115-h;
      float wave=exp(-94.*front*front);
      col*=1.02+.38*smoothstep(-.15,.02,front)+wave*1.83;
      starburst=wave*.46;
     }else if(band>=0.){
      float wave=pow(.5+.5*cos(band*1.87-time*2.44),13.);
      col*=(.08+.92*smoothstep(band-.5,band+.45,progress))*(.91+wave*1.73);
     }
     gl_PointSize=clamp(size*radius*projectionMatrix[1][1]*.55/max(1.,-p.z),2.,230.);
    }`,
   fragmentShader:`varying vec3 col;varying float starburst;void main(){float r=length(gl_PointCoord-.5)*2.;
    vec2 uv=abs(gl_PointCoord-.5)*2.;
    float rays=exp(-min(uv.x,uv.y)*93.)+.57*exp(-abs(uv.x-uv.y)*110.);
    float v=.53*exp(-6.1*r)+2.25*exp(-27.*r)+starburst*(1.-smoothstep(.2,1.,r))*rays;gl_FragColor=vec4(col*v+vec3(.67*exp(-29.*r))*col.r,1.);}`
  }));group.add(lights)
  return {group,update,progress,gates,stream:sightseeing?snowstream(group,i,time):null}
 })
 const hemi=scene.children.find(o=>o.isHemisphereLight)

 const shader=sky.material
 Object.assign(shader.uniforms,{night,aurora,time,dawn,sunset})
 shader.fragmentShader='uniform float night,aurora,time,dawn,sunset;\n'+shader.fragmentShader.replace('col+=vec3(1.,.67,.32)','col+=(1.-dawn)*vec3(1.,.67,.32)').replace('float t=asin(p.y)*.92+.403;','float t=asin(p.y)*.91+.394+.195*dawn;').replace('gl_FragColor=vec4(col,1.);',`
  float rise=length(p-normalize(vec3(-.214,.048,-1.)));
  vec3 peach=mix(vec3(1.,.54,.29),vec3(.24,.23,.49),smoothstep(.016,.48,p.y));
  col=mix(col,peach,dawn*.90);
  col+=dawn*vec3(1.,.57,.22)*(1.3*exp(-rise*8.)+3.3*exp(-rise*44.)+5.*(1.-smoothstep(.013,.015,rise)));
  col=mix(col,vec3(.2,.42,.82),.19*(1.-night)*(1.-dawn)*smoothstep(.6,.88,t));
  col*=mix(vec3(1.),vec3(.009,.021,.067),night);
  col+=vec3(.16,.039,.019)*sunset*exp(-abs(p.y-.12)*6.);
  vec2 uv=vec2(u,t);
  vec2 st=uv*410.;
  float star=step(.995,fract(sin(dot(floor(st),vec2(41.5,78.23)))*42758.));
  col+=night*star*exp(-11.*length(fract(st)-.5))*smoothstep(.53,.68,t);
  float wave=.614+.048*sin(u*17.+time*.39)+.037*sin(44.*u-time*.52)+.013*sin(88.*u+1.7*sin(u*38.)+time*.1);
  float fold=sin(u*146.+sin(211.*u)*.73+time*.4);
  wave+=.006*fold;
  float band=t-wave;
  col+=aurora*mix(vec3(.045,.53,.31),vec3(.26,.17,.69),smoothstep(0.,.19,band))
    *smoothstep(-.02,.025,band)*exp(-abs(band)*12.)*(.68+.097*fold+.082*sin(781.*u+sin(113.*u)*7.+time)+.09*sin(u*1560.));
  float veil=band-.084+.037*sin(33.*u+time*.27)+.022*sin(74.*u+fold*.53);
  col+=aurora*vec3(.14,.21,.49)*smoothstep(-.021,.016,veil)*exp(-abs(veil)*9.)*(.53+.21*fold+.11*sin(u*686.+time));
  gl_FragColor=vec4(col,1.);`)
 const warm=new T.Color(0xffd29d),cool=new T.Color(0x8ba8ed),dayFog=new T.Color(0xb1c8e4),duskFog=new T.Color(0x213765)
 const bounce=new T.PointLight(0xffbf76,0,15)
 scene.add(bounce)
 return function render(s,view,gaze,now,height){
  const {orbit,pitch,zoom,focusMix}=gaze
  const d=sightseeing?s.station:-s.z,{i,u}=locate(d),side=nodes[i][2]
  time.value=now;size.value=height*.75
  const blend=ease((u+130)/93)
  // Blend the last scene into the first across the lap boundary.
  const seam=d>total/2?d-total:d
  const slot=slotOf(i)
  const f=night.value=slot===0||seam>=-55&&seam<=0?
   mix(nodes[sceneAt(-1)][3],nodes[sceneAt(0)][3],ease((seam+55)/113)):
   mix(nodes[sceneAt(slot-1)][3],nodes[i][3],blend)
  const windowAt=n=>{
   const q=d-centerOf(n)
   return ease((q+173)/121)*ease((120-q)/99)
  }
  dawn.value=windowAt(1)
  sunset.value=windowAt(4)
  aurora.value=windowAt(9)
  scene.fog.color.copy(dayFog).lerp(duskFog,f)
  scene.fog.color.lerp(new T.Color(0xffceb3),dawn.value*.64)
  scene.fog.density=.00355+f*.00122+.00114*windowAt(7)
  sun.color.copy(warm).lerp(cool,f).lerp(new T.Color(0xffa866),dawn.value)
  sun.intensity=2.74-1.93*f
  hemi.color.set(0xc1d7ff).lerp(new T.Color(0xabbefa),f)
  hemi.groundColor.set(0xa2b3d7).lerp(new T.Color(0x7a82a5),f)
  scene.environmentIntensity=.27-.19*f
  hemi.intensity=1.33-.82*f
  for(let n=0;n<fields.length;n++){
   const {group,update,progress,gates,stream}=fields[n]
   stream?.(s)
   gates.visible=s.challenge&&focusMix<.32
   const shift=Math.round((d-centerOf(n))/total)*total
   const delta=d-centerOf(n)-shift
   group.position.set(0,-grade*shift,-shift)
   group.visible=delta>=-420&&delta<=348
   if(group.visible){progress.value=(delta+129)/6.9;update(delta,now)}
  }
  const x=s.x,y=surface(x,s.z)+s.air,z=s.z
  const lit=ease((u+88)/50)*ease((49-u)/32)
  bounce.position.set(x+side*3.8,y+4,z-4)
  bounce.color.set([0xff9d35,0xffcb85,0xff6818,0x92ecff,0xff3056,0xff531c,0xffb22d,0xffb538,0x47edf6,0x4dffda,0xffbc49][i])
  bounce.intensity=lit*(i===0||i===7?88:39)
  if(sightseeing)return sightline(s,view,gaze)
  const racing=s.challenge&&view!==2
  const lake=i===6?ease((u+125)/72)*ease((56-u)/50):0
  const ice=i===8?ease((u+126)/68)*ease((53-u)/55):0
  const first=view===1,sideView=view===2
  const ridge=i===1?ease((u+125)/68)*ease((50-u)/61):0
  const near=ease((u+130)/82)*ease((43-u)/56)
  const tangent=(line(d+28)+line(d+16)-line(d-12)-line(d))/56
  const ahead=Math.atan((line(d+15)-line(d))/15)
  const forwardYaw=(racing?.53*ahead+.18*Math.atan(tangent):Math.atan(tangent)*.49)+s.yaw*.11+
   (racing?.29:1)*
   side*near*(i===10?.85:i===6?.59:i===1?.11:i===5?0:i===9?.227:.25)+(sideView?-.98:0)
  // Fit both the landmark and the skis during the approach. Let the trail
  // reclaim the view before the rider passes underneath the lower branches.
  const [tx,dz,,tip]=trees[i],center=centerOf(i)
  const enter=i===0&&!s.lap?1:ease((u+129)/48)
  const show=first||sideView||i===8?0:enter*ease((-u-6)/37)
  const aim=clamp(Math.atan2(tx-x,max(9,-u-dz)),-.93,.93)
  const road=Math.atan((line(d+24)-line(d-12))/36)
  const behind=Math.atan((line(d)-line(d-11))/11)
  const bridge=i===0||i===6
  const start=i===0?1-ease(d/30):0
  const approach=mix(bridge?behind:road,aim,i===10?.84:cam.aspect<1?.73:bridge?.28:.44)
  const trail=mix(forwardYaw,approach*(1-start),show)
  const boom=trail+orbit*(1-focusMix)
  const dir=V(sin(boom),0,-cos(boom))
  const dist=first?0:sideView?5.1:mix(7.86+ice*4.6+lake*8+ridge*4,10.9+lake*3+ridge*1.7+max(0,-u-63)*.047,show)
  const bank=sideView?0:(racing?.45:1)*near*(i===0?.157:i===7?.154:i===10?.154:i===6||i===8||i===1?0:.111)
  const pitchAhead=racing?clamp((base(d+13)-base(d))/13+.165,-.27,.23)*.57:0
  const tilt=sideView?-.167:first?-.12+bank-.44*ice+pitchAhead:(racing?-.157:-.092)+pitchAhead+bank-.91*ice-.178*lake-.126*ridge
  cam.position.set(x,y+(first?1.5:sideView?2.41:mix(3.12+ice*27+lake*8+ridge*4.78,dist*(.365+.16*lake+.076*ridge+.11*(i===10||i===0?1:0)),show)),z).addScaledVector(dir,-dist)
  if(racing&&!first)cam.position.y+=.64-.12*s.impact
  if(!first){
   const anchor=V(x,y+.19,z)
   const ray=cam.position.clone().sub(anchor)
   for(let n=1;n<=16;n++){
    const a=anchor.clone().addScaledVector(ray,n/16)
    const delta=surface(a.x,a.z)+.12-a.y
    if(delta>0)cam.position.y=Math.max(cam.position.y,y+.19+ray.y+delta*16/n)
   }
  }
  if(i===8&&focusMix>.001){
   const mid=centerOf(i)-23
   cam.position.lerp(V(0,base(mid)+65,-mid+12),focusMix)
  }
  // Keep the skis above the lower frame even when the boom has climbed
  // a berm behind the rider. Leave manual pitch and tree focus unrestricted.
  const followLimit=Math.atan2(y-cam.position.y,dist)+.347
  const follow=first||sideView?tilt:Math.min(tilt,followLimit)
  if(focusMix>0&&i===9)cam.position.y+=focusMix*5.4
  const focus=frameTree(s,cam.position,cam.aspect)
  const eye=cam.position
  const dx=tx-eye.x,depth=eye.z+center-dz
  const pan=clamp(wrapAngle(Math.atan2(dx,depth)-trail),-.68,.68)
  const track=trail+pan*show*(i===10?.75:.51)
  const heading=mix(track,track+wrapAngle(focus.yaw-track),focusMix)+orbit
  const top=Math.atan2(base(center)+tip-eye.y,max(1,dx*sin(track)+depth*cos(track)))
  const feet=Math.atan2(y-eye.y,max(.1,dist*cos(track-trail)))
  const width=i===10?99:i===0?53:32
  const full=2*Math.atan2(width*.56,max(1,Math.hypot(dx,depth))*cam.aspect)
  const vf=clamp(max(full,(top-feet)/.665),.65,1.57)
  const centerPitch=feet+Math.atan(.298*Math.tan(vf*.5)*2)
  const angle=clamp(mix(mix(follow,centerPitch,show),focus.angle,focusMix)+pitch,-1.49,1.49)
  cam.lookAt(eye.clone().add(V(sin(heading)*cos(angle),sin(angle),-cos(heading)*cos(angle))))
  const standard=(cam.aspect<.92?78:55)+near*5.3+(racing?3+5*ease((s.speed-12)/12):0)
  cam.fov=clamp(mix(mix(standard,vf*180/PI,show),focus.fov,focusMix)/zoom,12,95)
  clearDistance.value=(view===0?dist*.99:0)*(1-focusMix)*ease(1-abs(orbit)/.65)*ease(1-abs(pitch)/.45)
  cam.rotateZ(-s.lean*.036);cam.updateProjectionMatrix()
  return first||focusMix>.32||zoom>1.5||cam.position.distanceToSquared(V(x,y+1.26,z))<.84
 }
}
