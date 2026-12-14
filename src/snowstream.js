import * as T from 'three'
import {tours} from './procession.js'
import {centerOf,surface} from './course.js'

// A short powder shelf grows ahead of the skis. It dissipates behind the
// skier, so neither the next turn nor a previous crossing hides the tree.
export function snowstream(parent,i,time){
 const route=tours[i],n=Math.ceil((route.to-route.launch)/.19)
 const pos=[],indices=[],uv=[],dust=[],seeds=[]
 const origin=centerOf(i)
 for(let j=0;j<=n;j++){
  const d=route.launch+(route.to-route.launch)*j/n
  const p=route.at(d),a=route.at(d-.04),b=route.at(d+.04)
  const l=Math.hypot(a.z-b.z,b.x-a.x)
  const nx=(a.z-b.z)/l,nz=(b.x-a.x)/l
  const z=p.z-origin,y=surface(p.x,z)+p.h
  for(const side of [-1,1]){
   pos.push(p.x+side*nx*1.45,y-.035,z+side*nz*1.45)
   uv.push(side,d)
   const k=j*2
   if(j&&side===1)indices.push(k-2,k-1,k,k,k-1,k+1)
  }
  for(let r=0;r<4;r++){
   const f=j*4+r,offset=.74*Math.sin(f*37.91)
   dust.push(p.x+offset*nx,y+.016,z+offset*nz)
   seeds.push(d,Math.sin(f*76.43),Math.cos(f*17.29))
  }
 }
 const group=new T.Group()
 const markAt={value:0},fade={value:0}
 const colors=[0xffd072,0xffdd8e,0xffbb5a,0x94eeff,0xff8d99,0xffba5f,0xffcf79,0xa4faff,0xa9eeff,0x82ffd1,0xffcc6b]
 const uniforms={time,markAt,fade,glint:{value:new T.Color(colors[i])}}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 const sheet=new T.Mesh(g,new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
  vertexShader:`varying vec2 track;
  void main(){
   track=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`varying vec2 track;
  uniform float markAt,time,fade;uniform vec3 glint;
  void main(){
   float d=markAt-track.y;
   float tail=smoothstep(-12.,-1.,d)*(1.-smoothstep(1.,21.,d));
   if(tail<=.0)discard;
   float y=track.y,x=track.x;
   float ripple=sin(y*1.12+time*.8)*.015+sin(y*2.37-x*3.)*.012;
   float edge=abs(x+.024*sin(.57*y)+ripple);
   float snow=1.-smoothstep(.18,.83,edge);
   float ridge=exp(-abs(edge-.49)*48.);
   float grooves=exp(-abs(abs(x)-.15)*80.)*smoothstep(-.3,1.,d);
   float streak=.05*sin(x*94.+sin(y*1.26+x*9.));
   vec3 pale=mix(vec3(.42,.73,1.02),vec3(1.21,1.42,1.55),snow);
   vec3 col=pale+glint*(ridge*2.9+grooves*.98)+streak;
   gl_FragColor=vec4(col,fade*tail*(snow*.46+.3*ridge+.18*grooves));
  }`
 }))
 group.add(sheet)
 const cloud=new T.BufferGeometry()
 cloud.setAttribute('position',new T.Float32BufferAttribute(dust,3))
 cloud.setAttribute('seed',new T.Float32BufferAttribute(seeds,3))
 const flakes=new T.Points(cloud,new T.ShaderMaterial({
  uniforms,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 seed;
   uniform float markAt,time,fade;varying float power;
   void main(){
    float d=markAt-seed.x;
    float t=clamp(d/26.,0.,1.);
    power=fade*smoothstep(-4.,1.,d)*(1.-smoothstep(3.,27.,d));
    if(power<.001){gl_Position=vec4(2.,0.,0.,1.);gl_PointSize=1.;return;}
    vec3 p=position;
    p.xz+=seed.yz*t*1.86;
    p.y+=(.56+seed.y)*t*1.23-3.3*t*t+.13*sin(time*3.+seed.z*67.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    power*=.48+.52*sin(time*4.+seed.y*95.);
    gl_PointSize=clamp((1.6+power*3.2)*24./max(1.,-mv.z),1.,16.);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`uniform vec3 glint;varying float power;
   void main(){float r=length(gl_PointCoord-.5);
   gl_FragColor=vec4(mix(vec3(.64,.92,1.),glint,power)*power*(exp(-6.*r)+3.6*exp(-16.*r)),1.);
  }`
 }))
 group.add(flakes);parent.add(group)
 return s=>{
  group.visible=s.section===i&&s.circling
  if(!group.visible)return
  markAt.value=s.meters
  fade.value=Math.min(1,s.air*1.16)
 }
}
