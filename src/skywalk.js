import * as T from 'three'
import {V,PI,clamp,cos,sin,abs,max,min,place,box,beam,rod,flush,mesh,mat,scene} from './world.js'

// Metres along a single centreline. A separate elevation is essential where
// successive turns, the hall and the entrance share the same X/Z coordinates.
export const deckY=49, deckZ=2.8
const points=[
 V(1.65,.105,-7.6),V(3.1,.64,-7.6),V(5.35,1.78,-8.05),
 V(6.15,2.8,-10.2),V(5.32,4.05,-13.05),V(3.15,5.35,-15),
 V(.57,6.44,-15.98),V(0,6.98,-17.55),V(0,7.18,-19.86),
 V(-.77,7.39,-21.4)
]
for(let j=0;j<=124;j++){
 const t=j/124,a=PI+.21+(5*PI-.21-.26)*t
 const r=11.83-3.45*t
 points.push(V(r*sin(a),7.75+40.19*t,r*cos(a)-10))
}
points.push(V(-.62,48.45,-1.34),V(0,48.85,.25),V(0,deckY,1.7),V(0,deckY,deckZ))
const curve=new T.CatmullRomCurve3(points)
curve.arcLengthDivisions=3200
const count=Math.ceil(curve.getLength()/.349)
export const length=curve.getLength(), tread=length/count
const route=curve.getSpacedPoints(count)
const tangent=route.map((p,i)=>route[min(i+1,count)].clone().sub(route[max(i-1,0)]).setY(0).normalize())
export function onPath(d,side=0){
 const u=clamp(d/tread,0,count),i=min(count-1,Math.floor(u)),f=u-i
 const t=tangent[i].clone().lerp(tangent[i+1],f).normalize()
 const p=route[i].clone().lerp(route[i+1],f)
 p.x-=t.z*side;p.z+=t.x*side
 return {x:p.x,y:p.y,z:p.z,heading:Math.atan2(t.x,-t.z)}
}
export function footLevel(d){
 const i=clamp(Math.floor(d/tread),0,count-1)
 return (route[i].y+route[i+1].y)*.5
}
export const width=i=>route[i].y<7.5?1.04:1.36
function edge(i,k,up=0){
 const v=tangent[i],w=k*width(i)
 return route[i].clone().add(V(-w*v.z,up,w*v.x))
}
export function skywalk({wood,timber,brass,snow,lantern,bulb}){
 // Each step spans the same two cross sections as its neighbours. Wedge
 // shaped treads meet cleanly even in the two tight bends inside the tree.
 const pos=[],uv=[]
 function quad(a,b,c,d){
  for(const p of [a,b,c,c,d,a])pos.push(...p.toArray())
  uv.push(0,0,1,0,1,1,1,1,0,1,0,0)
 }
 const post=(p,lit,outdoor)=>{
  place(rod,timber,p.x,p.y+.57,p.z,.061,1.18,.061)
  place(rod,brass,p.x,p.y+1.04,p.z,.078,.08,.078)
  if(lit)lantern(p.x,p.y+1.39,p.z,.8)
  else if(outdoor)place(rod,snow,p.x,p.y+1.19,p.z,.084,.096,.084)
 }
 for(let i=0;i<count;i++){
  const a=edge(i,-1),b=edge(i,1),c=edge(i+1,1),d=edge(i+1,-1)
  const h=(a.y+c.y)/2, outside=h>7.32
  const low=[a,b,c,d].map(p=>p.clone().setY(h-.254))
  for(const p of [a,b,c,d])p.y=h
  quad(a,b,c,d);quad(b,a,low[0],low[1]);quad(c,b,low[1],low[2])
  quad(d,c,low[2],low[3]);quad(a,d,low[3],low[0]);quad(...low.reverse())
  beam(a,b,.012,timber)
  for(const side of [-1,1]){
   const p=edge(i,side)
   if(i%3===0||i===count-1)post(p,i%24===0,outside)
   for(const y of [-.21,.54,1.13]){
    beam(edge(i,side,y),edge(i+1,side,y),y<0?.105:y>1?.064:.029,timber)
   }
   if(outside&&side===1){
    beam(edge(i,side,1.19),edge(i+1,side,1.19),.042,snow)
    if(i%4===0)bulb(...edge(i,side,-.18).toArray(),.75)
    if(i%12===0){
     const onTrunk=route[i].clone()
     const r=Math.hypot(p.x,p.z+10)
     onTrunk.set(p.x*(r-4.8)/r,p.y-3,(p.z+10)*(r-4.8)/r-10)
     beam(onTrunk,edge(i,side,-.17),.16,timber)
    }
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.computeVertexNormals()
 const deckMaterial=wood.clone();deckMaterial.side=T.DoubleSide
 const stairs=mesh(geometry,deckMaterial);stairs.castShadow=stairs.receiveShadow=true
 flush()
 // Viewing terrace. Its open edge faces back up the actual piste.
 for(let j=0;j<22;j++){
  place(box,wood,0,deckY-.127,deckZ+(j+.5)*.29,10,.25,.287)
 }
 const corners=[[-1.36,0],[-4.88,0],[-4.88,6.23],[4.88,6.23],[4.88,0],[1.36,0]]
 for(let j=1;j<corners.length;j++){
  const vec=([x,z])=>V(x,deckY,deckZ+z)
  const a=vec(corners[j-1]),b=vec(corners[j])
  const n=Math.ceil(a.distanceTo(b)/1.54)
  for(let i=0;i<n;i++)post(a.clone().lerp(b,i/n),i===0,true)
  for(const h of [.33,.7,1.11,1.18]){
   const v=V(0,h,0)
   beam(a.clone().add(v),b.clone().add(v),h>1?.062:.028,h>1.15?snow:timber)
  }
 }
 for(let x of [-4.35,-1.6,1.6,4.35]){
  beam(V(x,deckY-.24,9.1),V(x,deckY-.24,-6),.23,timber)
  beam(V(x,deckY-.34,7.8),V(x*.5,deckY-8,-5),.21,timber)
 }
 // Flanking pillars and a lintel at the exit through the rear wall.
 for(const x of [-1.28,1.28]){
  place(box,timber,x,8.75,-18.94,.24,3.86,1.75)
  lantern(x,8.69,-20.04)
 }
 place(box,wood,0,10.35,-18.97,3.52,.42,1.76)
 const light=new T.PointLight(0xffc685,23,9);light.position.set(3.6,6.6,-12.3);scene.add(light)
 flush()
}
