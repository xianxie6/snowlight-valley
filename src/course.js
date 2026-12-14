import {sightseeing,circuits} from './circuit.js'
// Longitudinal distance increases downhill. The lift at the loop seam is a
// coordinate change shared by the scenery, skier and camera.
export const nodes=[
 ['森林巨杉','滑过林间木桥，穿入巨杉灯廊',0,.13],
 ['云海晨星','沿云海滑过日出的山脊',1,0],
 ['红绒铜铃杉','从红丝带下穿过',-1,.12],
 ['冰瀑晶树','擦过冰瀑与悬晶',1,.38],
 ['玫瑰雪谷','冲入飞舞的红花瓣',-1,.22],
 ['雪乡灯笼树','穿过红灯笼树中央的拱门',1,.71],
 ['湖心金杉','沿湖上弯桥掠过金杉和倒影',-1,.86],
 ['冰穹倒树','从倒悬的星尖下穿过',0,.75],
 ['冰湖沉杉','看脚下的冰层透出星光',0,.67],
 ['极光风铃树','滑过会发声的风铃',1,.98],
 ['整山灯树','沿途点亮对面的山坡',-1,.94]
]
export const span=200,mark=130,total=span*nodes.length,grade=.165
const {sin,cos,abs,min,max,PI}=Math
const clamp=(v,a,b)=>max(a,min(b,v))
export const ease=t=>(t=clamp(t,0,1),t*t*(3-2*t))
export const wrap=i=>(i%nodes.length+nodes.length)%nodes.length
// Scene IDs index the art, sound and route presets. Only the scenic
// mode changes their position along the slope. Race gates stay put.
const scenicOrder=[8,7,0,1,2,3,4,5,6,9,10]
const slots=nodes.map((_,id)=>scenicOrder.indexOf(id))
export const sceneAt=slot=>sightseeing?scenicOrder[wrap(slot)]:wrap(slot)
export const slotOf=id=>sightseeing?slots[id]:id
export const centerOf=id=>slotOf(id)*span+mark
export function locate(d){
 const slot=Math.floor(d/span)
 return {i:sceneAt(slot),u:d-slot*span-mark}
}
// Each gate is [distance from section start, lateral offset, half width,
// optional ramp height]. The same survey drives terrain, flags and timing.
export const runs=[
 ['林间换刃', 3.5,1,  [[39,0,2.35],[81,-2.25,1.85],[157,2.55,1.95]]],
 ['云脊飞跳',-4.3,1,  [[34,2.15,1.8],[74,-2.2,1.8,1.55],[161,2.45,1.65]]],
 ['铜铃回转', 4.9,1.7,[[25,-2.6,1.65],[58,2.6,1.56],[94,-2.6,1.55],[163,2.5,1.58]]],
 ['冰瀑陡降',-5.6,1.2,[[36,2.8,1.7],[76,-2.6,1.55],[119,2.45,1.53]]],
 ['花谷波浪', 3.2,1.6,[[27,-2.5,1.67],[66,2.35,1.64,1.28],[106,-2.55,1.6],[167,2.6,1.6]]],
 ['灯巷短弯',-3.7,1.8,[[27,2.55,1.52],[57,-2.5,1.5],[84,2.55,1.5],[112,-2.65,1.53],[162,2.6,1.55]]],
 ['湖桥长弯', 5.7,.95,[[32,-2.7,1.65],[83,2.8,1.5],[156,-2.7,1.6]]],
 ['冰洞飞越',-4.2,1.5,[[29,2.6,1.6],[68,-2.45,1.67,1.85],[112,2.65,1.53],[166,-2.55,1.47]]],
 ['冰面侧滑', 2.1,1.25,[[30,-2.55,1.67],[79,2.65,1.68],[126,-2.65,1.68],[172,2.6,1.66]]],
 ['风口横切', 4.4,1.7,[[28,2.6,1.48],[60,-2.7,1.48],[95,2.7,1.46],[150,-2.55,1.5]]],
 ['山巅冲刺',-5.3,1.5,[[22,-2.65,1.45],[52,2.65,1.46],[86,-2.6,1.56,2.1],[136,2.7,1.43],[172,-2.7,1.44]]]
].map(([name,bend,turns,marks],i)=>{
 const gates=marks.map(([at,x,r,ramp=0])=>({d:i*span+at,x,r:r*(i<2?1:i<6?.91:.81),ramp}))
 return {name,bend,turns,gates,jump:gates.find(g=>g.ramp)}
})
// The marked side is the open line. The blocked line extends from the
// inside of the bend to the centre, so going straight clips a padded fence.
export const fences=[
 [[68,-1]],[[55,-1],[139,1]],[[78,-1],[132,1]],[[58,-1],[101,1]],
 [[46,1],[142,1]],[[75,1],[139,1]],[[61,1],[122,-1]],
 [[51,-1],[145,-1]],[[62,1],[153,1]],[[49,-1],[81,1],[127,-1]],
 [[41,1],[69,-1],[156,-1]]
].flatMap((list,i)=>list.map(([at,open])=>({d:i*span+at,open,limit:i<4?.67:i===8?.84:1.06})))
export const nextFence=d=>fences.find(f=>f.d>d)
export const liftSpeed=40/3.6
export const gates=runs.flatMap(r=>r.gates)
export function nextGate(d){
 return gates.find(g=>g.d>d)
}
// Surveyed centre lines in metres. Flat tangents at the portals keep the
// camera, skis and repeated terrain patches on the same continuous curve.
const plans=[
 [[34,9],[72,-11],[112,0],[147,0],[172,6]],           // timber trestle into the hollow trunk
 [[28,-7],[68,10],[103,-5],[137,-14],[174,-4]],      // two sides of a cornice
 [[31,6],[56,-6],[93,14],[128,8],[157,17]],          // traverse to the viaduct
 [[44,-17],[83,-4],[118,-16],[161,-10]],              // ice wall
 [[32,-7],[68,10],[93,3],[133,16],[172,-2]],         // serpentine rose beds
 [[28,8],[57,-5],[83,6],[110,0],[150,0],[173,-7]],   // central aisle through the lanterns
 [[31,6],[65,-6],[102,-19],[138,-6],[168,7]],        // cross the lake on piles
 [[35,-8],[70,6],[100,-6],[124,0],[154,8],[179,3]],  // arched grotto
 [[29,4],[71,-6],[119,5],[159,-4]],                  // across the submerged tree
 [[39,-13],[71,-3],[126,-18],[161,-9]],              // windward shelf
 [[34,11],[63,-2],[98,14],[129,6],[158,17]]         // last switchbacks
].map(row=>{
 const a=[[0,0],...row,[span,0]]
 return a.map(([d,x],j)=>{
  const l=a[j-1],r=a[j+1]
  const slope=l&&r&&(x-l[1])*(r[1]-x)>0?(r[1]-l[1])/(r[0]-l[0]):0
  return {d,x,slope}
 })
})
export function line(d){
 const {i,u}=locate(d),t=u+mark,points=plans[i]
 let j=1
 while(points[j].d<t)j++
 const a=points[j-1],b=points[j],w=b.d-a.d,f=(t-a.d)/w
 return a.x+(b.x-a.x)*ease(f)+w*f*(1-f)*((1-f)*a.slope-f*b.slope)
}
const widths=[10,5.55,11,6.3,7.1,6,5.6,8,12,6.7,8]
export function width(d){
 const {i,u}=locate(d),t=u+mark
 const rim=ease(t/35)*ease((span-t)/34)
 const target=i===0?10-4.2*ease((t-32)/26)*ease((124-t)/17):widths[i]
 return 9+rim*(target-9+(i===4?1.4*sin(.14*t):.38*sin(.083*t)))
}
export function base(d){
 if(!sightseeing)return slopeHeight(d)
 const {i,u}=locate(d)
 const center=d-u
 // The lake centre is uphill of the section marker. Start the downhill
 // runout just beyond its far bank to avoid dropping over a sharp lip.
 const flat=i===8?circuits[i].r+2-(u<0?-1:1)*circuits[i].z:i===10?46:circuits[i].r+3
 const k=ease((abs(u)-flat)/((u<0?110:69)-flat))
 return slopeHeight(center)*(1-k)+slopeHeight(d)*k
}
function slopeHeight(d){
 const {i,u}=locate(d),t=u+mark
 // Raised shoulders before a pitch, with a long runout approaching each tree.
 const roll=(center,radius)=>ease(1-abs(t-center)/radius)
 const h=-d*grade+1.5*sin(2*PI*t/span)+.47*sin(4*PI*t/span)
 switch(i){
  case 0:return h+1.6*roll(32,27)-2.4*roll(73,31)
  case 1:return h+2.4*roll(64,51)-2.2*roll(95,24)
  case 2:return h+1.24*roll(29,23)-1.87*roll(68,29)+1.1*roll(99,24)
  case 3:return h+3.74*roll(48,46)-4.3*roll(84,36)
  case 4:return h+1.4*roll(25,22)-1.62*roll(44,19)+1.48*roll(63,18)-1.3*roll(83,20)+1.2*roll(103,17)
  case 5:return h-2.4*roll(51,44)+1.6*roll(154,37)
  case 6:return h+2.3*roll(47,43)-2.7*roll(87,35)
  case 7:return h+2.1*roll(56,50)-3.1*roll(92,34)
  case 8:return h
  case 9:return h+1.7*roll(26,24)-2.2*roll(57,32)+2.26*roll(96,31)
  case 10:return h+3*roll(64,62)-3.4*roll(106,24)-1.8*roll(163,33)
 }
}
function pisteRelief(i,d,lateral){
 if(i===8||abs(lateral)>10)return 0
 const {jump,bend,turns}=runs[i]
 const t=(d-i*span)/span
 const bank=.16*Math.sign(bend)*sin(t*turns*4*PI)*sin(PI*t)**2
 let lift=bank*lateral+.62*ease((abs(lateral)-3.5)/2)*ease(min(t,1-t)*10)
 if(jump){
  const q=d-jump.d
  const lip=q<0?ease(1+q/10):ease(1-q/10)
  lift+=jump.ramp*lip*ease((3.1-abs(lateral-jump.x))/1.6)
 }
 return lift*ease((10-abs(lateral))/4)
}
// Physical bed below the two elevated snow decks. The rider and gate
// queries still use the deck height returned by surface().
export const bridges={0:[49,109],6:[55,145]}
export function bedHeight(x,d){
 const {i,u}=locate(d),t=u+mark
 if(sightseeing){
  const c=circuits[i],r=Math.hypot(x-c.x,u+c.z)
  const bottom=i===8?10*ease((36-r)/4):i===6?8*ease((23-r)/3):0
  return surface(x,-d)-bottom
 }
 const h=hillside(x,-d),bridge=bridges[i]
 if(!bridge)return h
 const [a,b]=bridge,dist=abs(x-line(d))
 const weight=ease((t-a)/9)*ease((b-t)/9)*ease((i===6?19-dist:16-dist)/8)
 const bottom=i===6?base(d-u)-10:base(d)-10
 return h+(min(h,bottom)-h)*weight
}
export function hillside(x,z){
 const d=-z,{i,u}=locate(d),off=abs(x-line(d)),h=base(d)
 const edge=off-width(d),bank=ease((edge+1)/7),wall=ease((off-11)/76)
 const ridge=bank*(1.1+.6*sin(x*.4+z*PI/25)+.34*cos(z*PI*11/100))+
  wall*(13+7*sin(x*.079+z*PI/50)+3.8*cos(x*.16-z*PI/100)+5*sin(z*PI/100)+1.25*cos(x*.41+z*PI/10))
 const open=ease((u+127)/65)*ease((70-u)/45)
 let y=h+ridge+pisteRelief(i,d,x-line(d))+.032*sin(.57*x+z*PI/10)*sin(z*PI/20)
 if(i===0)y-=ease((u+81)/13)*ease((-u-21)/14)*ease((off-5.6)/1.9)*(1-ease((off-14)/14))*10
 if(i===1)y-=open*ease((edge-.24)/11)*(50+3*sin(d*.37))
 if(i===3)y+=open*ease(edge/7)*(x>line(d)?4.3:1.1)
 if(i===4)y+=open*ease((edge+1)/5)*(2.2+.97*cos(x*.22+d*.17))
 if(i===7)y+=open*ease(edge/7)*(2.8+1.5*cos(d*.17))
 if(i===10)y+=open*ease(edge/7)*(x>line(d)?4.8:0)
 if(i===5)y-=open*wall*5
 if(i===9)y-=open*ease((x-line(d)-7)/17)*29
 if(i===4)y-=open*ease((off-22)/60)*16
 if(i===6){
  const lake=Math.hypot((x+50)/54,(u+16)/61)+.026*sin(x*.44+u*.32)+.021*cos(u*.53)
  const bottom=base(d-u)-9
  y-=open*wall*12
  const bridge=ease((u+79)/25)*ease((16-u)/12)
  const shore=max(ease((line(d)-x-5.8)/5),bridge*ease((off-5.6)/2))
  y+=(bottom-y)*ease((1.26-lake)/.31)*ease((70-u)/16)*shore
 }
 if(i===8)y-=open*ease((34+3*sin(d*.25)-off)/19)*13
 if(i===7){
  const f=ease((u+117)/70)*ease((70-u)/17)
  y+=f*ease((off-12)/27)*(29+7*sin(.21*x+.14*d)+5*cos(.193*d))
 }
 if(i===10)y-=open*ease((line(d)-x-6)/25)*58
 return y
}
export function surface(x,z){
 const {i,u}=locate(-z)
 if(sightseeing){
  const c=circuits[i],d=-z
  const r=Math.hypot(x-c.x,u+c.z)
  const width=i===8?45:c.r+8
  const verge=ease((abs(x)-23)/21)*ease((r-width)/28)*ease((u+130)/31)*ease((70-u)/19)
  const bank=i===1?-23:i===9&&x>20?-16:7+3.4*sin(.14*x+.08*z)+2.7*cos(.26*z-.14*x)
  return base(d)+verge*bank+.023*sin(x*.6)*sin(z*PI/10)*ease((r-width)/8)
 }
 if(i===8&&abs(x-line(-z))<9)return base(-z)
 return hillside(x,z)
}
export const crosswind=u=>1.9*sin(u*.093)*ease((u+130)/30)*ease((70-u)/30)
export function resetRun(s,challenge=true){
 Object.assign(s,{walk:false,zone:'hallway',auto:false,running:false,x:line(0),z:0,lap:0,travelled:0,
  challenge,lastScore:null,collisions:0,stun:0,clock:0,record:null,hits:0,streak:0,best:0,passed:0,jumps:0,air:0,vy:0,airSpeed:0,impact:0,feedback:'',feedbackTime:0,
  yaw:0,lean:0,offset:0,speed:0,vx:0,braking:false,arc:0,continuous:true})
}
export function stopRun(s){
 s.speed=s.vx=s.lean=0
 s.running=s.braking=false
}
export function glide(s,dt,input){
 if(!(input.forward>.12)){stopRun(s);return}
 const d=-s.z,{i,u}=locate(d),race=s.challenge
 const bend=(line(d+4)-2*line(d)+line(d-4))/16
 const curve=(line(d+1)-line(d-1))*.5
 const slope=(base(d-2)-base(d+2))/4
 const ice=race&&i===8&&abs(u+30)<84
 const wind=race&&i===9?crosswind(u):0
 const brake=input.brake&&!s.air
 const edge=ease((abs(s.offset)-3.69)/.94)
 const cruise=(input.fast?22:16.5)+clamp((slope-.165)*17,-4.8,8)
 const speed=brake?5.4:race?cruise*(1-edge*.39):16.2+(input.fast?4.8:0)
 if(!s.running&&s.air)s.speed=s.airSpeed
 s.running=true;s.braking=brake
 s.impact*=Math.exp(-dt*8)
 if(race)s.clock+=dt
 s.stun=max(0,s.stun-dt)
 const collide=(message,direction)=>{
  s.collisions++;s.streak=0
  s.feedback=message+'　罚 3 秒';s.feedbackTime=1.06
  s.impact=1;s.stun=.52;s.vx=direction*4.1;s.speed*=.42
 }
 s.feedbackTime=max(0,s.feedbackTime-dt)
 if(!s.air){
  s.speed+=(speed-s.speed)*(1-Math.exp(-dt*(brake?3:1.1)))
  const force=race?wind-clamp(bend*s.speed*s.speed*.23,-3.35,3.35):0
  const steer=input.left*min(8.8,s.speed*.77)*(1-ease(s.stun/.47))
  s.vx+=(steer+force-s.vx)*(1-Math.exp(-dt*(ice?(brake?5:2.15):7)))
 }
 const ds=dt*s.speed/Math.hypot(1,curve+s.vx/max(s.speed,5))
 const prev=s.x,prevOffset=s.offset
 s.offset=clamp(s.offset+s.vx*dt,-4.65,4.65)
 if(!race&&!input.left)s.offset*=Math.exp(-dt*.44)
 if(abs(s.offset)===4.65&&s.offset*s.vx>0){
  if(race&&!s.air&&!s.stun)collide('撞雪堤',-Math.sign(s.offset))
  else s.vx=0
 }
 s.z-=ds;s.travelled+=dt*s.speed
 if(-s.z>=total){
  s.z+=total;s.lap++
  if(race){
   const seconds=s.clock+3*s.collisions+2*(s.passed-s.hits)
   s.lastScore={hits:s.hits,passed:s.passed,best:s.best,jumps:s.jumps,collisions:s.collisions,seconds}
   s.record=min(s.record??Infinity,seconds)
   s.feedback='上圈 '+s.hits+' 门　'+seconds.toFixed(1)+' 秒　最佳 '+s.record.toFixed(1)
   s.feedbackTime=3
   s.clock=s.collisions=0
   s.hits=s.passed=s.streak=s.best=s.jumps=0
  }
 }
 s.x=line(-s.z)+s.offset
 if(s.air){
  s.air+=surface(prev,-d)-surface(s.x,s.z)+dt*(s.vy-4.905*dt)
  s.vy-=9.81*dt
  if(s.air<=0){s.air=s.vy=0;s.impact=1}
 }
 if(race){
  const fence=nextFence(d)
  if(fence&&d+ds>=fence.d){
   const crossing=prevOffset+(s.offset-prevOffset)*(fence.d-d)/ds
   if(crossing*fence.open<fence.limit&&s.air<1.24)collide('撞挡板',fence.open)
  }
  for(const gate of runs[i].gates){
   if(d>=gate.d||d+ds<gate.d)continue
   const crossing=prevOffset+(s.offset-prevOffset)*(gate.d-d)/ds
   const clean=abs(crossing-gate.x)<=gate.r
   s.passed++
   if(clean){
    s.streak++;s.hits++;s.best=max(s.best,s.streak)
    s.feedback=s.streak>1?'连过 '+s.streak+' 门':'过门'
    if(gate.ramp&&s.speed>=liftSpeed){
     s.air=.015;s.vy=1.6+.085*s.speed-.58*slope*s.speed;s.airSpeed=s.speed;s.jumps++
     s.feedback='腾空　'+s.feedback
    }else if(gate.ramp)s.feedback='过门　速度不足 40 km/h'
   }else{
    s.speed*=.62;s.streak=0;s.feedback='漏门　罚 2 秒'
   }
   s.feedbackTime=.85
  }
 }
 const target=Math.atan2(s.x-prev,ds)
 s.yaw+=(target-s.yaw)*(1-Math.exp(-dt*9))
 s.lean+=(clamp((target-s.yaw)*2.4+input.left*.48+curve*.42,-1,1)-s.lean)*(1-Math.exp(-dt*6))
}
