import * as T from 'three'
import {fences,span,runs,line,surface} from './course.js'
import {fadeForeground,V,place,mesh,mat,basic,canvasTex,beam,ball,box,flush} from './world.js'

// The inner edges of the two poles define the scored opening. Flags and
// foot pads face outwards so the downhill sight line remains clear.
export function raceFlags(){
 const silver=mat(0xe4e6ea,{metalness:.27,roughness:.41})
 const color=[0xd21130,0x08699f,0xff9b18]
 const pads=color.map(c=>mat(c,{emissive:c,emissiveIntensity:.21}))
 const lamps=color.map(c=>basic(new T.Color(c).multiplyScalar(3).addScalar(.77)))
 const fabrics=color.map((c,k)=>{
  const map=canvasTex(256,ctx=>{
   ctx.fillStyle=['#e31233','#057bb2','#f6910a'][k]
   ctx.fillRect(0,0,256,256)
   ctx.fillStyle='#fffaed'
   for(const y of [10,239])ctx.fillRect(0,y,256,7)
   ctx.translate(128,128)
   if(k===2)ctx.rotate(-Math.PI/2)
   else ctx.scale(-1,1)
   for(const a of [-42,26]){
    ctx.beginPath()
    ctx.moveTo(a-32,-69);ctx.lineTo(a+18,0);ctx.lineTo(a-32,69)
    ctx.lineTo(a+4,69);ctx.lineTo(a+54,0);ctx.lineTo(a+4,-69);ctx.fill()
   }
  })
  map.colorSpace=T.SRGBColorSpace
  return mat(0xffffff,{map,side:T.DoubleSide,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.56})
 })
 for(const m of [silver,...pads,...lamps,...fabrics])fadeForeground(m)
 return (parent,i)=>{
  const group=new T.Group();parent.add(group)
  for(const gate of runs[i].gates){
   const {d,x,r,ramp}=gate,mid=line(d)+x,k=ramp?2:x<0?1:0
   for(const side of [-1,1]){
    const a=mid+side*r,y=surface(a,-d)
    const at=h=>V(a+side*h*.035,y+h,-d)
    beam(at(-.18),at(2.53),.041,pads[k])
    beam(at(.04),at(.52),.093,pads[k])
    beam(at(.35),at(.44),.096,silver)
    place(ball,lamps[k],...at(2.54).toArray(),.071,.086,.071)
    const cloth=new T.PlaneGeometry(1,1,10,3),p=cloth.attributes.position
    for(let n=0;n<p.count;n++){
     const u=.5+p.getX(n),v=p.getY(n)
     p.setXYZ(n,a+side*(.07+.88*u),y+1.88+.91*v-.122*u*u,-d+.09*Math.sin(7*u+v)*u)
    }
    cloth.computeVertexNormals()
    mesh(cloth,fabrics[k],group)
   }
   // Flexible dye line follows both the crossfall and the landing lip.
   const accent=new T.BufferGeometry(),xyz=[],idx=[]
   for(let j=0;j<=28;j++){
    const l=x+r*(j/14-1)
    for(const q of [d-.14,d+.14]){
     const a=line(q)+l
     xyz.push(a,surface(a,-q)+.044,-q)
    }
    const n=j*2
    if(j)idx.push(n-2,n-1,n,n-1,n+1,n)
   }
   accent.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   accent.setIndex(idx)
   mesh(accent,basic(color[k],{transparent:true,opacity:.68,side:T.DoubleSide}),group)
   if(ramp)for(let j=0;j<3;j++){
    const q=d-3-j*2.4
    for(const side of [-1,1]){
     const pos=t=>{
      const xx=line(q-t)+x+side*t
      return V(xx,surface(xx,t-q)+.065,t-q)
     }
     for(let n=0;n<4;n++)beam(pos(n/4),pos((n+1)/4),.086,pads[k])
    }
   }
  }
  for(const {d,open,limit} of fences){
   if(Math.floor(d/span)!==i)continue
   // Pads follow the camber. Leave enough width on the open side for a carve.
   const n=9,w=(4.95+limit-.28)/n
   for(let j=0;j<n;j++){
    const x=line(d)+open*((j+.5)*w-4.95),y=surface(x,-d)
    place(box,j%2?pads[0]:silver,x,y+.49,-d,w+.01,1.17,.38)
    place(box,pads[0],x,y+1.06,-d,w+.02,.12,.41)
    if(j===n-1){
     beam(V(x,y+.97,-d),V(x,y+1.85,-d),.048,silver)
     place(ball,lamps[2],x,y+1.84,-d,.11,.14,.11)
    }
   }
  }
  flush(group)
  return group
 }
}
