import {speechPose} from './speech.js'
export const ids='A1 A2 A3 A4 B1 B2 B3 B4 C1 C2 C3 C4 D1 D2 D3 D4'.split(' ')
export const channels=['blink','wink','smile','open','round','wide','brow','gaze','nod','tilt','turn','smirk','squint','cheek','frown','wave','stride','sway']
export const zero=Object.fromEntries(channels.map(k=>[k,0]))
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const poses=[
 ['Neutral',{}],['Half drop',{blink:.48}],['Blink',{blink:1}],['Squint',{squint:.78,smile:.25}],
 ['Lift',{smile:.32,cheek:.25}],['Smile',{smile:.74,cheek:.62}],['Joy',{smile:1,open:.43,cheek:1,squint:.34,brow:.28}],['Smirk',{smirk:.86,smile:.25,tilt:.28}],
 ['Left',{gaze:-1,turn:-.38}],['Right',{gaze:1,turn:.38}],['Brow up',{brow:.96,open:.14}],['Nod',{nod:.94}],
 ['M · B · P',{round:.15,smile:-.12}],['Ah',{open:.9}],['Oh',{open:.72,round:.92}],['Ee',{wide:.92,open:.22}]
]
export const defaults=()=>Object.fromEntries(poses.map(([label,v],i)=>[ids[i],{label,pose:{...zero,...v}}]))
export const clips={
 Idle:'A1:850 C1:360 A1:530 A2:60 A3:90 A2:65 A1:530 B1:620 B2:800 B1:430 C2:420 A1:960',
 Welcome:'A1:400 C3:350 B2:610 B3:630 B2:390 A2:55 A3:85 A2:55 B2:420 C4:330 B1:540 A1:520',
 Smile:'A1:360 B1:310 B2:430 B3:730 B2:540 B4:570 A1:500',
 Talk:'D1:180 D2:140 D4:150 D3:175 D1:140 D2:150 D4:160 A1:230 C4:320 B2:460',
 Dance:'B1:300 B2:280 B3:380 B4:280 C3:310 B2:320 C4:260 B3:430',
 Walk:'A1:520 C1:480 B1:480 A1:520 C2:480 B2:520',
 Wink:'B1:280 B4:420 B2:580 A1:370',
 Sad:'A1:280 C4:600 A4:520 A1:670',
 Surprise:'C3:310 D3:470 C3:380 B2:380 A1:390'
}
export function compile(code,cells=defaults(),size=256){
 if(typeof code!=='string'||code.length>10000)throw Error('Use a short list of poses.')
 const tokens=code.trim().toUpperCase().split(/(?:\s+|,|->|→)+/).filter(Boolean)
 if(!tokens.length||tokens.length>1024)throw Error('Enter 1 to 1024 cues.')
 let t=0
 const frames=tokens.map((v,i)=>{
   const m=/^([A-D][1-4])(?::([0-9]+))?$/.exec(v)
   if(!m)throw Error('Cue '+(i+1)+' needs a cell and duration, like B2:400.')
   const id=m[1],ms=Number(m[2]||180),k=ids.indexOf(id)
   if(ms<20||ms>10000)throw Error('Each cue must last 20–10,000 ms.')
   const f={id,start:t,ms,rect:[k%4*size,Math.floor(k/4)*size,size,size],label:cells[id].label}
   t+=ms;return f
 })
 if(t>60000)throw Error('Keep one take under 60 seconds.')
 return {code:frames.map(f=>f.id+':'+f.ms).join(' '),duration:t,frames}
}
export function say(text){
 const seq=['A1:150']
 for(const s of text.toLowerCase().slice(0,160).match(/th|sh|ch|ou|oo|ee|[a-z]|[,.!?:; ]/g)||[]){
  const a=/^[mbpfv]$/.test(s)?'D1:100':/^(o|u|w|ou|oo)$/.test(s)?'D3:142':/^(e|i|y|ee)$/.test(s)?'D4:114':/^[ah]$/.test(s)?'D2:127':s===' '?'A1:72':/[.,!?:;]/.test(s)?'A1:260':'D4:61'
  if(a!==seq.at(-1))seq.push(a)
 }
 return [...seq,'B2:410','A1:280'].join(' ')
}
export const mix=(a,b,t)=>Object.fromEntries(channels.map(k=>[k,(a[k]||0)*(1-t)+(b[k]||0)*t]))
const ease=t=>t*t*(3-2*t)
const reference=defaults()
export function attachSpeech(take,speech){
 if(take.duration!==speech.duration)throw Error('Keep the sound duration at '+speech.duration+' ms or detach the voice first.')
 take.speech=speech
 if(take.code!==speech.code)take.original=compile(speech.code).frames
 return take
}
export function sample(t,take,cells,mode='Custom',strength=1,smooth=true){
 const ms=take.speech?clamp(t,0,take.duration-.001):((t%take.duration)+take.duration)%take.duration
 let i=take.frames.findIndex(f=>ms<f.start+f.ms)
 if(i<0)i=0
 const f=take.frames[i],prev=take.frames[(i+take.frames.length-1)%take.frames.length]
 const w=smooth?ease(clamp((ms-f.start)/Math.min(f.ms*.65,255))):1
 const p=mix(cells[prev.id].pose,cells[f.id].pose,w)
 const cycle=ms/take.duration,a=cycle*Math.PI*2,s=Math.sin
 if(take.speech){
   const {energy,...live}=speechPose(take.speech,ms)
   const original=take.original?.find(v=>ms<v.start+v.ms)?.id||f.id
   if(f.id===original){
    for(const k of channels)p[k]=(live[k]||0)+cells[f.id].pose[k]-reference[f.id].pose[k]
   }else{
    // An explicitly edited cue replaces the mouth or layers a gesture over speech.
    for(const k of channels)p[k]=f.id.startsWith('D')&&['open','round','wide'].includes(k)?cells[f.id].pose[k]:(live[k]||0)+cells[f.id].pose[k]
   }
   if(mode==='Welcome')p.wave=.5-.5*Math.cos(a)
   if(mode==='Walk'){p.stride=s(a*3);p.sway=.24*s(a*3)}
   if(mode==='Dance'){p.sway=s(a*2);p.stride=.54*s(a*4);p.wave=.64+.35*s(a*3)}
   if(mode==='Smile'){p.smile+=.32;p.cheek+=.18}
   if(mode==='Sad'){p.frown=.54;p.smile=0;p.brow=-.25}
   if(mode==='Wink')p.wink=clamp(1-Math.abs(cycle-.38)*8)
   if(mode==='Surprise')p.brow+=.46
 }else if(mode!=='Custom'){
   p.tilt+=.09*s(a);p.turn+=.105*s(a*2);p.nod+=.105*s(a*2+.6)
   if(mode==='Welcome')p.wave=.5-.5*Math.cos(a)
   if(mode==='Walk'){p.stride=s(a*3);p.sway=.24*s(a*3)}
   if(mode==='Dance'){p.sway=s(a*2);p.stride=.54*s(a*4);p.wave=.64+.35*s(a*3);p.tilt+=.39*s(a*2+.72)}
   if(mode==='Wink')p.wink=clamp(1-Math.abs(cycle-.38)*8)*1.5
   if(mode==='Sad'){p.frown=.93;p.smile=0;p.brow=-.4;p.tilt=.4}
   if(mode==='Surprise'){p.brow=Math.max(p.brow,.8);p.round=.52}
   if(mode==='Talk'){p.brow=.26*s(a*3);p.smile+=.18;p.turn+=.21*s(a);p.blink=Math.max(p.blink,clamp(1-Math.abs(ms-1540)/93))}
 }
 for(const k of channels)p[k]=clamp(p[k]*strength,-1,1)
 return {pose:p,index:i,phase:a}
}
export function automatic(text){
 const s=text.toLowerCase()
 const rules=[[/dance|groove|party|music/,'Dance'],[/walk|stride|march/,'Walk'],[/wink|flirt|😉/,'Wink'],[/sorry|cry|sad|hurt|lonely/,'Sad'],[/shock|wow|amaze|surpris/,'Surprise'],[/grin|smile|laugh|happy|joy|😊/,'Smile'],[/talk|say|speak/,'Talk'],[/\bhello|\bhi\b|wave|welcome/,'Welcome']]
 return rules.find(([r])=>r.test(s))?.[1]||'Idle'
}
