import {analyzeSpeech,mono} from './speech.js'
export const local=location.protocol==='http:'&&['127.0.0.1','localhost'].includes(location.hostname)
const rate=48000
export const uri=blob=>new Promise((resolve,reject)=>{
 const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(blob)
})
function wave(pcm){
 const b=new ArrayBuffer(44+pcm.length*2),v=new DataView(b)
 const text=(i,s)=>new Uint8Array(b,i,s.length).set(new TextEncoder().encode(s))
 text(0,'RIFF');v.setUint32(4,b.byteLength-8,true);text(8,'WAVEfmt ')
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true)
 v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true)
 v.setUint16(34,16,true);text(36,'data');v.setUint32(40,pcm.length*2,true)
 for(let i=0;i<pcm.length;i++)v.setInt16(44+i*2,Math.max(-32768,Math.min(32767,Math.round(pcm[i]*32768))),true)
 return new Blob([b],{type:'audio/wav'})
}
export async function decode(input,label='Voice'){
 if(typeof input==='string'){
  if(!/^data:audio\/[a-z0-9.+-]+;base64,/i.test(input)||input.length>33554432)throw Error('Choose a local recording.')
  input=await (await fetch(input)).blob()
 }
 if(!(input instanceof Blob)||input.size>24*1024*1024)throw Error('Choose an audio file up to 24 MB.')
 const ac=new OfflineAudioContext(1,1,rate)
 const decoded=await ac.decodeAudioData(await input.arrayBuffer())
 if(decoded.duration>60.001)throw Error('Trim this recording to 60 seconds.')
 const pcm=mono(decoded),wav=wave(pcm)
 // Quantize once so playback, project reload and FFmpeg share exactly the same PCM.
 const buffer=ac.createBuffer(1,pcm.length,rate),ch=buffer.getChannelData(0)
 const samples=new Int16Array(await wav.arrayBuffer(),44)
 for(let i=0;i<pcm.length;i++)ch[i]=samples[i]/32768
 return {label:String(label).slice(0,100),wav,buffer,url:await uri(wav),track:analyzeSpeech(ch,rate)}
}
export async function voiceLine(text,voice){
 if(!local)throw Error('Start the local studio to synthesize a voice, or choose an audio file.')
 const res=await fetch('./speech',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,voice})})
 if(!res.ok)throw Error((await res.json()).error)
 return res.blob()
}
export async function withSound(video,wav){
 if(window.fraymusMux){
  const data=await window.fraymusMux(await uri(video),await uri(wav))
  return (await fetch(data)).blob()
 }
 const res=await fetch('./mux',{method:'POST',headers:{'Content-Type':'application/octet-stream','X-Video-Bytes':String(video.size)},body:new Blob([video,wav])})
 if(!res.ok)throw Error((await res.json()).error||'Unable to export with sound.')
 return res.blob()
}
export function waveform(canvas,track){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 if(!track)return
 ctx.fillStyle='#96efcf'
 for(let i=0;i<w;i+=3){
  const row=track.rows[Math.floor(i/w*track.rows.length)]
  const amplitude=2+Math.sqrt(row[4])*(h-6)
  ctx.fillRect(i,(h-amplitude)/2,2,amplitude)
 }
 for(const t of track.blinks){ctx.fillStyle='#ffce95';ctx.fillRect(t/track.duration*w,0,4,10)}
}
export class VoiceClock{
 unlock(){
  this.ctx??=new AudioContext()
  if(this.ctx.state==='suspended')return this.ctx.resume()
 }
 start(buffer,ms,ended){
  this.stop()
  this.unlock()
  const source=this.ctx.createBufferSource()
  source.buffer=buffer;source.connect(this.ctx.destination)
  this.origin=this.ctx.currentTime-ms/1000;this.source=source
  source.onended=()=>{if(this.source===source)ended()}
  source.start(0,ms/1000)
 }
 now(){return Math.max(0,(this.ctx.currentTime-this.origin)*1000)}
 stop(){
  if(this.source){this.source.onended=null;this.source.stop();this.source.disconnect();this.source=null}
 }
}
