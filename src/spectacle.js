import * as T from 'three'
import {V,basic,sin,cos} from './world.js'
import {ease,base} from './course.js'

// The small ascending lanterns are solids. A separate emissive base and
// tapered paper shell share one per-instance transform.
function skyLanterns(parent,x,y,z,updates){
 const paper=new T.CylinderGeometry(.82,.56,1.84,8)
 const tint=[]
 for(let k=0;k<paper.attributes.position.count;k++){
  tint.push(...(paper.attributes.position.getY(k)>0?[.91,.023,.003]:[4,1.8,.35]))
 }
 paper.setAttribute('color',new T.Float32BufferAttribute(tint,3))
 const lights=new T.InstancedMesh(paper,basic(0xffffff,{vertexColors:true}),92)
 lights.frustumCulled=false
 parent.add(lights)
 const lamp=new T.Object3D()
 updates.push((u,t)=>{
  lights.visible=Math.abs(u)<160
  if(!lights.visible)return
  const rise=14*ease((u+112)/97)
  for(let j=0;j<lights.count;j++){
   const side=j%2?1:-1
   const h=(j*7.131+t*(.91+.35*sin(j))+rise)%54
   lamp.position.set(x+side*(15+32*sin(j*7)**2+4*sin(t*.32+j)),y+3+h,z+32*sin(j*9.36))
   lamp.rotation.set(.12*cos(j+t),j,.16*sin(j+t))
   lamp.scale.setScalar((.23+.62*cos(j)**2)*ease(h/5)*ease((54-h)/8))
   lamp.updateMatrix()
   lights.setMatrixAt(j,lamp.matrix)
  }
  lights.instanceMatrix.needsUpdate=true
 })
}

// Each filament lives in world space. Sparks travel along branches and
// spread out above the summit, with depth testing against trees and roofs.
export function spectacle(parent,i,x,d,updates){
 const z=-d,y=base(d)
 if(i===5)skyLanterns(parent,x,y,z,updates)
 const height=[48,32,37,38,32,40,37,31,61,37,60][i]
 const foot=[19,3,2,3,2,0,-1,38,0,4,0][i]
 const radius=[26,14,14,14,15,16,13,16,13,17,48][i]
 const color=[0xffaa36,0xffcf78,0xff922b,0x99eaff,0xff6684,0xffaa33,0xffb84b,0xffcd66,0xffc963,0x85ffda,0xffa443][i]
 const positions=[],params=[]
 for(let j=0;j<(i===10?2400:1280);j++){
  const a=j*2.39996323,phase=(j*.61809)%1,drift=sin(47.6*j)
  const seed=cos(4.7*j)
  if(i===10){
   const k=j%4
   const v=V(sin(a)*cos(j*1.34),sin(j*1.34),cos(a)*cos(j*1.34)).multiplyScalar(13+6*seed)
   positions.push(...v.toArray())
   params.push(k,phase,drift)
  }else{
   positions.push(0,0,0)
   params.push(phase,drift,seed)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('seed',new T.Float32BufferAttribute(params,3))
 const time={value:0},approach={value:0}
 const material=new T.ShaderMaterial({
  uniforms:{time,approach,tint:{value:new T.Color(color)},height:{value:height},radius:{value:radius}},
  defines:{TREE:i},blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  vertexShader:`
   uniform float time,approach,height,radius;
   attribute vec3 seed;
   varying float power;
   void main(){
    vec3 p;
    #if TREE == 10
     float age=fract(.284*time+seed.x*.31+.051*seed.z);
     float signX=mod(seed.x,2.)*2.-1.;
     p=vec3(-78.+signX*(30.+seed.x*7.),54.+seed.x*5.,-32.-seed.x*6.);
     p+=position*(1.-exp(-age*5.));
     p.y-=16.*age*age;
     power=(1.-smoothstep(.34,.96,age))*(1.+seed.y);
    #else
     float f=fract(seed.x+time*.086+approach*.42);
     float a=f*15.708+time*.65+seed.y*.44;
     float r=radius*pow(1.-f,.79)+2.2+seed.z;
     power=smoothstep(0.,.09,f)*(1.-smoothstep(.91,1.,f));
     #if TREE == 3
      float rr=radius*f+seed.y*1.4;
      p=vec3(rr*sin(seed.x*620.),height*(1.-f),rr*cos(seed.x*620.));
     #elif TREE == 8
      p=vec3(r*sin(a),-9.5+f*10.,43.-height*f);
     #elif TREE == 7
      p=vec3(r*sin(a+seed.z),-height*f+seed.y*2.,r*cos(a+seed.z));
     #elif TREE == 4 || TREE == 1 || TREE == 2
      a=seed.x*390.+time*.24;
      p=vec3(r*sin(a),height*f+seed.z*5.,r*cos(a));
     #elif TREE == 6
      a=seed.x*310.+time*.1;
      p=vec3((r+9.)*sin(a),height*pow(f,4.)+seed.y*2.,(r+9.)*cos(a));
     #elif TREE == 9
      a=f*34.5575+time*.19;
      p=vec3(r*sin(a),height*f+seed.z,r*cos(a));
     #else
      p=vec3(r*sin(a),height*f+seed.y*1.53,r*cos(a));
     #endif
    #endif
    power*=.41+.59*pow(.5+.5*cos(seed.y*145.+time*4.),4.);
    #if TREE != 10
     power*=.54;
    #endif
    power*=smoothstep(0.,.34,approach);
    vec4 pos=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*pos;
    gl_PointSize=clamp((4.+10.*power)*58./max(1.,-pos.z),2.,54.);
   }`,
  fragmentShader:`uniform vec3 tint;varying float power;
   void main(){
    float a=length(gl_PointCoord-.5);
    gl_FragColor=vec4(power*(tint*1.73*exp(-8.*a)+vec3(3.4)*exp(-30.*a)),1.);
   }`
 })
 const sparks=new T.Points(g,material)
 sparks.position.set(i===10?0:x,y+foot,z)
 sparks.frustumCulled=false
 parent.add(sparks)
 updates.push((u,t)=>{
  time.value=t
  approach.value=ease((u+131)/103)
  sparks.visible=u> -131&&u<104
 })
}
