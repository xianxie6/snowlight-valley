import {skywalk} from './skywalk.js'
import {lodge} from './lodge.js'
import * as T from 'three'
import {scene,V,sin,cos,abs,max,min,rnd,PI,mat,basic,mesh,place,beam,flush,box,ball,rod,panel,textures,canvasTex} from './world.js'
const tau=PI*2
export function landmark(){
 const bark=mat(0xd5b298,{map:textures.bark,bumpMap:textures.bark,bumpScale:.21,side:T.DoubleSide})
 const lumber=canvasTex(256,(c,n)=>{
  c.fillStyle='#bb8956';c.fillRect(0,0,n,n)
  for(let i=0;i<950;i++){
   c.strokeStyle=rnd()<.5?'#491f0e33':'#f6c09129';c.beginPath()
   let y=rnd()*n,x=rnd()*360-110;c.moveTo(x,y);c.quadraticCurveTo(x+50,y+rnd()*2,x+120,y+.15);c.stroke()
  }
 });lumber.colorSpace=T.SRGBColorSpace
 const wood=mat(0xa78165,{map:lumber,bumpMap:lumber,bumpScale:.02}), timber=mat(0x65412d),snow=mat(0xf9fcff)
 const iron=mat(0x392b23,{metalness:.48}),brass=mat(0xd99d45,{metalness:.34,roughness:.28})
 const warm=basic(0xffefae),white=basic(0xfffae1),frost=basic(0xffffff,{map:textures.branch,alphaTest:.4,side:T.DoubleSide})
 const glows=[],bead=new T.IcosahedronGeometry(1,0)
 function bulb(x,y,z,r){
  glows.push(x,y,z,r)
  place(bead,white,x,y,z,r*.059,r*.059,r*.059)
 }
 function lantern(x,y,z,s=1){
  place(box,iron,x,y,z,.27*s,.52*s,.27*s)
  place(box,warm,x,y,z,.28*s,.368*s,.28*s)
  for(let a of [-1,1])for(let b of [-1,1])place(rod,iron,x+a*.134*s,y,z+b*.134*s,.018*s,.44*s,.018*s)
  place(newCone,iron,x,y+.318*s,z,.32*s,.21*s,.32*s,PI*.25)
  bulb(x,y,z,2.15*s)
 }
 const newCone=new T.ConeGeometry(1,1,4)
 for(let i=0;i<76;i++){
  let z=7+(i+.5)*.25,y=.09+.28*sin(PI*(z-7)/19)
  place(box,wood,0,y-.117,z,5,.23,.242,0,new T.Color().setScalar(.7+rnd()*.42))
  for(let k of [-1,1])place(ball,snow,k*2.13,y,z,.39,.06+rnd()*.075,.37)
 }
 for(let side of [-1,1]){
  let x=2.34*side
  for(let i=0;i<=10;i++){
   const z=7+1.9*i,y=.09+.28*sin(PI*i/10)
   place(rod,timber,x,y-.22,z,.143,2.95,.143)
   if(i%5===0)lantern(x,y+1.51,z)
   else place(ball,snow,x,y+1.26,z,.18,.11,.18)
   if(i===10)break
   for(let [b,r,m] of [[.49,.064,wood],[1.08,.098,wood],[1.17,.059,snow],[-.28,.207,timber]]){
    beam(V(x,y+b,z),V(x,.09+.28*sin(PI*(i+1)/10)+b,z+1.9),r,m)
   }
  }
 }
 // Hollow fluted trunk. Leave the lower arc open all the way through the doorway.
 const ring=(a,r,y)=>V(sin(a)*r,y,cos(a)*r-10)
 const R=y=>9.65-.084*y+2.1*Math.exp(-y*.32)
 const xyz=[],uv=[],idx=[]
 for(let j=0;j<=97;j++){
  const y=j-2
  for(let i=0;i<=192;i++){
   let a=i*tau/192,r=R(y)+(.41*sin(a*15+y*.067)+.19*sin(a*34-y*.17)+.11*sin(a*61+y*.24))*(1+1.85*Math.exp(-max(0,y)*.28))
   if(i<8||i>184)r=9.65-.084*y
   if(y>5&&abs(i-96)<7)r=9.65-.084*y
   if(y>6&&y<51)r=min(r,10.17-.079*y)
   xyz.push(...ring(a,r,y).toArray());uv.push(i/16,y/7)
   const exit=y>=7&&y<11&&i>=91&&i<101
   if(i<192&&j<97&&!exit&&(y>=6||i>=6&&i<186)){
    const n=j*193+i;idx.push(n,n+1,n+193,n+1,n+194,n+193)
   }
  }
 }
 const body=new T.BufferGeometry()
 body.setAttribute('position',new T.Float32BufferAttribute(xyz,3));body.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 body.setIndex(idx);body.computeVertexNormals()
 const tree=mesh(body,bark);tree.castShadow=true;tree.receiveShadow=true
 for(let i=0;i<18;i++){
  const a=.39+i*.323
  if(abs(a-PI)<.32)continue
  beam(ring(a,7.5,9),ring(a,14+rnd()*2,-1.6),1.36,bark)
  place(ball,snow,...ring(a,14.24,.22).toArray(),1.35,.64,2.79,a)
 }
 // Door surround, planked lodge floor, glowing interior.
 for(let i=0;i<46;i++){
  let z=-.35-i*.4
  place(box,wood,0,-.025,z,2*Math.sqrt(max(3,98-(z+10)**2)),.21,.395)
 }
 place(rod,timber,0,10.89,-10,9.58,.28,9.6)
 for(let k=0;k<36;k++){
  const a=(k+.5)*tau/36
  if(k<1||k>34)continue
  if(k===17||k===18){
   place(box,wood,...ring(a,8.57,2.96).toArray(),1.58,6.31,.36,a)
   continue
  }
  place(box,wood,...ring(a,8.57,5.35).toArray(),1.58,10.85,.36,a)
  place(rod,timber,...ring(a,8.3,5.35).toArray(),.12,10.87,.12)
  if(k%3===1)lantern(...ring(a,8,3.2).toArray(),1.55)
 }
 for(let k of [-1,1]){
  place(box,timber,k*1.91,2.86,-.9,.52,5.86,2.12)
  place(rod,wood,k*1.72,1.99,.21,.21,4,.21)
  lantern(k*2.29,2.77,.43,1.6)
  for(let i=0;i<6;i++){
   place(box,wood,k*(1.96+i*.257),1.95,.16,.25,3.92,.18)
  }
  for(let y of [.65,3.22])place(box,iron,k*2.55,y,.28,1.44,.134,.077)
 }
 for(let j=0;j<24;j++){
  const arch=a=>V(1.72*cos(a),3.9+1.72*sin(a),.23)
  beam(arch(j*PI/24),arch((j+1)*PI/24),.22,wood)
  const a=(j+.5)*PI/24,h=2.72-1.72*sin(a)
  place(box,timber,1.72*cos(a),6.62-h*.5,-.87,.27,h,2.12)
  bulb(...arch(a).add(V(0,0,.23)).toArray(),.68)
 }
 for(let j=0;j<4;j++){
  const y=.45+j*.63
  for(const k of [-1])place(box,wood,k*5.7,y,-11,3.8,.25,1.12)
 }
 const flame=lodge({wood,brass,timber,iron,bulb})
 for(let j=0;j<20;j++){
  const a=j*tau/20;bulb(...ring(a,2,5.31).toArray(),2.2)
  beam(ring(a,2,5.3),ring(a+tau/20,2,5.3),.068,brass)
  if(j%4===0)beam(ring(a,2,5.31),V(0,10.8,-10),.035,iron)
 }
 for(const [z,y,power,dist] of [[1,3.8,36,11],[-10,4.7,110,15],[-15,2.5,31,9]]){
  const l=new T.PointLight(0xffad53,power,dist);l.position.set(0,y,z);scene.add(l)
 }
 flush()
 skywalk({wood,brass,timber,snow,lantern,bulb})
 const twig=panel.clone().translate(.47,0,0)
 // Short, snow-heavy limbs frame the outer rail between turns.
 for(let i=0;i<124;i++){
  const a=i*PI/20+.31
  const y=12+(a-PI)*2.63
  if(y<9||y>45||cos(a)>.89&&y<15)continue
  const r=R(y)
  const limb=ring(a,r-.38,y)
  const reach=3.1+rnd()*3.6
  for(const tilt of [-.55,.18,.75])place(twig,frost,...limb.toArray(),reach,reach*.35,1,[tilt,PI/2-a,-.08,'YZX'])
 }
 for(let k=0;k<32;k++){
  const y=55+k*1.266,t=k/32,r=(24*(1-t)+2.6)*(1+.055*sin(k*2.3))
  for(let j=0;j<34;j++){
   const a=(j+rnd()*.5)*tau/34, length=(r-R(y)*.63)*(.81+rnd()*.29)
   const start=ring(a,R(y)*.62,y+rnd()*1.7)
   if(k<6)start.y+=4.5*(1-k/6)
   let tilt=(t*.33-.12)+.19*(rnd()-.5)
   for(let rot of [0,1.08,-.84]){
    place(twig,frost,...start.toArray(),length,length*.29,1,[rot,PI/2-a,tilt,'YZX'],new T.Color(.87,.91,1).multiplyScalar(.62+.32*rnd()))
   }
  }
  if(k%2===0){
   const height=y+1.77+max(0,4.5*(1-k/6))
   const strand=a=>ring(a,r*.90,height-1.35*(1-cos(7*a)))
   for(let j=0;j<112;j++){
    const a=j*tau/112,p=strand(a),q=strand((j+1)*tau/112)
    beam(p,q,.034,brass)
    bulb(...p.toArray(),1.26+rnd()*.85)
    if(j%4===0){
     const size=(.2+.123*rnd())*(1-.48*t)
     const pendant=p.clone().add(V(0,-.32-size,0))
     beam(p,pendant,.017,brass)
     place(rod,brass,pendant.x,pendant.y+size,pendant.z,.07,.102,.07)
     place(ball,j%3?brass:red,...pendant.toArray(),size,size*1.03,size)
    }
    if(j%16===0)beam(ring(a,R(y)-.13,y+1.4),p,.09,timber)
   }
  }
 }
 for(let j=0;j<16;j++){
  const a=j*PI/8,r=j%2?.99: j%4?2.1:3.66
  const p=V(cos(a)*r,99+sin(a)*r,-10)
  beam(V(0,99,-10),p,.135,warm)
  for(let i=1;i<9;i++)bulb(...V(0,99,-10).lerp(p,i/9).toArray(),1.92)
 }
 bulb(0,99,-10,17)
 flush()
 const g=new T.BufferGeometry(),coords=[],radii=[]
 for(let i=0;i<glows.length;i+=4){coords.push(...glows.slice(i,i+3));radii.push(glows[i+3])}
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('radius',new T.Float32BufferAttribute(radii,1))
 const lights=new T.Points(g,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{size:{value:900}},
  vertexShader:`attribute float radius;uniform float size;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(size*radius/max(1.,-p.z),3.,200.);}`,
  fragmentShader:`void main(){float d=length(gl_PointCoord-.5)*2.;float b=exp(-d*5.)+.6*exp(-d*19.);gl_FragColor=vec4(1.,.59,.21,b);}`
 }))
 scene.add(lights)
 return {lights,flame}
}
const red=mat(0xad2012,{roughness:.23,metalness:.21})
