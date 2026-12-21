import {start,root,bytes} from './driver.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
process.chdir(root)
fs.mkdirSync('examples',{recursive:true});fs.mkdirSync('evidence',{recursive:true})
const d=await start()
const {call,save,page}=d
async function movie(file,w,fps){
 const {take}=await call('inspect')
 const count=Math.ceil(take.duration*fps/1000)
 const child=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(fps),'-i','-','-an','-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',file],{stdio:['pipe','ignore','inherit'],windowsHide:true})
 const done=once(child,'close')
 try{
   for(let i=0;i<count;i++){
    const data=bytes(await call('frame',i*take.duration/count,w,'frame'))
    if(!child.stdin.write(data))await once(child.stdin,'drain')
   }
 }finally{child.stdin.end()}
 const [code]=await done
 if(code!==0)throw Error('FFmpeg error '+code)
 console.log(file,count)
}
try{
 await call('setTake','Welcome',null,false)
 await call('select','B2')
 await page.screenshot({path:'evidence/Editor.png'})
 await call('setView','body')
 console.log('Mira',await save('examples/Mira.glb','download','glb'))
 await save('examples/Mira.json','download','project')
 await call('setView','room')
 await page.locator('#seek').evaluate(e=>{e.value='1650';e.dispatchEvent(new Event('input'))})
 await page.screenshot({path:'evidence/Studio.png'})
 await call('choose','art')
 await call('setView','face')
 await call('setTake','Custom','A1:700 C1:420 A1:380 A2:60 A3:90 A2:70 A1:420 C3:360 B1:450 B2:580 C4:300 B1:470 A1:700',false)
 console.log('Muse',await save('examples/Muse.glb','download','glb'))
 await save('examples/Muse-atlas.png','sheet',256)
 await save('examples/Muse-sprites.zip','download','atlas')
 const {unzipSync}=await import('fflate')
 fs.writeFileSync('examples/Muse-manifest.json',unzipSync(fs.readFileSync('examples/Muse-sprites.zip'))['take.json'])
 await save('examples/Muse.json','download','project')
 await call('select','B1')
 await page.screenshot({path:'evidence/Portrait.png'})
 await call('choose','studio')
 await save('examples/Filtered.png','download','sticker')
 await call('choose','original')
 await save('examples/Pi-atlas.png','sheet',192)
 await call('choose','sol')
 await call('setTake','Wink',null,false)
 await call('select','B3')
 await save('examples/Sol.png','download','sticker')
 await save('examples/Sol-atlas.png','sheet',160)
 await save('examples/Sol.gif','download','gif')
 console.log('Emoji complete')
 if(!process.argv.includes('--quick')){
  await call('choose','art')
  await call('setTake','Custom','A1:700 C1:420 A1:380 A2:60 A3:90 A2:70 A1:420 C3:360 B1:450 B2:580 C4:300 B1:470 A1:700',false)
  await movie('examples/Muse.mp4',640,24)
  await call('choose','mira');await call('setView','room');await call('setTake','Welcome',null,false)
  await movie('examples/Welcome.mp4',640,24)
 }
 if(d.errors.length)throw Error(d.errors.join(', '))
}finally{await d.close()}
