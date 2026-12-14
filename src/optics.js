import * as T from 'three'
import {scene,cam,textures} from './world.js'

// Render linear HDR once. Only hot highlights scatter into the surroundings.
export function optics(renderer){
 const env=textures.mountain.clone()
 env.mapping=T.EquirectangularReflectionMapping
 env.needsUpdate=true
 scene.environment=env
 if(!renderer.extensions.has('EXT_color_buffer_float'))return ()=>renderer.render(scene,cam)
 const film=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:2})
 const half=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false})
 const quarter=half.clone()
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 quad.frustumCulled=false
 const pass=(input,body)=>new T.ShaderMaterial({
  uniforms:{img:{value:input},blur:{value:quarter.texture},delta:{value:new T.Vector2()}},
  depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 v;uniform vec2 delta;uniform sampler2D img,blur;
   vec3 tap(vec2 p){return texture2D(img,v+delta*p).rgb;}
   void main(){${body}}`
 })
 const hot=pass(film.texture,`
   vec3 c=tap(vec2(0.));
   float b=max(c.r,max(c.g,c.b));
   gl_FragColor=vec4(min(c,vec3(4.))*smoothstep(.91,1.82,b),1.);`)
 const halo=pass(half.texture,`
   vec3 c=tap(vec2(0.))*.2;
   for(int j=0;j<8;j++){
    float a=float(j)*.7854;
    c+=.068*tap(vec2(cos(a),sin(a))*1.6)+.032*tap(vec2(cos(a+.38),sin(a+.38))*4.);
   }
   gl_FragColor=vec4(c,1.);`)
 const finish=pass(film.texture,`
   vec3 c=tap(vec2(0.));
   c+=texture2D(blur,v).rgb*.39;
   vec3 a=max(c-vec3(.56),0.);
   c=min(c,vec3(.56))+a/(1.+a*2.03);
   c=pow(max(c,vec3(.0)),vec3(1.046,1.033,1.012));
   c*=1.052-.33*dot(v-.5,v-.5);
   float d=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   gl_FragColor=vec4(c+.0017*(d-.5),1.);
   #include <colorspace_fragment>
 `)
 return ()=>{
  const {width:w,height:h}=renderer.domElement
  if(w!==film.width||h!==film.height){
   film.setSize(w,h);half.setSize(Math.ceil(w/2),Math.ceil(h/2));quarter.setSize(Math.ceil(w/4),Math.ceil(h/4))
   halo.uniforms.delta.value.set(2/w,2/h)
  }
  renderer.info.autoReset=false;renderer.info.reset()
  renderer.setRenderTarget(film);renderer.render(scene,cam)
  for(const [fx,target] of [[hot,half],[halo,quarter],[finish,null]]){
   quad.material=fx;renderer.setRenderTarget(target);renderer.render(quad,camera)
  }
 }
}
