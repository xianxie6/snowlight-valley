import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const assets=Object.fromEntries(readdirSync('dist/textures').filter(n=>n.endsWith('.webp')).map(n=>[n.slice(0,-5),'data:image/webp;base64,'+readFileSync('dist/textures/'+n).toString('base64')]))
let page=read('dist/index.html').replace('href="./film/"','href="https://xianxie6.github.io/snowlight-valley/film/"')
page=page.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,(_,f)=>'<style>'+read('dist'+f)+'</style>')
page=page.replace(/<script type="module"[^>]*src="([^"]+)"><\/script>/,(_,f)=>{
 const code=read('dist'+f).replace(/<\/script/gi,'<\\/script')
 return '<script type="module">globalThis.snowTextures='+JSON.stringify(assets)+';\n'+code+'\n</script>'
})
if(!page.includes('globalThis.snowTextures')||Object.keys(assets).length!==9||page.includes('href="/assets/'))throw new Error('Offline asset bundling failed')
mkdirSync('output',{recursive:true})
writeFileSync('output/雪夜环游-连续滑雪.html',page)
