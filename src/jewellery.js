import * as T from 'three'
import {V,mat,basic,place,beam,rod,ball,PI,sin,cos,canvasTex} from './world.js'
import {base} from './course.js'

const circle=2*PI
const ring=new T.TorusGeometry(1,.016,6,96)
const bead=new T.OctahedronGeometry(1,1)
const gilt=mat(0xefaf58,{roughness:.23,metalness:.65,emissive:0x602708})
const wire=mat(0x756045,{metalness:.52})
const inner=basic(new T.Color(3.6,1.42,.33))
const frost=mat(0xc3eafa,{metalness:.31,roughness:.13,emissive:0x5d889b})
const ruby=mat(0x9e0012,{metalness:.38,roughness:.23,emissive:0x360005})

// Radial folded metal points and an openwork cage around a luminous core.
// The planes of the longer rays alternate in azimuth up the lantern.
const ray=new T.ConeGeometry(1,1,5,1,true).translate(0,.5,0).toNonIndexed()
ray.computeVertexNormals()
const litGold=mat(0xffdf95,{metalness:.61,roughness:.16,emissive:0x9c520d})
export function finial(p,r,bulb,cold=false){
 const gold=cold?frost:litGold
 const axis=V(0,1,0),hue=cold?0xd9ffff:0xffc962
 const light=cold?frost:inner
 for(let layer=-2;layer<=2;layer++){
  const count=Math.abs(layer)===2?1:8
  for(let j=0;j<count;j++){
   const a=(j+.5*layer)*PI/4,lat=layer*PI/4
   const dir=V(sin(a)*cos(lat),sin(lat),cos(a)*cos(lat))
   const rot=new T.Quaternion().setFromUnitVectors(axis,dir)
   const length=count===1?1.12:layer===0?(j%2?.78:1):(j%2?.53:.75)
   const tip=p.clone().addScaledVector(dir,r*length)
   const foot=p.clone().addScaledVector(dir,r*.16)
   const w=r*(count===1?.148:layer===0?.117:.104)
   place(ray,gold,...foot.toArray(),w,r*(length-.16),w,rot)
   for(let k=0;k<5;k++){
    const v=k*circle/5
    const corner=V(sin(v)*w,0,cos(v)*w).applyQuaternion(rot).add(foot)
    beam(corner,tip,r*.0065,light)
   }
   bulb(...tip.toArray(),r*.52,hue)
  }
 }
 for(let j=0;j<3;j++)place(ring,gold,...p.toArray(),r*.31,r*.31,r*.31,[0,j*PI/3,0])
 place(bead,light,...p.toArray(),r*.234,r*.234,r*.234)
 bulb(p.x,p.y+r*.17,p.z,r*7.5,hue,-4)
}

