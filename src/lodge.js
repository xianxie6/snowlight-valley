import * as T from 'three'
import {V,PI,cos,sin,rnd,mat,basic,mesh,place,box,beam,rod,ball,canvasTex,scene} from './world.js'

// A shallow stone hearth, a loop of cedar, two libraries, and a woven runner.
export function lodge({wood,brass,timber,iron,bulb}){
 const slate=mat(0x7b6a5d,{roughness:.96}),green=mat(0x163f2a),red=mat(0xa32011)
 const runner=canvasTex(512,(c,n)=>{
  c.fillStyle='#751e1d';c.fillRect(0,0,n,n)
  for(const x of [8,15,22,59,452,489,496,503]){
   c.fillStyle='#f0ac68';c.fillRect(x,0,2,n)
  }
  for(let x of [40,472])for(let y=0;y<n;y+=32){
   c.save();c.translate(x,y+16);c.rotate(PI/4);c.fillRect(-6,-6,12,12);c.restore()
  }
  for(let k=0;k<8;k++){
   c.save();c.translate(256,256);c.rotate(k*PI/4)
   c.strokeStyle='#cb8652';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(0,166)
   for(let j=0;j<4;j++){let y=56+j*29;c.moveTo(-27,y-28);c.lineTo(0,y);c.lineTo(27,y-28)}
   c.stroke();c.restore()
  }
 })
 runner.colorSpace=T.SRGBColorSpace;runner.repeat.y=5
 place(box,mat(0xfff2e2,{map:runner}),0,.091,-7.62,2.83,.021,14.15)
 const books=[0x355443,0x7e3223,0x272d42,0xa16730,0x522632,0x3f231c].map(c=>mat(c))
 for(let side of [-1,1]){
  const x=side*5.7
  if(side<0){
  for(let n=0;n<4;n++){
   let bx=-1.74
   while(bx<1.57){
    const w=.053+rnd()*.114,h=.23+rnd()*.24,y=.575+n*.63
    place(box,books[Math.floor(rnd()*6)],x+bx+w/2,y+h/2,-10.92,w-.009,h,.65)
    place(box,brass,x+bx+w/2,y+.09,-10.588,w*.85,.021,.024)
    bx+=w
   }
  }
  place(box,wood,x,2.96,-11,3.84,.16,1.12)
  for(let k of [-1,1])place(box,timber,x+1.83*k,1.54,-11,.134,3,1.16)
  }
  for(let n=0;n<5;n++){
   let w=.34+rnd()*.41,h=.31+rnd()*.44,z=-14.36+rnd()*1.3,dx=side*(2.28+rnd()*1.3)
   place(box,n%2?red:green,dx,.08+h/2,z,w,h,w)
   place(box,brass,dx,.08+h/2,z,w*.145,h+.02,w+.02)
   place(box,brass,dx,.08+h/2,z,w+.02,h+.02,w*.145)
  }
 }
 place(box,iron,0,1.24,-17.48,3.9,2.3,.47)
 for(let i=0;i<14;i++){
  for(let j=-3;j<=3;j++){
   if(i<5&&Math.abs(j)<2)continue
   place(box,slate,(j+(i%2?.12:0))*.65,.29+i*.374,-16.96,.637,.359,.93+rnd()*.09,0,new T.Color().setScalar(.5+.75*rnd()))
  }
 }
 place(box,timber,0,2.15,-16.82,5.08,.227,1.42)
 place(box,slate,0,.185,-16.38,4.47,.24,1.9)
 for(let i=0;i<7;i++)beam(V(-.85,.38+rnd()*.25,-16.14-rnd()),V(.85,.38+rnd()*.25,-16.12-rnd()),.114,timber)
 const fire=new T.PointLight(0xff741b,27,9);fire.position.set(0,1.04,-15.6);scene.add(fire)
 const flames=[]
 for(let i=0;i<28;i++){
  let f=mesh(new T.OctahedronGeometry(.18,1),basic(i%3?0xffad38:0xffe07d,{transparent:true,opacity:.53,depthWrite:false,blending:T.AdditiveBlending}))
  f.position.set(rnd()*1.54-.77,.87,-16.73+rnd()*.86)
  flames.push(f)
 }
 for(let i=0;i<134;i++){
  const a=i*PI*.236,x=cos(a)*(.74+rnd()*.291),y=3.81+sin(a)*(.74+rnd()*.291)
  place(ball,green,x,y,-16.25,.22,.18,.168)
  if(i%5===0)place(ball,i%2?red:brass,x,y,-16.08,.11,.11,.11)
  if(i%3===0)bulb(x,y,-16,.62)
 }
 return t=>{
  fire.intensity=21+4*sin(t*13)+3*cos(t*17)
  flames.forEach((f,i)=>{f.scale.y=1.74+.82*sin(t*10+i)+.33*cos(t*6+i*5);f.rotation.z=.22*sin(i+t*9)})
 }
}
