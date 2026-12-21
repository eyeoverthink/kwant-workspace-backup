// Optional headless renderer. The companion and its interactive editor have no npm requirement.
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
export async function renderVoice(job,base=process.env.APEX_STUDIO||'http://127.0.0.1:5179'){
 const url=new URL(base)
 if(url.protocol!=='http:'||!['localhost','127.0.0.1'].includes(url.hostname))throw Error('Use the local Apex companion.')
 const {text,media,prompt,preset='mira',view='face',voice='',profile='A friendly studio presenter.',action}=job
 if([text,media,prompt].filter(x=>typeof x==='string'&&x.trim()).length!==1)throw Error('Supply one of text, prompt or media.')
 if(media&&!/^art-[a-z0-9]+$/.test(media))throw Error('Use a Library audio ID.')
 if(!['mira','pi','sol','nova','art','studio','original'].includes(preset))throw Error('Unknown avatar preset.')
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage()
  await page.goto(url.origin+'/cypher/')
  await page.waitForFunction(()=>window.fraymus?.saveToApex!=null)
  return await page.evaluate(async({text,media,prompt,preset,view,voice,profile,action})=>{
   const studio=window.fraymus
   studio.pause()
   const actor=await studio.choose(preset)
   studio.setView(view)
   let line=text,gesture=action,model
   if(prompt){
    const reply=await fetch('./agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:prompt,name:actor.name,profile})})
    const data=await reply.json()
    if(!reply.ok)throw Error(data.error)
    line=data.reply;model=data.model;gesture??=data.action
   }
   let take
   if(media){
    const res=await fetch('/api/media/'+media)
    if(!res.ok||!res.headers.get('content-type')?.startsWith('audio/'))throw Error('Choose a WAV in Apex Library.')
    take=await studio.loadAudio(await res.blob(),'Apex voice',gesture||'Talk')
   }else take=await studio.speak(line,gesture||'Talk',false,voice)
   const movie=await studio.saveToApex()
   return {id:movie.id,url:location.origin+'/api/media/'+movie.id,bytes:movie.bytes,preset,view,line,model,...take}
  },{text,media,prompt,preset,view,voice,profile,action})
 }finally{await browser.close()}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const path=process.argv[2]
 const job=JSON.parse((await readFile(path||new URL('./speaker.json',import.meta.url),'utf8')).replace(/^\uFEFF/,''))
 console.log(JSON.stringify(await renderVoice(job),null,2))
}
