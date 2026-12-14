import * as T from 'three'
import {sin,cos,PI,canvasTex} from './world.js'

// Superelliptic cross sections and shallow angular wrinkles keep a fabric
// silhouette, including at the elbows when the skier tucks.
export function shell(rings,depth=1,boxiness=1,fold=.036){
 const pos=[],uv=[],indices=[],n=28
 for(let j=0;j<rings.length;j++){
  const [h,r]=rings[j]
  for(let i=0;i<=n;i++){
   const a=i/n*PI*2
   const power=v=>Math.sign(v)*Math.abs(v)**boxiness
   const f=1+fold*(sin(a*6+h*14)+.45*sin(13*a-h*9)+.36*sin(4*a+h*21))
   pos.push(r*f*power(sin(a)),h+fold*.012*sin(a*3+j*.4),depth*r*power(cos(a))*f)
   uv.push(i/n,j/(rings.length-1))
   if(j&&i){const b=j*(n+1)+i;indices.push(b-n-2,b-n-1,b,b-n-2,b,b-1)}
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 return g
}
export const parka=shell([[-.074,.02],[-.071,.207],[-.056,.247],[-.032,.243],[-.01,.259],[.031,.27],[.065,.248],[.085,.248],[.125,.263],[.165,.25],[.187,.235],[.21,.247],[.26,.242],[.33,.251],[.4,.267],[.45,.263],[.491,.218],[.51,.126],[.52,.04]],.756,.85,.038)
export const sleeve=shell([[-.5,.19],[-.486,.354],[-.439,.374],[-.41,.415],[-.39,.443],[-.33,.432],[-.31,.47],[-.25,.479],[-.208,.457],[-.09,.494],[.066,.525],[.202,.52],[.359,.494],[.41,.413],[.469,.291],[.48,.16],[.5,.04]],.97,.94,.052)
export const leg=shell([[-.5,.137],[-.47,.472],[-.45,.492],[-.4,.498],[-.34,.442],[-.318,.478],[-.294,.454],[-.21,.498],[-.14,.478],[-.04,.47],[.178,.496],[.234,.522],[.31,.512],[.41,.447],[.48,.349],[.5,.16]],1,.88,.036)
export function weave(){
 const tex=canvasTex(128,(c,n)=>{
  c.fillStyle='#aaa';c.fillRect(0,0,n,n)
  for(let x=0;x<n;x+=4){
   c.fillStyle='#898989';c.fillRect(x,0,1,n)
   c.fillStyle='#ccc';c.fillRect(0,x,n,1)
  }
 })
 tex.repeat.set(6,4)
 return tex
}
