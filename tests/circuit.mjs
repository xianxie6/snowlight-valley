import assert from 'node:assert/strict'
import {Group} from 'three'
import {lakeLights} from '../src/lakeLights.js'
import {cam,V} from '../src/world.js'
import {resetTour,tourStep,tours,routePose} from '../src/procession.js'
import {useCircuits} from '../src/circuit.js'
import {sightline} from '../src/sightline.js'
import {surface,base,centerOf,nodes,total,grade,locate} from '../src/course.js'
import {wrapAngle} from '../src/look.js'

useCircuits(true)
const s={},gaze={orbit:0,pitch:0,zoom:1,focusMix:0},input={forward:1,left:0}
resetTour(s)
const expected=['冰湖沉杉','冰穹倒树','森林巨杉','云海晨星','红绒铜铃杉','冰瀑晶树','玫瑰雪谷','雪乡灯笼树','湖心金杉','极光风铃树','整山灯树']
const visited=[nodes[s.section][0]]
for(const c of tours){
 assert.ok(c.from-c.launch>=30)
 assert.ok(c.at(c.launch).h<1e-9)
 assert.ok(c.at(c.launch+10).h>0)
}
const opening={}
resetTour(opening)
let time=0
while(!opening.circling&&time<12){tourStep(opening,.01,input);time+=.01}
assert.ok(opening.circling&&time>5&&time<6.2)
const liftTime=time
while(!opening.revolution&&time<12){tourStep(opening,.01,input);time+=.01}
assert.ok(opening.revolution>0&&time<9.5)
console.log('First lift at '+liftTime.toFixed(2)+'s, first full spiral begins at '+time.toFixed(2)+'s')
for(const c of tours){
 const stop={}
 resetTour(stop)
 stop.section=c.i
 stop.meters=c.launch+15
 routePose(stop)
 const frozen=[stop.meters,stop.x,stop.z,stop.air]
 assert.ok(stop.circling&&stop.air>0&&stop.revolution===0)
 tourStep(stop,.01,{forward:0})
 assert.deepEqual([stop.meters,stop.x,stop.z,stop.air],frozen)
 tourStep(stop,.01,input)
 assert.ok(stop.air>frozen[3])
}
const seen=new Set(),durations=tours.map(()=>0)
for(let step=0;step<160000&&s.lap<2;step++){
 const {x,z,lap,station,section}=s
 const y=surface(x,z)+s.air
 tourStep(s,.01,input)
 const delta=(s.lap-lap)*total
 assert.ok(s.station+delta>station)
 assert.ok(Math.hypot(x-s.x,z-s.z+delta)<.13)
 assert.ok(Math.abs(surface(s.x,s.z)+s.air-delta*grade-y)<.19)
 assert.equal(s.section,locate(s.station).i)
 if(section!==s.section)visited.push(nodes[s.section][0])
 if(!s.circling)continue
 const c=tours[s.section]
 if(!s.lap&&s.meters>=c.from)durations[s.section]+=.01
 const id=s.lap+'-'+s.section
 if(seen.has(id)||s.revolution<.47)continue
 seen.add(id)
 assert.ok(s.air>c.summit*.7)
 const before=[s.meters,s.revolution,s.x,s.z,s.air,s.flightPitch]
 for(let n=0;n<25;n++)tourStep(s,.01,{forward:0,left:1})
 assert.deepEqual([s.meters,s.revolution,s.x,s.z,s.air,s.flightPitch],before)
 assert.equal(s.speed,0)
 assert.ok(s.meters<c.to)
}
assert.equal(s.lap,2)
assert.deepEqual(visited,[...expected,...expected,expected[0]])
resetTour(opening)
assert.equal(nodes[opening.section][0],expected[0])
console.log('Scenic order and reset OK',expected.join(' → '))
assert.equal(seen.size,22)
for(const c of tours)assert.ok(Math.abs(durations[c.i]-c.seconds)<.55)
assert.equal(tours[8].turns,1)
assert.equal(tours[8].seconds,25)
for(const aspect of [1.78,.46]){
 cam.aspect=aspect
 resetTour(s)
 const lake=tours[8]
 let previousView
 for(let m=s.meters;m<lake.length;m+=.1){
  s.meters=m;routePose(s)
  sightline(s,0,gaze)
  cam.updateMatrixWorld()
  const eye=cam.position
  const foot=V(s.x,surface(s.x,s.z)+s.air,s.z)
  const screen=foot.clone().project(cam)
  assert.ok(eye.y-surface(eye.x,eye.z)>1,'Camera clears snow')
  assert.ok(Math.max(Math.abs(screen.x),Math.abs(screen.y))<.9,'Lake skier in frame')
  if(m<lake.launch){
   const behind=(s.x-eye.x)*Math.sin(s.yaw)+(eye.z-s.z)*Math.cos(s.yaw)
   assert.ok(behind>9&&eye.y-foot.y<10,'Start from behind the skier')
  }
  if(s.revolution<.36)assert.ok(eye.y-foot.y<10,'Low follow before the reveal')
  if(previousView)assert.ok(previousView.angleTo(cam.quaternion)<.025,'No camera snap')
  previousView=cam.quaternion.clone()
 }
 for(const c of tours){
  resetTour(s);s.section=c.i
  let angle=0,previous,eyeAngle=0,previousEye
  const d=centerOf(c.i)
  const steps=360*c.turns
  let prior=0
  for(let j=0;j<=steps;j++){
   s.meters=c.atFraction(j/steps)
   routePose(s)
   sightline(s,0,gaze)
   cam.updateMatrixWorld()
   const a=Math.atan2(s.x-c.x,s.z+d-c.z)
   if(j)angle+=wrapAngle(a-previous)
   previous=a
   const eye=Math.atan2(cam.position.x-c.x,cam.position.z+d-c.z)
   if(j)eyeAngle+=wrapAngle(eye-previousEye)
   previousEye=eye
   const radius=Math.hypot(s.x-c.x,s.z+d-c.z)
   if(j===0||j===steps){
    assert.ok(Math.abs(radius-c.r)<.001)
    if(j===0)assert.ok(s.air>=2&&s.air<=4.001)
    else assert.ok(s.air<1e-6)
   }
   if(j/steps<=c.apex)assert.ok(s.air>=prior)
   if((j-1)/steps>=c.apex)assert.ok(s.air<=prior)
   prior=s.air
   assert.ok(Math.abs(s.revolution-j/steps)<1e-6)
   assert.ok(radius>=10&&s.air>=0&&s.air<=c.summit+.001)
   if(c.i===0&&s.air>12&&s.air<23)assert.ok(radius>34)
   if(c.i===0&&s.air>64)assert.ok(radius<14)
   const top=V(c.x,base(d)+c.top,-d+c.z).project(cam)
   const feet=V(s.x,surface(s.x,s.z)+s.air,s.z).project(cam)
   if(c.i===8&&j>=steps/2){
    assert.ok(cam.getWorldDirection(V()).y<-.9999,'Look straight down from half a lap')
    const lakeZ=-d+c.z
    const star=V(0,base(d)-1.18,lakeZ-30.55).project(cam)
    const trunk=V(0,base(d)-5.6,lakeZ+28).project(cam)
    assert.ok(star.y>trunk.y&&Math.abs(star.x-trunk.x)<.1,'Lake tree stays upright')
    for(let k=0;k<16;k++){
     const a=k*Math.PI/8
     const bank=V(36.15*Math.cos(a),base(d),lakeZ+36.15*Math.sin(a)).project(cam)
     assert.ok(Math.max(Math.abs(bank.x),Math.abs(bank.y))<.94,'Lake fits in frame')
    }
   }
   if(c.i!==8&&(j===0||s.air<.2))assert.ok(Math.abs(top.y)<.84&&Math.abs(top.x)<.85,'Crown '+c.i)
   if(Math.abs(s.revolution-c.apex)<.002){
    assert.ok(Math.abs(s.air-c.summit)<.05)
    const crest=V(c.x,base(d)+(c.i===8?0:c.summit),-d+c.z).project(cam)
    assert.ok(Math.abs(crest.y)<.92&&Math.abs(crest.x)<.8,'Summit '+c.i)
   }
   assert.ok(Math.abs(feet.y)<.9&&Math.abs(feet.x)<.91,'Skis '+c.i)
  }
  assert.ok(Math.abs(angle-c.direction*c.turns*2*Math.PI)<1e-6)
  if(c.i!==8)assert.ok(Math.abs(eyeAngle-angle)<1e-6)
  if(c.passage){
   for(let m=c.to;m<c.length;m+=.15){
    s.meters=m;routePose(s)
    if(Math.abs(s.z+d)<14)assert.ok(Math.abs(s.x)<4&&s.air===0)
   }
  }
 }
}
console.log('11 flights, one lake circle, overhead from halfway, landings, portals, pause and framing at 16:9 and portrait OK')

// The skier can pause above the lake while the bulbs keep travelling.
// The shader and the lights on the foliage must share the same clock.
{
 const lake=new Group(),updates=[]
 const {heads,time}=lakeLights(lake,V(0,0,-114),updates)
 const fixed=0
 const start=heads.value[0].clone()
 let front=false,behind=false
 for(let frame=0;frame<480;frame++){
  const now=frame/30
  updates[0](fixed,now)
  assert.equal(time.value,now)
  const lamp=heads.value[0]
  if(frame===30)assert.ok(lamp.distanceTo(start)>3,'Light moves while stopped')
  front ||= lamp.y>-1.5
  behind ||= lamp.y<-6
  for(const p of heads.value){
   assert.ok(p.y<-.04&&p.y>-8,'Bulb below ice and above bed')
   assert.ok(Math.hypot(p.x,p.z)<35,'Light stays within lake')
  }
 }
 assert.ok(front&&behind,'Strand wraps around the tree')
 updates[0](fixed,16)
 assert.ok(heads.value[0].distanceTo(start)<1e-6)
}
console.log('Under-ice lights move in depth and loop while skier is stationary')
