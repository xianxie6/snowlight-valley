import * as T from 'three'
import {centerOf} from './course.js'
import {mat,textures,canvasTex,cos,sin} from './world.js'

// Orthographic contact and soft, long oblique shadows, sampled in snow coordinates.
// One continuous atlas prevents hard cutoffs at the boundaries of the forest tiles.
export function shadowAtlas(){
 const canvas=document.createElement('canvas')
 canvas.width=768;canvas.height=4096
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white';ctx.fillRect(0,0,768,4096)
 const atlas=new T.CanvasTexture(canvas)
 atlas.wrapT=T.RepeatWrapping;atlas.anisotropy=4
 ctx.translate(384,0);ctx.scale(768/150,4096/2200)
 function shadow(x,d,h,w=1,opacity=.43){
  if(Math.abs(x)>70)return
  const draw=q=>{
   ctx.save();ctx.translate(x,q)
   ctx.rotate(-.59)
   const r=h*.31*w
   const g=ctx.createRadialGradient(0,0,0,0,0,r)
   g.addColorStop(0,'#10141fe0');g.addColorStop(.48,'#23283677');g.addColorStop(1,'#00000000')
   ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r)
   ctx.fillStyle='rgba(6,13,38,'+opacity+')'
   ctx.beginPath();ctx.moveTo(0,0)
   for(const side of [-1,1]){
    for(let j=0;j<40;j++){
     const t=side<0?j/39:1-j/39
     ctx.lineTo(h*(.11+1.6*t),side*h*w*(1-t)*(.138+.048*sin(4.7*j+x)+.025*cos(j*3.7)))
    }
   }
   ctx.closePath();ctx.fill();ctx.restore()
  }
  draw(d);if(d<140)draw(d+2200);if(d>2060)draw(d-2200)
 }
 return {atlas,shadow}
}
export function snowMaterial(atlas,night,lakeCenter=0){
 const snow=mat(0xf7faff,{roughness:.79,vertexColors:true,normalMap:textures.snowNormals,
  normalScale:new T.Vector2(.68,.68)})
 const grain=canvasTex(512,(c,n)=>{
  const im=c.createImageData(n,n)
  let seed=77
  for(let i=0;i<im.data.length;i+=4){
   seed=seed*16807%2147483647
   im.data[i]=im.data[i+1]=im.data[i+2]=seed%256;im.data[i+3]=255
  }
  c.putImageData(im,0,0)
 })
 snow.customProgramCacheKey=()=>lakeCenter?'lakeshore':'powder'
 snow.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{grain:{value:grain},aoMapLong:{value:atlas},powder:{value:textures.snowColor},twilight:night})
  s.vertexShader='varying vec3 terrain;varying float edge;attribute float lane;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrain=position;edge=lane;')
  s.fragmentShader='varying vec3 terrain;varying float edge;uniform sampler2D grain,aoMapLong,powder;uniform float twilight;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=terrain.xz;
   float fleck=texture2D(grain,p*.16).r;
   float broad=texture2D(grain,p*.003).r-.5;
   float ripple=texture2D(grain,vec2(p.x+.7*broad,p.y*.33)*.012).r;
   ${lakeCenter?`
   vec2 shore=p+vec2(0.,${lakeCenter.toFixed(1)});
   float radius=length(shore);
   vec2 winds=mat2(.78,-.63,.63,.78)*shore;
   broad=texture2D(grain,winds*vec2(.00018,.00035)).r-.5;
   float rough=texture2D(powder,p*.089).r;
   float bank=radius+.36*broad+.23*rough+.055*fleck;
   if(bank<35.55)discard;
   `:''}
   float sunshade=texture2D(aoMapLong,vec2(.5+p.x/150.,1.+p.y/2200.)).r;
   sunshade=mix(1.,sunshade,1.-smoothstep(53.,75.,abs(p.x)));
   float nearTrack=1.-smoothstep(4.4,7.1,abs(edge));
   float comb=edge+.115*sin(.5*p.y)+.014*ripple;
   float stripe=cos(83.*comb)*(1.-smoothstep(.22,2.6,fwidth(comb)*65.));
   float rib=pow(.5+.5*cos(2.1*comb),48.);
   float crust=texture2D(powder,p*.144+.009*broad).r;
   float drift=texture2D(powder,p*.024).r;
   vec3 shade=mix(vec3(.26,.39,.62),vec3(.53,.64,.87),twilight);
   diffuseColor.rgb*=mix(shade,vec3(1.),sunshade);
   diffuseColor.rgb*=mix(vec3(.76,.86,1.),vec3(1.08,1.025,.98),smoothstep(-.44,.42,broad+.14*sin(p.y*.36)));
   diffuseColor.rgb*=.86+.17*crust+.12*drift+.068*broad+.037*(ripple-.5)+.025*sin(6.*p.x+1.27*p.y+3.4*ripple)+.13*(fleck-.5)+nearTrack*(.066*stripe-.078*rib);
   diffuseColor.rgb+=max(0.,fleck-.86)*sunshade*2.;
   float along=-p.y;
   // Paired, weathered carving grooves, with a raised sun-facing lip.
   float path1=1.94*sin(.131*p.y)+.72*sin(p.y*.25);
   float path2=2.4*cos(.093*p.y+1.27)+.58*sin(p.y*.21);
   vec2 rut=abs(vec2(edge-path1,edge-path2))-.167;
   float aa=max(.008,fwidth(edge)*.51);
   vec2 shadow=1.-smoothstep(vec2(.013),vec2(.044+aa),abs(rut));
   vec2 lip=1.-smoothstep(vec2(.018),vec2(.06+aa),abs(rut-.058));
   float relief=(.62+.32*drift)*(1.-smoothstep(.03,.19,aa));
   diffuseColor.rgb+=dot(.108*lip-.217*shadow,vec2(.91,.64))*relief*diffuseColor.rgb;
   float lanterns=(1.-smoothstep(12.,33.,abs(along-${centerOf(5).toFixed(1)})))*exp(-.052*edge*edge);
   float iceStar=exp(-abs(along-${centerOf(7).toFixed(1)})*.173-.22*abs(p.x));
   diffuseColor.rgb+=vec3(.76,.113,.016)*lanterns+vec3(.81,.38,.087)*iceStar;
   float cabin=(1.-smoothstep(55.,85.,abs(along-${centerOf(5).toFixed(1)})))*exp(-.22*abs(abs(edge)-9.));
   ${lakeCenter?`
   float wash=1.-smoothstep(60.,91.,radius);
   float angle=atan(shore.x,shore.y);
   float side=(fract(angle*43./6.2831853+.5)-.5)*5.28;
   float dist=length(vec2(side,radius-36.15));
   float lipShade=smoothstep(35.5,36.1,bank);
   float sweep=texture2D(powder,winds*vec2(.012,.075)+.13*broad).r;
   float streak=texture2D(grain,winds*vec2(.00052,.0032)+.0004*broad).r;
   float shelter=.19+.81*sunshade;
   diffuseColor.rgb*=mix(vec3(.34,.59,.74),vec3(1.),shelter);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.27,.58,.94)*(.69+.58*sweep+.17*rough+.44*broad+.22*streak)
      *(.53+.47*lipShade),wash);
   diffuseColor.rgb+=vec3(2.6,1.37,.39)*exp(-1.05*dist);
   `:''}
   float fire=(1.-smoothstep(8.,19.,abs(along-${centerOf(0).toFixed(1)})))*exp(-.36*abs(abs(edge)-6.));
   diffuseColor.rgb+=vec3(1.7,.44,.055)*(cabin+fire)*(.74+.26*cos(along*.449));
  `)
 }
 return snow
}
