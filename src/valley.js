import {snowLimb} from './needles.js'
import * as T from 'three'
import {scene, V, path,ground,sin,cos,abs,max,min,rnd,PI,clamp,smooth,mat,basic,canvasTex,mesh,place,beam,flush,panel,ball,rod,textures,blocks} from './world.js'

export function valley(){
 const atlas=[],trees=[]
 for(let k=0;k<3;k++){
  const g=panel.clone().translate(0,.48,0),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,(k+.012+uv.getX(i)*.976)/3)
  atlas.push(g)
 }
 const cap=snowLimb(),powder=mat(0xf7f9ff,{vertexColors:true,roughness:.98,side:T.DoubleSide})
 const fir=basic(0xffffff,{map:textures.firs,alphaTest:.72,alphaToCoverage:true,side:T.DoubleSide})
 // The distant atlas rotates about each trunk. Never show its narrow edge.
 fir.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>', `
    vec4 root=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    vec3 treeUp=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));
    vec3 across=normalize(cross(-root.xyz,treeUp));
    vec4 mvPosition=root+vec4(across*position.x*length(instanceMatrix[0].xyz)+treeUp*position.y*length(instanceMatrix[1].xyz),0.);
    gl_Position=projectionMatrix*mvPosition;
  `)
 }
 const bough=basic(0xffffff,{map:textures.branch,alphaTest:.58,alphaToCoverage:true,side:T.DoubleSide})
 const trunk=mat(0x8d7361,{map:textures.bark})
 const midPlane=panel.clone().translate(.47,0,0)
 function pine(x,z,h,close){
  let y=ground(x,z)-.28-.024*h
  const shade=.34+rnd()*.41
  // Keep the ridge sightline open, then let the forest close around the route.
  const corridor=abs(x-path(182)*(z+10)/192)
  if(z>0&&z<182)h*=.42+.58*smooth(3,17,corridor)
  trees.push([x,z,h])
  if(close){
   blocks.push({x,z,r:h*.019+.45})
   place(rod,trunk,x,y+h*.426,z,h*.012,h*.86,h*.012)
   const core=atlas[Math.floor(rnd()*3)]
   place(core,fir,x,y,z,h*.204,h*1.012,1,0,new T.Color(.36,.43,.52))
   for(let j=0;j<81;j++){
    const t=j/81,a=j*2.4+rnd()*.52,l=h*(.193-.175*t)*(.77+rnd()*.46),tilt=-.14-rnd()*.39+.25*t
    const col=new T.Color(.73,.79,.87).multiplyScalar((.45+.42*t+.27*rnd())*(.97-.21*cos(a)))
    const yy=y+h*(.159+.85*t)
    for(const roll of [-.74,.58])place(midPlane,bough,x,yy,z,l,l*(.46+.28*t),1,[roll,a,tilt,'YZX'],col)
    if(j%3===0)place(cap,powder,x,yy+.061*l,z,l*.94,l*.93,l*1.34,[.04*sin(a),a,tilt,'YZX'])
   }
  }else{
   const g=atlas[Math.floor(rnd()*3)],a=(rnd()-.5)*.66
   const w=h*(.32+.145*rnd()), tint=new T.Color(.74,.82,.93).multiplyScalar(shade)
   place(g,fir,x,y,z,w,h,1,a,tint)
   if(abs(x)<72&&z>-42&&z<236){
    blocks.push({x,z,r:.36+h*.017})
   }
  }
 }
 for(let j=0;j<13700;j++){
  let z=rnd()*530-265,x=(rnd()-.5)*624,off=abs(x-path(z))
  if((z>-28&&off<15)||Math.hypot(x,z+10)<29||abs(z-16.5)<7)continue
  if(z>-24&&z<195&&abs(x)<29&&rnd()<.7)continue
  pine(x,z,6+rnd()**1.5*17,false)
 }
 flush()
 for(let side of [-1,1]){
  for(let z=29;z<205;z+=3+rnd()*4.9){
   let x=path(z)+side*(9+rnd()*6),h=5+12*rnd()
   if(z>125&&z<171&&side<0)h*=.45
   pine(x,z,h,true)
   if(rnd()<.65)pine(x+side*1.7,z+2,1.8+rnd()*3.7,true)
  }
  for(let j=0;j<12;j++)pine(side*(12+rnd()*17),-17+19*rnd(),9+13*rnd(),true)
 }
 flush()
 // Bake long tree shadows into world coordinates. The near shadow map is reserved for contact details.
 const shade=canvasTex(2048,(c,n)=>{
  c.fillStyle='white';c.fillRect(0,0,n,n);c.translate(n/2,n*.74);c.scale(5,-5)
  for(const [x,z,h] of trees){
   c.save();c.translate(x,z);c.rotate(.58)
   const r=h*.28
   const occlusion=c.createRadialGradient(0,0,0,0,0,r)
   occlusion.addColorStop(0,'rgba(15,29,52,.93)')
   occlusion.addColorStop(.42,'rgba(26,54,100,.48)')
   occlusion.addColorStop(1,'rgba(40,62,112,0)')
   c.fillStyle=occlusion;c.fillRect(-r,-r,2*r,2*r)
   c.fillStyle='rgba(55,87,148,.56)';c.beginPath();c.moveTo(0,-h*.15)
   for(let i=0;i<14;i++){let k=i/14;c.lineTo(k*h*2.15,-h*(1-k)*(.1+rnd()*.18))}
   c.lineTo(h*2.15,0)
   for(let i=13;i>=0;i--){let k=i/14;c.lineTo(k*h*2.15,h*(1-k)*(.1+rnd()*.18))}
   c.closePath();c.fill();c.restore()
  }
 })
 shade.wrapS=shade.wrapT=T.ClampToEdgeWrapping
 const noise=canvasTex(512,(c,n)=>{
  let d=c.createImageData(n,n)
  for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd()*255;d.data[i+3]=255}c.putImageData(d,0,0)
 })
 const snow=mat(0xf3f7ff,{roughness:.83,vertexColors:true})
 snow.onBeforeCompile=s=>{
  s.uniforms.shadeMap={value:shade};s.uniforms.grain={value:noise}
  s.vertexShader='varying vec3 pos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npos=position;')
  s.fragmentShader='varying vec3 pos;uniform sampler2D shadeMap,grain;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 p=pos.xz;
    float grit=texture2D(grain,p*.33).r;
    float n=texture2D(grain,p*.002).r-.5;
    float stripe=cos(78.*(p.x-.7*sin(p.y*.18)));
    vec3 tint=texture2D(shadeMap,vec2(.5,.26)+p*(5./2048.)).rgb;
    float fade=1.-smoothstep(6.,23.,distance(cameraPosition,pos));
    diffuseColor.rgb*=mix(vec3(1.),tint,1.-smoothstep(124.,206.,distance(cameraPosition,pos)));
    float wind=texture2D(grain,vec2(p.x+.7*n,p.y*.33)*.012).r;
    float contour=sin(6.*p.x+1.27*p.y+3.4*wind);
    float snow=texture2D(grain,p*.057).r;
    float fine=1.-smoothstep(.35,1.1,fwidth(p.x)*58.);
    vec3 iceLight=mix(vec3(.73,.82,1.01),vec3(1.09,1.027,.96),smoothstep(-.46,.52,n+.15*sin(p.y*.51)));
    diffuseColor.rgb*=iceLight*(.952+.085*n+.058*(wind-.5)+.022*contour+.041*(snow-.5)+fade*(.13*(grit-.5)+.052*stripe*fine));
    diffuseColor.rgb+=max(0.,grit-.84)*fade;
    diffuseColor.rgb+=vec3(.67,.28,.05)*exp(-length(p-vec2(0.,.4))*.6);
  `)
 }
 const xs=[],zs=[]
 for(let i=-180;i<=180;i++)xs.push(Math.sign(i)*(abs(i)*.34+max(0,abs(i)-109)**2*.059))
 for(let i=-100;i<=450;i++)zs.push(i*.5-max(0,-i-50)**2*.098+max(0,i-407)**2*.06)
 let g=new T.PlaneGeometry(1,1,xs.length-1,zs.length-1),p=g.attributes.position,col=[]
 for(let j=0;j<zs.length;j++)for(let i=0;i<xs.length;i++){
  const z=zs[j],x=xs[i],h=ground(x,z),off=abs(x-path(z))
  p.setXYZ(j*xs.length+i,x,h,z)
  const k=1-smooth(5,17,off)*(.16+.08*sin(.5*x+z*.14))-.22*smooth(12,64,off)
  col.push(k*k,k*k*.95+.04,k)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 // PlaneGeometry winds toward +Y when its rows run toward +Z.
 g.computeVertexNormals()
 mesh(g,snow).receiveShadow=true
 const current=canvasTex(256,(c,n)=>{
  c.fillStyle='#808080';c.fillRect(0,0,n,n)
  for(let i=0;i<3100;i++){c.fillStyle=rnd()<.48?'#ffffff75':'#00000090';c.fillRect(rnd()*256,rnd()*256,rnd()*23,1+rnd())}
 })
 current.repeat.set(36,6)
 const water=mesh(new T.PlaneGeometry(190,11,400,15),mat(0x416380,{roughness:.33,metalness:.17,bumpMap:current,bumpScale:.27}))
 water.onBeforeRender=()=>{current.offset.x=performance.now()*.000083};water.rotation.x=-PI/2;water.position.set(0,-1.56,16.5)
 const rock=mat(0x657184),ice=mat(0xf0f5ff),stone=new T.DodecahedronGeometry(1,0)
 // Timber markers at the edges establish the real width and gradient of the run.
 const cedar=mat(0xb48559,{map:textures.bark}), paint=mat(0xb5351d), ivory=mat(0xffebc0)
 for(const k of [-1,1]){
  for(let i=0;i<15;i++){
   const z=36+i*10.4,x=path(z)+k*6.68,y=ground(x,z)
   place(rod,cedar,x,y+.47,z,.077,1.25,.077)
   place(rod,paint,x,y+.933,z,.082,.25,.082)
   place(rod,ivory,x,y+.964,z,.084,.041,.084)
   place(ball,ice,x,y+1.117,z,.091,.06,.095)
   if(i%5!==4&&i<14){
    const x2=path(z+10.4)+k*6.68,y2=ground(x2,z+10.4)
    const rope=t=>V(x+(x2-x)*t,y+.736+(y2-y)*t-.28*sin(PI*t),z+t*10.4)
    for(let j=0;j<7;j++)beam(rope(j/7),rope((j+1)/7),.024,ivory)
   }
  }
 }
 for(let i=0;i<480;i++){
  const z=i<230?11+rnd()*11:32+rnd()*155,x=i<230?(rnd()-.5)*74:path(z)+(rnd()>.5?-1:1)*(6.9+rnd()*7)
  if(abs(x)<2.7&&z<24)continue
  const r=.06+rnd()**2*(z<24?1.14:.57), y=(z<24?max(-1.88,ground(x,z)):ground(x,z))-.26*r
  const a=rnd()*6.28
  place(stone,rock,x,y,z,r,r*.69,r*.86,a)
  place(ball,ice,x,y+r*.49,z,r*.86,r*.28,r*.84,a)
 }
 flush()
}
