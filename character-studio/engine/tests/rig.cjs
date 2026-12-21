const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild')
const src=esbuild.buildSync({stdin:{contents:"import {Stage,photoFit} from './src/stage.js';import {catalog} from './src/actor.js';import {zero,defaults,compile,clips} from './src/motion.js';window.lib={Stage,photoFit,catalog,zero,defaults,compile,clips}",resolveDir:process.cwd()},bundle:true,minify:true,write:false}).outputFiles[0].text
;(async()=>{
const b=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage();p.on('console',e=>{if(e.type()==='error')console.log(e.text())})
await p.addScriptTag({content:src})
await p.evaluate(()=>{const c=document.createElement('canvas');window.r=new lib.Stage(c);r.w=512;r.h=512})
for(const [id,full,pose,rot] of [['mira',0,'A1',0],['mira',1,'B2',.25],['pi',0,'B3',-.26],['sol',0,'B3',0],['art',0,'A1',0],['studio',0,'A1',0]]){
 const url=['art','studio'].includes(id)?'data:image/jpeg;base64,'+fs.readFileSync('assets/'+(id==='art'?'Mira':'Studio')+'.jpg').toString('base64'):null
 const out=await p.evaluate(async({id,full,pose,rot,url})=>{
   let o=lib.catalog[id],photo;if(url){o={...lib.catalog.mira,kind:'portrait'};photo=await lib.photoFit(url,id)}
   r.build(o,photo);r.yaw=rot;r.full=!!full;
   return [r.capture(lib.defaults()[pose].pose,0,512,{icon:true,front:false}).toDataURL(),photo?.eyes,photo?.mouth]
 },{id,full,pose,rot,url})
 console.log(id,out.slice(1))
 fs.writeFileSync('outputs/'+id+full+'.png',Buffer.from(out[0].split(',')[1],'base64'))
 if(!full&&['mira','art'].includes(id)){
 const uri=await p.evaluate(()=>r.atlas(lib.defaults(),154).toDataURL())
 fs.writeFileSync('outputs/'+id+'-atlas.png',Buffer.from(uri.split(',')[1],'base64'))}
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
