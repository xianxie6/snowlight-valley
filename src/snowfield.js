import {shorePines} from './iceLake.js'
import {sightseeing,circuits} from './circuit.js'
import {trailside} from './trailside.js'
import {snowMaterial,shadowAtlas} from './powder.js'
import * as T from 'three'
import {V,place,mesh,mat,basic,textures,canvasTex,panel,beam,rod,ball,rnd,cos,sin,abs,PI} from './world.js'
import {nodes,centerOf,span,mark,line,base,hillside,surface,ease,width,bedHeight,bridges} from './course.js'

export function snowfields(night){
 const verge=trailside()
 const {atlas:shade,shadow}=shadowAtlas(),snow=snowMaterial(shade,night)
 const bank=sightseeing?snowMaterial(shade,night,centerOf(8)-circuits[8].z):null
 const frost=mat(0xf3f7ff,{roughness:.89})
 const bark=mat(0xa38165,{map:textures.bark}),post=mat(0x773a25)
 const fir=basic(0xffffff,{map:textures.firs,alphaTest:.64,alphaToCoverage:true,side:T.DoubleSide})
 const branch=basic(0xffffff,{map:textures.branch,alphaTest:.55,side:T.DoubleSide})
 for(const leaves of [fir,branch]){
  leaves.onBeforeCompile=s=>{
   s.uniforms.blueHour=night
   s.fragmentShader='uniform float blueHour;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    diffuseColor.rgb*=mix(vec3(1.06,1.,.98),vec3(.126,.189,.33),blueHour);
   `)
  }
 }
 const twig=panel.clone().translate(.48,0,0)
 const atlas=[0,1,2].map(k=>{
  const g=panel.clone().translate(0,.472,0),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,(k+.01+uv.getX(j)*.98)/3)
  return g
 })
 const forest=new T.Color()
 function pine(x,z,h,near){
  // Preserve sight lines on the inside of the turns and across the lap seam.
  if((!near||-z%200<110)&&Math.abs(x-line(-z))<19 || -z>2170&&Math.abs(x)<27)return
  const y=bedHeight(x,-z)-.48
  if(near||Math.abs(x)<47)shadow(x,-z,h)
  const g=atlas[Math.floor(rnd()*3)],a=rnd()*.7-.35,w=h*(.34+.12*rnd())
  const c=forest.clone().setRGB(.75,.82,.99).multiplyScalar(.48+rnd()*.52)
  place(g,fir,x,y,z,w,h,1,a,c)
  if(!near)return
  place(g,fir,x,y,z,w*.89,h,1,a+1.57,c)
  place(rod,bark,x,y+.39*h,z,h*.009,.75*h,h*.009)
  for(let j=0;j<62;j++){
   const t=j/62,len=h*(.202-.185*t)*(.8+.43*rnd())
   const tint=c.clone().multiplyScalar(.69+.49*t+.3*rnd())
   place(twig,branch,x,y+h*(.129+.873*t),z,len,len*.51,1,[j%2?.54:-.61,j*2.4,-.38+.36*t,'YZX'],tint)
  }
 }
 return (parent,i,bulb)=>{
  if(!sightseeing)verge(i,bulb)
  const center=centerOf(i),begin=center-mark,side=nodes[i][2]
  const lakeside=sightseeing&&i===8
  const xs=[],pos=[],idx=[],colors=[],uv=[],lane=[]
  if(sightseeing){
   for(let j=-105;j<=105;j++)xs.push(j*.89+Math.sign(j)*Math.max(0,abs(j)-92)**2*.55)
  }else for(let j=-90;j<=90;j++)xs.push(j*.44+Math.sign(j)*Math.max(0,abs(j)-61)**2*.204)
  for(let j=0;j<=250;j++){
   const d=begin+j*.8,z=-d,r=width(d)
   for(let a=0;a<xs.length;a++){
    const x=xs[a],off=abs(x-line(d)),n=pos.length/3
    const c=circuits[i]
    const ring=Math.hypot(x-c.x,d-center+c.z)-c.r
    pos.push(x,lakeside?surface(x,z):bedHeight(x,d),z);uv.push(x/6,z/6);lane.push(sightseeing?ring:x-line(d))
    const k=1-ease(((sightseeing?abs(ring):off)-r+1)/9)*(.2+.08*sin(x*.38+z*PI/25))-.23*ease((off-16)/45)
    colors.push(k*k,k*.92+.08,k*.81+.19)
    if(a&&j)idx.push(n-xs.length-1,n-xs.length,n,n-xs.length-1,n,n-1)
   }
  }
  // Append the independent, curved deck to the terrain draw call.
  if(!sightseeing&&bridges[i]){
   const [a,b]=bridges[i],cols=32
   // Bury both ends in the approach snow. A butt joint would reveal the
   // valley where the deck and hillside use different sample intervals.
   for(let j=0;j<=(b-a+5)*2;j++){
    const d=begin+a-2.5+j*.5
    const tuck=.32*ease(Math.max(begin+a-d,d-begin-b)/2.5)
    for(let k=0;k<=cols;k++){
     const off=(k/cols-.5)*11.29,x=line(d)+off,n=pos.length/3
     pos.push(x,surface(x,-d)+.013-tuck,-d)
     uv.push(x/6,-d/6);lane.push(off)
     const col=1-.19*ease((abs(off)-4.42)/1.22)
     colors.push(col,col,col)
     if(k&&j)idx.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1)
    }
   }
  }
  const g=new T.BufferGeometry();g.setIndex(idx)
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('lane',new T.Float32BufferAttribute(lane,1))
  g.computeVertexNormals();mesh(g,lakeside?bank:snow,parent).receiveShadow=true
  if(![7,8,9,10].includes(i))shadow([0,15,-14,14,-14,0,-36][i],center,i===0?66:34,1.9)
  for(let j=0;j<1840;j++){
   const d=begin+rnd()*span,x=(rnd()-.5)*305,off=x-line(d),u=d-center
   const c=circuits[i]
   if(sightseeing&&(Math.abs(x)<28||Math.hypot(x-c.x,u+c.z)<c.r+35))continue
   if(i===0&&abs(x)<24&&u<0)continue
   if(abs(off)<15||i===6&&abs(off)<21||i===0&&d<112&&d>47&&abs(off)<27||i===1&&abs(u)<96||i===8&&abs(u)<91&&abs(off)<34)continue
   if((!side||off*side>0)&&u> -98&&u<51&&abs(off)<(i===10?109:39))continue
   if(i===5&&abs(u)<69&&abs(off)<55)continue
   if(i===9&&off>0&&abs(u)<92&&off<69)continue
   if(i===7&&abs(u)<67&&abs(off)<30)continue
   if(i===6&&u> -104&&u<45&&off<33&&off>0)continue
   if(i===6&&Math.hypot((x+50)/54,(u+16)/61)<1.19)continue
   pine(x,-d,4+18*rnd()**1.6,false)
  }
  if(sightseeing){
   // Low lights along the inner snowbank trace the actual arc. Leave
   // the way through the three portals open, including the ski tips.
   const c=circuits[i],n=Math.round(c.r*1.1)
   if(lakeside)shorePines(center-c.z,shadow)
   const hue=[0xffb859,0xffe0ad,0xff9c49,0xa6f4ff,0xff8596,0xff6035,0xffb954,0xb1eeff,0xffd47b,0x88ffe2,0xffa64c][i]
   const wick=basic(new T.Color(hue).multiplyScalar(3))
   for(let j=0;j<n;j++){
    const a=j*PI*2/n
    const r=c.r-(i===6?1.44:2.85)
    const x=c.x+r*sin(a),z=-center+c.z+r*cos(a)
    if(c.passage&&abs(x)<8.2)continue
    const y=surface(x,z)
    const tall=i===0||i===2||i===5
    const height=tall?.97:.44
    place(rod,post,x,y+height*.38,z,.092,height*.93,.092)
    place(rod,wick,x,y+height,z,.157,.34,.157)
    place(rod,post,x,y+height+.19,z,.216,.06,.216)
    place(ball,frost,x,y+height+.22,z,.22,.095,.22)
    if(lakeside)bulb(x,y+height+.36,z,5.3,0xffbd54)
    else bulb(x,y+height,z+.13,2.2,hue)
    shadow(x,-z,1.23)
   }
   return
  }
  for(const k of [-1,1]){
   for(let j=1;j<span;j+=4+rnd()*7){
    const d=begin+j,u=d-center
    if(i===0&&j<112||i===1&&abs(u)<96||i===8&&abs(u)<91||i===5&&abs(u)<55)continue
    if((k===side||!side)&&u> -97&&u<41)continue
    if(i===4&&abs(u)<68||i===6&&abs(u)<96)continue
    pine(line(d)+k*(10+rnd()*4),-d,5+rnd()*13,true)
   }
   for(let j=0;j<span;j+=20){
    const d=begin+j,x=line(d)+k*7.4,y=surface(x,-d)
    if([0,1,5,6,10].includes(i))continue
    if(i===8&&abs(d-center)<89||i===6&&k<0&&abs(d-center)<80)continue
    if([1,4,5,7,9].includes(i)&&abs(d-center)<80)continue
    place(rod,post,x,y+.42,-d,.079,1.26,.079)
    place(rod,post,x,y+.89,-d,.113,.23,.113)
    shadow(x,d,1.11)
    place(rod,frost,x,y+1.06,-d,.094,.057,.094)
    bulb(x,y+.97,-d,1.04,0xffba56)
   }
  }
 }
}
