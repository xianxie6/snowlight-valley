import {parka,leg,sleeve,weave} from './gear.js'
import {level} from './ascent.js'
import {footLevel} from './skywalk.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {scene,V,ball,mat,mesh,rod,PI,cos,sin,abs,max,min,clamp,ground,floor,canvasTex} from './world.js'
const black=mat(0x1b2029), navy=mat(0x263043), jacket=mat(0xc42213),scarlet=mat(0xf03619), pants=mat(0xefe5ce),rubber=mat(0x121b25)
const blue=mat(0x488199,{metalness:.32,roughness:.16}),silver=mat(0xbac9cb,{metalness:.33})
const round=new RoundedBoxGeometry(1,1,1,3,.15)
function part(group,g,m,x,y,z,w,h,d){
 const o=mesh(g,m,group);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o
}
function group(parent){const obj=new T.Group();parent.add(obj);return obj}
function link(o,a,b){
 o.position.copy(a).lerp(b,.5);const dir=b.clone().sub(a)
 o.scale.y=dir.length()+.042;o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize())
}

function skiBody(){
 const path=new T.Shape()
 path.moveTo(-.93,0);path.lineTo(.62,0);path.quadraticCurveTo(.91,.015,.99,.18);path.lineTo(.99,.2)
 path.quadraticCurveTo(.91,.045,.62,.028);path.lineTo(-.93,.03);path.closePath()
 return new T.ExtrudeGeometry(path,{depth:.112,bevelEnabled:false}).translate(0,0,-.056).rotateY(PI*.5)
}
export function skier(){
 const shadowCanvas=canvasTex(128,(c,n)=>{
  let g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'rgba(13,24,51,.51)');g.addColorStop(.43,'rgba(33,50,76,.27)');g.addColorStop(1,'rgba(25,45,70,0)')
  c.fillStyle=g;c.fillRect(0,0,n,n)
 })
 const contact=new T.MeshBasicMaterial({map:shadowCanvas,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
 const stitching=weave()
 for(const fabric of [jacket,scarlet,pants,navy]){
  fabric.bumpMap=stitching;fabric.bumpScale=.012;fabric.roughness=.72
 }
 const lining=mat(0x921d15),tag=mat(0xc88950),trim=mat(0xe3d1a5)
 const root=group(scene),torso=group(root),legs=[],ski=skiBody()
 part(torso,parka,scarlet,0,0,0,1,1,1)
 part(torso,ball,lining,0,.467,.076,.244,.139,.193)
 part(torso,ball,jacket,0,.444,.146,.222,.128,.148)
 part(torso,round,black,0,.235,-.193,.016,.542,.017)
 part(torso,round,navy,0,.232,.218,.323,.45,.176)
 part(torso,round,black,0,.164,.312,.29,.256,.089)
 part(torso,round,navy,0,.167,.342,.255,.218,.065)
 part(torso,round,black,0,.352,.26,.351,.15,.164)
 part(torso,round,tag,0,.364,.346,.069,.06,.009).rotation.z=PI*.25
 for(const k of [-1,1]){
  part(torso,round,rubber,k*.16,.35,.03,.048,.431,.408).rotation.z=-k*.182
  part(torso,round,rubber,k*.112,.238,.349,.032,.39,.044)
  part(torso,round,silver,k*.112,.259,.378,.041,.056,.017)
  part(torso,round,black,k*.112,.259,.39,.023,.032,.008)
  part(torso,round,tag,k*.114,.106,.375,.023,.168,.009)
  part(torso,round,trim,k*.064,.175,.379,.105,.01,.007).rotation.z=-k*.44
 }
 const head=group(torso);head.position.y=.68
 part(head,ball,black,0,-.055,0,.142,.174,.151)
 part(head,ball,navy,0,.041,.002,.172,.162,.187)
 part(head,ball,rubber,0,.013,-.023,.177,.041,.186)
 part(head,round,blue,0,.009,-.15,.29,.115,.099)
 part(head,round,rubber,0,.071,-.164,.31,.021,.105)
 part(head,round,silver,0,.038,.18,.076,.013,.009)
 for(let k of [-1,1]){
  part(head,round,rubber,k*.144,-.052,.022,.066,.143,.133)
  part(head,round,black,k*.064,.181,.025,.025,.011,.112).rotation.z=-k*.36
  part(head,round,scarlet,k*.152,.022,.079,.015,.031,.112).rotation.y=-k*.53
 }
 head.children[1].material=mat(0x1c2a38,{roughness:.24,metalness:.15})
 for(let k of [-1,1]){
  const shoe=group(root),boards=group(shoe)
  const shade=mesh(new T.PlaneGeometry(.42,2.21),contact,boards);shade.rotation.x=-PI/2;shade.position.y=-.001
  part(boards,ski,black,0,0,0,1,1,1)
  part(boards,round,scarlet,0,.033,.52,.092,.009,.56)
  part(boards,round,scarlet,0,.033,-.486,.092,.009,.31)
  part(boards,round,silver,0,.038,.73,.096,.009,.06)
  part(shoe,round,navy,0,.115,-.033,.147,.158,.339)
  part(shoe,round,black,0,.226,.014,.163,.212,.19)
  for(let i=0;i<3;i++)part(shoe,round,silver,0,.16+.047*i,-.047,.17,.018,.127)
  const limb=(m,w)=>part(root,m===pants?leg:sleeve,m,0,0,0,w,1,w)
  const upper=limb(pants,.236),lower=limb(pants,.206),arm=limb(scarlet,.184),fore=limb(jacket,.162)
  part(arm,round,lining,0,-.323,0,.938,.105,.931)
  part(arm,round,trim,k*.47,.12,.011,.067,.224,.36)
  part(fore,round,black,0,-.38,0,.84,.178,.87)
  part(lower,round,navy,0,-.361,.001,.976,.21,1.03)
  const glove=part(root,ball,black,0,0,0,.077,.09,.088)
  const pole=part(root,rod,black,0,0,0,.009,1,.009)
  const rim=part(root,rod,black,0,0,0,.052,.013,.052)
  const kneePad=part(root,ball,pants,0,0,0,.105,.115,.114)
  legs.push({shoe,boards,k,upper,lower,arm,fore,glove,pole,rim,kneePad})
 }
 let stride=0
 return (s,dt,hide)=>{
  const {x,z,yaw,walk,lean,speed}=s,y=level(s),v=walk?0:s.air?1:min(speed/10,1)
  const air=s.air||0,flight=s.circling?min(1,air/3):0
  const tuck=min(1,air*1.8)*(1-.73*flight)+.72*(s.impact||0)
  root.visible=!hide;root.position.set(x,y+air,z);root.rotation.set(s.flightPitch||0,-yaw,-flight*lean*.26,'YXZ')
  stride+=dt*abs(speed)*2.82
  const hipHeight=walk?.923+(speed?.021*sin(2*stride):0):.89-.184*v-.066*abs(lean)-.127*tuck
  torso.position.set(lean*.202,hipHeight,walk?0:.078*v)
  torso.rotation.set(walk?s.zone==='stairs'&&s.way>0?-.165:-.05:-.17-.399*v,.15*lean,-lean*.32)
  head.rotation.x=-.74*torso.rotation.x;head.rotation.y=-.24*lean
  for(const {shoe,boards,k,upper,lower,arm,fore,glove,pole,rim,kneePad} of legs){
   const shift=walk&&speed?sin(stride)*k:0
   const step=shift*(s.zone==='stairs'?.245:.32),offset=k*(walk?.12:.183+.037*abs(lean))
   const surface=d=>air?0:s.zone==='stairs'?footLevel(s.arc-d*cos(yaw-s.heading))-y:s.zone==='deck'?0:floor(x+offset*cos(yaw)-d*sin(yaw),z+offset*sin(yaw)+d*cos(yaw))-y
   shoe.position.set(offset,surface(step)+(walk?-.032+(speed?max(0,-k*cos(stride))*(s.zone==='stairs'?.203:.12):0):.005+abs(lean)*.018),step)
   shoe.rotation.x=walk?0:air?(s.circling?0:clamp(s.vy*.037,-.42,.22)):Math.atan((surface(-.78)-surface(.78))/1.56)
   shoe.rotation.z=-lean*.33;boards.visible=rim.visible=pole.visible=!walk
   const hip=torso.position.clone().add(V(k*.129,0,0)),ankle=shoe.position.clone().add(V(0,.182,0))
   const knee=ankle.clone().lerp(hip,.49)
   knee.z-=Math.sqrt(max(.002,.393**2-hip.distanceToSquared(ankle)/4))
   knee.x+=lean*.105;kneePad.position.copy(knee)
   link(upper,hip,knee);link(lower,knee,ankle)
   const shoulder=V(k*.21,.442,0).applyQuaternion(torso.quaternion).add(torso.position)
   const elbow=shoulder.clone().add(V(k*(walk?.072:.122+.28*flight),-.286,.115+v*.078-shift*.102))
   const hand=elbow.clone().add(V(k*(walk?.012:.064+.19*flight),walk?-.251:-.19+.09*v,(walk?-.134:-.247)-shift*.16))
   link(arm,shoulder,elbow);link(fore,elbow,hand);glove.position.copy(hand)
   if(walk)continue
   let tip=hand.clone().add(V(k*(.36+.19*v-.26*flight),0,.43+.54*v))
   tip.y=air?.09+tuck*.24:floor(x+tip.x*cos(yaw)-tip.z*sin(yaw),z+tip.x*sin(yaw)+tip.z*cos(yaw))-y+.025+.096*v
   link(pole,hand,tip);rim.position.copy(tip).lerp(hand,.051)
  }
 }
}
