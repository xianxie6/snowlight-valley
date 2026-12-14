import {sightseeing} from './circuit.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {mat,textures,mesh,place,beam,V,rod,ball,sin,cos,PI,rnd,canvasTex} from './world.js'
import {base,line,surface} from './course.js'

// Hairline fractures branch from a few long faults into smaller plates.
function fractures(){
 return canvasTex(2048,(ctx,n)=>{
  ctx.fillStyle='#070b0e';ctx.fillRect(0,0,n,n)
  function split(x,y,a,length,w){
   const steps=Math.ceil(length/14)
   let heading=a
   for(let j=0;j<steps;j++){
    const b=x+cos(heading)*14,c=y+sin(heading)*14
    const width=w*(1-.78*j/steps)
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(b,c)
    ctx.strokeStyle='rgba(139,207,255,.16)';ctx.lineWidth=width*5;ctx.stroke()
    ctx.strokeStyle='rgba(236,254,255,'+(.32+rnd()*.64)+')';ctx.lineWidth=width;ctx.stroke()
    if(w>.83&&rnd()<.089)split(b,c,heading+(rnd()<.5?1:-1)*(.48+rnd()),length*.28,w*.48)
    heading+=.48*(rnd()-.5)+.13*(a-heading)
    x=b;y=c
   }
  }
  for(let j=0;j<64;j++)split(rnd()*n,rnd()*n,rnd()*6.28,250+1200*rnd(),.53+2.23*rnd())
  for(let j=0;j<26000;j++){
   const x=rnd()*n,y=rnd()*n
   ctx.fillStyle='rgba(188,232,255,'+rnd()*.63+')'
   ctx.fillRect(x,y,rnd()*2.4,rnd()*1.7)
  }
 })
}
export function glacierMaterials(){
 const cracks=fractures()
 const crag=mat(0xdedfe7,{map:textures.alpine,normalMap:textures.alpineNormals,roughness:.89,side:T.DoubleSide})
 const polished=mat(0xeafaff,{roughness:.16,metalness:.28,envMapIntensity:1.6,side:T.DoubleSide})
 const frozen=mat(0xffffff,{side:T.DoubleSide,roughness:.26,metalness:.17,envMapIntensity:.77})
 const floor=mat(0x98d7ec,{side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.16,opacity:.34})
 for(const mat of [frozen,floor,polished]){
  const sheet=mat===floor,crystal=mat===polished
  mat.customProgramCacheKey=()=>sheet?'sheet':crystal?'crystal':'glacier'
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{cracks:{value:cracks},structure:{value:textures.alpine},grainIce:{value:textures.snowNormals}})
   s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 icePos=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     icePos=instanceMatrix*icePos;
    #endif
    wp=(modelMatrix*icePos).xyz;
   `)
   s.fragmentShader='varying vec3 wp;uniform sampler2D cracks,structure,grainIce;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 q=${sheet?'wp.xz':crystal?'vec2(wp.x*.24+wp.z,wp.y*.21)':'vec2(wp.x*.54+wp.z,wp.y+.32*wp.x)'};
    vec2 warp=texture2D(grainIce,q*.024).rg-.5;
    float m=texture2D(structure,q*.037+warp*.08).r;
    float n=texture2D(structure,q*.169-warp*.032).r;
    float seam=texture2D(cracks,q*.029+.018*warp).g;
    float bright=smoothstep(.12,.55,m+.53*n);
    float fringe=pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(cross(dFdx(wp),dFdy(wp))))),3.);
    ${sheet?`
    float bank=smoothstep(10.,19.,abs(wp.x)+m*5.+1.3*sin(wp.z*.36));
    float ends=smoothstep(57.,90.,abs(wp.z+1700.)+5.*m);
    bank=max(bank,ends);
    diffuseColor.a=clamp(.17+seam+.37*fringe+.63*bank+.32*m+ends*.37,0.,1.);
    diffuseColor.rgb=mix(vec3(.024,.23,.315),vec3(.68,.91,1.),min(1.,seam+bright*.4+bank));
    `:`
    diffuseColor.rgb=mix(vec3(.018,.095,.15),vec3(.44,.88,.98),bright*.88);
    diffuseColor.rgb+=vec3(.65,.91,1.)*(.38*fringe+seam+.45*abs(warp.x));
    ${crystal?'diffuseColor.rgb+=vec3(.19,.29,.32);':''}
    `}
   `).replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(.17,.44,.54)*(.027+.18*seam+.17*bright+.24*fringe);
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(normal+vec3(warp.x,warp.y,n-.15)*${sheet?'.22':'.69'});
   `)
  }
 }
 return {crag,polished,frozen,floor,cracks}
}
function cragMesh(radius,roughness){
 const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position,uv=g.attributes.uv
 for(let j=0;j<p.count;j++){
  let x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const r=1+roughness*(.092*sin(14*y+3*x)+.064*cos(z*18-5*y)+.061*sin(x*6+y*15+z*14))
  p.setXYZ(j,x*r,y*r,z*r);uv.setXY(j,(x+z)*radius,y*radius)
 }
 g.computeVertexNormals();return g
}
export function cascade(parent,d,water,updates){
 const {crag,polished,frozen}=water,chunk=cragMesh(2.35,1)
 const snow=mat(0xe5f1ff,{normalMap:textures.snowNormals})
 const cone=new T.CylinderGeometry(.18,.78,1,9,12)
 const p=cone.attributes.position
 for(let j=0;j<p.count;j++){
  const y=p.getY(j),f=.9+.13*sin(28*y)+.043*sin(y*47)
  p.setXYZ(j,p.getX(j)*f+.13*cos(7*y),y,p.getZ(j)*f)
 }
 cone.computeVertexNormals()
 for(let j=0;j<43;j++){
  const q=d-65+j*3.05,h=base(q),a=(sightseeing?68:33)+5*sin(q*.085)+4*cos(q*.16)
  const height=22+9*cos(q*.068)+rnd()*6
  for(let l=0;l<4;l++){
   const r=6+rnd()*5,b=h+height*l*.32,off=a+rnd()*4
   place(chunk,crag,off,b,-q,r,9,r*.81,[0,j*.69,.17*sin(q)])
   place(chunk,snow,off-.8,b+7.2,-q,r*.88,1.68,r*.69,[0,j*.69,.09*sin(q)])
  }
  for(let k=0;k<27;k++){
   const b=rnd()*.47+1.02,top=height*.91+7
   const len=(3+rnd()**2*top)*(.54+.41*cos(q*.29))
   place(cone,k%4?frozen:polished,a-8+rnd()*3,h+top-len*.5,-q+rnd()*3,b,len,b,[PI,0,-.042])
  }
 }
 for(let j=0;j<300;j++){
  const q=d-66+rnd()*118,a=(sightseeing?56:line(q)+9)+11*rnd(),h=surface(a,-q)
  const r=.22+rnd()**2*1.63
  place(chunk,crag,a,h,-q,r,r*.72,r,j)
  place(chunk,snow,a,h+r*.46,-q,r*.85,r*.37,r*.83,j)
 }
 // Tie the runoff to a shelf over the ravine. Each filament leaves the lip
 // at its own height and follows the same parabolic fall as its neighbours.
 for(let k=0;k<=6;k++){
  const q=d-20+k*1.38,h=base(q)+24+1.1*cos(q*.7)
  place(chunk,crag,sightseeing?58:24,h-4.8,-q,8.9,5.2,4.9,k*.26)
  place(chunk,snow,sightseeing?58:24,h-.34,-q,8.3,.95,4.9,k*.26)
  place(chunk,frozen,sightseeing?51.9:17.9,h-1.7,-q,2.5,2.3,1.2,k*.06)
 }
 const g=new T.BufferGeometry(),pos=[],speed=[]
 for(let j=0;j<4300;j++){
  const q=d-20+rnd()*8
  pos.push((sightseeing?51:17)+rnd()*1.5,base(q)+rnd()*30,-q)
  speed.push(rnd()*3)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const spray=new T.Points(g,new T.PointsMaterial({map:textures.glow,color:0xeefbff,size:.86,opacity:.38,transparent:true,depthWrite:false}))
 parent.add(spray)
 updates.push((u,t)=>{
  if(Math.abs(u)>145)return
  for(let j=0;j<speed.length;j++){
   const idx=3*j,v=(speed[j]+t*.35)%1
   const q=-pos[idx+2]
   g.attributes.position.array[idx+1]=base(q)+(24+1.1*cos(q*.7))*(1-v*v)
   g.attributes.position.array[idx]=pos[idx]-7*v
  }
  g.attributes.position.needsUpdate=true
 })
}
export function grotto(parent,d,water){
 const g=new T.CylinderGeometry(1,1,1,112,154,true,-PI/2,PI)
 const p=g.attributes.position,uv=g.attributes.uv
 for(let j=0;j<p.count;j++){
  const q=d+p.getY(j)*126,a=p.getX(j),b=p.getZ(j)
  const r=1+.074*sin(q*.39+a*8)+.038*cos(a*34+q*.39)+.022*sin(q*1.72+a*27)
  const rim=1-.26*Math.pow(Math.abs((q-d)/63),2.6)
  p.setXYZ(j,a*r*(sightseeing?49:26)*rim+sin(q*.081)*1.6,base(q)-3+b*45*r*rim,-q)
  uv.setXY(j,uv.getX(j)*7,uv.getY(j)*9)
 }
 g.computeVertexNormals()
 mesh(g,water.frozen,parent).receiveShadow=true
 const rock=cragMesh(1.4,.78)
 for(let k of [-1,1])for(let j=0;j<48;j++){
  const a=d-66+j*2.86,x=k*((sightseeing?49:23)+rnd()*6)
  place(rock,j%4?water.frozen:water.crag,x,base(a)+4,-a,7,8+rnd()*11,9,j*.21)
 }
 const spike=new T.CylinderGeometry(.027,.58,1,7,6)
 for(let j=0;j<1800;j++){
  const q=d+(rnd()-.5)*118,a=(rnd()-.5)*PI*.89
  const rim=1-.26*Math.pow(Math.abs((q-d)/63),2.6)
  const h=1+rnd()**2*6
  place(spike,water.polished,(sightseeing?48:25)*rim*sin(a),base(q)-3+45*rim*cos(a)-.25*h,-q,.27+rnd()*.45,h,.42,[PI,rnd(),.047*sin(a)])
 }
}
export function tarn(parent,d,y,updates,bulb,snow,wood,crag){
 const surfaceGeo=new T.CircleGeometry(1,144)
 const edge=surfaceGeo.attributes.position
 for(let j=0;j<edge.count;j++){
  const a=edge.getX(j),b=edge.getY(j)
  edge.setXY(j,sightseeing?a*23:a*57+1.55*sin(13*b),sightseeing?b*23:b*63+1.42*sin(11*a))
 }
 const mirror=new Reflector(surfaceGeo,{textureWidth:1024,textureHeight:576,multisample:0,clipBias:.002})
 const m=mirror.material
 m.uniforms.waves={value:textures.snowNormals};m.uniforms.time={value:0}
 m.fragmentShader='uniform sampler2D waves;uniform float time;\n'+m.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
  vec2 p=vUv.xy/vUv.w;
  vec2 a=texture2D(waves,p*vec2(2.,7.)+time*.012).rg-.5;
  vec2 b=texture2D(waves,p*vec2(8.,20.)-time*.027).rg-.5;
  vec4 base=texture2D(tDiffuse,p+vec2(.013,.052)*(a+b));`).replace('blendOverlay( base.rgb, color )','base.rgb*vec3(.54,.67,.73)+vec3(.005,.019,.048)+.025*a.x')
 mirror.rotation.x=-PI/2;mirror.position.set(sightseeing?-36:-50,y-4,sightseeing?-d:-d+16);parent.add(mirror)
 updates.push((u,t)=>{mirror.visible=u>-174&&u<88;m.uniforms.time.value=t})
 const stone=cragMesh(.68,.6)
 for(let j=0;j<121;j++){
  const a=j*.052,r=9+rnd()*2,k=.8+rnd()*1.4
  const x=-36+r*cos(a),z=-d+r*sin(a)
  place(stone,crag,x,y-3.5,z,k,k*.84,k,j)
  place(ball,snow,x,y-3.1+.53*k,z,k*.89,k*.36,k*.93,j)
 }
 for(let j=0;j<254;j++){
  const a=j*.0247,xx=-50+54*cos(a),zz=-d+16+60*sin(a)
  const height=surface(xx,zz),r=.51+rnd()*2.13
  if(xx>line(-zz)-7.5)continue
  place(stone,crag,xx,height-.36,zz,r,r*.73,r,j)
  place(ball,snow,xx,height+.32*r,zz,r*.96,r*.31,r*.94,j)
  if(j%5===0&&xx<-42)bulb(xx,height+2,zz,1.67,0xffb45a)
 }
 if(sightseeing)return
 const bridge=t=>V(-36+17*t,y-2.16+3.24*t,-d+19*t+1.2*sin(PI*t))
 for(let j=0;j<34;j++){
  const p=bridge(j/34),q=bridge((j+1)/34)
  const tang=q.clone().sub(p)
  const mid=q.clone().lerp(p,.5)
  place(newBeam,wood,...mid.toArray(),2.91,.24,tang.length()+.032,Math.atan2(tang.x,tang.z))
  for(let k of [-1,1]){
   const a=p.clone().add(V(k*1.05,1.72,-k*1.04)),b=q.clone().add(V(k*1.05,1.72,-k*1.04))
   beam(a,b,.087,wood);beam(a,b,.061,snow)
   if(j%2===0){beam(a,a.clone().add(V(0,-6,0)),.12,wood);bulb(...a.toArray(),1.3,0xffc362)}
  }
 }
}
const newBeam=new T.BoxGeometry()
