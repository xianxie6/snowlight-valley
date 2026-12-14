import {clamp,PI} from './world.js'
import {locate,base,centerOf} from './course.js'

// Position and vertical extent in the corresponding 200 m stretch.
export const trees=[
 [0,0,-2,71],[15,0,-3,38],[-14,0,-1,45],[14,0,3,43],[-14,0,2,37],
 [0,0,-2,45],[-36,0,-3,40],[0,0,2,49],[0,16,-6,0],[14,0,-1,47],[-63,-10,-9,70]
]
export const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function frameTree(s,eye,aspect){
 const {i}=locate(-s.z)
 const [x,dz,low,high]=trees[i],d=centerOf(i)
 const dx=x-eye.x,forward=eye.z+d-dz
 const distance=Math.hypot(dx,forward)
 // Under the lake the tree lies along the piste, viewed through the ice.
 if(i===8){
  return {yaw:0,angle:-1.36,fov:clamp(Math.max(64,2*Math.atan2(16,54*aspect)*180/PI),64,93)}
 }
 const foot=base(d)-eye.y
 const bottom=Math.atan2(foot+low,Math.max(1,distance-6))
 const top=Math.atan2(foot+high,i===7?Math.max(1,distance-10):distance)
 const angle=(top+bottom)*.5
 const width=i===10?100:i===0?49:i===8?28:31
 const horizontal=2*Math.atan2(width*.52,Math.max(1,distance)*aspect)
 return {yaw:Math.atan2(dx,forward),angle:clamp(angle,-1.46,1.46),
  fov:clamp(Math.max(horizontal,(top-bottom)*1.29)*180/PI,26,84)}
}
export function lookControls(canvas,button){
 const pointers=new Map()
 let orbit=0,pitch=0,scale=1,followTree=false,focusMix=0,zoom=1
 const reset=()=>{pointers.clear();orbit=pitch=focusMix=0;zoom=scale=1;followTree=false}
 const aim=()=>{
  followTree=!followTree;orbit=pitch=0;scale=1
 }
 const zoomBy=factor=>{scale=clamp(scale*factor,.82,3.5)}
 button.onclick=()=>{button.blur();aim()}
 const distance=()=>{const [a,b]=pointers.values();return Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))}
 canvas.onpointerdown=e=>{
  if(pointers.size>=2)return
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 }
 canvas.onpointermove=e=>{
  const p=pointers.get(e.pointerId)
  if(!p)return
  const old=pointers.size===2?distance():0
  const dx=e.clientX-p.x,dy=e.clientY-p.y
  p.x=e.clientX;p.y=e.clientY
  if(old){zoomBy(distance()/old);return}
  orbit=wrapAngle(orbit-dx*.006/zoom)
  pitch=clamp(pitch+dy*.005/zoom,-2.5,2.5)
 }
 const up=e=>pointers.delete(e.pointerId)
 canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=up
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY,-150,150)*.0018))},{passive:false})
 return {reset,aim,zoomBy,release:()=>pointers.clear(),
  step(running,dt){
   if(running){
    followTree=false
    if(!pointers.size){
     const decay=Math.exp(-dt*4.6)
     orbit*=decay;pitch*=decay;scale=1+(scale-1)*decay
    }
   }
   zoom+=(scale-zoom)*(1-Math.exp(-12*dt))
   focusMix+=((followTree?1:0)-focusMix)*(1-Math.exp(-6*dt))
   if(button.hidden!==running)button.hidden=running
   if(button.getAttribute('aria-pressed')!==String(followTree)){
    button.textContent=followTree?'回正':'看树'
    button.setAttribute('aria-pressed',String(followTree))
   }
   return {orbit,pitch,zoom,focusMix,followTree}
  }}
}
