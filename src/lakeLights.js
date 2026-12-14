import * as T from 'three'
import {V,PI,sin,cos} from './world.js'

// A strand winds around both faces of the submerged crown. Its coordinate
// system is local to the lake, including when the route wraps downhill.
const tau=2*PI, turns=6.68, waves=4, period=16
function strand(t,point){
 const a=t*tau*turns-.93
 const w=17.92*(1-t)**.81+.56
 const radius=3.24-1.63*t
 return point.set(sin(a)*w,-radius-1.04+radius*cos(a),28.55-58.1*t)
}

// Shared by the needles and the underside of the ice. The moving lamps
// illuminate surfaces in three dimensions, including behind the tree.
export const irradiance=`
 uniform vec3 heads[${waves}];
 float lamplight(vec3 p){
  float v=0.;
  for(int i=0;i<${waves};i++){
   vec3 delta=p-heads[i];
   float falloff=1./(1.+dot(delta,delta)*.27);
   v+=falloff*falloff;
  }
  return v;
 }
`

export function lakeLights(parent,center,updates){
 const time={value:0},heads={value:Array.from({length:waves},()=>V())}
 const uniforms={heads,time}
 const advance=(u,t)=>{
  time.value=t
  heads.value.forEach((p,i)=>strand((t/period+i/waves)%1,p))
 }
 advance(0,0)
 updates.push(advance)
 const data=[],positions=[]
 let seed=8752
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const point=V()
 function particles(count,kind){
  for(let j=0;j<count;j++){
   const t=j/count
   strand(t,point)
   const spread=kind===0?.09:kind===1?.24+1.5*random()**3:0
   positions.push(point.x+spread*(random()-.5)*2,point.y+spread*(random()-.5)*.61,point.z+spread*(random()-.5)*2)
   data.push(t,kind,random(),random())
  }
 }
 particles(670,0) // fixed sockets
 particles(1730,1) // luminous dust along the wire
 particles(1320,2) // slower, wider orbit
 particles(420,3) // moving filaments
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('light',new T.Float32BufferAttribute(data,4))
 const lights=new T.Points(geo,new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   attribute vec4 light;
   uniform float time;
   varying vec3 hue;
   varying float flare;
   const float tau=6.2831853;
   void main(){
    float t=light.x, kind=light.y, seed=light.z, seed2=light.w;
    vec3 local=position;
    float size=.95+.86*seed2;
    float phase=tau*seed;
    float twinkle=pow(.5+.5*sin(phase+time*(1.8+seed2*3.7)),4.);
    // Small individual bulbs remain visible between the travelling peaks.
    float wave=fract((time/${period}.-t)*${waves}.+.095)-.095;
    float peak=exp(-wave*wave*1090.);
    float trail=exp(-abs(wave)*7.8)*smoothstep(-.09,0.,wave);
    float bright=.64+.26*twinkle+1.17*trail;
    flare=peak;
    if(kind==1.){
     size*=.52+.33*seed;
     local+=vec3(sin(phase+time),0.,cos(phase+time))*.13;
     bright*=.28+twinkle*1.6;
    }else if(kind==2.){
     // Tracer particles weave behind the boughs, then come up to the glass.
     t=fract(t+time*.017);
     float a=t*18.5+time*.47-1.1+.51*(seed-.5);
     float r=(18.*pow(1.-t,.81)+3.5)*(1.+.32*(seed2-.5));
     local=vec3(r*sin(a),-3.9+2.91*cos(a)+.45*(seed-.5),28.4-58.*t+2.8*(seed2-.5));
     size*=.4+.54*seed;
     bright=(.18+1.24*twinkle)*smoothstep(0.,.035,min(t,1.-t));
     flare=twinkle*.33;
    }else if(kind==3.){
     t=fract(time/${period}.+floor(t*${waves}.)/${waves}.-.033*seed*seed);
     float a=t*tau*${turns}-.93;
     float r=3.24-1.63*t;
     local=vec3((17.92*pow(1.-t,.81)+.56)*sin(a),-r-1.04+r*cos(a),28.55-58.1*t);
     local+=vec3(sin(phase*17.+time*2.),0.,cos(phase*17.+time*2.))*(.17+.65*seed);
     size*=.58+.49*(1.-seed);
     bright=(1.-seed)*.26;
     flare=.17;
    }
    if(kind==3.)bright*=smoothstep(0.,.011,min(t,1.-t));
    bright*=1.-.69*smoothstep(1.5,6.7,-local.y);
    bright*=1.-.34*smoothstep(.77,1.,t);
    vec4 p=modelViewMatrix*vec4(local,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(size*(1.+.47*flare)*projectionMatrix[1][1]*500./max(1.,-p.z),1.5,110.);
    hue=mix(vec3(1.,.38,.045),vec3(1.,.77,.29),seed2)*bright;
   }`,
  fragmentShader:`
   varying vec3 hue;
   varying float flare;
   void main(){
    vec2 uv=abs(2.*gl_PointCoord-1.);
    float r=length(uv);
    float core=2.7*exp(-28.*r);
    float rays=flare*exp(-min(uv.x,uv.y)*76.)*max(0.,1.-r);
    gl_FragColor=vec4(hue*(.69*exp(-5.6*r)+core+rays)+vec3(.3,.41,.57)*core*hue.g,1.);
   }`
 }))
 lights.position.copy(center)
 lights.renderOrder=1
 parent.add(lights)
 return uniforms
}
