// Rebuild the public example from a local system voice. No network services required.
import {start} from '../tools/driver.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const url=process.env.STUDIO_URL||'http://127.0.0.1:4816/'
const {page,call,save,close,errors}=await start(url)
try{
 await page.locator('[data-tab=chat]').click()
 await page.waitForFunction(()=>document.querySelector('#agentState').textContent.length>0)
 await page.locator('#brain').selectOption('script')
 await page.locator('#voiceName').fill(process.env.STUDIO_VOICE??(process.platform==='win32'?'Microsoft Zira Desktop':''))
 await page.locator('#message').fill("Hi, I'm Mira. Welcome to Apex Studio. My face moves with the sound of my voice.")
 await page.locator('#send').click()
 await page.waitForFunction(()=>!document.querySelector('#send').disabled)
 let state=await call('inspect')
 assert(state.take.speech,await page.locator('#history').innerText())
 await page.waitForTimeout(330)
 await call('pause')
 state=await call('inspect')
 assert(state.time>150,'Voice clock did not advance')
 console.log('Playback',state.time,state.take.duration,state.take.speech.blinks,state.take.code.slice(0,92))
 await call('setView','face')
 const seek=ms=>page.locator('#seek').evaluate((el,ms)=>{el.value=ms;el.dispatchEvent(new Event('input'))},ms)
 const loud=state.take.speech.rows.findIndex(r=>r[0]>.65)*20
 assert(loud>0)
 await seek(state.take.speech.blinks[0]);assert((await call('inspect')).pose.blink>.98)
 await seek(loud);assert((await call('inspect')).pose.open>.62)
 await page.screenshot({path:'evidence/Speech.png'})
 for(const [ext,type] of [['wav','wav'],['cypher.json','speech'],['json','project'],['glb','glb'],['mp4','video']]){
  const bytes=await save('examples/Talking.'+ext,'download',type)
  console.log(type,bytes)
 }
 const snap=JSON.parse(fs.readFileSync('examples/Talking.json','utf8'))
 await call('setTake','Idle',null,false)
 await call('restore',snap)
 assert.equal(state.take.code,(await call('inspect')).take.code)
 await page.locator('#recording').setInputFiles('examples/Talking.wav')
 await page.waitForFunction(()=>document.querySelector('#audioName').textContent==='Talking.wav')
 await call('pause')
 assert.equal(state.take.code,(await call('inspect')).take.code)
 assert.deepEqual(errors,[])
}finally{await close()}
