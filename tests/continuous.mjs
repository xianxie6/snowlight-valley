import assert from 'node:assert/strict'
import {glide,resetRun,nodes,surface,total,line,grade,locate} from '../src/course.js'
const s={}
resetRun(s)
const input={left:0,forward:0,brake:false}
const visited=new Set()
input.forward=1
let h=0
for(let j=0;j<40000&&s.lap<2;j++){
 const z=s.z,x=s.x,lap=s.lap
 if(j===350)input.forward=0
 if(j===420)input.forward=1
 input.left=j>600&&j<900?1:j>1500&&j<2800?-1:0
 input.brake=j>=1000&&j<=1400
 glide(s,.01,input)
 const hh=surface(s.x,s.z)-s.lap*total*grade
 assert.equal(s.running,input.forward>0)
 if(!s.running){assert.equal(s.z,z);assert.equal(s.x,x);assert.equal(s.speed,0)}
 else assert.ok(s.z-(s.lap-lap)*total<z&&s.speed>0)
 assert.ok(Math.abs(s.x-line(-s.z))<=4.651)
 assert.ok(Math.abs(s.x-x)<.24&&Math.abs(hh-h)<.16)
 h=hh;visited.add(locate(-s.z).i)
}
assert.equal(s.lap,2)
assert.equal(visited.size,nodes.length)
console.log('Continuous skiing OK: 11 landmarks, steering, slow down, pause, two laps without forced stops')

// Cross every seam on both ski edges and on the guide line. Test the
// physical height as well as the visually continuous loop's coordinate lift.
for(let phase=0;phase<=nodes.length;phase++){
 const d=phase*total/nodes.length
 for(const off of [-4.65,0,4.65]){
  const height=q=>surface(line(q)+off,-q)
  assert.ok(Math.abs(height(d-.01)-height(d+.01))<.012,'height jump '+phase)
  assert.ok(Math.abs(height(d-.1)+height(d+.1)-2*height(d))<.003,'slope jump '+phase)
  assert.ok(Math.abs(height(d+total)+grade*total-height(d))<1e-5)
 }
}
console.log('Course boundaries and loop elevation checked on three lines')

for(let i=0;i<nodes.length;i++){
 resetRun(s)
 s.z=-i*200-84;s.x=line(-s.z)
 for(let j=0;j<95;j++)glide(s,.01,{left:.42,forward:1})
 const {x,z,travelled,offset}=s
 for(let j=0;j<300;j++)glide(s,.01,{left:-1,forward:0})
 assert.deepEqual([s.x,s.z,s.offset,s.travelled,s.running,s.speed,s.vx],[x,z,offset,travelled,false,0,0])
 glide(s,.01,{left:0,forward:1})
 assert.ok(s.z<z&&s.running)
}
console.log('All 11 stops hold exact coordinates, release cancels lateral motion, hold resumes')

// Camera gestures must leave the skier fixed, persist at rest and clear on resume.
const {lookControls,frameTree}=await import('../src/look.js')
const canvas={setPointerCapture(){},addEventListener(type,fn){this[type]=fn}}
const button={getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v}}
const look=lookControls(canvas,button)
const pointer=(pointerId,clientX,clientY)=>({pointerId,clientX,clientY})
canvas.onpointerdown(pointer(1,30,25))
canvas.onpointermove(pointer(1,650,98))
canvas.onpointerup(pointer(1))
const pan=look.step(false,.01)
assert.ok(pan.orbit>2.5 && pan.orbit<Math.PI && pan.pitch>0)
assert.deepEqual(look.step(false,5),pan)
canvas.onpointerdown(pointer(2,0,20))
canvas.onpointerdown(pointer(3,100,20))
canvas.onpointermove(pointer(3,200,20))
look.release()
const pinch=look.step(false,1)
assert.ok(pinch.zoom>1.99 && pinch.orbit===pan.orbit)
look.aim()
assert.ok(look.step(false,1).focusMix>.99)
assert.equal(button.textContent,'回正')
const resumed=look.step(true,2)
assert.ok(!resumed.followTree && resumed.focusMix<.001 && button.hidden)
assert.deepEqual([resumed.orbit,resumed.pitch],[0,0])
for(let i=0;i<nodes.length;i++){
 for(const offset of [-90,0,36]){
  const d=i*200+130+offset,x=line(d),y=surface(x,-d)+1.5
  for(const aspect of [.46,1.78]){
   const {yaw,angle,fov}=frameTree({z:-d},{x,y,z:-d},aspect)
   assert.ok([yaw,angle,fov].every(Number.isFinite))
   assert.ok(fov>=26 && fov<=95)
  }
 }
}
console.log('Stationary orbit, pinch, framing on both sides of every tree and recenter OK')

