import {sightseeing,circuits} from './circuit.js'
import {wisps} from './seasons.js'
import * as T from 'three'
import {V,place,mesh,mat,basic,beam,box,ball,rod,panel,textures,rnd,PI,cos,sin,flush} from './world.js'
import {base,surface,line,ease} from './course.js'

export function cloudSea(parent,d,updates){
 // Displaced stratus deck and seven octaves of wind-sheared detail.
 const g=new T.PlaneGeometry(420,198,196,94),p=g.attributes.position
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),q=d-29+p.getY(j),z=-q
  const m=2.6*sin(x*.095+q*.06)+1.75*sin(z*.14-x*.07)+1.6*cos(x*.23+q*.14)+.5*cos(x*.44+q*.35)
  p.setXYZ(j,x,base(q)-(sightseeing?7:4)+m*.88,z)
 }
 g.computeVertexNormals()
 const m=new T.ShaderMaterial({side:T.DoubleSide,depthWrite:false,transparent:true,uniforms:{tick:{value:0},start:{value:d}},
 vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 w;uniform float tick,start;
 float h(vec2 a){vec3 b=fract(a.xyx*vec3(.134,.167,.154));b+=dot(b,b.yzx+19.47);return fract((b.x+b.y)*b.z);}
 float value(vec2 p){vec2 n=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(n),h(n+vec2(1,0)),f.x),mix(h(n+vec2(0,1)),h(n+1.),f.x),f.y);}
 float cumulus(vec2 p){
 float r=0.,a=.55;
 for(int j=0;j<6;j++){r+=a*(1.-abs(value(p)*2.-1.));p=mat2(1.67,1.22,-1.22,1.67)*p+.36;a*=.52;}
 return r;}
 void main(){
 vec2 p=w.xz*.042+vec2(tick*.007,0.);
 float v=cumulus(p),lit=cumulus(p+vec2(.07,.1));
 float a=(1.-smoothstep(64.,98.,abs(w.z+start-29.)))*smoothstep(7.,21.,abs(w.x));
 vec3 c=mix(vec3(.23,.14,.33),vec3(1.48,.71,.36),clamp(.18+v*.45+(v-lit)*1.81,0.,1.));
 c=mix(c,vec3(.98,.76,.69),smoothstep(60.,150.,distance(cameraPosition,w))*.92);
 gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
 }`})
 mesh(g,m,parent);updates.push((u,t)=>m.uniforms.tick.value=t)
}

export function trainCrossing(parent,d,updates,bulb,rock,snow){
 const distance=sightseeing?55:42,z=-d-distance,high=base(d+distance)+13
 const dark=mat(0x221f22),red=mat(0xaa1612,{roughness:.37,metalness:.14}),light=basic(0xffd993)
 const span=21,block=new T.BoxGeometry()
 const stone=rock.clone()
 stone.map=textures.alpine.clone();stone.map.repeat.set(3,1)
 // A real arch opening aligned with the snow corridor, continued over both banks.
 const mid=sightseeing?0:line(d+42)
 for(let j=-4;j<=4;j++){
  const x=mid+j*span
  place(box,stone,x,high-1,z,span,2,5)
  place(box,snow,x,high+.08,z,span,.22,5.13)
  for(const k of [-1,1]){
   place(box,stone,x+k*10,high-12,z,2.12,23,4.76)
   place(box,dark,x,high+.41,z+k*1.11,span,.18,.14)
  }
  for(let j=0;j<34;j++){
   const a=PI*(j+.5)/34,u=cos(a)*9,b=8*(1-sin(a))+.16
   place(block,rock,x+u,high-1.88-b/2,z,.98,b,4.68)
   place(block,stone,x+cos(a)*9.3,high-10.67+8.17*sin(a),z,.93,1.54,4.91,[0,0,a-PI/2])
  }
 }
 flush(parent)
 const train=new T.Group();parent.add(train);train.position.set(0,high+.54,z)
 for(let j=0;j<5;j++){
  const x=-j*10.6
  place(box,dark,x,.48,0,10,.57,2.72)
  place(box,red,x,1.84,0,10.28,2.46,2.74)
  place(box,snow,x,3.14,0,10.4,.24,2.94)
  for(let k of [-1,1]){
   place(box,light,x,1.01,1.39*k,10.1,.093,.04)
   for(let l=-3;l<=3;l++){
    place(box,dark,x+l*1.36,2.15,1.39*k,1.1,1.05,.071)
    place(box,l%3?light:dark,x+l*1.36,2.15,1.438*k,.92,.83,.023)
   }
   for(const v of [-4,-3,3,4])place(rod,dark,x+v,.26,k*1.16,.38,.28,.38,[PI/2,0,0])
  }
 }
 place(rod,dark,3.4,3.6,0,.42,1.23,.42)
 flush(train)
 // Time the first crossing to the approach, then keep moving during a stop.
 let departure
 updates.push((u,t)=>{
  if(u< -165)departure=undefined
  if(departure===undefined)departure=t-(u+165)/16.2
  train.position.x=((t-departure)*8.58+60)%265-113
 })
 wisps(train,[V(3.4,4.27,0)],'train',updates)
}
export function alpineVillage(parent,d,bulb,snow,wood,chimneys){
 const walls=mat(0xc59165,{map:textures.chalet,bumpMap:textures.chalet,bumpScale:.14})
 const dark=mat(0x43261c),glass=[basic(0xffb143),basic(0xffce73),basic(0xffe2ac),basic(0x5a3c32)]
 const gable=new T.CylinderGeometry(1,1,1,3,1,false,0)
 for(let j=-6;j<=5;j++){
  const q=d+j*14,k0=line(q)
  for(const k of [-1,1]){
   if(k===1&&j>=-3&&j<=2)continue
   const x=sightseeing?k*(57+rnd()*6):k0+k*(16+rnd()*6),y=surface(x,-q)-.32,z=-q
   const w=4.3+rnd()*1.21,h=3.6+rnd()*1.8,rise=4.15+rnd()*2.37,a=Math.atan2(rise,w)
   const length=Math.hypot(rise,w)
   place(box,walls,x,y+h/2-1.2,z,w*2,h+2.4,9)
   place(gable,walls,x,y+h+rise/3,z,w*1.1547,9,rise*.667,[PI/2,0,PI])
   for(const l of [-1,1]){
    const eave=x+l*w*.54
    place(box,dark,eave,y+h+.45*rise,z,length*1.24,.43,10.88,[0,0,-l*a])
    place(box,snow,eave,y+h+.45*rise+.32,z,length*1.27,.67,11.1,[0,0,-l*a])
    for(let m=0;m<=16;m++){
     const t=m/16
     const px=x+l*w*1.15*t,py=y+h+rise*(1-1.16*t)
     bulb(px,py,z+5.56,1.37,0xffaa36)
     place(ball,snow,px,py+.68,z+5.42,.31,.41,.45)
     if(m%3===0)place(rod,glass[2],px,py-.28,z+5.5,.018,.26+rnd()*.63,.024)
    }
    for(let m of [-1,1]){
     const px=x+l*w*.53,py=y+h*.51+m*.49
     place(box,glass[Math.floor(rnd()*3.22)],px,py,z+4.52,1.56,.91,.09)
     place(box,wood,px,py,z+4.63,.068,1.03,.1)
     place(box,wood,px,py-.46,z+4.63,1.72,.08,.12)
    }
    place(box,snow,x+l*w*.53,y+h*.51-1.09,z+4.76,1.93,.21,.49)
    place(box,glass[1],x-k*w,y+2,z+l*2.47,.09,1.8,1.52)
    place(box,wood,x-k*(w+.065),y+2,z+l*2.47,.13,.1,1.66)
    place(box,wood,x-k*(w+.065),y+2,z+l*2.47,.13,1.81,.09)
    place(box,snow,x-k*(w+.18),y+.97,z+l*2.47,.49,.24,2.)
   }
   place(box,dark,x-k*(w+.06),y+1.33,z,.21,3,1.98)
   place(box,glass[0],x-k*(w+.19),y+1.98,z,.1,.85,.98)
   place(box,wood,x-k*(w+.76),y+3.03,z,1.98,.26,3.64)
   place(box,snow,x-k*(w+.76),y+3.3,z,2.16,.29,3.77)
   place(box,dark,x,y+h+rise*.34,z+4.61,1.85,1.72,.3)
   place(box,glass[1],x,y+h+rise*.34,z+4.78,1.52,1.42,.09)
   place(box,wood,x,y+h+rise*.34,z+4.89,.085,1.52,.11)
   place(box,wood,x,y+h+rise*.34,z+4.89,1.65,.098,.11)
   place(box,wood,x+k*2.3,y+h+rise-.87,z-.83,1.19,3.86,1.19)
   chimneys.push(V(x+k*2.3,y+h+rise+1.24,z-.83))
   place(box,snow,x+k*2.3,y+h+rise+1.11,z-.83,1.31,.25,1.31)
   for(let m=-4;m<=4;m++){
    place(box,dark,x+w*m/4,y+h*.48,z+4.61,.12,h+.16,.15)
    place(box,wood,x-k*(w+.05),y+.5*h,z+m*1.1,.12,h,.11)
   }
  }
 }
 for(let j=0;j<115;j++){
  const q=d+rnd()*174-106,x=(j%2?1:-1)*(43+rnd()*66),y=surface(x,-q)
  if(sightseeing&&Math.hypot(x,q-d)<53)continue
  if(Math.abs(surface(x+3,-q)-surface(x-3,-q))>2.9)continue
  const r=1.6+rnd()*2
  place(box,walls,x,y+1,-q,2*r,5,5.4)
  for(const l of [-1,1]){
   place(box,snow,x+l*r*.53,y+4.22,-q,1.78*r,.52,6.8,[0,0,-l*.69])
   place(box,glass[j%3],x+r*l*.53,y+1.66,-q+2.71,.99,1.07,.08)
   bulb(x+r*l*.53,y+1.66,-q+2.89,2.91,0xffb250)
  }
 }
}

export function hillsideLights(parent,d,updates,bulb,star,snow,wood,red){
 if(sightseeing){
  // The finish is a complete snowy peak, with a lit path on every face.
  const c=circuits[10],level=base(d)
  const pt=(a,h,push=0)=>{
   const r=(1-h/54)*(31+2*sin(7*a+.18*h)+1.1*cos(13*a-.07*h))+push
   return V(c.x+r*sin(a),level+h,-d+r*cos(a))
  }
  const geo=new T.PlaneGeometry(1,1,160,80),v=geo.attributes.position
  for(let n=0;n<v.count;n++){
   const p=pt((v.getX(n)+.5)*PI*2,(v.getY(n)+.5)*55-1)
   v.setXYZ(n,p.x,p.y,p.z)
  }
  geo.computeVertexNormals()
  mesh(geo,snow,parent).receiveShadow=true
  const face=panel.clone().translate(0,.5,0),uv=face.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,(1.01+.98*uv.getX(j))/3)
  const pine=basic(0x536887,{map:textures.firs,alphaTest:.48,side:T.DoubleSide})
  for(let j=0;j<3600;j++){
   const a=j*2.399963,h=rnd()*51
   const p=pt(a,h,.32),size=1.2+2.8*rnd()
   place(face,pine,...p.toArray(),size*.48,size,1,a)
  }
  for(let j=0;j<2150;j++){
   const t=j/2150,h=54*t,a=t*PI*16
   bulb(...pt(a,h,2.2).toArray(),j%3?2.3:3.9,j%3?0xff9b31:0xffdf93,10*t)
   if(j%2===0)bulb(...pt(a*7.1,h,1.43).toArray(),2.1,j%7?0xffbb59:0xff4221)
  }
  star(V(c.x,level+55,-d),4.4)
  return
 }
 const cx=-82,cz=-d-14,y=base(d)-5
 // Curved, forested hillside with a switchback trail. Sample the very same height
 // for the forest, ski run, lamps and summit. Locally +Z faces the rider.
 function point(x,h){
  const a=1.02
  const r=46-.57*h-.0039*x*x+2.2*sin(x*.12+h*.13)+.64*sin(x*.43-h*.25)
  return V(cx+x*cos(a)+r*sin(a),y+h,cz-x*sin(a)+r*cos(a))
 }
 const g=new T.PlaneGeometry(1,1,164,96),p=g.attributes.position,colors=[]
 for(let j=0;j<p.count;j++){
  const x=p.getX(j)*169,h=p.getY(j)*118+15
  const cap=67-Math.abs(x)*.69+3.21*sin(x*.27)+1.6*sin(x*.62)
  const b=Math.min(h,cap)
  p.setXYZ(j,...point(x,b).toArray())
  const n=.62+.11*sin(x*.48-h*.46)+.21*cos(x*.17+h*.42)
  colors.push(n*.74,n*.87,n)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
 const slope=snow.clone();slope.vertexColors=true;slope.side=T.DoubleSide
 const hill=mesh(g,slope,parent);hill.receiveShadow=true
 const face=panel.clone().translate(0,.47,0),uv=face.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setX(j,(1.01+uv.getX(j)*.98)/3)
 const fir=basic(0x3f566c,{map:textures.firs,alphaTest:.47,side:T.DoubleSide})
 const path=h=>.46*(64-h)*sin(h*.282+.37)
 const lamp=(x,h,r,b,c)=>bulb(...point(x,h).add(V(2.6,.44,1.81)).toArray(),r,c,b)
 for(let j=0;j<5800;j++){
  const x=rnd()*158-79,h=rnd()*(79-Math.abs(x)*.7)-15
  if(Math.abs(x-path(h))<4.3||Math.abs(Math.abs(x)-(64-h)*.68)<3.16)continue
  const p=point(x,h),l=1.31+rnd()*4.9
  const n=.58+.77*sin(j*7.61)**2
  place(face,fir,...p.toArray(),l*.42,l,1,1.02,new T.Color(.82*n,.91*n,n))
 }
 for(let j=0;j<460;j++){
  const h=j/460*64,k=10*h/64
  const x=path(h)
  if(j%2===0){
    lamp(x,h,4.33,k,0xffac43)
    lamp(x+1.86,h,2.26,k,0xffdb94)
    lamp(x-1.86,h,1.78,k,0xffdb94)
  }
  if(j%3===0)for(const sign of [-1,1])lamp(sign*(64-h)*.68,h,2.62,k,0xffbf65)
  if(j%5===0)lamp((64-h)*.58*cos(5.719*j),h,1.8+1.6*sin(j*.28)**2,k,j%3?0xff701e:0xff2810)
  if(j%8===0)lamp(x+3,h,2.6,k,0xff5333)
 }
 const windows=basic(new T.Color(2.1,.85,.24))
 for(let j=-12;j<=12;j++){
  const p=point(j*4.43,-6+1.87*sin(j*6.7)).add(V(2,0,1))
  const w=1.33+.4*cos(j*3.3)
  place(box,wood,p.x,p.y,p.z,w*2.4,2.7,w*2,1.02)
  for(const k of [-1,1]){
   const v=p.clone().add(V(cos(1.02)*w*k*.63,1.47,-sin(1.02)*w*k*.63))
   place(box,snow,...v.toArray(),w*1.75,.29,w*2.45,[0,1.02,-k*.58,'YXZ'])
   const pane=p.clone().add(V(sin(1.02)*w+cos(1.02)*k*.64,.29,cos(1.02)*w-sin(1.02)*k*.64))
   place(box,windows,...pane.toArray(),.6,.67,.1,1.02)
   bulb(...pane.toArray(),2.82,0xffb25a)
  }
 }
 star(point(0,67).add(V(2,0,1)),3.9)
 const cable=mat(0x202637),window=mat(0x142132,{metalness:.53,roughness:.17})
 for(let j=0;j<70;j++){
  const q=d-110+2.45*j
  bulb(line(q)-6.43,base(q)+.69,-q,1.53,0xffb45c)
 }
 for(const side of [-1,1]){
  const lineAt=t=>V(38-117*t+side*2,y+28-9*sin(t*PI)+11*t,cz+14-70*t)
  for(let j=0;j<60;j++)beam(lineAt(j/60),lineAt((j+1)/60),.042,cable)
  flush(parent)
  for(let j=0;j<4;j++){
   const car=new T.Group();parent.add(car)
   place(rod,cable,0,-.93,0,.072,2,.072)
   place(box,red,0,-3.33,0,3.33,1.31,2.27,.98)
   place(box,window,0,-2.51,0,3.24,1.41,2.22,.98)
   place(box,snow,0,-1.81,0,3.25,.16,2.27,.98)
   for(let a of [-1,1])for(let b of [-1,1])place(rod,red,a*.88+b*.9,-2.6,-a*1.32+b*.58,.082,1.56,.082)
   flush(car)
   updates.push((u,t)=>car.position.copy(lineAt(((t*.044*side+j*.25+20)%1+1)%1)))
  }
 }
}
