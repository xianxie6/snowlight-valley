import * as T from 'three'
import {V,place,beam,mat,ball,rod,canvasTex,textures,PI,sin,cos} from './world.js'

const tau=PI*2
const gold=mat(0xffd185,{metalness:.72,roughness:.21,emissive:0x612800})
const hoop=new T.TorusGeometry(.119,.021,6,18)
const globe=new T.SphereGeometry(1,36,24)
const drop=new T.OctahedronGeometry(1)
const cap=new T.CylinderGeometry(.17,.23,.2,32,3,true)
const cp=cap.attributes.position
for(let j=0;j<cp.count;j++){
 const k=j%2===0?1:.84
 cp.setXYZ(j,cp.getX(j)*k,cp.getY(j)+(j>98&&k===1?-.055:0),cp.getZ(j)*k)
}
cap.computeVertexNormals()

// A cylindrical foil mask. Double the latitude scale to keep motifs round
// at the equator. The same mask controls the relief and the gilt pattern.
function foil(c,n){
 c.fillStyle='black';c.fillRect(0,0,n,n)
 c.scale(1,2);c.translate(0,n/4)
 c.strokeStyle=c.fillStyle='#fff'
 for(const side of [-1,1]){
  c.fillRect(0,side*88-2,n,4)
  c.fillRect(0,side*100-1,n,2)
  c.lineWidth=2
  for(let j=0;j<96;j++){
   const x=j*n/96
   c.beginPath();c.arc(x,side*(73-17*cos(x*tau*6/n)),j%3?1.7:3.3,0,tau);c.fill()
  }
 }
 for(let j=0;j<12;j++){
  c.save()
  c.translate((j+.5)*n/12,0)
  const large=j%2===0
  c.scale(large?1:.57,large?1:.57)
  c.lineWidth=4;c.lineCap='round'
  for(let k=0;k<6;k++){
   c.rotate(PI/3);c.beginPath()
   c.moveTo(0,0);c.lineTo(0,52)
   for(const y of [19,32]){
    c.moveTo(-11,y+10);c.lineTo(0,y);c.lineTo(11,y+10)
   }
   c.moveTo(0,21);c.lineTo(10,6);c.lineTo(18,10);c.stroke()
   c.beginPath();c.arc(0,56,3,0,tau);c.fill()
  }
  c.restore()
 }
}

