import {analyzeSpeech,speechPose} from '../src/speech.js'
import {compile,attachSpeech,sample,defaults} from '../src/motion.js'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
const quiet=new Float32Array(16000)
const silence=analyzeSpeech(quiet,16000)
assert(silence.rows.every(r=>r[0]+r[1]+r[2]===0))
assert.equal(silence.code,'D1:1000')
const tone=(hz,offset=0)=>analyzeSpeech(quiet.map((_,i)=>i>=1600+offset&&i<8000+offset?.16*Math.sin(2*Math.PI*hz*i/16000):0),16000)
const low=tone(300),mid=tone(800),high=tone(2150),shift=tone(800,3200)
assert(low.code.includes('D3:')&&mid.code.includes('D2:')&&high.code.includes('D4:'))
const onset=t=>t.rows.findIndex(r=>r[0]>.6)*t.hop
assert.equal(onset(shift)-onset(mid),200)
const long=analyzeSpeech(new Float32Array(60*16000),16000)
assert.equal(compile(long.code).duration,60000)
assert.throws(()=>analyzeSpeech(new Float32Array(61*16000),16000))
assert.throws(()=>attachSpeech(compile('D2:20'),mid))
const edited=attachSpeech(compile('D1:1000'),mid)
assert.equal(sample(200,edited,defaults()).pose.open,0)
const base='examples/Talking'
const take=JSON.parse(fs.readFileSync(base+'.cypher.json'))
assert.equal(compile(take.code).duration,take.duration)
const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_name,start_time,duration,width,height,sample_rate,nb_frames','-of','json',base+'.mp4']))
const [video,audio]=probe.streams
assert.equal(video.codec_name,'h264');assert.equal(audio.codec_name,'aac')
assert.equal(+video.start_time,+audio.start_time)
assert(Math.abs(+video.duration-audio.duration)<1/30)
function decode(ext,...args){
 return execFileSync('ffmpeg',['-loglevel','error','-i',base+ext,...args,'pipe:1'],{maxBuffer:160e6})
}
function envelope(ext){
 const data=decode(ext,'-vn','-ac','1','-ar','16000','-f','s16le'),rms=[]
 for(let i=0;i+32<=data.length;i+=32){
  let e=0
  for(let j=i;j<i+32;j+=2)e+=data.readInt16LE(j)**2
  rms.push(Math.sqrt(e/16)/32768)
 }
 return rms
}
function correlation(a,b,lag=0){
 let x=0,y=0,x2=0,y2=0,xy=0,n=0
 for(let i=0;i<a.length;i++){
  const u=a[i],v=b[i+lag]
  if(v==null)continue
  x+=u;y+=v;x2+=u*u;y2+=v*v;xy+=u*v;n++
 }
 return (n*xy-x*y)/Math.sqrt((n*x2-x*x)*(n*y2-y*y))
}
const source=envelope('.wav'),movie=envelope('.mp4')
assert(Math.max(...movie)>.08)
const best=(a,b,n)=>Array.from({length:2*n+1},(_,i)=>({lag:i-n,correlation:+correlation(a,b,i-n).toFixed(5)})).sort((a,b)=>b.correlation-a.correlation)[0]
const encodedDelayMs=best(source,movie,150)
assert(Math.abs(encodedDelayMs.lag)<=3&&encodedDelayMs.correlation>.98)
// Measure the rendered pixels in Mira's mouth and eye regions from the decoded movie.
// Teeth and the dark oral cavity are absent at rest. Eyelids obscure the sclera.
const pixels=decode('.mp4','-an','-vf','scale=320:320','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo')
const stride=320*320*3,area=[],mouth=[],eyes=[],lids=[],energy=[]
assert.equal(pixels.length/stride,+video.nb_frames)
const stamps=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','frame=best_effort_timestamp_time','-of','json',base+'.mp4'])).frames
for(let i=0;i<stamps.length;i++){
 const ms=Math.round(+stamps[i].best_effort_timestamp_time*1000)
 const p=speechPose(take.speech,ms)
 let teeth=0,sclera=0
 for(let y=140;y<253;y++)for(let x=91;x<229;x++){
  const j=i*stride+3*(320*y+x),r=pixels[j],g=pixels[j+1],b=pixels[j+2]
  if(y<190&&g>185&&b>158)sclera++
  if(y>=207&&x>115&&x<205&&((r>190&&g>165&&b>136)||(r<82&&g<27&&b<50)))teeth++
 }
 area.push(teeth);eyes.push(sclera);mouth.push(p.open);lids.push(1-p.blink)
 const window=movie.slice(Math.max(0,ms-15),ms+16)
 energy.push(Math.sqrt(window.reduce((a,b)=>a+b,0)/window.length))
}
const report={video,audio,encodedDelayMs,pixelJawLagFrames:best(mouth,area,8),pixelBlinkCorrelation:+correlation(lids,eyes).toFixed(4),
 mouthToAudio:+correlation(energy,area).toFixed(4),blinksMs:take.speech.blinks,peakCheek:Math.max(...stamps.map(f=>speechPose(take.speech,+f.best_effort_timestamp_time*1000).cheek)),cues:take.frames.length,delayTestMs:onset(shift)-onset(mid)}
console.log(report)
assert(Math.abs(report.pixelJawLagFrames.lag)<=1&&report.pixelJawLagFrames.correlation>.8)
assert(report.pixelBlinkCorrelation>.80&&report.mouthToAudio>.55)
fs.writeFileSync('evidence/speech.json',JSON.stringify(report,null,2))
