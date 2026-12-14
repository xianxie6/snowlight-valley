import * as T from 'three'
import {fadeForeground,V,mat,basic,place,beam,rod,box,ball,textures,PI,sin,cos} from './world.js'
import {line,surface,width,span,base,bridges} from './course.js'

// Use the same longitudinal samples as the snow. The height of a post always
// includes the camber of its own side of the piste.
export function trailside(){
 const pine=mat(0x855139,{map:textures.chalet,bumpMap:textures.chalet,bumpScale:.14})
 const oak=mat(0x4a2a25,{map:textures.bark})
 const steel=mat(0x32282b,{metalness:.32,roughness:.37})
 const enamel=mat(0xb52417,{roughness:.55})
 const snow=mat(0xedf6ff,{normalMap:textures.snowNormals})
 const glass=basic(new T.Color(3.7,1.52,.42))
 const boulder=new T.DodecahedronGeometry(1,1)
 const shale=mat(0x726f70,{map:textures.alpine,normalMap:textures.alpineNormals})
 const floe=mat(0x96cee0,{roughness:.32,metalness:.19,normalMap:textures.snowNormals})
 const cable=mat(0x564131)
 for(const m of [steel,pine,oak,enamel,glass,snow,cable])fadeForeground(m)
 function lamp(p,size,bulb){
  const {x,y,z}=p,r=size
  place(rod,steel,x,y+.09*r,z,.21*r,.18*r,.21*r)
  place(rod,glass,x,y+.46*r,z,.151*r,.56*r,.151*r)
  for(let k=0;k<4;k++)place(rod,steel,x+.152*r*sin(k*PI/2),y+.46*r,z+.152*r*cos(k*PI/2),.019*r,.56*r,.019*r)
  place(rod,steel,x,y+.78*r,z,.26*r,.12*r,.26*r)
  place(ball,snow,x,y+.85*r,z,.24*r,.12*r,.24*r)
  bulb(x,y+.52*r,z,4.2*r,0xff962e)
 }
 return (i,bulb)=>{
  const start=i*span
  const edge=(t,k,r)=>{
   const d=start+t,x=line(d)+k*r
   return V(x,surface(x,-d),-d)
  }
  if(i===0||i===6){
   const lake=i===6,[from,to]=bridges[i],length=to-from
   for(const k of [-1,1]){
    const at=(t,h=0)=>edge(t,k,5.57).add(V(0,h,0))
    for(let j=0;j<=length;j++){
     const t=from+j,p=at(t)
     if(k===1&&j%2===0)beam(at(t,-1.68),edge(t,-1,5.57).add(V(0,-1.68,0)),.22,oak)
     if(j%6===0&&j+6<=length){
      beam(at(t,-4),at(t+6,-.46),.134,pine)
      beam(at(t,-.46),at(t+6,-4),.134,pine)
     }
     if(j%3===0){
      beam(at(t,-.89),at(t,1.08),.152,oak)
      place(rod,steel,p.x,p.y+.92,p.z,.159,.103,.159)
      if(j%9===0)lamp(at(t,1.09),.87,bulb)
      else place(ball,snow,p.x,p.y+1.09,p.z,.19,.089,.19)
      if(j%6===0)beam(at(t,-.4),at(t,lake?-26:-13),.29,oak)
     }
     if(j===length)break
     beam(at(t,-.32),at(t+1,-.32),.35,oak)
     beam(at(t,.92),at(t+1,.92),.093,pine)
     beam(at(t,1),at(t+1,1),.061,snow)
     if(!lake)beam(at(t,.35),at(t+1,.35),.071,pine)
     if(j%3===0){
      if(lake)for(const dir of [0,1])beam(at(t,.14+.7*dir),at(t+3,.84-.7*dir),.048,oak)
      for(let l=0;l<10;l++){
       const lightPos=u=>at(t+u*3,.87-(lake?.22:.45)*sin(PI*u))
       const a=lightPos(l/10)
       beam(a,lightPos((l+1)/10),.014,cable)
       if(l%2===0)bulb(a.x,a.y-.02,a.z,lake?1.05:.62,0xffac36)
      }
     }
     // Weathered timber exposed outside the packed snow cap.
     const sill=at(t,-.13)
     place(box,pine,sill.x,sill.y,sill.z,.78,.27,1.14)
    }
   }
   if(!lake)for(let j=0;j<48;j++){
    const q=start+57+j
    place(box,floe,line(q),base(q)-8.5,-q,35,.4,1.14)
   }
  }
  if([1,3,4,7,8,9].includes(i)){
   for(let j=0;j<206;j++){
    const t=18+(j*31.73)%165,k=j%2?1:-1
    const r=.22+Math.pow(.5+.5*cos(j*47.33),2)*(i===3?1.77:i===7?1.04:.77)
    if(i===3&&k<0&&j%3!==1||i===9&&k>0||i===4&&j%4!==0)continue
    const off=i===8?14+3*sin(.09*t)+1.9*cos(j):Math.max(6.45,width(start+t))+.71+4.8*(.5+.5*cos(j*3.24))
    const {x,y,z}=edge(t,k,off)
    const rock=i===7||i===8?floe:shale
    const height=i===7?1.7*r:.61*r
    place(boulder,rock,x,y-.04,z,r*1.32,height,r,j)
    place(boulder,snow,x,y+height*.68,z,r*1.24,height*.48,r,[.21*sin(j*2.8),j,.19*cos(j)])
   }
  }
  if(i===2||i===5||i===10){
   const village=i===5
   for(const k of [-1,1]){
    const range=(a,b)=>{
     for(let t=a;t<=b;t+=4){
      const p=edge(t,k,village?6.55:7.26)
      beam(p.clone().add(V(0,-.53,0)),p.clone().add(V(0,1.14,0)),.124,village?enamel:pine)
      if(village&&t%12===0)lamp(p.clone().add(V(0,1.14,0)),1,bulb)
      else place(ball,snow,p.x,p.y+1.16,p.z,.16,.09,.16)
      if(t===b)break
      for(const h of [.49,.94]){
       for(let n=0;n<2;n++){
        const q=v=>edge(t+2*v,k,village?6.55:7.26).add(V(0,h,0))
        beam(q(n),q(n+1),.081,pine)
        if(h>.8)beam(q(n).add(V(0,.073,0)),q(n+1).add(V(0,.073,0)),.045,snow)
       }
      }
     }
    }
    if(village){range(24,100);range(160,184)}
    if(i===2&&k===1)range(32,156)
    if(i===10&&k===-1)range(36,176)
   }
  }
 }
}
