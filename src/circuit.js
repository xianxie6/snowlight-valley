// Local frame of each snow terrace, in metres. +Z is uphill. The hollow
// trees enter the circle in front, then turn into the lit passage on exit.
export let sightseeing=false
export function useCircuits(enabled){sightseeing=enabled}
export const circuits=[
 // x, z, radius, top, half width, seconds, passage
 [0,0,27,73,27,21,true],
 [15,0,20,40,14,18],
 [-14,0,21,44,15,18],
 [14,0,20,44,15,18],
 [-14,0,21,39,15,19],
 [0,0,24,45,17,20,true],
 [-36,0,25,41,14,20],
 [0,0,19,43,16,18,true],
 [0,16,39,0,36,25],
 [14,0,23,47,17,19],
 [-43,0,42,60,34,26]
].map(([x,z,r,top,width,seconds,passage],i)=>{
 const direction=passage||x<=0?1:-1
 const start=passage?-.49:direction*Math.PI/2
 const turns=i===8?1:i===0?3:2
 const summit=[68.5,36,40,40,35,40,37,23,21,42,55][i]
 const apex=i===0?.64:.54
 return {x,z,r,top,width,seconds:turns*seconds,passage,direction,start,i,turns,summit,apex}
})