// Drive through the course using only simulated controls, including a freeze
// during the first jump. Steering anticipates the long slide on the ice.
const {gates, nextGate, fences}=await import('../src/course.js')
function runRace({steer=true,brake=false,challenge=true}={}){
 const rider={}
 resetRun(rider,challenge)
 let peak=0,paused=false,penalty=false
 for(let tick=0;tick<35000&&!rider.lap;tick++){
  const gate=nextGate(-rider.z)
  const ice=locate(-rider.z).i===8
  const error=gate?gate.x-rider.offset-rider.vx*(ice?.38:.15):0
  const input={forward:1,left:steer?Math.max(-1,Math.min(1,error)):0,brake:brake&&gate?.ramp>0}
  const before=rider.speed,passed=rider.passed
  glide(rider,.01,input)
  if(rider.passed>passed&&rider.streak===0){
   assert.ok(rider.speed<before*.67&&rider.speed>0)
   penalty=true
  }
  if(!paused&&rider.air>1){
   const snapshot=[rider.x,rider.z,rider.air,rider.vy,rider.passed]
   for(let n=0;n<90;n++)glide(rider,.01,{forward:0,left:1})
   assert.equal(rider.speed,0)
   assert.deepEqual([rider.x,rider.z,rider.air,rider.vy,rider.passed],snapshot)
   paused=true
  }
  peak=Math.max(peak,rider.air)
 }
 assert.equal(rider.lap,1)
 assert.equal(rider.air,0)
 assert.equal(rider.passed,0)
 return {score:rider.lastScore,peak,penalty}
}
const active=runRace(),straight=runRace({steer:false})
assert.equal(gates.length,42)
const {seconds,...stats}=active.score
assert.deepEqual(stats,{hits:42,passed:42,best:42,jumps:4,collisions:0})
assert.ok(seconds>0&&straight.score.seconds>seconds+60&&straight.score.collisions>0)
assert.equal(fences.length,23)
for(const {d,open,limit} of fences){
 for(const safe of [false,true]){
  resetRun(s)
  s.z=-d+.04;s.speed=17;s.offset=safe?open*(limit+.5):0;s.x=line(-s.z)+s.offset
  s.streak=3
  glide(s,.01,{forward:1,left:0})
  assert.equal(s.collisions,safe?0:1)
  assert.equal(s.streak,safe?3:0)
  if(!safe){
   assert.ok(s.speed<8&&s.speed>0&&s.stun>0)
   const snapshot=[s.clock,s.stun,s.collisions,s.z]
   glide(s,.01,{forward:0,left:1})
   assert.deepEqual([s.clock,s.stun,s.collisions,s.z],snapshot)
  }
 }
}
console.log('All 23 fence collisions, open lines and frozen timers checked')
assert.ok(active.peak>2&&active.peak<7)
assert.ok(straight.penalty&&straight.score.hits<active.score.hits/2)
assert.equal(runRace({brake:true}).peak,0)
assert.deepEqual(runRace({challenge:false}),{score:null,peak:0,penalty:false})
console.log('Slalom, missed gate penalty, jumps, pause in flight, braking, lap score and scenic mode OK')

// Check the survey independently of the race AI. Every approach has a
// continuous tangent at the seam, and the skiable snow stays on each deck.
const {span,mark,width,bridges,bedHeight}=await import('../src/course.js')
const paths=new Set()
for(let i=0;i<nodes.length;i++){
 const start=i*span,shape=[]
 assert.ok(Math.abs(line(start-.01)-line(start+.01))<.001)
 for(let j=0;j<span;j+=.5){
  const d=start+j
  assert.ok(width(d)>4.65)
  assert.ok(Math.abs(line(d+.5)-line(d))<.44,'centre line kink at '+d)
  assert.ok(Math.abs(line(d)-line(d+total))<1e-6)
  if(j%10===0)shape.push(line(d).toFixed(1))
 }
 paths.add(shape.join(','))
}
assert.equal(paths.size,nodes.length)
for(const [i,[entry,exit]] of Object.entries(bridges)){
 const at=q=>Number(i)*span+q
 for(let j=entry;j<=exit;j+=.5){
  const d=at(j),x=line(d)
  assert.ok(bedHeight(x,d)<=surface(x,-d))
  if(j>=entry+12&&j<=exit-12)assert.ok(surface(x,-d)-bedHeight(x,d)>7)
  for(const sign of [-1,1]){
   const edgeX=x+sign*4.65
   assert.ok(Number.isFinite(surface(edgeX,-d)))
   assert.ok(Math.abs(surface(edgeX,-d)-surface(line(d+.1)+sign*4.65,-d-.1))<.14)
  }
 }
}
for(const i of [0,5]){
 for(let q=-16;q<=16;q+=.5)assert.ok(Math.abs(line(i*span+mark+q))+4.65<5.9)
}
console.log('11 distinct tracks, seam tangents, snow deck clearance and both gatehouse approaches OK')
