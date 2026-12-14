import {createRequire} from 'node:module'
import {writeFileSync,mkdirSync,existsSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright')
const preview=process.argv[2]==='scout'
const root='output/playwright/grand-tour'
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-timer-throttling']})
try{
 const page=await browser.newPage({viewport:preview?{width:768,height:432}:{width:1920,height:1080}})
 page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 page.on('pageerror',e=>console.error(e))
 await page.goto('http://127.0.0.1:5186/scripts/film.html')
 await page.waitForFunction(()=>window.film!==undefined)
 const cuts=await page.evaluate(()=>window.film.cuts)
 writeFileSync(root+'/cuts.json',JSON.stringify(cuts))
 for(const {n,id,length,orbit} of cuts){
  if(process.argv.length>3&&!process.argv.slice(3).includes(String(n)))continue
  const dir=root+'/'+(preview?'scout':'hd')+'/'+n
  mkdirSync(dir,{recursive:true})
  const list=preview?[0,.19,.31,.47,.53,.64,.77,.94].map(u=>Math.round(orbit*30*u)).concat(length>orbit?[orbit*30+10,length*30-6]:[]):Array.from({length:length*30},(_,j)=>j)
  for(const [index,k] of list.entries()){
   const f=dir+'/'+String(preview?index:k).padStart(4,'0')+'.jpg'
   if(process.argv[2]==='resume'&&existsSync(f))continue
   const data=await page.evaluate(([n,k])=>window.film.grab(n,k),[n,k])
   writeFileSync(f,Buffer.from(data,'base64'))
  }
  console.log(new Date().toISOString(),n,id,list.length)
 }
}finally{await browser.close()}
