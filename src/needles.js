import * as T from 'three'
import {cos,sin,PI} from './world.js'

// A tapering crown of snow, with a skirt of hanging needle clusters beneath.
// The cross section of each pile narrows in both width and thickness.
export function snowLimb(){
 const p=[],idx=[],tint=[],uv=[]
 const rings=15, sides=9
 for(let i=0;i<rings;i++){
  const f=i/(rings-1),lump=1+.16*sin(16*f)+.14*cos(28*f)+.07*sin(39*f)
  const radius=(.96-.92*f**1.68)*lump
  for(let j=0;j<sides;j++){
   const a=j*2*PI/sides,c=cos(a),s=sin(a)
   p.push(f,.044+.117*radius*c-.068*sin(3*f)+.016*sin(14*f+j),.148*radius*s+.025*sin(7*f))
   uv.push(f*4,c*.7+.12*s)
   const light=(.37+.63*f)*(.84+.16*c)
   tint.push(light*.93,light*.96,light)
   if(i){
    const n=i*sides+j,k=i*sides+(j+1)%sides
    idx.push(n-sides,k-sides,n,k-sides,k,n)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

// A small fan of five yearling shoots. Store the needles once, then
// instance the fan on the last quarter of each bough. Local +X is out.
export function spruceFan(){
 const pos=[],tint=[],index=[]
 const v=(x,y,z)=>new T.Vector3(x,y,z)
 const pine=new T.Color(0x153b2c),tip=new T.Color(0x79966c),snow=new T.Color(0xe4f3ff)
 function vertex(p,c){pos.push(p.x,p.y,p.z);tint.push(c.r,c.g,c.b)}
 function lance(root,end,width,c1,c2){
  const j=pos.length/3
  vertex(root.clone().sub(width),c1)
  vertex(root.clone().add(width),c1)
  vertex(end,c2)
  index.push(j,j+1,j+2)
 }
 let seed=227
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let k=-2;k<=2;k++){
  const a=k*.42,l=1-.26*Math.abs(k)
  const branch=f=>v((k===0?0:.49-.15*Math.abs(k))+cos(a)*f*l,
   .13*f*f-.085*sin(PI*f)-.042*Math.abs(k)*f,sin(a)*f*l)
  for(let j=0;j<8;j++){
   const b=branch(j/8),e=branch((j+1)/8)
   lance(b,e,v(0,.021-j*.002,0),pine,pine)
   lance(e,b,v(0,0,.021-j*.002),pine,pine)
  }
  const count=Math.round(l*96)
  for(let j=0;j<count;j++){
   const f=(j+random())/count,phi=j*2.4+random()*.43
   const inner=branch(f),dy=cos(phi),dz=sin(phi)
   const d=v(.58+.69*f,dy-.18+.6*f,dz).applyAxisAngle(v(0,1,0),-a)
   const w=v(0,-dz,dy).applyAxisAngle(v(0,1,0),-a)
   const b=inner.clone().addScaledVector(d,.013)
   const e=inner.clone().addScaledVector(d,(.09+.073*random())*(1-.48*f))
   const frosted=dy>.38&&random()<.79
   const base=frosted?new T.Color(0x688193):pine
   const end=(frosted?snow:tip).clone().multiplyScalar(.45+.64*random())
   lance(b,e,w.multiplyScalar(frosted?.022:.012),base,end)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 g.setIndex(index);g.computeVertexNormals()
 return g
}

// Fluted wood tapers back into the trunk. The entrance is left open.
export function buttress(){
 const g=new T.CylinderGeometry(.29,1,1,30,18,true)
 const p=g.attributes.position,uv=g.attributes.uv
 for(let j=0;j<p.count;j++){
  const f=p.getY(j)+.5,a=Math.atan2(p.getZ(j),p.getX(j))
  const k=1+.11*sin(6*a+f*4)+.09*cos(13*a-f*3)
  const flare=2.18*(1-f)**3-.64*f
  p.setXYZ(j,p.getX(j)*k+.155*sin(7*f),f,p.getZ(j)*k+flare)
  uv.setXY(j,uv.getX(j)*1.75,f*2)
 }
 g.computeVertexNormals()
 return g
}
