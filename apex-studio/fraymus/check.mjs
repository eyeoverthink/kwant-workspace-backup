// Run against a development server. Creates one local Library test movie and WAV.
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const app='http://127.0.0.1:'+(process.env.APEX_PORT||5179)
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1460,height:920}})
 page.on('pageerror',e=>console.error(e.message.slice(0,160)))
 await page.goto(app)
 await page.waitForFunction(()=>window.apexAgency&&document.querySelector('#comp-dot.on'))
 await page.locator('#agency-bar input').click()
 const live=await page.evaluate(async()=>{
  const {loadActor}=await import('/actors.js')
  const {Scene}=await import('/vendor/three.module.min.js')
  const {attachLipsync}=await import('/lipsync.js')
  const actor=await loadActor(new Scene(),'/assets/actors/june-vale.glb')
  const engine=await window.apexAgency.speak("Welcome to my studio.",'system')
  const playback=window.apexAgency.speak.lastPlayback
  if(!playback)throw Error(engine)
  const ctrl=attachLipsync(playback,actor)
  let blink=0,jaw=0
  const peak=name=>Math.max(...actor.morphMeshes.map(m=>m.node.morphTargetInfluences[m.node.morphTargetDictionary[name]]||0))
  while(!playback.ended()){
   await new Promise(requestAnimationFrame)
   blink=Math.max(blink,peak('Blink'));jaw=Math.max(jaw,peak('viseme_aa'))
  }
  return {engine,blink,jaw,code:ctrl.cypher.code,...ctrl.stats()}
 })
 console.log('Live GLB',live)
 assert(live.blink>.65&&live.jaw>.25&&live.framesDriving>3)
 const [studio]=await Promise.all([page.waitForEvent('popup'),page.locator('#cypher-studio').click()])
 await studio.waitForFunction(()=>window.fraymus?.inspect().take.speech)
 const take=await studio.evaluate(()=>window.fraymus.inspect().take)
 assert.equal(take.code,live.code)
 await studio.locator('#export').click()
 const saved=studio.waitForResponse(r=>r.url()===app+'/api/media'&&r.request().method()==='POST',{timeout:120000})
 await studio.locator('#toApex').click()
 const movie=await (await saved).json()
 assert.equal(movie.ext,'mp4')
 const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_name,duration','-of','json',app+'/api/media/'+movie.id]))
 assert.deepEqual(info.streams.map(s=>s.codec_name),['h264','aac'])
 for(const s of info.streams)assert(Math.abs(+s.duration-take.duration/1000)<.05)
 console.log('Apex Library',movie.id,info.streams)
 const wav=await studio.evaluate(()=>window.fraymus.download('wav'))
 const voice=await (await fetch(app+'/api/media',{method:'POST',body:JSON.stringify({surface:'voice',ext:'wav',kind:'voice',dataBase64:wav.split(',')[1]})})).json()
 await page.locator('#nav').getByText('Library',{exact:true}).click()
 const [ reopened ]=await Promise.all([page.waitForEvent('popup'),page.locator('a[href$="speech='+voice.id+'"]').click()])
 await reopened.waitForFunction(()=>window.fraymus?.inspect().take.speech)
 assert.equal(await reopened.evaluate(()=>window.fraymus.inspect().take.code),live.code)
 console.log('Library voice matched the live cypher.')
}finally{await browser.close()}