export function lanternTree(d,bulb){
 const z=-d,y=base(d)
 // Spectral gradient of transmitted light, stitched ribs and the two silk hems.
 const paper=canvasTex(256,(c,n)=>{
  const g=c.createLinearGradient(0,0,0,n)
  for(const [t,col] of [[0,'#410509'],[.17,'#b22418'],[.48,'#fff9bb'],[.78,'#e5461c'],[1,'#720900']])g.addColorStop(t,col)
  c.fillStyle=g;c.fillRect(0,0,n,n)
  // Gilded borders and small cut-paper plum flowers at the equator.
  for(let j=0;j<6;j++){
   c.save();c.translate((j+.5)*n/6,n*.5)
   for(let k=0;k<5;k++){
    c.rotate(circle/5);c.beginPath()
    c.ellipse(0,13,3.3,10,0,0,circle)
    c.fillStyle='#902008bb';c.fill()
    c.strokeStyle='#ffde8d';c.lineWidth=1.25;c.stroke()
   }
   c.restore()
  }
  for(const y of [26,34,222,230]){
   c.fillStyle='#ffcc71';c.fillRect(0,y,n,3)
  }
  for(let j=0;j<18;j++){
   c.fillStyle='#28030469';c.fillRect(0,14*j,256,1.5)
   c.fillStyle='#ffe49329';c.fillRect(j*14,0,1,256)
  }
 })
 paper.colorSpace=T.SRGBColorSpace
 const silk=mat(0xff2609,{map:paper,emissive:new T.Color(1.64,.087,.019),emissiveMap:paper,roughness:.86})
 const honey=mat(0xffb96b,{map:paper,emissive:new T.Color(2.16,1.13,.41),emissiveMap:paper})
 const skin=new T.LatheGeometry([[.52,-1],[.82,-.76],[.97,-.4],[1,0],[.97,.4],[.82,.76],[.52,1]].map(v=>new T.Vector2(...v)),20)
 function lantern(p,r,warm,a){
  const {x,y,z}=p
  place(skin,warm?honey:silk,x,y,z,r,.93*r,r)
  for(const s of [-1,1])place(rod,gilt,x,y+.93*r*s,z,.51*r,.19*r,.51*r)
  place(rod,ruby,x,y-1.28*r,z,.104*r,.53*r,.104*r)
  bulb(x+sin(a)*r,y,z+cos(a)*r,warm?2.9:1.84,warm?0xffcb72:0xff3a0c)
 }
 // The lowest hoops have two matching cutouts for the snow corridor.
 const radius=h=>16.4*(1-h/40)**.84
 for(let row=0;row<23;row++){
  const h=1.35+row*1.66,r=radius(h)+.78*cos(row*1.57),n=Math.floor(circle*r/1.68)
  for(let k=0;k<n;k++){
   const a=(k+row*.53)*circle/n
   const x=r*sin(a),zz=r*cos(a)
   const b=h+Math.max(0,base(d-zz)-y)*(1-h/40)
   if(Math.abs(x)<6.85&&b<11.8-4*(x/6.85)**2)continue
   const p=V(x,y+b,z+zz)
   const next=a+circle/n,xx=r*sin(next),dz=r*cos(next)
   const hh=h+Math.max(0,base(d-dz)-y)*(1-h/40)
   if(Math.abs(xx)>=6.85||hh>=11.8-4*(xx/6.85)**2)
    beam(p.clone().add(V(0,.72,0)),V(xx,y+hh+.72,z+dz),.033,gilt)
   lantern(p,Math.min(.73,.54+r*.037),k%13===0,a)
   if(k%3===0)beam(p,p.clone().add(V(-.5*sin(a),1.65,-.5*cos(a))),.047,wire)
  }
 }
 for(let j=0;j<202;j++){
  const t=Math.pow(j/202,1.36),h=4.3+t*34.6,a=t*circle*4+.93,r=radius(h)+1.47
  const x=sin(a)*r,zz=cos(a)*r
  if(Math.abs(x)<6.72&&h<12.4-3*(x/6.72)**2)continue
  const p=V(x,y+h+.65*sin(3*a),z+zz)
  beam(p,p.clone().add(V(-sin(a)*1.7,0,-cos(a)*1.7)),.04,gilt)
  lantern(p,.72,true,a)
 }
 for(let l=-14;l<=14;l+=7){
  const at=a=>V(6.17*cos(a),base(d-l)+3.24+5.8*sin(a),z+l)
  for(let j=0;j<40;j++){
   const p=at(j*PI/40)
   beam(p,at((j+1)*PI/40),.206,ruby)
   bulb(p.x,p.y-.08,p.z+.22,1.68,0xffb04b)
  }
  for(const k of [-1,1]){
   const p=at(k===1?0:PI)
   beam(p,p.clone().add(V(0,-4.6,0)),.27,ruby)
   beam(p,p.clone().add(V(0,-.19,0)),.37,gilt)
   if(l<14){
    beam(p,V(6.17*k,base(d-l-7)+3.24,z+l+7),.087,ruby)
    for(const a of [.25*PI,.39*PI]){
     const angle=k===1?a:PI-a
     beam(at(angle),V(6.17*cos(angle),base(d-l-7)+3.24+5.8*sin(angle),z+l+7),.073,gilt)
    }
    for(let j=1;j<=5;j++){
     const h=base(d-l-7*j/6)+3.24
     beam(V(k*6.17,h-.84,z+l+7*j/6),V(k*6.17,h,z+l+7*j/6),.032,gilt)
     bulb(k*6.17,h-.84,z+l+7*j/6,2.2,0xffb13e)
    }
   }
   for(let j=0;j<6;j++)lantern(V(6.8*k,p.y+j*1.42,z+l),.65,j%3===0,k*PI/2)
  }
 }
 finial(V(0,y+40.4,z),3.05,bulb)
}

