// Portable speech driver shared by the studio, the game runtime and Apex.
// Analysis uses only samples. Milliseconds are measured from decoded sample zero.
const unit=x=>Math.max(0,Math.min(1,x))
const smooth=x=>unit(x)**2*(3-2*unit(x))
const N=512, rate=16000, hop=20
const windowFn=Float64Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(N-1)))
const twiddle=Array.from({length:N/2},(_,i)=>[Math.cos(2*Math.PI*i/N),-Math.sin(2*Math.PI*i/N)])
function fft(re,im){
 for(let i=1,j=0;i<N;i++){
  let b=N>>1
  for(;j&b;b>>=1)j^=b
  j^=b
  if(i<j){const t=re[i];re[i]=re[j];re[j]=t}
 }
 for(let m=2;m<=N;m*=2){
  for(let i=0;i<N;i+=m)for(let k=0;k<m/2;k++){
   const [c,s]=twiddle[k*N/m],a=i+k,b=a+m/2
   const x=c*re[b]-s*im[b],y=s*re[b]+c*im[b]
   re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y
  }
 }
}
function features(pcm,sampleRate){
 const data=new Float32Array(Math.ceil(pcm.length*rate/sampleRate))
 // Average the source interval before decimating to reduce high-frequency aliasing.
 for(let i=0;i<data.length;i++){
  const a=Math.floor(i*sampleRate/rate),b=Math.min(pcm.length,Math.max(a+1,Math.floor((i+1)*sampleRate/rate)))
  for(let j=a;j<b;j++)data[i]+=pcm[j]/(b-a)
 }
 const re=new Float64Array(N),im=new Float64Array(N),out=[]
 for(let center=0;center<data.length;center+=rate*hop/1000){
  let sum=0
  im.fill(0)
  for(let j=0;j<N;j++){
   const i=center+j-N/2,x=data[i]||0
   sum+=x*x
   re[j]=windowFn[j]*(x-.94*(data[i-1]||0))
  }
  fft(re,im)
  const bands=[0,0,0,0]
  for(let i=3;i<232;i++){
   const hz=i*rate/N
   bands[hz<475?0:hz<1300?1:hz<3000?2:3]+=re[i]**2+im[i]**2
  }
  const total=bands.reduce((a,b)=>a+b,1e-12)
  out.push([Math.sqrt(sum/N),...bands.map(x=>x/total)])
 }
 return out
}
export function analyzeSpeech(pcm,sampleRate){
 const duration=Math.round(1000*pcm.length/sampleRate)
 if(!Number.isFinite(sampleRate)||sampleRate<8000||sampleRate>192000||duration<40||duration>60000)
  throw Error('Choose 0.04 to 60 seconds of audio at 8–192 kHz.')
 const stats=features(pcm,sampleRate)
 const rms=stats.map(v=>v[0]).sort((a,b)=>a-b)
 const peak=Math.max(.0002,rms[Math.floor(.95*rms.length)],rms.at(-1)*.28)
 const gate=Math.max(.00015,peak*.039,Math.min(peak*.17,rms[Math.floor(.08*rms.length)]*1.8))
 let emphasis=0
 const raw=stats.map(([amp,low,body,front,hiss])=>{
  const level=unit((amp-gate)/(peak-gate)),v=Math.sqrt(level)
  const noisy=smooth((hiss-.27)*2.3)
  const round=smooth((low+.37*body-.36)*2.1)*(1-noisy)
  const spread=Math.max(noisy*.76,smooth((front-.24)*2.25))*(1-round)
  const jaw=(.13+.87*v)*smooth(v*4)*(1-.70*noisy-.47*spread-.23*round)
  emphasis+=(v-emphasis)*(v>emphasis?.20:.085)
  return [jaw,round*v,spread*Math.sqrt(v),emphasis,level]
 })
 // Gentle look-ahead and a slower release. Never interpolate across the clip boundary.
 const rows=raw.map((row,i)=>row.map((x,c)=>{
  if(c>=3)return +x.toFixed(4)
  const at=j=>raw[Math.max(0,Math.min(raw.length-1,i+j))][c]
  return +(.16*at(-1)+.45*x+.29*at(1)+.10*at(2)).toFixed(4)
 }))
 const blinks=[]
 for(let t=Math.min(1450,duration*.54);t<duration-140;t+=3000+580*Math.sin(t*.0017)){
  let best=Infinity,at=t
  for(let i=Math.max(5,Math.round((t-360)/hop));i<rows.length&&i*hop<Math.min(duration-140,t+360);i++){
   const cost=rows[i][4]+Math.abs(i*hop-t)/950
   if(cost<best){best=cost;at=i*hop}
  }
  blinks.push(Math.round(at))
 }
 // Group short acoustic events into editable D-row cues. The dense track preserves
 // the continuous in-between jaw, lip and cheek dynamics even inside a long cue.
 const cues=[]
 for(let ms=0;ms<duration;){
  const len=duration-ms<80?duration-ms:60
  const [jaw,r,w]=rows[Math.min(rows.length-1,Math.round((ms+len*.4)/hop))]
  const id=Math.max(r,w,jaw)<.089?'D1':w>.19&&w>r?'D4':r>.21?'D3':'D2'
  const last=cues.at(-1)
  if(last?.id===id&&last.ms+len<=10000)last.ms+=len
  else cues.push({id,ms:len})
  ms+=len
 }
 return {schema:'fraymus/speech-1',duration,hop,blinks,columns:['open','round','wide','emphasis','energy'],rows,code:cues.map(c=>c.id+':'+c.ms).join(' ')}
}
export function speechPose(track,t){
 const pos=Math.max(0,Math.min(track.rows.length-1,t/track.hop)),i=Math.floor(pos)
 const [open,round,wide,accent,energy]=track.rows[i].map((x,k)=>x+((track.rows[i+1]?.[k]??x)-x)*(pos-i))
 let blink=0
 for(const at of track.blinks)blink=Math.max(blink,smooth((t-at+74)/69)*(1-smooth((t-at-24)/112)))
 const beat=Math.sin(.0047*t),look=smooth((Math.sin(.0025*t)-.7)*4)
 return {open,round,wide,blink,cheek:.06+.47*accent+.28*wide+.08*round,
  smile:.055+.16*accent+.15*wide-.08*round,brow:.08+.26*accent+.105*beat,
  squint:.08*accent,gaze:.22*look-.09*Math.sin(.0036*t),tilt:.095*Math.sin(.0022*t),
  nod:.095*beat+.24*(accent-.32)+.075*blink,turn:.09*Math.sin(.00165*t)+.06*look,
  sway:.055*Math.sin(.002*t),energy}
}
export function mono(buffer){
 if(buffer.numberOfChannels===1)return buffer.getChannelData(0)
 const data=new Float32Array(buffer.length)
 for(let c=0;c<buffer.numberOfChannels;c++){
  const ch=buffer.getChannelData(c)
  for(let i=0;i<data.length;i++)data[i]+=ch[i]/buffer.numberOfChannels
 }
 return data
}
