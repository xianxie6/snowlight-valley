import * as T from 'three'
import {V,mesh,ball,place,beam,mat,basic,textures,canvasTex,PI,cos,sin} from './world.js'
import {base,surface} from './course.js'
import {lakeLights,irradiance} from './lakeLights.js'
import {circuits} from './circuit.js'

const tau=2*PI
// Long stress faults radiate from the shore. Store the fine white core
// and soft scattering independently of the moving specular glints.
function fissures(random,center,bulb){
 return canvasTex(2048,(ctx,n)=>{
  ctx.fillStyle='black';ctx.fillRect(0,0,n,n)
  ctx.translate(n/2,n/2)
  const f=n/72
  ctx.lineCap='round'
  for(let i=0;i<115;i++){
   const a=i*2.39996,x0=35.7*sin(a),z0=35.7*cos(a)
   let x=x0,z=z0,dir=a+(random()-.5)*2.4
   const steps=4+Math.floor(random()**2*19)
   for(let j=0;j<steps;j++){
    const k=1-j/steps,len=.33+random()**2*2.1
    const u=x-len*sin(dir),v=z-len*cos(dir)
    ctx.beginPath()
    ctx.moveTo(x*f,z*f);ctx.lineTo(u*f,v*f)
    ctx.strokeStyle='rgba(255,255,255,'+(.08*k)+')';ctx.lineWidth=9*k;ctx.stroke()
    ctx.strokeStyle='rgba(255,255,255,'+(.44+.51*k)+')';ctx.lineWidth=2.4*k;ctx.stroke()
    if(random()<.18){
     const branch=dir+1.4*(random()-.5)
     ctx.beginPath();ctx.moveTo(u*f,v*f)
     ctx.lineTo(f*(u-2*k*sin(branch)),f*(v-2*k*cos(branch)))
     ctx.lineWidth=k;ctx.stroke()
    }
    if(j===4&&i%2===0&&Math.hypot(u,v)<34.6)
     bulb(center.x+u,center.y-.13,center.z+v,1.3+1.5*random(),0xb9e4ff)
    x=u;z=v;dir+=(random()-.5)*.65
   }
  }
 })
}

