import {sightseeing,useCircuits} from './circuit.js'
import {tours,tourStep,resetTour,routePose} from './procession.js'
import {lookControls} from './look.js'
import {optics} from './optics.js'
import {descent} from './descent.js'
import {usePiste} from './world.js'
import {bells} from './effects.js'
import {crosswind,gates,runs,nextGate,nextFence,nodes,resetRun,stopRun,surface,glide,locate,span,slotOf,sceneAt} from './course.js'
const tour=new URLSearchParams(location.search).get('mode')!=='explore'
import {follow} from './camera.js'
import {level,startTour} from './ascent.js'
import {length as galleryLength} from './skywalk.js'
import * as T from 'three'
import {scene,cam,sky,sun,V,load,floor,path,clamp,mix,max,min,abs,sin,cos,PI,smooth} from './world.js'
import {valley} from './valley.js'
import {landmark} from './tree.js'
import {skier} from './skier.js'
import {state as s,reset,step,boots} from './motion.js'
import {trails,toggleSound,audio} from './effects.js'

const $=id=>document.getElementById(id)
const dialog=document.querySelector('dialog')
async function init(){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement;document.body.append(canvas)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 await load()
 const bg=sky()
 let ride,lights,flame
 if(tour){
  useCircuits(new URLSearchParams(location.search).get('mode')!=='race')
  usePiste(surface)
  if(sightseeing){
   $('reset').title='回到冰湖 R'
   $('reset').setAttribute('aria-label','回到冰湖')
   resetTour(s)
   if(new URLSearchParams(location.search).get('scene')==='ice'){
    s.section=8
    s.meters=tours[8].from
    routePose(s)
   }
  }else resetRun(s)
  ride=descent(bg)
  document.title='雪夜环游 · 连续滑雪'
  $('go').textContent='按住前进'
  $('go').setAttribute('aria-keyshortcuts','w ArrowUp')
  $('auto').hidden=true
  document.body.classList.add('ski')
  $('mode').hidden=true
  $('resume').textContent='回到雪道'
  $('difficulty').hidden=false
  $('difficulty').textContent=sightseeing?'切换到计时挑战，重新出发':'切换到飞行赏景，重新出发'
  $('difficulty').onclick=()=>{
   const url=new URL(location.href)
   url.searchParams.set('mode',sightseeing?'race':'ski')
   location.assign(url)
  }
  $('instructions').innerHTML='<p>飞行赏景会自动从雪地起飞，沿树身螺旋上升，再绕回雪地。冰湖绕一圈，半圈时从跟拍转为俯瞰。巨杉绕三圈后穿进树洞，其余各绕两圈。持续按住前进即可，松手停在当前角度。按 S 或空格可以更慢地看。A / D 可在进场前调整走线。</p><p>挑战模式每圈 42 道旗门，计时只算滑行时间。避开红白挡板，碰撞或撞雪堤会失衡并罚 3 秒，漏门罚 2 秒。按 A / D 或左右方向键穿过两杆之间，漏门会掉速并中断连过。金色旗门是跳坡，以 40 km/h 以上通过即可腾空。冰面要提前收方向，遇到横风要反向修正。</p><p>长按屏幕下方的前进按钮，或按住 W / ↑ 滑雪，松开停在原地。A / D 转向，滑行时按 Shift 加速，S 或空格减速。手机左侧摇杆上推也能前进。</p><p>停下后拖动画面环视，滚轮或双指缩放。点「看树」或按 F 对准本段的圣诞树，再点一次回正。按住前进，会自动转回雪道。</p><p>C 切换视角，M 开关环境声，H 隐藏界面，双击恢复，R 回起点。</p><p><a href="?mode=explore">单独游览森林巨杉 · 进入树洞和栈道 ↗</a></p>'
  $('brake').textContent='减速'
 }else{
  document.title='雪夜环游 · 森林巨杉'
  $('label').textContent='森林巨杉'
  valley();({lights,flame}=landmark())
  $('instructions').insertAdjacentHTML('beforeend','<p><a href="?mode=ski">返回连续滑雪 ↗</a></p>')
 }
 const person=skier(),effects=trails(),draw=tour?optics(renderer):()=>renderer.render(scene,cam)
 let view=0,orbit=0,pitch=0,acc=0,drag,stick,last=performance.now(),timer,lookAtTime=0
 const keys=new Set(),pad={x:0,y:0,brake:false}
 function resize(){
  renderer.setPixelRatio(min(devicePixelRatio,Math.sqrt(2300000/innerWidth/innerHeight),2))
  renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight
  if(lights)lights.material.uniforms.size.value=canvas.height*.74
 }
 resize();window.addEventListener('resize',resize)
 const say=text=>{clearTimeout(timer);$('toast').textContent=text;timer=setTimeout(()=>$('toast').textContent='',2300)}
 function home(challenge=s.challenge){clearInput();look?.reset();tour?(sightseeing?resetTour(s):resetRun(s,challenge)):reset();effects.clear();orbit=pitch=view=0;$('toast').textContent='';lookAtTime=0}
 function auto(){
  if(tour){clearInput();return}
  if(s.auto){s.auto=false;s.running=false;s.speed=0;return}
  if(s.arrived||s.zone!=='hallway')startTour(s,s.zone==='deck'?-1:s.way)
  else {s.auto=true;s.running=!s.walk}
  orbit=pitch=view=0;lookAtTime=0
 }
 function change(){
  if(tour)return
  if(s.arrived||s.zone!=='hallway'){auto();return}
  if(s.speed>.5&&!s.walk){say('先按住刹车，停稳后再卸板');return}
  if(!boots()){say('沿木桥返回雪坡后可穿板');return}
  orbit=pitch=0;effects.breakLine()
 }
 const actions={reverse:()=>{
  startTour(s,-s.way);orbit=pitch=0
 },go:()=>{if(!tour)s.running=true},mode:change,auto,reset:home,camera:()=>{
  look?.reset();view=(view+1)%3;orbit=pitch=0;say(['跟随视角','第一人称','侧面跟拍'][view])
 },sound:async()=>{const active=await toggleSound();$('waves').setAttribute('d',active?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6')},
 help:()=>{clearInput();dialog.showModal()},close:()=>dialog.close(),resume:()=>dialog.close()}
 for(const [id,fn] of Object.entries(actions))$(id).onclick=e=>{e.currentTarget.blur();fn()}
 const mapping={KeyF:()=>{if(!s.running)look?.aim()},Equal:()=>look?.zoomBy(1.23),Minus:()=>look?.zoomBy(1/1.23),KeyR:home,KeyE:change,KeyC:actions.camera,KeyM:actions.sound,KeyH:()=>{$('hud').hidden=!$('hud').hidden},KeyP:auto}
 window.addEventListener('keydown',e=>{
  if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
  if(tour&&e.target===$('go')&&['Space','Enter'].includes(e.code))e.preventDefault()
  if(e.repeat)return
  keys.add(e.code)
  if(mapping[e.code])mapping[e.code]()
 })
 window.addEventListener('keyup',e=>keys.delete(e.code))
 canvas.ondblclick=()=>{$('hud').hidden=false}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
 canvas.onpointermove=e=>{
  if(!drag)return
  orbit-=(e.clientX-drag[0])*.006
  pitch=clamp(pitch+(e.clientY-drag[1])*.004,-.55,1.27)
  drag=[e.clientX,e.clientY];lookAtTime=performance.now()
 }
 canvas.onlostpointercapture=()=>drag=null
 const look=tour?lookControls(canvas,$('focusTree')):null
 let held=null
 const go=$('go')
 if(tour){
  go.onpointerdown=e=>{
   if(e.button!==0||held!==null)return
   e.preventDefault();held=e.pointerId;go.setPointerCapture(held)
  }
  go.onlostpointercapture=go.onpointercancel=go.onpointerup=e=>{if(held===e.pointerId)held=null}
  go.oncontextmenu=e=>e.preventDefault()
 }
 const joystick=$('pad')
 const stopStick=()=>{stick=false;pad.x=pad.y=0;joystick.firstChild.style.transform='none'}
 joystick.onpointerdown=e=>{joystick.setPointerCapture(e.pointerId);stick=true;joystick.onpointermove(e)}
 joystick.onpointermove=e=>{
  if(!stick)return
  const b=joystick.getBoundingClientRect()
  pad.x=clamp((e.clientX-b.left-b.width/2)/29,-1,1);pad.y=clamp((b.top+b.height/2-e.clientY)/29,-1,1)
  joystick.firstChild.style.transform='translate('+pad.x*26+'px,'+(-pad.y*26)+'px)'
 }
 joystick.onpointerup=joystick.onpointercancel=joystick.onlostpointercapture=stopStick
 $('brake').onpointerdown=e=>{pad.brake=true;$('brake').setPointerCapture(e.pointerId)}
 $('brake').onlostpointercapture=()=>pad.brake=false
 function clearInput(){
  keys.clear();stopStick();pad.brake=false;drag=null;held=null;look?.release()
  if(tour)stopRun(s)
 }
 window.addEventListener('blur',clearInput)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInput()})
 const down=(...args)=>args.some(k=>keys.has(k))?1:0
 function frame(now){
  const dt=dialog.open||document.hidden?0:min(.078,max(0,(now-last)/1000));last=now
  const input={left:clamp(pad.x+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),-1,1),
   forward:clamp(pad.y+down('KeyW','ArrowUp')-down('KeyS','ArrowDown'),-1,1),brake:!!down('Space')||pad.brake}
  if(tour){
   const keyHold=down('KeyW','ArrowUp')||(document.activeElement===go&&down('Enter','Space'))
   input.forward=held!==null||keyHold?1:Math.max(0,pad.y)
   input.fast=!!down('ShiftLeft','ShiftRight')
   input.brake=pad.brake||!!down('KeyS','ArrowDown')||!!down('Space')&&document.activeElement!==go
   if(input.forward<=.12)stopRun(s)
  }
  if(input.left||input.forward||input.brake){s.auto=false;s.approach=false}
  acc+=dt
  const lastLap=s.lap
  while(acc>=.01){
   if(sightseeing)tourStep(s,.01,input)
   else if(tour)glide(s,.01,input)
   else step(.01,input,orbit)
   acc-=.01
  }
  if(tour&&s.lap!==lastLap)effects.nextLap()
  if(!tour&&!drag&&(s.auto||!s.walk&&s.running)&&now-lookAtTime>1550){orbit*=Math.exp(-3*dt);pitch*=Math.exp(-3*dt)}
  const {x,z,speed,walk}=s,y=level(s)
  const gaze=look?.step(s.running,dt)
  const hideBody=ride?ride(s,view,gaze,now*.001,canvas.height):follow(s,view,orbit,pitch,dt)
  bg.position.copy(cam.position)
  const sx=Math.round(x*16)/16,sz=Math.round(z*16)/16,sy=y+(sightseeing?s.air:0)
  sun.position.set(sx-55,sy+58,sz-37);sun.target.position.set(sx,sy,sz)
  flame?.(now*.001)
  const pose=s
  person(pose,dt,hideBody);effects.update(pose,dt);audio(pose)
  if(tour){
   const {i,u}=locate(sightseeing?s.station:-z),slot=slotOf(i),next=sceneAt(slot+1)
   bells(s,i,u)
   $('label').textContent=nodes[i][0]
   $('edition').textContent=(s.challenge?runs[i].name:'雪夜环游')+'　'+String(slot+1).padStart(2,'0')+' / '+nodes.length
   $('speed').textContent=Math.floor(pose.speed*3.6)
   $('distance').textContent=Math.ceil(u<0?-u:span-u)
   $('unit').textContent=u<0?'距'+nodes[i][0]:'距'+nodes[next][0]
   $('where').textContent='第 '+(s.lap+1)+' 圈'
   $('go').classList.toggle('moving',s.running)
   $('go').classList.toggle('keyboard',sightseeing&&s.running&&held===null&&document.activeElement!==go)
   const race=s.challenge
   $('hint').textContent=race?(s.running?'A / D 转向　·　S 减速　·　Shift 加速　·　松手停下':'按住 W / ↑ 前进　·　A / D 穿旗门　·　松开环视　·　F 看树'):(s.running?nodes[i][1]:'按住 W / ↑ 前进　·　松开停下　·　拖动环视　·　滚轮缩放')
   if(sightseeing){
    const route=tours[i],turn=Math.min(route.turns,1+Math.floor(s.revolution*route.turns))
    const stage=s.meters<route.from?'腾空入弯':i===8?(s.revolution<.5?'环湖滑行':'冰湖俯瞰'):Math.abs(s.revolution-route.apex)<.05?(i===7?'冰穹悬星':'树冠巡游'):s.revolution<route.apex?'螺旋上升':'回旋下降'
    $('edition').textContent=(s.circling?stage:'雪夜环游')+'　'+String(slot+1).padStart(2,'0')+' / '+nodes.length
    $('distance').textContent=s.circling?s.air.toFixed(1):Math.ceil(s.meters<route.launch?route.launch-s.meters:route.length-s.meters+tours[next].launch)
    $('distance').nextSibling.textContent=' m'
    $('unit').textContent=s.circling?'离地 · '+turn+' / '+route.turns+' 圈':s.meters<route.launch?'距'+nodes[i][0]:'距'+nodes[next][0]
    $('hint').textContent=s.running?(s.circling?'按住 S 放慢　·　松开前进停下':s.meters<route.launch?'保持前进，靠近后自动起飞':'沿雪道前往'+nodes[next][0]):'按住 W / ↑ 前进　·　松手停下　·　拖动环视　·　滚轮缩放'
   }
   $('race').hidden=!race||gaze.focusMix>.28
   if(race){
    const g=nextGate(-z),fence=nextFence(-z)
    const dodge=fence&&(!g||fence.d<g.d)
    const diff=g?g.x-s.offset:0
    const aim=!g?'':Math.abs(diff)<g.r*.82?'↑':diff<0?'←':'→'
    $('score').textContent=s.hits+' / '+gates.length+' 门　'+(s.clock+3*s.collisions+2*(s.passed-s.hits)).toFixed(1)+' s'
    $('target').textContent=dodge?(fence.open>0?'→ 右绕 ':'← 左绕 ')+Math.ceil(fence.d+z)+' m':g?aim+' '+(g.ramp?'飞跳':'旗门')+'  '+Math.ceil(g.d+z)+' m':'终点冲刺'
    $('target').classList.toggle('gold',!!g?.ramp||!!dodge)
    $('result').textContent=s.feedbackTime>0?s.feedback:s.air?'腾空':g?.ramp?'保持 40 km/h 以上':i===8?'冰面 · 提前收方向':i===9&&Math.abs(crosswind(u))>.35?(crosswind(u)>0?'横风 →　向左修正':'← 横风　向右修正'):Math.abs(s.offset)>4?'深雪减速':s.streak>1?'连过 '+s.streak+' 门':''
   }
   $('heightbar').hidden=false
   $('progress').style.transform='scaleX('+((sightseeing?s.station:-z)/(nodes.length*span))+')'
  }else{
  const climbing=s.zone==='stairs',deck=s.zone==='deck',up=s.way>0
  $('speed').textContent=Math.round(speed*3.6)
  $('distance').textContent=climbing||deck?Math.round(y):Math.ceil(max(0,z))
  $('unit').textContent=climbing||deck?'离地高度':'距树洞'
  $('where').textContent=deck?'树冠观景台':climbing?(s.arc<21?'树内楼梯':'环形栈道'):z<-.5?'树心大厅':z<7?'巨杉树根':z<26?'溪谷木桥':z<44?'桥头':z<132?'雪松林':'山脊'
  $('go').hidden=walk||s.running||z<26.5
  $('go').textContent=z>181?'开始滑行':'继续滑行'
  $('mode').hidden=s.auto||climbing||deck||walk&&z<26.1||!walk&&(speed>.5||z>181&&innerWidth<560)
  $('mode').textContent=walk?'穿上雪板':'卸板步行'
  $('auto').textContent=s.auto?'暂停游览':deck?'返回大厅':climbing?(up?'继续登高':'继续下楼'):s.arrived?'登上树冠':'自动游览'
  $('auto').classList.toggle('accent',!s.auto&&(s.arrived||deck))
  $('reverse').hidden=!climbing
  $('reverse').textContent=up?'下楼':'登高'
  $('end').hidden=!deck&&!s.arrived||s.auto||s.approach
  $('end').textContent=deck?'树冠观景台':'树心大厅'
  $('hint').textContent=deck?'W A S D 漫步　·　拖动看雪谷　·　E 返回':climbing?'W 上行　·　S 下行　·　A D 横移　·　拖动环视':s.arrived?'E 登上树冠　·　W A S D 漫步':walk?'W A S D 步行　·　拖动环视　·　R 回山顶':z<26.5?'按 E 卸板，步行过桥':'A D 转向　·　S 刹车　·　拖动环视'
  $('brake').hidden=walk
  $('heightbar').hidden=!climbing
  if(climbing)$('progress').style.transform='scaleX('+s.arc/galleryLength+')'
  }
  draw()
  requestAnimationFrame(frame)
 }
 window.valleyState=()=>({...s,...(tour?{...locate(sightseeing?s.station:-s.z),fov:cam.fov,viewDir:cam.getWorldDirection(V()).toArray()}:{}),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,width:canvas.width,height:canvas.height})
 frame(performance.now());$('loading').hidden=true
}
init().catch(err=>{$('loading').textContent='雪谷加载失败 · '+err.message;console.error(err)})
