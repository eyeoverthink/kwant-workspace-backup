import {readFileSync} from 'node:fs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage()
 await p.setContent('<canvas style="width:360px;height:360px"></canvas>')
 const result=await p.evaluate(async code=>{
  const src=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
  const {Performer}=await import(src)
  const actor=new Performer(document.querySelector('canvas'),'pi')
  actor.stage.full=true
  actor.cue('Welcome')
  const hand=actor.render(2000).pose.wave
  actor.character('sol').cue('Custom','A1:500 A3:90 A1:300')
  const blink=actor.render(580).pose.blink
  const sheet=actor.sheet(128).width
  const wave=new AudioBuffer({length:48000,sampleRate:48000,numberOfChannels:1})
  const samples=wave.getChannelData(0)
  for(let i=0;i<24000;i++)samples[i]=Math.sin(i*2*Math.PI*800/48000)*.5
  actor.speech(wave)
  const jaw=[actor.render(160).pose.open,actor.render(750).pose.open]
  actor.dispose()
  return {hand,blink,sheet,jaw}
 },readFileSync('Fraymus.mjs','utf8'))
 console.log(result)
 assert(result.hand>.9&&result.blink===1&&result.sheet===512&&result.jaw[0]>.6&&result.jaw[1]===0)
}finally{await browser.close()}