// Use lake-local metres for cracks and trapped air so they don't move
// with the camera or slide at the wrap between laps.
function iceLayers(parent,center,cracks,lighting,detail){
 const uniforms={...lighting,detail:{value:detail},faults:{value:cracks},stone:{value:textures.alpine},grain:{value:textures.snowNormals}}
 const vertexShader=`
  varying vec2 q;
  varying vec3 eye;
  void main(){
   q=position.xy;
   vec4 p=modelMatrix*vec4(position,1.);
   eye=cameraPosition-p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`
 const common=`
  varying vec2 q;
  varying vec3 eye;
  uniform sampler2D faults,stone,grain,detail;
  uniform float time;
  ${irradiance}
  float hash(vec2 p){
   vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
  }
  float noiseAt(vec2 x){
   vec2 p=floor(x),f=fract(x);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(p),hash(p+vec2(1.,0.)),f.x),
              mix(hash(p+vec2(0.,1.)),hash(p+1.),f.x),f.y);
  }
  float frost(vec2 xy){
   mat2 spin=mat2(1.61,-1.36,1.36,1.61);
   float m=.54*noiseAt(xy);xy=spin*xy+2.;
   m+=.28*noiseAt(xy);xy=spin*xy-7.;
   return m+.13*noiseAt(xy)+.05*noiseAt(spin*xy);
  }
  float veins(vec2 uv){return texture2D(faults,uv).g;}
  float cloud(vec2 uv){return texture2D(stone,uv).r;}
 `
 function layer(depth,clear,fragment){
  const m=new T.ShaderMaterial({uniforms,vertexShader,transparent:clear,
   depthWrite:!clear,fragmentShader:common+fragment})

  if(!clear){
   // A dark concave bed backing the transparent surface, including
   // the sides that would otherwise show the snowy terrain underneath.
   const rings=new T.PlaneGeometry(74,74,112,112)
   const p=rings.attributes.position
   for(let j=0;j<p.count;j++){
    const r=Math.hypot(p.getX(j),p.getY(j))
    p.setZ(j,7.72*Math.min(1,Math.max(0,(r-30)/5.1))**2)
   }
   const floor=mesh(rings,m,parent)
   floor.position.copy(center);floor.position.y-=depth
   floor.rotation.x=-PI/2
   return
  }
  const sheet=mesh(new T.CircleGeometry(36.4,256),m,parent)
  sheet.rotation.x=-PI/2;sheet.position.copy(center);sheet.position.y-=depth
  sheet.renderOrder=3
 }
 layer(8,false,`
  void main(){
   float r=length(q);
   if(r>36.3)discard;
   vec2 warp=texture2D(grain,q*.009).rg-.5;
   float haze=cloud(q*.024+warp*.035)+.44*cloud(q*.064);
   float lace=veins(q*.017+.01*warp);
   float scatter=frost(q*.17+warp*.071);
   float depth=clamp(haze*.48+1.7*(scatter-.38)+.14*smoothstep(11.,31.,r),0.,1.);
   vec3 c=mix(vec3(.0001,.009,.034),vec3(.001,.103,.209),depth*depth);
   c+=vec3(.016,.071,.132)*(lace+.26*cloud(q*.12));
   // Soft shadow on the bed, separated from the tips by several metres.
   float h=clamp((28.+q.y)/57.,0.,1.);
   float width=16.7*pow(1.-h,.81)+1.1;
   float shade=(1.-smoothstep(width-3.,width+5.,abs(q.x-1.55)+3.*(scatter-.5)))
             *(1.-smoothstep(27.,32.,abs(q.y)));
   c*=1.-.78*shade;
   c+=vec3(.001,.038,.052)*smoothstep(25.,34.,r)*scatter;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`)
 layer(.042,true,`
  void main(){
   vec3 dir=normalize(eye);
   float r=length(q);
   vec2 warp=texture2D(grain,q*.017).rg-.5;
   float mist=cloud(q*.047+warp*.026);
   float grainy=cloud(q*.23+warp*.031);
   float snow=cloud(q*.079+warp*.04);
   float frostline=frost(q*.26+.14*warp);
   float veil=smoothstep(.28,.89,mist*.24+grainy*.29+snow*.26+frostline*.83);
   float edge=smoothstep(19.,36.,r+4.6*(frostline-.39));
   float feather=smoothstep(25.,36.,r+mist*2.2+warp.x*.9)*veil*veil;
   float rim=smoothstep(34.66,36.2,r+snow+warp.y*.94);
   float fres=pow(1.-abs(dir.y),3.);
   vec2 a=q*.018+warp*.002;
   vec2 b=mat2(.63,.78,-.78,.63)*q*.029;
   // The underside of each fracture sits below its surface lip. The
   // displacement changes with the viewing ray, never with elapsed time.
   vec3 through=refract(-dir,vec3(0.,1.,0.),.76);
   vec2 travel=vec2(through.x,-through.z)/max(.35,-through.y);
   vec2 lower=travel*(1.04+.85*frostline);
   float split=veins(a);
   float deep=veins(a+.018*lower);
   float crack=max(split,veins(b+lower*.029)*(.26+.64*edge));
   float wall=veins(a+.009*lower);
   float facet=abs(split-deep)*(.4+.6*edge);
   float tiny=veins(q*.059+warp*.006);
   float scatter=cloud(q*.14+.036*warp);
   float shard=max(0.,crack-.032)*(.12+.85*edge+veil*.48)
               +edge*tiny*.52+mist*feather*.28;
   // Frost builds up where fine fractures meet. Small crystal faces
   // flash independently as the viewing direction changes.
   float patches=smoothstep(.36,.84,veil+.51*crack+.16*tiny);
   float glint=pow(max(0.,cos(83.*mist+14.*dir.x+7.*dir.z+.35*time)),10.);
   shard+=edge*(.045*patches*veil+tiny*glint*1.23);
   shard*=.49+1.17*frostline;
   shard+=edge*.28*(wall+.7*deep)+.14*facet;
   vec2 uv=q/72.+.5;
   shard+=texture2D(detail,uv).r*.79+texture2D(detail,uv+lower/72.).r*.29;
   float flash=pow(max(0.,sin(3.*q.x+q.y+time*.93)),6.);
   shard+=1.63*flash*smoothstep(.22,.6,crack)*glint;
   vec3 body=vec3(.002,.048,.124)+vec3(.025,.17,.38)*veil;
   float opacity=.013+.023*mist+.46*fres+.065*edge+.29*feather+.63*rim;
   // Cloudy white plates at the shore and a polished central window.
   float rime=smoothstep(30.7,36.5,r+1.98*(frostline-.42)+1.1*warp.y);
   float hoar=rime*smoothstep(.27,.68,veil+.18*grainy+.34*tiny);
   shard+=hoar*(.081+.34*grainy+.19*patches);
   opacity+=.28*hoar;
   vec3 reflected=reflect(-dir,normalize(vec3(.135*warp.x,1.,.135*warp.y)));
   float sheen=pow(max(0.,dot(reflected,normalize(vec3(-.29,1.,.38)))),36.);
   // Pale striations mark the fracture faces caught in the skylight.
   float splinter=abs(deep-split)*smoothstep(.16,.61,veil+.16*scatter);
   float spec=pow(max(0.,dot(reflected,normalize(vec3(.4,.94,-.23)))),23.);
   shard+=edge*(.72*spec+.21*glint)*splinter;
   float bounce=lamplight(vec3(q.x+travel.x,-.67,-q.y+travel.y));
   vec3 c=body*opacity;
   c+=vec3(.28,.57,.99)*(shard*.92+.12*feather*scatter);
   c+=vec3(.134,.18,.27)*rim;
   c+=vec3(.028,.083,.14)*edge*pow(veil,3.)*(.48+.53*glint);
   c+=vec3(.36,.56,.87)*fres*.72;
   c+=vec3(.19,.39,.56)*sheen*(.078+.21*veil+.34*facet);
   c+=vec3(.61,.29,.042)*bounce*(.075+.86*shard);
   float alpha=min(1.,opacity+.48*shard+.18*sheen+.21*bounce);
   gl_FragColor=vec4(c/alpha,alpha);
   #include <colorspace_fragment>
  }`)
}

