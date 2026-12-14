import * as T from 'three'
export const V=(...a)=>new T.Vector3(...a), {sin,cos,abs,max,min,PI}=Math
export const clamp=(x,l,h)=>min(h,max(l,x)), mix=(a,b,k)=>a+(b-a)*k
export function smooth(a,b,x){const f=clamp((x-a)/(b-a),0,1);return f*f*(3-2*f)}
let seed=33165
export function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
export const start=182
export const path=z=>smooth(26,67,z)*(10.2*sin((z-34)*.051)+4.6*sin(z*.082)+4)+smooth(120,184,z)*12
let piste
export function usePiste(sample){piste=sample}
export function ground(x,z){
 if(piste)return piste(x,z)
 const q=max(0,z-26), off=abs(x-path(z))
 const h=q*.248*smooth(0,20,q)+smooth(28,65,z)*(1.4*sin(q*.075)+.51*sin(q*.113))
 const bank=smooth(5.2,13.5,off), side=smooth(12,90,off)
 const land=bank*(.72+.44*sin(x*.28+z*.087)+.41*cos(z*.29)+.19*cos(x*1.2-z*.7))+
 side*(7+5*sin(z*.059+x*.03)+3*sin(x*.14)+16*sin(z*.025-x*.03)) + smooth(38,95,off)*(x<0?16:-9)
 const hill=smooth(-24,-175,z)*(21+15*cos(.047*x+z*.014)+7*sin(.1*x-z*.044))
 return h+hill+land*smooth(10,36,Math.hypot(x,z+10))+.039*sin(.5*x+z*.19)*sin(.29*z)*smooth(26,48,z)
     -3.1*smooth(8.3,5.4,abs(z-16.5-.72*sin(x*.15)))
}
export const deck=(x,z)=>abs(x)<2.48&&z>=7&&z<=26
export function floor(x,z){if(piste)return piste(x,z);return deck(x,z)?.09+.28*sin((z-7)/19*PI):z<-.6&&x*x+(z+10)**2<95?.08:ground(x,z)}
export const scene=new T.Scene(), cam=new T.PerspectiveCamera(58,1,.045,1700)
export const textures={}, blocks=[]
export const basic=(color,p={})=>new T.MeshBasicMaterial({color,...p})
export const mat=(color,p={})=>new T.MeshStandardMaterial({color,...p})
export const mesh=(g,m,parent=scene)=>{const o=new T.Mesh(g,m);parent.add(o);return o}
export const box=new T.BoxGeometry(),ball=new T.SphereGeometry(1,12,9),rod=new T.CylinderGeometry(1,1,1,10),panel=new T.PlaneGeometry()
const batches=new Map(), dummy=new T.Object3D(), up=V(0,1,0)
export function place(g,m,x,y,z,w,h,d,rot=0,tint){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
 if(typeof rot==='number')dummy.rotation.set(0,rot,0)
 else if(rot.isQuaternion)dummy.quaternion.copy(rot)
 else dummy.rotation.set(...rot)
 dummy.updateMatrix()
 const key=g.id+'/'+m.id
 if(!batches.has(key))batches.set(key,{g,m,records:[]})
 batches.get(key).records.push([dummy.matrix.clone(),tint])
}
export function beam(a,b,r,m,g=rod){
 const mid=a.clone().lerp(b,.5),v=b.clone().sub(a)
 place(g,m,...mid.toArray(),r,v.length(),r,new T.Quaternion().setFromUnitVectors(up,v.normalize()))
}
export function flush(parent=scene){
 for(const {g,m,records} of batches.values()){
  const o=new T.InstancedMesh(g,m,records.length)
  records.forEach(([matrix,tint],i)=>{o.setMatrixAt(i,matrix);if(tint!=null)o.setColorAt(i,new T.Color(tint))})
  o.castShadow=!m.isMeshBasicMaterial && !m.transparent;o.receiveShadow=o.castShadow;parent.add(o)
 }
 batches.clear()
}
export function canvasTex(n,paint){
 const c=document.createElement('canvas');c.width=c.height=n;paint(c.getContext('2d'),n)
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
export async function load(){
 await Promise.all(['mountain','branch','bark','firs','snowColor','snowNormals','alpine','alpineNormals','chalet'].map(async name=>{
  const tex=await new T.TextureLoader().loadAsync(globalThis.snowTextures?.[name] ?? import.meta.env.BASE_URL+'textures/'+name+'.webp')
  if(!name.endsWith('Normals'))tex.colorSpace=T.SRGBColorSpace
  if(!['mountain','firs','branch'].includes(name))tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.anisotropy=4;textures[name]=tex
 }))
 textures.bark.wrapS=textures.bark.wrapT=T.RepeatWrapping
 textures.glow=canvasTex(128,(c,s)=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  for(const [f,a] of [[0,1],[.06,.93],[.18,.44],[.48,.13],[1,0]])g.addColorStop(f,'rgba(255,255,255,'+a+')')
  c.fillStyle=g;c.fillRect(0,0,s,s)
 })
}
export const sun=new T.DirectionalLight(0xffd6aa,2.72)
export function sky(){
 scene.fog=new T.FogExp2(0xabc4e1,.00355)
 const hemi=new T.HemisphereLight(0xc5d9ff,0xc2c9de,1.54)
 scene.add(hemi,sun,sun.target)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:200})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.032;sun.shadow.bias=-.00022
 textures.mountain.wrapS=T.MirroredRepeatWrapping
 const bg=mesh(new T.SphereGeometry(1120,80,50),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{pano:{value:textures.mountain}},
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform sampler2D pano;
  void main(){
   vec3 p=normalize(v);
   float u=.44+atan(p.x,-p.z)/3.14159265;
   float t=asin(p.y)*.92+.403;
   vec3 col=texture2D(pano,vec2(u,clamp(t,.003,.998))).rgb;
   col=mix(col,vec3(.175,.335,.59),smoothstep(.86,1.44,t));
   col=mix(col,vec3(.54,.67,.81),1.-smoothstep(-.18,.24,t));
   float sun=length(p-normalize(vec3(-.69,.28,-1.)));
   col+=vec3(1.,.67,.32)*(.23*exp(-sun*3.7)+.5*exp(-sun*15.)+2.*exp(-sun*160.));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`
 }));bg.renderOrder=-2
 return bg
}

// Only trail props between the chase camera and the skier dissolve.
// Keep the snow deck, water, mountain and rider in the depth buffer.
export const clearDistance={value:0}
export function fadeForeground(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.clearDistance=clearDistance
  shader.fragmentShader='uniform float clearDistance;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
   #include <clipping_planes_fragment>
   float zView=1./gl_FragCoord.w;
   if(zView<clearDistance){
    float dissolve=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
    if(zView<clearDistance*(.74+.26*dissolve))discard;
   }`)
 }
}
