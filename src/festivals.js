import {iceLake} from './iceLake.js'
import {sightseeing,circuits} from './circuit.js'
import {spectacle} from './spectacle.js'
import {regaliaKit} from './ornaments.js'
import {lanternTree,crystalCanopy,finial,swags,pendants} from './jewellery.js'
import {roses,flock,drift,wisps,lakeCandles,bellsInWind} from './seasons.js'
import {cloudSea,trainCrossing,alpineVillage,hillsideLights} from './passages.js'
import {snowLimb,spruceFan,buttress} from './needles.js'
import {glacierMaterials,cascade,tarn,grotto} from './glacier.js'
import * as T from 'three'
import {V,place,mesh,mat,basic,textures,beam,panel,box,rod,ball,rnd,sin,cos,abs,PI,max,min,canvasTex} from './world.js'
import {centerOf,line,surface,base} from './course.js'
const tau=PI*2
export function festivals(night){
 const water=glacierMaterials(),regalia=regaliaKit()
 const bark=mat(0xb08c72,{map:textures.bark,bumpMap:textures.bark,bumpScale:.29,side:T.DoubleSide})
 const evergreen=basic(0xffffff,{map:textures.branch,alphaTest:.44,side:T.DoubleSide})
 const limb=snowLimb(),snowcap=mat(0xf2f7ff,{side:T.DoubleSide,vertexColors:true,
  normalMap:textures.snowNormals,normalScale:new T.Vector2(.43,.43)})
 const fan=spruceFan(),fir=mat(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:.81})
 const velvet=new T.MeshPhysicalMaterial({color:0xc80619,emissive:0x450209,sheen:1,sheenColor:0xed4a4d,sheenRoughness:.55,roughness:.43,side:T.DoubleSide})
 const velvetWeave=canvasTex(256,(c,n)=>{
  const g=c.createLinearGradient(0,0,n,0)
  for(const [t,color] of [[0,'#400e15'],[.05,'#ffbd79'],[.1,'#9c3d3b'],[.39,'#ef9597'],[.65,'#be4442'],[.88,'#ffc8b4'],[1,'#650e19']])g.addColorStop(t,color)
  c.fillStyle=g;c.fillRect(0,0,n,n)
  c.fillStyle='#54112233'
  for(let j=0;j<n;j+=3)c.fillRect(0,j,n,1)
 })
 velvet.map=velvetWeave;velvet.bumpMap=velvetWeave;velvet.bumpScale=.021
 const twig=new T.PlaneGeometry(1,1,9,3).translate(.48,0,0)
 const pts=twig.attributes.position
 for(let j=0;j<pts.count;j++){
  const u=pts.getX(j)
  pts.setY(j,pts.getY(j)-.26*sin(u*PI)+.077*sin(u*11))
  pts.setZ(j,.13*sin(5*u)*pts.getY(j))
 }
 evergreen.onBeforeCompile=s=>{
  s.uniforms.dark=night
  s.vertexShader='varying vec3 twigView;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   twigView=mvPosition.xyz;
  `)
  s.fragmentShader='varying vec3 twigView;uniform float dark;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec3 n=normalize(cross(dFdx(twigView),dFdy(twigView)));
   float face=abs(dot(n,normalize(twigView)));
   diffuseColor.a*=smoothstep(.02,.32,face);
   diffuseColor.rgb*=mix(vec3(1.,.97,.96),vec3(.119,.173,.289),dark);
  `)
 }
 const brass=mat(0xffba43,{roughness:.28,metalness:.52,emissive:0x482004})
 const red=mat(0xc10e20,{roughness:.32,emissive:0x350108,side:T.DoubleSide})
 const timber=mat(0x683525),snow=mat(0xf2f7ff),amber=basic(0xffd383),white=basic(0xfff7de)
 const glass=water.frozen,pearl=water.polished,rock=water.crag
 const lantern=mat(0xa30a09,{emissive:0x8c1102,roughness:.71}),spike=new T.ConeGeometry(1,1,6),jewel=new T.OctahedronGeometry(),stone=new T.DodecahedronGeometry()
 const bloom=new T.BufferGeometry(),petalVerts=[],petalColors=[],petalIndex=[]
 // Tilt and curl fourteen overlapping petals outward from the bud.
 for(let j=0;j<14;j++){
  const r=.16+.064*j
  for(let row=0;row<3;row++)for(let u=-3;u<=3;u++){
   const a=j*2.4+u*.32,w=1-u*u*.063,b=petalVerts.length/3
   const q=r*(.39+row*.34)*(.64+.36*w)
   petalVerts.push(q*sin(a),.04+row*(.28+.12*w)+.27*(1-r)-.08*r*row*row+.04*sin(3*a),q*cos(a))
   petalColors.push(.29+row*.47,.31+row*.73,.47+row*.71)
   if(row&&u> -3)petalIndex.push(b-8,b-7,b,b-8,b,b-1)
  }
 }
 bloom.setIndex(petalIndex);bloom.setAttribute('position',new T.Float32BufferAttribute(petalVerts,3))
 bloom.setAttribute('color',new T.Float32BufferAttribute(petalColors,3));bloom.computeVertexNormals()
 const rose=mat(0xe71529,{side:T.DoubleSide,vertexColors:true,roughness:.66,emissive:0x240002})
 const bell=new T.LatheGeometry([[.03,.63],[.26,.56],[.34,.35],[.38,-.09],[.54,-.31],[.54,-.37],[.47,-.38],[.31,-.12]].map(p=>new T.Vector2(...p)),16)
 brass.side=T.DoubleSide
 function ribbon(parent,curve,width,m,n=175){
  const pos=[],idx=[],uv=[]
  for(let j=0;j<=n;j++){
   const p=curve(j/n),dir=curve(min(1,(j+1)/n)).sub(curve(max(0,(j-1)/n))).normalize()
   const normal=V(-dir.z,0,dir.x).normalize()
   const cross=normal.clone().cross(dir).normalize()
   if(m!==velvet){
    const twist=.82*sin(j*.157+.42)+.59*sin(j*.314)+.28*cos(j*.43)
    normal.applyAxisAngle(dir,twist);cross.applyAxisAngle(dir,twist)
   }
   for(let k=0;k<9;k++){
    const q=pos.length/3,f=k/8
    const offset=width*(f-.5),fold=width*(.071*sin(f*PI*3+j*.048)+.031*cos(f*PI*5))
    const v=p.clone().addScaledVector(cross,offset).addScaledVector(normal,fold)
    pos.push(...v.toArray());uv.push(f,j/n*16)
    if(j&&k)idx.push(q-10,q-1,q,q-10,q,q-9)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals()
  mesh(g,m,parent).castShadow=true
 }
 return function build(parent,i,bulb){
  const d=centerOf(i),z=-d,y=base(d)
  const x=[0,15,-14,14,-14,0,-36,0,0,14,-67][i]
  const color=[0xffb44b,0xffde82,0xff9e2c,0xbfe9ff,0xff3931,0xff5012,0xffb42c,0xffce65,0xffde85,0x8afaea,0xffba45][i]
  const updates=[]
  const star=(p,r)=>finial(p,r,bulb,i===9)
  function chime(p,r){
   place(bell,brass,...p.toArray(),r,r,r)
   place(ball,brass,p.x,p.y-.39*r,p.z,r*.125,r*.125,r*.125)
   bulb(p.x,p.y-.43*r,p.z,r*1.8,color)
  }
  function lanternAt(p,r){
   place(ball,lantern,...p.toArray(),r,r*1.12,r)
   for(let j=-3;j<=3;j++){
    const a=r*Math.sqrt(1-(j*.23)**2)
    place(rod,red,p.x,p.y+j*r*.254,p.z,a,.043*r,a)
   }
   for(const s of [-1,1])place(rod,brass,p.x,p.y+s*r,p.z,r*.6,.24*r,r*.6)
   place(rod,red,p.x,p.y-1.6*r,p.z,r*.13,r,r*.13)
   bulb(p.x,p.y,p.z+r,r*5.6,0xff771a)
  }
  function crown(h,r,b,sign=1){
   const foot=y+b
   const polar=(a,q,v)=>V(x+sin(a)*q,foot+sign*v,z+cos(a)*q)
   const shape=[.67,1.04,.75,0,.9,0,1.09,.63,0,.93][i]
   const radius=t=>r*(.036+.964*Math.pow(max(0,1-t),shape))*(1+.052*cos(15*PI*t)+.032*sin(39*t))
   if(i!==9){
    place(rod,bark,x,foot+sign*(h*.46-2),z,r*.053,h*.93+4,r*.053)
    const tiers=[19,16,22,0,28,0,17,23][i]
    const shoots=new T.InstancedMesh(fan,fir,tiers*36*2)
    const shoot=new T.Object3D()
    shoots.count=0
    shoots.receiveShadow=true
    parent.add(shoots)
    updates.push(u=>{shoots.visible=abs(u)<118})
    for(let k=0;k<tiers;k++){
     const t=k/tiers,n=i===4?36:i===6?22:31
     for(let j=0;j<n;j++){
      const a=(j+rnd()*.74)*tau/n+k*.73,l=radius(t)*(.79+.34*rnd())
      const v=h*(t+rnd()*(i===4?.033:.016))
      const p=polar(a,0,v)
      const slope=[-.183,-.31,-.23,0,-.143,0,-.225,-.14][i]
      const tilt=sign*(slope+.25*t+.128*(rnd()-.5)),rot=[0,a-PI/2,tilt,'YZX']
      const shade=(.57+.56*rnd())*(.79+.28*t-.2*sin(a))
      const tint=new T.Color(.76,.94,.97).multiplyScalar(shade)
      if(i===4)tint.lerp(new T.Color(.45,.016,.032),.32+.2*sin(j*2.43))
      for(const roll of [-.74,.49])place(twig,evergreen,...p.toArray(),l*.953,l*(.25+.14*rnd()),l*.51,[roll,rot[1],tilt,'YZX'],tint)
      const end=polar(a,l*.88,v+l*sin(tilt)*sign)
      for(let side=-1;side<=1;side+=2){
       const len=min(5.85,l*(.25+.054*cos(4*j+k)))
       shoot.position.copy(end).lerp(p,(side===1?.10:.17))
       shoot.rotation.set(.53*side+.28*sin(j*2.4),rot[1]+side*.32,
        tilt-.068+.21*sin(k+3.5*j+side),'YZX')
       shoot.scale.setScalar(len)
       shoot.updateMatrix()
       shoots.setMatrixAt(shoots.count++,shoot.matrix)
      }
      if((i===1||i===2||i===6||j%2===0)&&k<tiers-2){
       beam(p,end,l*.014,bark)
       place(limb,snowcap,...p.toArray(),l*.95,l*(i===1?.8:i===6?.34:.52),l*(i===6?.38:.66),rot)
      }
      for(let m=0;m<4;m++){
       const start=p.clone().lerp(end,.36+m*.16)
       const side=m%2?1:-1,len=l*(.24+.136*rnd())
       place(twig,evergreen,...start.toArray(),len,len*.49,len*.46,[side*.32,rot[1]+side*.94,tilt-sign*.07,'YZX'],tint)
       if(((i===1||i===2||i===6)&&j%3===0)||(i===0&&(k+j+m)%4===1))
        place(limb,snowcap,...start.toArray(),len*.87,len*.69,len*.91,[0,rot[1]+side*.94,tilt-sign*.09,'YZX'])
      }
      if(i===4){
       for(let g=0;g<3;g++){
        const size=.44+.56*rnd()
        place(bloom,rose,end.x+rnd()-.5,end.y+rnd()-.45,end.z+rnd()-.5,size,size,size,[1.21,a,.4*rnd(),'YXZ'],new T.Color(1,.56+.41*cos(j*2.4),.7+.36*sin(k*.7)))
       }
      }
      if(i===4&&j%3===0){
       place(limb,snowcap,...p.toArray(),l*1.02,l*.47,l*.71,rot)
       place(ball,snow,end.x,end.y+.52,end.z,.68,.19,.49,a)
      }
      if(i===7&&j%2===0){
       const length=.73+2.6*rnd()
       place(jewel,pearl,end.x,end.y-length*.48,end.z,.082,length*.58,.082)
      }
      if(i!==4&&j%2===0)bulb(...end.toArray(),1.6+rnd()*.79,color)
     }
    }
   }
   if([0,1,2].includes(i))regalia(i,polar,radius,h,bulb,(...args)=>ribbon(parent,...args))
   if(i===2){
    for(let phase=0;phase<2;phase++){
     const band=t=>polar(phase*PI+t*tau*.79+sin(t*12)*.3,(1.12+.081*sin(t*31))*radius(t),t*h+.97*sin(t*15))
     ribbon(parent,band,2.48,velvet)
     // Follow the folded selvedges rather than offsetting the whole ribbon in Y.
     for(const side of [-1,1]){
      const edge=t=>{
       const tangent=band(min(1,t+.003)).sub(band(max(0,t-.003))).normalize()
       const out=V(-tangent.z,0,tangent.x).normalize()
       const f=side>0?1:0
       return band(t).addScaledVector(out.clone().cross(tangent),side*1.24).addScaledVector(out,2.48*(.071*sin(f*PI*3+t*8.4)+.031*cos(f*PI*5)))
      }
      for(let j=0;j<175;j++)beam(edge(j/175),edge((j+1)/175),.039,brass)
     }
    }
    for(const k of [-1,1]){
     ribbon(parent,t=>V(x+k*6.2*sin(PI*t),foot+h+1.19+sin(PI*t)*1.5+sin(t*tau)*1.53,z+1.5+cos(t*tau)),2.67,velvet,82)
     ribbon(parent,t=>V(x+k*3.4*t,foot+h+.46-t*6.2,z+1.64+2.3*t),1.3,velvet,28)
    }
    place(ball,velvet,x,foot+h+1,z+2,1.65,1.74,1.56)
    for(let k=0;k<5;k++){
     const t=.115+.169*k
     for(let m=0;m<6;m++){
      const a=m*PI/3+.54*k
      const p=polar(a,radius(t)*1.06,h*t)
      const size=1.92-t*.69
      beam(p,p.clone().add(V(0,size*1.44,0)),.047,brass)
      chime(p,size)
      place(rod,brass,p.x,p.y-.31*size,p.z,.562*size,.08*size,.562*size)
     }
    }
   }
   if(i===9){
    for(let j=0;j<1120;j++){
     const ring=n=>polar(n/1120*5.5*tau,r*(1-n/1164),n*h/1120)
     const p=ring(j)
     beam(p,ring(j+1),.097,pearl)
     if(j%2===0){
      const len=1.4+1.56*(1+sin(j*.056))+.88*rnd()
      place(rod,pearl,p.x,p.y-len*.5,p.z,.105,len,.105)
      place(rod,brass,p.x,p.y-.14,p.z,.121,.14,.121)
      place(jewel,pearl,p.x,p.y-len-.21,p.z,.104,.27,.104)
      bulb(p.x,p.y-len,p.z,1.48,j%10?0x88ffc7:0xdeecff)
     }
     if(j%46===0)beam(p,polar(0,0,h+1.34),.014,pearl)
     if(j%4===0)bulb(...p.toArray(),2.6,0xa1efff)
    }
   }else{
    if([1,6,7].includes(i))swags(polar,radius,h,bulb,i)
    // Individual spans drape between branch tips. No uniform luminous tube.
    const strings=i===0?9:i===4?3:i===2?7:4
    for(let j=0;j<strings;j++){
     const t=.047+.91*j/strings,n=10-Math.floor(t*5)
     const at=a=>polar(a,radius(t)*(.898+.039*cos(a*n+j)),h*t+(1.36)*(cos(a*n+j)-.5)*(1-.62*t)+.63*sin(a*3+j))
     const count=Math.floor(64+123*(1-t))
     for(let k=0;k<count;k++){
      const a=k*tau/count,p=at(a)
      if(i===2&&k%23===0)chime(p,1.47-.44*t)
      else if(i!==4&&k%9===0){
       const radius=.16+rnd()*.22
       place(ball,k%2?brass:red,...p.toArray(),radius,radius,radius)
      }
      if(j%2===0)beam(p,at(a+tau/count),.017,brass)
      bulb(...p.toArray(),(i===4?1.51:1.2)+rnd()*.94,i===4?0xffb573:0xffbc56,-2-t)
     }
    }
    for(let j=0;j<(i===4?760:i===1?1200:2350);j++){
     const t=rnd(),a=rnd()*tau
     bulb(...polar(a,radius(t)*(.7+rnd()*.32),t*h).toArray(),.81+1.1*rnd(),j%5?color:0xffebb4,-2-t)
    }
   }
   if(i!==2)star(polar(0,0,h+1.5),i===7?2.24:i===0?4.2:2.85)
  }
  // Clear span through the base of the giant, with radial buttresses.
  if(i===0){
   const body=mesh(new T.CylinderGeometry(6.4,13.3,52,72,52,true),bark,parent)
   const g=body.geometry,ids=[],p=g.attributes.position
   for(let l=0;l<p.count;l++){
    const a=Math.atan2(p.getZ(l),p.getX(l)),v=p.getY(l)
    const k=1+.026*sin(13*a+v*.072)+.018*sin(29*a+.091*v)
    p.setXYZ(l,p.getX(l)*k,v,p.getZ(l)*k)
    g.attributes.uv.setXY(l,g.attributes.uv.getX(l)*6,g.attributes.uv.getY(l)*3)
   }
   g.computeVertexNormals()
   for(let j=0;j<g.index.count;j+=3){
    const a=g.index.array[j],h=p.getY(a)+22
    if(h<8||h<15&&abs(p.getX(a))<Math.sqrt(49-(h-8)**2)) {
     if(abs(p.getX(a))<7.5)continue
    }
    ids.push(...g.index.array.slice(j,j+3))
   }
   g.setIndex(ids);body.position.set(x,y+22,z);body.castShadow=true
   crown(48,26,19)
   const root=buttress()
   const rootSnow=mat(0xe6edfa,{normalMap:textures.snowNormals,roughness:.87})
   for(let j=0;j<29;j++){
    const a=j*tau/29+.039*sin(8*j)
    if(abs(sin(a))<.56)continue
    const w=1.84+.57*sin(4*j),depth=2.31+.47*cos(3*j)
    const r=12.09+.32*cos(5*j)
    place(root,bark,r*sin(a),y-2,z+r*cos(a),w,22+4*sin(j),depth,a)
    const edge=r+depth*1.61
    place(ball,rootSnow,edge*sin(a),surface(edge*sin(a),z+edge*cos(a))-.18,z+edge*cos(a),w+.61,.87+.33*sin(j),depth+.86,a)
   }
   for(let j=0;j<560;j++){
    const at=k=>V((13.89-k*.006)*sin(k*.0314),y+4+k*.052,-d+(13.89-k*.006)*cos(k*.0314))
    const p=at(j)
    if(p.y<y+16&&abs(p.x)<8.2)continue
    beam(p,at(j+1),.23,timber)
    const yaw=j*.0314
    const x=p.x+1.1*sin(yaw),z=p.z+1.1*cos(yaw)
    place(box,timber,x,p.y,z,.59,.19,2.71,yaw)
    if(j%5===0)beam(V(x+sin(yaw),p.y,z+cos(yaw)),p.clone().add(V(-sin(yaw)*2,-4,-cos(yaw)*2)),.16,timber)
    const rail=V(0,1.36,0)
    beam(p.clone().add(rail),at(j+1).add(rail),.085,timber)
    if(j%3===0){
     beam(p,p.clone().add(rail),.078,timber)
     bulb(p.x,p.y+1.49,p.z,1.39,0xffb44a)
    }
   }
   for(let q=-12;q<=12;q+=6){
    const arch=a=>V(7.66*cos(a),base(d-q)+5.7+7.5*sin(a),z+q)
    for(let j=0;j<48;j++){
     const p=arch(j*PI/48)
     beam(p,arch((j+1)*PI/48),.33,brass);bulb(p.x,p.y,p.z+.35,1.94,0xffac37)
    }
    for(let k of [-1,1]){
     beam(arch(k>0?0:PI),V(k*7.66,base(d-q)-1,z+q),.42,timber)
     lanternAt(V(k*6.98,base(d-q)+3.7,z+q),.6)
    }
   }
  }
  if(i===1){
   place(stone,rock,x,y-21,z,17,25,15)
   for(let j=0;j<47;j++){
    const a=j*2.4,off=9+2.4*sin(j*7.45),h=7+3.1*cos(a*3.73)
    const px=x+sin(a)*off,pz=z+cos(a)*off
    place(stone,rock,px,y-1.4-h,pz,2.82,h+2.33,3.2,[.1,a,.166*cos(a)])
    place(ball,snow,px,y+.91,pz,2.7,.84,3.2,a)
   }
   place(ball,snow,x,y+1,z,11,2.9,10);crown(32,13,3)
   cloudSea(parent,d,updates)
   flock(parent,d,updates)
  }
  if(i===2){
   const bells=[]
   trainCrossing(parent,d,updates,bulb,rock,snow)
   crown(37,13,2)
   for(let j=sightseeing?0:-1;j<=(sightseeing?0:1);j++){
    const q=d+j*24,h=base(q),cx=sightseeing?-14:line(q)
    for(let k of [-1,1])place(rod,bark,cx+k*8,h+5,-q,.26,11,.26)
    ribbon(parent,t=>V(cx+16*t-8,h+10-2.8*sin(t*PI),-q),.82,red,32)
    for(let a=-2;a<=2;a++)bells.push(V(cx+3*a,h+10-2.8*cos(3*a*PI/16),-q))
   }
   bellsInWind(parent,bells,updates,brass,bell)
  }
  if(i===3){
   crystalCanopy(x,y+3,z,bulb)
   cascade(parent,d,water,updates)
   wisps(parent,[13,16,19].map(q=>V(sightseeing?45:11,base(d-q)+.8,z+q)),'spray',updates)
  }
  if(i===4){
   crown(32,13,2)
   for(let j=0;j<1840;j++){
    let q=d+rnd()*140-80,k=j%2?1:-1,a=line(q)+k*(6.4+21*rnd()**2+1.82*sin(q*.16)**2)
    if(sightseeing){
     const f=j*2.399963,r=j%3===0?14+3*rnd():25+14*rnd()**2
     q=d+r*cos(f);a=x+r*sin(f)
    }
    const r=.14+rnd()**2*.52
    if(sightseeing&&abs(Math.hypot(a-x,d-q)-circuits[i].r)<3)continue
    const h=surface(a,-q)
    place(stone,snow,a,h-.073,-q,r*1.44,r*.6,r*1.32)
    const petals=new T.Color(1,.63+.52*sin(j*3.6),.95+.63*sin(j*1.4))
    place(bloom,rose,a,h+.14*r,-q,r*1.22,r*1.32,r*1.22,[.52,j*2.399,-k*.37],petals)
    if(j%3===0)place(stone,snow,a,h+.71*r,-q,r*.67,r*.14,r*.5,j)
   }
   roses(parent,d,updates)
  }
  if(i===5){
   const chimneys=[]
   alpineVillage(parent,d,bulb,snow,timber,chimneys)
   wisps(parent,chimneys,'smoke',updates)
   lanternTree(d,bulb)
   for(let j of sightseeing?[]:[-8,3,4]){
    const q=d+j*14,cx=line(q),h=base(q)
    for(let k of [-1,1]){
     place(rod,timber,cx+k*8,h+4,-q,.16,9,.16)
    }
    const at=a=>V(cx+a,h+6.45+.032*a*a,-q)
    for(let a=-8;a<8;a++){beam(at(a),at(a+1),.035,timber);if(a%2===0)lanternAt(at(a),.42)}
   }
  }
  if(i===6){
   crown(37,12,-1)
   place(ball,snow,x,y-4,z,10.6,2,10.6)
   lakeCandles(parent,d,updates)
   tarn(parent,d,y,updates,bulb,snow,timber,rock)
  }
  if(i===7){
   pendants(x,y+38,z,bulb)
   crown(31,15.2,38,-1)
   grotto(parent,d,water)
  }
  if(i===8&&sightseeing)iceLake(parent,d,water.cracks,bulb,updates)
  if(i===8&&!sightseeing){
   const ice=water.floor
   const sheet=new T.PlaneGeometry(54,200,32,200),p=sheet.attributes.position
   for(let j=0;j<p.count;j++){
    const q=d-30+p.getY(j)
    p.setXYZ(j,p.getX(j)+line(q),base(q),-q)
   }
   sheet.computeVertexNormals();mesh(sheet,ice,parent)
   const deep=mesh(sheet,mat(0x082f47,{side:T.DoubleSide}),parent);deep.position.y=-8
   // Render frost over the submerged lights and branches.
   parent.children[parent.children.length-2].renderOrder=3
   const submerged=basic(0x79b9a9,{map:textures.branch,alphaTest:.43,side:T.DoubleSide})
   for(let j=0;j<2750;j++){
    const t=rnd(),a=t*42,b=(1-t)*11,q=d-49+t*65
    const xx=sin(a)*b*(.45+.57*rnd()),h=base(q)-3.52+cos(a)*1.04
    bulb(xx,h,-q,j%3?.87:1.59,color)
    if(j%3===0){
     const rot=j%2?-.53:PI+.53
     place(twig,submerged,0,base(q)-3.24,-q,(12.1-11.3*t)*(.76+.4*rnd()),3.45,1,[1.51,rot+.42*(rnd()-.5),0,'YXZ'],new T.Color(.48,.68,.54).multiplyScalar(.52+.65*rnd()))
     if(j%2)bulb((j%4===1?1:-1)*b*(.66+rnd()*.4),base(q)-2.47,-q,.99,0xffb949)
    }
   }
   for(let j=0;j<7;j++){
    for(let n=0;n<=74;n++){
     const v=n/74,h=j*8+4,t=h/65,b=(1-t)*11.2
     const q=d-49+h-3.2*sin(v*PI),a=(2*v-1)*b
     const level=base(q)-1.74-.24*cos(2*PI*v)
     place(ball,n%4?brass:red,a,level,-q,.106,.108,.106)
     if(n%3===0)bulb(a,level,-q,.91,0xffbd53)
     if(n%15===7)place(ball,brass,a,level+.15,-q,.31,.31,.31)
    }
   }
   const starPos=V(0,base(d+18)-1.55,z-18)
   for(let j=0;j<12;j++){
    const a=j*PI/6,l=j%2?1.8:4
    beam(starPos,starPos.clone().add(V(l*sin(a),-l*cos(a)*.16,-l*cos(a))),.073,white)
   }
   bulb(...starPos.toArray(),11,color)
   for(let j=0;j<152;j++){
    let q=d-85+rnd()*135,a=(rnd()-.5)*33
    for(let l=0;l<5;l++){
     const b=a+rnd()*1.98-.99
     beam(V(a,base(q)-.028,-q),V(b,base(q+1)-.03,-q-1),.012,pearl);q++;a=b
    }
   }
  }
  if(i===9){
   place(stone,rock,x,y-8,z,16.1,10,15.3)
   place(ball,snow,x,y+1.45,z,14.4,1.8,13.8)
   crown(37,16,4)
   // Anchor the wind chimes to a fan of silver stays over the fjord.
   for(let j=0;j<9;j++){
    const a=j*tau/9
    beam(V(x,y+42,z),V(x+17*sin(a),y+3,z+17*cos(a)),.026,pearl)
   }
   const bay=mesh(new T.PlaneGeometry(105,134),mat(0x174258,{normalMap:textures.snowNormals,roughness:.22,metalness:.53}),parent)
   bay.rotation.x=-PI/2;bay.position.set(63,y-11,z+12)
   for(let j=0;j<81;j++){
    const a=j*2.44,r=15+6*sin(j*3.1)
    const xx=x+r*sin(a),zz=z+r*cos(a)
    if(xx<6)continue
    place(stone,rock,xx,y-11,zz,3.4,1.4,2.7,a)
    place(ball,snow,xx,y-10.1,zz,3,.79,2.51,a)
   }
   const pipes=[]
   for(let j=0;j<16;j++){
    const q=d-82+j*8,a=sightseeing?-39:line(q)+(j%2?1:-1)*7.8,b=base(q)
    place(rod,timber,a,b+2,-q,.13,5,.13)
    beam(V(a,b+4.41,-q-1),V(a,b+4.41,-q+1),.067,timber)
    for(let k=-2;k<=2;k++){
     const l=1.8+.5*cos(k*1.7+j)
     if(k)pipes.push({x:a,y:b+4.4,z:-q+k*.37,length:l})
     bulb(a,b+4.5,-q+k*.37,1.8,color)
    }
   }
   bellsInWind(parent,pipes,updates,pearl)
  }
  if(i===10){
   hillsideLights(parent,d,updates,bulb,star,snow,timber,red)
  }
  if(i!==8||!sightseeing){
   spectacle(parent,i,x,d,updates)
   drift(parent,i,d,updates)
  }
  return (u,t)=>{for(const fn of updates)fn(u,t)}
 }
}