// Separate layers of gas pockets embedded in the ice. A bright crescent
// on the upper rim and a dim lower reflection keep their centres clear.
function inclusions(parent,center,random){
 const points=[],size=[]
 for(let group=0;group<76;group++){
  const a=random()*tau,r=10+23*random(),span=1+5*random()
  const x=sin(a)*r,z=cos(a)*r
  for(let j=0;j<24;j++){
   const f=random()-.5
   points.push(x+1.7*(random()-.5)+f, -.14-random()*1.8,z+span*f)
   size.push(.05+random()**4*(group%4?.44:.86))
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('diameter',new T.Float32BufferAttribute(size,1))
 const cloud=new T.Points(g,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute float diameter;
   varying float power;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    float px=diameter*projectionMatrix[1][1]*570./max(1.,-p.z);
    power=min(1.,px*.37);
    gl_PointSize=clamp(px,1.5,32.);
   }`,
  fragmentShader:`varying float power;
   void main(){
    vec2 d=2.*gl_PointCoord-1.;
    float r=length(d);
    float halo=exp(-13.*abs(r-.77))*(.34-.24*d.y);
    float gloss=exp(-34.*dot(d+vec2(.28,.54),d+vec2(.28,.54)));
    gl_FragColor=vec4(vec3(.43,.78,1.)*power*(halo+1.35*gloss),1.);
   }`
 }))
 cloud.position.copy(center);parent.add(cloud)
}

export function iceLake(parent,d,cracks,bulb,updates){
 const c=circuits[8],center=V(c.x,base(d),-d+c.z)
 let seed=147
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 inclusions(parent,center,random)
 const lighting=lakeLights(parent,center,updates)
 submergedFir(center,random,bulb,lighting)
 iceLayers(parent,center,cracks,lighting,fissures(random,center,bulb))
}

// The tree lies along the lake floor. Thick boughs sit deeper than
// the branch tips, copper wire and bulbs laid over the crown.
function submergedFir(center,random,bulb,lighting){
 const at=(x,z,depth)=>V(center.x+x,center.y-depth,center.z+z)
 const width=t=>16.6*(1-t)**.81+.26
 const spine=t=>25.6-54*t
 const bough=new T.PlaneGeometry(1,1,12,4).translate(.48,0,0)
 const p=bough.attributes.position
 for(let j=0;j<p.count;j++){
  const x=p.getX(j)
  p.setY(j,p.getY(j)-.088*sin(PI*x))
  p.setZ(j,.076*sin(PI*x)+.09*p.getY(j)*cos(5*x))
 }
 const fir=basic(0xffffff,{map:textures.branch,alphaTest:.38,side:T.DoubleSide,fog:false})
 fir.onBeforeCompile=s=>{
  s.uniforms.heads=lighting.heads
  s.uniforms.origin={value:center}
  s.vertexShader='uniform vec3 origin; varying vec3 branchPos; varying float exposure;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   branchPos=(instanceMatrix*vec4(position,1.)).xyz-origin;
   // Separate the darker branch bases from the light-catching tips.
   vec3 axis=normalize(instanceMatrix[0].xyz);
   exposure=.66+.43*position.x-.33*axis.x-.26*axis.z;
  `)
  s.fragmentShader=irradiance+'varying vec3 branchPos; varying float exposure;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float lum=dot(diffuseColor.rgb,vec3(.27,.61,.12));
   float top=smoothstep(-6.4,-1.2,branchPos.y);
   float light=lamplight(branchPos);
   float green=pow(lum,.66)*exposure*(.34+1.08*top);
   diffuseColor.rgb=vec3(.0005,.006,.011)+green*mix(vec3(.015,.115,.16),vec3(.057,.329,.189),top);
   diffuseColor.rgb+=vec3(1.,.53,.078)*light*(.28+2.35*green);
  `)
 }
 const wood=basic(0x493721,{fog:false})
 beam(at(0,28,5.6),at(0,-29,3.1),.35,wood)
 for(let k=0;k<30;k++){
  const t=k/30
  for(const side of [-1,1]){
   const z=spine(t)+.74*(random()-.5)
   const reach=width(t)*(.83+.25*random())*(.95+.12*cos(k*1.76))
   for(let layer=0;layer<4;layer++){
    const angle=.19+.314*layer+random()*.18
    const len=reach*(1.03-layer*.13)
    const depth=6.44-.96*layer-1.36*t
    const yaw=side===1?-angle:PI+angle
    const tint=new T.Color(.86,.94,1).multiplyScalar(.38+.12*layer+.35*random())
    place(bough,fir,...at(0,z,depth).toArray(),len,len*.46,len*.75,[-PI/2,0,yaw],tint)
    for(let j=0;j<8;j++){
     const f=.19+j*.104
     const q=at(side*len*f*cos(angle),z+len*f*sin(angle),depth-.14-.78*f+.29*sin(k*1.7+j))
     const length=(.18+random()*.24)*len+.65
     const a=yaw+side*(j%2?.51:-.59)+random()*.32
     const light=tint.clone().multiplyScalar(.92+random()*.87)
     place(bough,fir,...q.toArray(),length,.59*length,length,
      [-PI/2+.49*(random()-.5),.13*sin(j),a],light)
    }
   }
  }
 }
 const copper=basic(0xac6a28,{fog:false})
 const gold=mat(0xffc262,{metalness:.53,roughness:.21,emissive:0x895113,fog:false})
 const ruby=mat(0xab1721,{metalness:.32,roughness:.19,emissive:0x520905,fog:false})
 // Polished baubles mirror the passing bulbs. Use the sphere's normal
 // rather than a camera-facing sparkle so that glints track the orbit.
 for(const glass of [ruby,gold]){
  glass.onBeforeCompile=s=>{
   s.uniforms.heads=lighting.heads
   s.uniforms.origin={value:center}
   s.vertexShader='uniform vec3 origin; varying vec3 globe;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    globe=(instanceMatrix*vec4(position,1.)).xyz-origin;
   `)
   s.fragmentShader=irradiance+'varying vec3 globe;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 L=normalize(vec3(-.48,.73,.61));
    float spec=pow(max(0.,dot(reflect(-normalize(vViewPosition),normal),L)),14.);
    outgoingLight+=vec3(1.,.8,.41)*spec*1.74;
    outgoingLight+=vec3(1.,.49,.08)*lamplight(globe)*(.61+2.*spec);
    #include <opaque_fragment>
   `)
  }
 }
 for(let j=0;j<7;j++){
  const t=.023+.137*j,w=width(t)*.94
  const position=u=>at((u*2-1)*w,spine(t)+w*(.26*sin(u*PI)+.049*sin(u*PI*3+j)),1.55+2.04*(2*u-1)**2)
  for(let n=0;n<60;n++){
   const v=position(n/60)
   beam(v,position((n+1)/60),.043,copper)
   if(n%3===0)place(ball,gold,...v.toArray(),.09,.09,.09)
   if(n%9===4){
    const r=.19+.32*random()
    place(ball,random()<.38?ruby:gold,v.x,v.y,v.z+r,r,r,r)
    bulb(v.x-.32*r,v.y+.88*r,v.z+r*.67,.92,0xffe2a0)
   }
  }
 }
 for(let j=0;j<242;j++){
  const t=random()*.93,w=width(t)
  const r=.09+random()**2*.28
  const p=at((2*random()-1)*w,spine(t)+random()*3,1.36+random()*1.48)
  place(ball,j%4?gold:ruby,...p.toArray(),r,r,r)
  if(j%4)bulb(p.x,p.y+r,p.z,.53+random()*.52,0xffbf5b)
 }
 const star=at(0,-30.55,1.18)
 const ray=new T.OctahedronGeometry()
 const crystal=basic(new T.Color(3.5,1.42,.31),{fog:false})
 for(let k=0;k<12;k++){
  const a=k*PI/6,r=k%3===0?2.76:k%2?1.71:1.37
  place(ray,crystal,star.x+sin(a)*r*.48,star.y,star.z+cos(a)*r*.48,.119,.13,r*.54,a)
 }
 bulb(...star.toArray(),13.7,0xffbd49,-4)
}

// Radial, overlapping branches read as conifers from directly above.
// Leave the approach and runout free of branches, including the camera.
export function shorePines(d,shadow){
 const limb=new T.PlaneGeometry(1,1,6,3).translate(.48,0,0)
 const p=limb.attributes.position
 for(let j=0;j<p.count;j++){
  const x=p.getX(j)
  p.setZ(j,.042*sin(8*x)-.1*sin(PI*x)-.28*Math.abs(p.getY(j)))
 }
 const bough=basic(0xffffff,{map:textures.branch,alphaTest:.46,side:T.DoubleSide,fog:false})
 const stalk=basic(0x243144),trunk=new T.CylinderGeometry(.14,1,1,7)
 let seed=3691
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const planted=[]
 for(let i=0;i<450;i++){
  const a=i*2.4,r=44.5+random()*46
  const x=r*sin(a),z=r*cos(a)
  if(Math.abs(x)<25||x>0&&x<37&&z<0||z< -72||z>93)continue
  const height=6.5+random()**1.1*16.7
  if(planted.some(([px,pz,h])=>Math.hypot(x-px,z-pz)<.28*(height+h)))continue
  planted.push([x,z,height])
  const y=surface(x,z-d)-.5
  shadow(x,d-z,height,1.53,.79)
  place(trunk,stalk,x,y+.48*height,z-d,.022*height,height,.022*height)
  const n=height<9?80:127
  for(let j=0;j<n;j++){
   const t=j/n,b=j*2.399+random()*.36
   const len=height*(.325-.298*t)*(.8+.44*random())
   const light=(.15+1.09*t+.29*random())*(.9+.62*cos(b-.81))
   const tint=new T.Color(.64,.83,1.16).multiplyScalar(light)
   // Rotate the spray around the trunk after pitching its long axis.
   const rot=[-1.1-.21*random(),b,-.42+.57*t,'YZX']
   place(limb,bough,x,y+height*(.15+.85*t),z-d,len,len*.61,len*.52,rot,tint)
  }
 }
}