export function crystalCanopy(x,y,z,bulb){
 const at=(a,r,h)=>V(x+r*sin(a),y+h,z+r*cos(a))
 const side=mat(0xdcfaff,{metalness:.36,roughness:.11,emissive:0x799bad})
 beam(at(0,0,-4),at(0,0,37),.34,side)
 // Fine, swept ribs with graduated hanging prisms and catenary strings.
 for(let tier=0;tier<11;tier++){
  const t=tier/11,h=2+3.25*tier,r=14.2*(1-t)**.85
  const count=14+2*(tier%2)
  for(let k=0;k<count;k++){
   const a=(k+.4*tier)*circle/count
   const out=f=>at(a+.048*sin(PI*f),r*f,h+r*(.17*f*f-.16*sin(PI*f))+.35*cos(a*3)*f)
   let prev=out(0)
   for(let j=1;j<=18;j++){
    const f=j/18,p=out(f)
    beam(prev,p,.119-.083*f,side)
    if(j>4){
     const len=(.48+2.47*(.5+.5*sin(j*2.42+k*3.93)))*(1.1-.43*t)
     place(bead,j%3?frost:side,p.x,p.y-len/2,p.z,.081,len/2,.079)
     if(j%2===0)bulb(...p.toArray(),1.77,j%4?0xffdeb0:0xe7f9ff)
    }
    prev=p
   }
   const arc=f=>at(a+circle*f/count,r,h+.17*r+.35*cos((a+circle*f/count)*3)-1.14*sin(PI*f))
   for(let j=0;j<12;j++){
    const p=arc(j/12),v=1.44+.77*sin(j*2.17+k)
    beam(p,arc((j+1)/12),.032,gilt)
    bulb(...p.toArray(),1.38,0xffce89)
    if(j%2===0){
     place(bead,side,p.x,p.y-v*.5,p.z,.063,v*.52,.063)
     bulb(p.x,p.y-v,p.z,1.31,0xddfaff)
    }
   }
  }
 }
 finial(V(x,y+37.6,z),2.74,bulb,true)
}

// Cone-shaped support and bulb strings turn with the boughs, following their
// actual radii. The decorated edge remains readable through the gaps.
export function swags(polar,radius,h,bulb,i){
 const rows=i===1?6:i===6?10:7
 for(let j=0;j<rows;j++){
  const t=.07+.8*j/rows,r=radius(t),n=Math.floor(7+5*(1-t))
  const pos=f=>{
   const a=circle*f+.42*j
   return polar(a,r*1.014,h*t-(.077*r+.47)*(1-Math.cos(circle*f*n)))
  }
  for(let k=0;k<n*18;k++){
   const p=pos(k/(18*n))
   beam(p,pos((k+1)/(18*n)),.03,gilt)
   if(k%2===0)bulb(...p.toArray(),i===6?2.36:1.81,0xffb849)
   if(k%18===9){
    const size=i===1?.42:.26
    beam(p,p.clone().add(V(0,-.37,0)),.035,gilt)
    place(ball,i===7?frost:gilt,p.x,p.y-.35-size,p.z,size,size,size)
    bulb(p.x,p.y-.44,p.z,1.38,0xffecad)
   }
  }
 }
}

export function pendants(x,y,z,bulb){
 for(const r of [10.3,15.4]){
  place(ring,gilt,x,y,z,r,r,r,[PI/2,0,0])
  for(let j=0;j<72;j++){
   const a=j*circle/72,p=V(x+r*sin(a),y,z+r*cos(a))
   const h=1.7+1.31*cos(a*11)+2.2*sin(a*4)**2
   if(j%4===0)beam(p,p.clone().add(V(-p.x*.32,7,-(p.z-z)*.32)),.05,wire)
   beam(p,p.clone().add(V(0,-h,0)),.036,gilt)
   place(bead,frost,p.x,p.y-h-.46,p.z,.14,.74,.14)
   bulb(p.x,p.y-h,p.z,2.32,0xffba59)
  }
 }
}