function enamel(mask,base){
 const m=new T.MeshPhysicalMaterial({color:base,metalness:.48,roughness:.19,
  clearcoat:1,clearcoatRoughness:.095,bumpMap:mask,bumpScale:.007})
 // Reflect the same panorama as the sky, plus tiny points of Christmas
 // light on the clear coat. Neither highlight is attached to a fixed side.
 m.onBeforeCompile=s=>{
  s.uniforms.snowSky={value:textures.mountain}
  s.fragmentShader='uniform sampler2D snowSky;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float gilt=texture2D(bumpMap,vBumpMapUv).r;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.67,.21),gilt);
    totalEmissiveRadiance+=.105*diffuseColor.rgb+vec3(.28,.13,.01)*gilt;
   `)
   .replace('#include <opaque_fragment>',`
    vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    vec2 uvS=vec2(.44+atan(r.x,-r.z)/3.14159,.403+.92*asin(clamp(r.y,-1.,1.)));
    vec3 sky=texture2D(snowSky,vec2(uvS.x,clamp(uvS.y,.025,.98))).rgb;
    vec2 grid=vec2(30.*uvS.x,6.*r.y+sin(53.*uvS.x));
    float d=length(fract(grid)-.5);
    float light=(exp(-d*d*195.)+.09*exp(-d*d*23.))*(1.-smoothstep(.08,.58,abs(r.y)));
    float fres=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=sky*(.09+.42*fres+.39*diffuseColor.rgb)
                 +vec3(1.9,.84,.22)*light;
    #include <opaque_fragment>
   `)
 }
 return m
}

export function regaliaKit(){
 const foilMap=canvasTex(1024,foil)
 const ruby=enamel(foilMap,0xc4041e),champagne=enamel(foilMap,0xffb742)
 const satin=canvasTex(256,(c,n)=>{
  const g=c.createLinearGradient(0,0,n,0)
  for(const [t,col] of [[0,'#50111a'],[.06,'#ac0714'],[.26,'#fa2439'],[.52,'#9a0313'],[.86,'#de0517'],[1,'#510315']])g.addColorStop(t,col)
  c.fillStyle=g;c.fillRect(0,0,n,n)
  for(const a of [5,20,234,245]){
   c.fillStyle='#ffcf71';c.fillRect(a,0,a===5||a===245?6:2,n)
   for(let j=0;j<n;j+=8){c.fillStyle='#ffe7ae';c.fillRect(a,j,4,3)}
  }
  c.fillStyle='#38051040'
  for(let j=0;j<n;j+=3)c.fillRect(0,j,n,1)
 })
 satin.colorSpace=T.SRGBColorSpace
 const ribbonMat=new T.MeshPhysicalMaterial({map:satin,roughness:.49,sheen:.75,
  sheenColor:0xff7951,side:T.DoubleSide,emissiveMap:satin,emissive:0x8d5943})
 return function regalia(i,polar,radius,h,bulb,ribbon){
  const giant=i===0,rows=giant?6:i===1?4:5
  for(let row=0;row<rows;row++){
   const t=(row+.58)/rows*.94
   const n=Math.round((giant?11:9)-4*t),r=radius(t)*(giant?1.035:1.065)
   const size=(giant?1.25:.86)*(1-.47*t)
   const point=(phase,chain=false)=>{
    const a=(phase+.37*row)*tau/n
    const u=phase-Math.floor(phase)
    const sag=4*u*(1-u)*(1+.27*sin(3*a+.5*row))
    const level=h*t+1.43*sin(3*a+row)+.87*cos(2*a-row)
    return polar(a,r*(1+.038*sin(4*a)-.011*sag)+(chain?.21:0),
     level-size*(chain?.38+3.54*sag:2.48*sag))
   }
   if(giant)ribbon(t=>point(t*n),size*.69,ribbonMat,n*40)
   for(let j=0;j<n*24;j++){
    const f=j/24,p=point(f,giant),a=(f+.37*row)*tau/n
    beam(p,point(f+1/24,giant),.021*size,gold)
    if(giant&&j%2)place(ball,gold,...p.toArray(),.068*size,.068*size,.068*size)
    bulb(...p.toArray(),size*(j%3?1.17:2.2),j%3?0xffcc79:0xffebac,-2-t)
    if(j%12)continue
    const large=j%24===0,s=size*(large?.94:.55)*(.89+.17*cos(j*2.3+row))
    const {x,y,z}=p,v=y-s*(1.95+.52*sin(a*4+row))
    beam(p,V(x,v+1.25*s,z),.019*size,gold)
    place(hoop,gold,x,v+1.26*s,z,s,s,s,a)
    place(cap,gold,x,v+1.055*s,z,s,s,s,a)
    place(rod,gold,x,v+1.15*s,z,.182*s,.058*s,.182*s,a)
    if(i===1)place(drop,gold,x,v,z,s*.77,s*1.08,s*.77)
    else place(globe,large&&i!==2?ruby:champagne,x,v,z,s,s,s,a+.33*sin(j+row))
    if(!giant||!large)continue
    // Faceted gilded rosette where the two hems meet.
    const anchor=point(f).add(V(sin(a),0,cos(a)).multiplyScalar(.18*size))
    const face=new T.Quaternion().setFromAxisAngle(V(0,1,0),a)
    for(let k=0;k<8;k++){
     const phi=k*PI/4,scale=size*(k%2?.31:.47)
     const rot=face.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),phi))
     const q=anchor.clone().add(V(0,scale*.57,0).applyQuaternion(rot))
     place(drop,gold,...q.toArray(),.087*size,scale*.75,.14*size,rot)
    }
    const gem=anchor.clone().addScaledVector(V(sin(a),0,cos(a)),.16*size)
    bulb(...gem.toArray(),2.15*size,0xffedb1,-2-t)
    // Small, staggered clusters instead of a second row of identical balls.
    for(const side of [-1,1]){
     const q=point(f+.127*side,true),b=s*(side<0?.28:.37)
     const low=v+side*.57*s+.23*s*cos(3*a)
     beam(q,V(q.x,low+b,q.z),.013,gold)
     place(ball,gold,q.x,low,q.z,b,b,b)
     bulb(q.x,low+b,q.z,1.34,0xffc35e,-2-t)
    }
   }
  }
 }
}
