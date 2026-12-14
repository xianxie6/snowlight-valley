import assert from 'node:assert/strict'
import {state as s,reset,boots,step} from '../src/motion.js'
import {path,ground,floor} from '../src/world.js'
function advance(n,left=0,forward=0,brake=false){
 for(let i=0;i<n;i++) {
  step(.01,{left,forward,brake},0)
  assert.ok([s.x,s.z,s.yaw,s.speed,floor(s.x,s.z)].every(Number.isFinite))
 }
}
reset()
advance(100);assert.equal(s.speed,0)
advance(250,0,1);advance(60,1);assert(s.offset>0)
advance(150,-1);assert(s.offset<0)
advance(250,0,0,true);assert.equal(s.speed,0)
advance(2000,0,1);assert(s.z>=26&&s.z<26.5)
assert.equal(s.speed,0);assert(boots());advance(400,0,1)
assert(s.z<15&&s.z>7&&!boots())
advance(510,0,1);assert(s.arrived)
advance(970,0,-1);assert(!s.arrived&&s.z>26)
assert(boots());assert(!s.walk)
reset();s.auto=true;s.running=true
advance(3000);assert(s.arrived&&s.walk&&!s.auto&&s.speed===0)
reset();assert(s.z===182&&!s.walk)
console.log('Manual turn, stop, dismount, bridge, entrance, return, automatic route, reset OK')

const {startTour}=await import('../src/ascent.js')
const {length,onPath,deckY}=await import('../src/skywalk.js')
reset();s.auto=s.running=true;advance(3000)
startTour(s);advance(1250)
assert.equal(s.zone,'stairs');assert(s.elevation>7)
const here=s.arc;s.auto=false;advance(50);assert.equal(s.arc,here)
advance(75,1,1);assert(s.arc>here&&s.lane<=.86)
advance(100,-1,-1);assert(s.arc<here)
startTour(s);advance(5800)
assert.equal(s.zone,'deck');assert(!s.auto);assert.equal(s.elevation,deckY)
startTour(s,-1);advance(6500);assert(s.arrived&&s.zone==='hallway'&&!s.auto)
advance(800,0,-1);assert(s.z>20&&s.z<26)
reset();s.walk=s.arrived=true;s.x=0;s.z=-7.6
advance(65,1);assert.equal(s.zone,'stairs')
advance(6500,0,1);assert.equal(s.zone,'deck')
advance(6700,0,-1);assert.equal(s.zone,'hallway')
for(let d=0;d<length;d+=.025){
 const p=onPath(d),q=onPath(d+.025)
 assert(q.y>=p.y-.0005);assert(Math.hypot(q.x-p.x,q.z-p.z)<.04)
}
console.log('Crown ascent, takeover, pause, return, manual round trip and continuous route OK')
