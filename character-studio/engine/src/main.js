import {decode,local,uri as dataURL,voiceLine,VoiceClock,withSound,waveform} from './sound.js'
import {Output,AudioBufferSource,canEncodeAudio,Mp4OutputFormat,WebMOutputFormat,BufferTarget,CanvasSource,canEncodeVideo} from 'mediabunny'
import {Stage,photoFit,telemetry} from './stage.js'
import {catalog} from './actor.js'
import {compare,atlasReport,atlasSchema} from './analysis.js'
import {blank,readTile,drawTile,overrideSheet} from './tiles.js'
import {defaultFx as fxDefault,cleanFx,filterConfig,pipeline} from './pipeline.js'
import {attachSpeech,ids,channels,zero,defaults,clamp,sample,clips,say,automatic,compile} from './motion.js'
import {zipSync,strToU8} from 'fflate'
import {GIFEncoder,quantize,applyPalette} from 'gifenc'
const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)],el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const presets={...catalog,art:{name:'Muse'},studio:{name:'Photo'},original:{name:'Pi • Ink'}}
const types=['art','studio','original','custom'],views=['face','body','room','flipbook']
const signed=new Set(['brow','gaze','turn','tilt','nod','stride','sway','smile'])
let stage,opts,photo,source=null,key='mira',cells=defaults(),id='B2',draft,mode='Idle',take=compile(clips.Idle),time=0,playing=false,solo=false,strength=1,smooth=true,view='face',bg='dusk',timer,prev=0,busy=false,model='',generation=0
let overrides={},sheetCache=null,baseline=null,visionModel=''
let sound=null,requestId=0
const clock=new VoiceClock()
const apex=local&&location.pathname==='/cypher/'
const flat=()=>view==='flipbook'
const atlas=size=>overrideSheet(stage.atlas(cells,size),overrides)
const effective=()=>({...fx,stop:fx.stylize?fx.stop:1})
let fx={...fxDefault}
function notice(s,ms=3700){
 clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=s
 if(ms)timer=setTimeout(()=>$('toast').hidden=true,ms)
}
function fail(e){notice(e.message||String(e),5600)}
const guard=fn=>async(...a)=>{try{await fn(...a)}catch(e){fail(e)}}
function range(root,title,value,min,max,fn,unit='%',step=1){
 const label=el('label',undefined,'range'),row=el('span',undefined,'row'),input=el('input'),out=el('span',undefined,'val')
 row.append(el('span',title),out)
 Object.assign(input,{type:'range',min,max,step,value});input.setAttribute('aria-label',title)
 function update(){out.textContent=input.value+unit;input.style.setProperty('--v',(input.value-min)*100/(max-min)+'%')}
 input.oninput=()=>{update();fn(+input.value)}
 update();label.append(row,input);$(root).append(label);return input
}
function sprite(pose,index){
 if(index===-1)return id
 if(take.speech&&pose.blink>.36)return pose.blink>.76?'A3':'A2'
 return take.frames[index].id
}
const current=()=>solo?{pose:cells[id].pose,phase:0,index:-1}:sample(time,take,cells,mode,strength,smooth)
function paint(){
 const {pose,phase,index}=current()
 if(flat()&&sheetCache)drawTile($('flipCanvas'),sheetCache,sprite(pose,index))
 else stage.render(pose,phase)
 $('needle').style.left=time*100/take.duration+'%';$('seek').value=time
 $('clock').textContent=(time/1000).toFixed(2)
 const active=sprite(pose,index)
 for(const tile of $('atlas').children)tile.classList.toggle('selected',tile.dataset.cell===active)
}
function loop(ms){
 if(!busy&&playing&&ms-prev>=1000/60-1){
   time=sound?Math.min(take.duration-1,clock.now()):(time+Math.min(145,ms-prev))%take.duration;prev=ms;paint()
 }
 requestAnimationFrame(loop)
}
function play(on){
 clock.stop()
 if(on&&sound){
  if(time>=take.duration-1)time=0
  clock.start(sound.buffer,time,()=>{time=take.duration-1;play(false)})
 }
 playing=on;prev=performance.now()
 if(on)solo=false
 $('play').classList.toggle('running',on)
 $('play').title=on?'Pause':'Play'
 paint()
}
function setTake(m,code,start=true,audio=null){
 if(m!=='Custom'&&!Object.hasOwn(clips,m))throw Error('Unknown take')
 const t=compile(code??clips[m],cells)
 if(audio)attachSpeech(t,audio.track)
 requestId++
 sound=audio
 syncAudio()
 mode=m;take=t;time=0;solo=false;$('mode').value=m;$('code').value=t.code
 $('end').textContent=(t.duration/1000).toFixed(2);$('seek').max=t.duration-1
 $('segments').replaceChildren(...t.frames.map(f=>{
   const s=el('span',f.ms/t.duration>.045?f.id:'',f.id[0]);s.title=f.label+' · '+f.ms+' ms';s.style.flex=f.ms+' 1 0';return s
 }))
 play(start);return t
}
function select(cell){
 if(!ids.includes(cell))throw Error('Unknown pose')
 id=cell;solo=true;play(false)
 $('cell').textContent=id+'  ·  '+cells[id].label;syncTile()
}
function updateCell(cell,props,label){
 if(!ids.includes(cell))throw Error('Unknown pose')
 const p={...cells[cell].pose}
 for(const [name,v] of Object.entries(props)){
  if(!channels.includes(name)||!Number.isFinite(v)||v<(signed.has(name)?-1:0)||v>1)throw Error('Invalid pose channel '+name)
  p[name]=v
 }
 cells[cell]={label:String(label||cells[cell].label).slice(0,18),pose:p}
 take=sound?attachSpeech(compile(take.code,cells),sound.track):compile(take.code,cells);sheet();select(cell)
 return cells[cell]
}
async function swapCell(cell,url){
 if(!ids.includes(cell))throw Error('Unknown cell.')
 const ticket=generation
 const tile=url?await readTile(url):null
 if(generation!==ticket)throw Error('The character changed. Choose a cell again.')
 if(tile)overrides[cell]=tile
 else delete overrides[cell]
 sheet();setView('flipbook');select(cell)
 return {cell,source:tile?'image':'rig'}
}
function syncTile(){
 $('clearTile').hidden=!overrides[id]
 $('edit').disabled=!!overrides[id]&&flat()
}
function sheet(){
 rebuildTimer=null
 const sheet=sheetCache=atlas(256)
 $('atlas').style.setProperty('--sheet','url('+sheet.toDataURL()+')')
 $('atlas').replaceChildren(...ids.map((name,i)=>{
  const b=el('button'),tile=el('span',undefined,'thumbnail')
  tile.style.backgroundPosition=(i%4*100/3)+'% '+((i>>2)*100/3)+'%'
  b.classList.toggle('replaced',!!overrides[name]);b.dataset.cell=name;b.title=name+' · '+cells[name].label
  b.append(el('span',name,'cell-id'),tile,el('span',cells[name].label))
  b.onclick=()=>select(name);b.ondblclick=()=>{if(!overrides[name]||!flat())openPose(name)};b.disabled=busy
  return b
 }))
 paint()
}
function setView(v){
 if(!views.includes(v))throw Error('Unknown view')
 view=v;stage.full=['room','body'].includes(v)
 $('flipCanvas').hidden=!flat();$('viewport').style.visibility=flat()?'hidden':'visible'
 $('flat').setAttribute('aria-pressed',String(flat()))
 $('renderMode').textContent=flat()?'FLIPBOOK':'LIVE 3D'
 $('plus').parentElement.hidden=flat()
 $('ease').disabled=flat()||!!sound
 $('intensity').hidden=flat()
 syncTile()
 stage.stage=v==='room'?'studio':bg
 for(const b of all('[data-view]'))b.classList.toggle('active',b.dataset.view===v)
 for(const b of all('[data-bg]'))if(b.tagName==='BUTTON')b.classList.toggle('active',b.dataset.bg===bg)
 $('stage').dataset.bg=bg;$('stage').classList.toggle('body',stage.full)
 $('lighting').style.visibility=v==='room'?'hidden':'visible'
 home()
}
function home(){stage.yaw=stage.pitch=0;stage.zoom=1;paint()}
let rebuildTimer
function rebuild(){
 stage.build(opts,photo);paint()
 clearTimeout(rebuildTimer);rebuildTimer=setTimeout(sheet,200)
}
function panel(){
 const portrait=opts.kind==='portrait',emoji=opts.kind==='emoji'
 $('model').hidden=portrait;$('filter').hidden=!portrait
 $('palette').replaceChildren();$('form').replaceChildren();$('fx').replaceChildren()
 $('current').textContent=opts.name;$('nickname').value=opts.name
 for(const b of $('characters').children)b.classList.toggle('active',b.dataset.character===key)
 $('kind').textContent=emoji?'EMOJI':'SCULPT'
 for(const [k,title] of Object.entries({skin:'Skin',iris:'Iris',cap:'Hat',coat:'Jacket',hair:'Hair'})){
  if((emoji&&k==='hair')||(!emoji&&k==='hair'&&opts.hat!=='curls')||k==='cap'&&opts.hat==='curls')continue
  const l=el('label'),i=el('input')
  i.type='color';i.value=opts[k];i.onchange=()=>{opts[k]=i.value;rebuild()}
  l.append(i,el('span',title));$('palette').append(l)
 }
 $('hat').value=opts.hat;$('extras').hidden=emoji
 for(const k of ['earrings','beard'])$(k).checked=opts[k]
 const sizes=portrait?['face','scale']:['eyes','face','scale']
 for(const k of sizes){
  range(portrait?'fx':'form',{eyes:'Eye size',face:'Face width',scale:'Head size'}[k],Math.round(100*opts[k]),k==='eyes'?80:88,k==='eyes'?116:110,v=>{
  opts[k]=v/100;rebuild()
  })
 }
 if(portrait){
  const locked=['art','original'].includes(key)
  $('pipeline').hidden=locked;$('applyPhoto').hidden=locked
  $('filterAlpha').checked=fx.filterAlpha;$('keepAlpha').hidden=!photo.preserveAlpha
  $('stop').value=effective().stop
  $('restyle').hidden=!model
  if(!locked)for(const [k,title,max] of pipeline.slice(1)){
    range('fx',title,fx[k],0,max,v=>fx[k]=v)
  }
 }
}
async function choose(k,url=null,style=fxDefault,custom=null){
 if(!Object.hasOwn(presets,k)&&k!=='custom')throw Error('Unknown character')
 const ticket=++generation
 const base=(k==='custom'?url:FACES[k])||null
 const portrait=types.includes(k)
 if(portrait&&!/^data:image\/(png|jpeg|webp);base64,/.test(base))throw Error('Choose a PNG, WebP or JPEG file.')
 const next=portrait?await photoFit(base,k,style):null
 if(ticket!==generation)return
 const config=custom||{...catalog[k==='original'?'pi':portrait?'mira':k],...(portrait?{kind:'portrait',hat:'none',name:presets[k]?.name||'Portrait'}:{})}
 stage.build(config,next)
 if(key!==k||base!==source){overrides={};syncTile()}
 source=base;photo=next;opts=config;key=k;fx=cleanFx(style)
 clearTimeout(rebuildTimer);panel();home();sheet()
 $('history').replaceChildren();chatLog=[];return config
}
function thumbnails(){
 for(const [k,o] of Object.entries(presets)){
  const b=el('button'),im=el('img')
  if(catalog[k]){
    stage.build(o);im.src=stage.capture(cells[k==='sol'?'B3':'B1'].pose,0,142,{icon:true,full:false}).toDataURL()
  }else im.src=FACES[k]
  im.alt='';b.dataset.character=k;b.append(im,el('span',o.name))
  b.onclick=guard(()=>choose(k));$('characters').append(b)
 }
 stage.restore()
}
function show(panel,title){
 $('title').textContent=title;for(const s of all('dialog section'))s.hidden=s.id!==panel
 $('modal').showModal()
}
function draftPreview(){
 const p=$('preview'),ctx=p.getContext('2d');ctx.clearRect(0,0,p.width,p.height)
 ctx.drawImage(stage.capture(draft,0,188,{icon:true,full:false}),0,0);stage.restore();paint()
}
function openPose(k){
 select(k);show('editor','Edit pose   '+k)
 draft={...cells[k].pose};$('label').value=cells[k].label
 function refresh(){
  $('channels').replaceChildren()
  for(const name of channels)range('channels',name[0].toUpperCase()+name.slice(1),Math.round(draft[name]*100),signed.has(name)?-100:0,100,v=>{draft[name]=v/100;draftPreview()})
  draftPreview()
 }
 refresh()
 $('revert').onclick=()=>{const d=defaults()[k];draft=d.pose;$('label').value=d.label;refresh()}
 $('update').onclick=()=>{updateCell(k,draft,$('label').value.trim());$('modal').close()}
}
function metrics(){
 const img=qaImage(),data=telemetry(img)
 stage.restore();paint()
 let tris=0,targets=new Set()
 stage.actor.head.traverse(o=>{if(o.geometry){tris+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;Object.keys(o.morphTargetDictionary||{}).forEach(k=>targets.add(k))}})
 const report={character:opts.name,kind:opts.kind,cell:id,headTriangles:Math.round(tris),shapeKeys:[...targets],...data,
  source:flat()?(overrides[id]?'image':'sprite'):'rig',pipeline:appliedSteps()}
 if(baseline)report.comparison={name:baseline.character,...compare(report,baseline)}
 return report
}
const snapshot=()=>({schema:'fraymus/1',audio:sound?{url:sound.url,label:sound.label}:null,key,tiles:Object.fromEntries(Object.entries(overrides).map(([k,c])=>[k,c.toDataURL()])),source:key==='custom'?source:null,opts,fx,cells,mode,code:take.code,id,view,bg,strength,smooth,profile:$('profile').value,angle:[stage.yaw,stage.pitch,stage.zoom]})
async function restore(s){
 if(s.schema!=='fraymus/1'||!ids.includes(s.id)||!views.includes(s.view)||!['dusk','sun','plum','ink'].includes(s.bg))throw Error('Invalid Fraymus project')
 const t=compile(s.code)
 if(s.mode!=='Custom'&&!Object.hasOwn(clips,s.mode))throw Error('Missing take')
 const c=defaults()
 for(const k of ids){
   c[k].label=String(s.cells[k].label).slice(0,18)
   for(const name of channels){
    const v=s.cells[k].pose[name]
    if(!Number.isFinite(v))throw Error('Missing channel '+name)
    c[k].pose[name]=clamp(v,signed.has(name)?-1:0,1)
   }
 }
 const o=s.opts
 if(!o||!['sculpt','emoji','portrait'].includes(o.kind)||types.includes(s.key)!==(o.kind==='portrait')||!['none','knit','curls','fedora'].includes(o.hat))throw Error('Invalid character')
 for(const k of ['cap','skin','hair','iris','coat'])if(!/^#[a-f0-9]{6}$/i.test(o[k]))throw Error('Invalid color')
 for(const k of ['face','eyes','scale'])if(!(o[k]>=.8&&o[k]<=1.16))throw Error('Invalid size')
 o.name=String(o.name).slice(0,32)
 const replacement={}
 for(const [k,url] of Object.entries(s.tiles||{})){
  if(!ids.includes(k))throw Error('Invalid tile name.')
  replacement[k]=await readTile(url)
 }
 const audio=s.audio?await decode(s.audio.url,s.audio.label):null
 if(audio)attachSpeech(t,audio.track)
 await choose(s.key,s.source,cleanFx(s.fx),o)
 overrides=replacement
 cells=c;bg=s.bg;strength=clamp(+s.strength||0,0,1.3);smooth=$('ease').checked=!!s.smooth
 $('profile').value=String(s.profile).slice(0,400)
 intensity();setView(s.view)
 if(Array.isArray(s.angle)&&s.angle.length===3&&s.angle.every(Number.isFinite)){
  stage.yaw=s.angle[0];stage.pitch=clamp(s.angle[1],-.61,.61);stage.zoom=clamp(s.angle[2],.65,1.5)
 }
 sheet();setTake(s.mode,t.code,false,audio);select(s.id);if(audio){solo=false;paint()}
}
function intensity(){
 $('intensity').replaceChildren()
 range('intensity','Motion strength',Math.round(strength*100),0,130,v=>{strength=v/100;solo=false;paint()})
}
function frame(ms,size=512,kind='frame'){
 const {pose,phase,index}=ms==null?current():sample(ms,take,cells,mode,strength,smooth)
 const sticker=kind==='sticker'
 const c=flat()?drawTile(blank(size),sheetCache,sprite(pose,index)):stage.capture(pose,phase,size,{icon:sticker,full:!sticker&&stage.full,front:sticker,room:!sticker&&view==='room'})
 if(!sticker&&view!=='room'){
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(size*.5,size*.42,2,size*.5,size*.5,size*.67)
  const colors={dusk:['#5a928a','#192a33'],plum:['#ab8db6','#302a3e'],sun:['#ffddad','#a6503e'],ink:['#576374','#171a1f']}[bg]
  g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);ctx.globalCompositeOperation='destination-over'
  if(stage.full){
    ctx.save();ctx.translate(size/2,size*.928);ctx.scale(1,.13)
    const s=ctx.createRadialGradient(0,0,2,0,0,size*.211);s.addColorStop(0,'#0007');s.addColorStop(1,'#0000');ctx.fillStyle=s
    ctx.fillRect(-size/2,-size/2,size,size);ctx.restore()
  }
  ctx.fillStyle=g;ctx.fillRect(0,0,size,size)
 }
 return c
}
const png=c=>new Promise((res,rej)=>c.toBlob(v=>v?res(v):rej(Error('PNG capture failed'))))
const json=x=>JSON.stringify(x,null,2)
async function pack(){
 const size=256,c=sheetCache,tile=document.createElement('canvas')
 tile.width=tile.height=size
 const bytes=async c=>new Uint8Array(await (await png(c)).arrayBuffer())
 const files={'atlas.png':await bytes(c),'take.json':strToU8(json({schema:atlasSchema,name:opts.name,size,columns:4,rows:4,cells,mode,strength,smooth,...take,swapped:Object.keys(overrides),pipeline:appliedSteps(),qa:atlasReport(c,ids)}))}
 if(sound)files['voice.wav']=new Uint8Array(await sound.wav.arrayBuffer())
 for(let i=0;i<16;i++){
  const ctx=tile.getContext('2d');ctx.clearRect(0,0,size,size)
  ctx.drawImage(c,-size*(i%4),-size*(i>>2))
  files['sprites/'+ids[i]+'.png']=await bytes(tile)
 }
 return new Blob([zipSync(files,{level:1})],{type:'application/zip'})
}
async function gif(){
 const g=GIFEncoder(),n=flat()?take.frames.length:Math.max(2,Math.min(200,Math.ceil(take.duration*.015))),size=352
 for(let i=0;i<n;i++){
   const c=frame(flat()?take.frames[i].start:take.duration*i/n,size)
   const data=c.getContext('2d').getImageData(0,0,size,size).data
   const palette=quantize(data,256),indices=applyPalette(data,palette)
   const start=flat()?take.frames[i].start:i*take.duration/n
   const end=flat()?start+take.frames[i].ms:(i+1)*take.duration/n
   const delay=10*(Math.round(end/10)-Math.round(start/10))
   g.writeFrame(indices,size,size,{palette,delay:Math.max(20,delay),repeat:0})
   if(i%4===0){notice('Rendering loop · '+(i+1)+' / '+n,0);await wait(1)}
 }
 g.finish();return new Blob([g.bytes()],{type:'image/gif'})
}
async function video(){
 const size=640,dimensions={width:size,height:size,bitrate:3600000}
 const avc=await canEncodeVideo('avc',dimensions)
 const native=!!sound&&avc&&await canEncodeAudio('aac',{sampleRate:48000,numberOfChannels:1,bitrate:128000})
 if(sound&&!native&&!local&&!window.fraymusMux)throw Error('This browser needs the local studio for MP4 sound. Save the project and open it with npm start.')
 if(!avc&&!await canEncodeVideo('vp9',dimensions))throw Error('This browser has no compatible video encoder.')
 const output=new Output({format:avc?new Mp4OutputFormat({fastStart:'in-memory'}):new WebMOutputFormat(),target:new BufferTarget()})
 const target=el('canvas');target.width=target.height=size
 const ctx=target.getContext('2d'),track=new CanvasSource(target,{codec:avc?'avc':'vp9',bitrate:dimensions.bitrate})
 const tiles=flat()&&!sound
 const seconds=sound?sound.buffer.duration:take.duration/1000
 const n=tiles?take.frames.length:Math.max(1,Math.round(seconds*(sound?30:24))),step=seconds/n
 output.addVideoTrack(track)
 const audio=native?new AudioBufferSource({codec:'aac',bitrate:128000}):null
 if(audio)output.addAudioTrack(audio)
 await output.start()
 try{
  // Add the audio concurrently so the muxer can interleave both streams.
  const frames=async()=>{
   for(let i=0;i<n;i++){
    const t=tiles?take.frames[i].start:1000*step*i
    ctx.drawImage(frame(t,size),0,0)
    await track.add(t/1000,tiles?take.frames[i].ms/1000:step)
    if(i%4===0){notice('Encoding film · '+(i+1)+' / '+n,0);await wait(1)}
   }
   track.close()
  }
  await Promise.all([frames(),audio?.add(sound?.buffer).then(()=>audio.close())])
  await output.finalize()
 }catch(e){await output.cancel().catch(()=>{});throw e}
 const movie=new Blob([output.target.buffer],{type:avc?'video/mp4':'video/webm'})
 if(!sound||native)return movie
 notice('Mixing voice into MP4…',0)
 return withSound(movie,sound.wav)
}
const extensions={speech:'json',wav:'wav',video:'mp4',gif:'gif',frame:'png',sticker:'png',atlas:'zip',glb:'glb',metrics:'json',project:'json'}
async function output(type){
 if(!Object.hasOwn(extensions,type))throw Error('Unknown export')
 if(busy)throw Error('An export is already running')
 if(rebuildTimer){clearTimeout(rebuildTimer);sheet()}
 if(sound&&playing)play(false)
 busy=true
 document.querySelector('main').inert=true;document.querySelector('header').inert=true
 try{
  if(['wav','speech'].includes(type)){
   if(!sound)throw Error('Attach a recording or perform a voiced line first.')
   return type==='wav'?sound.wav:new Blob([json({schema:'fraymus/voiced-take-1',character:opts.name,mode,cells,strength,smooth,...take})],{type:'application/json'})
  }
  if(type==='gif')return await gif()
  if(type==='video')return await video()
  if(type==='glb')return new Blob([await stage.glb(take,cells,mode,strength,smooth,stage.full)],{type:'model/gltf-binary'})
  if(type==='atlas')return await pack()
  if(type==='metrics'||type==='project')return new Blob([json(type==='project'?snapshot():metrics())],{type:'application/json'})
  return await png(frame(null,1024,type))
 }finally{
  busy=false;prev=performance.now();$('toast').hidden=true
  document.querySelector('main').inert=false;document.querySelector('header').inert=false
  stage.restore();paint()
 }
}
async function download(type){
 $('modal').close();notice('Preparing export…',0)
 const blob=await output(type),url=URL.createObjectURL(blob)
 const link=el('a');link.href=url;link.download=opts.name.replace(/[^\w-]/g,'_')+'-'+type+'.'+(blob.type==='video/webm'?'webm':extensions[type])
 link.click();setTimeout(()=>URL.revokeObjectURL(url),15000)
 notice('Exported '+link.download)
}



function syncAudio(){
 $('track').classList.toggle('voiced',!!sound)
 $('waveform').hidden=$('detach').hidden=!sound
 $('audioName').textContent=sound?sound.label:'Add audio'
 $('attach').title=sound?'Replace '+sound.label:'Load a speech recording'
 $('videoLabel').textContent=sound?'Video with voice':'Video loop · silent'
 $('videoFormat').textContent=sound?'MP4 · AAC':'MP4 / WEBM'
 $('toApex').hidden=!apex||!sound
 $('insert').disabled=!!sound
 $('ease').disabled=flat()||!!sound
 for(const b of all('[data-export=wav],[data-export=speech]'))b.hidden=!sound
 waveform($('waveform'),sound?.track)
}
async function loadAudio(input,label='Voice',action='Talk',start=false){
 const ticket=++requestId
 if(start)clock.unlock()
 const audio=await decode(await input,label)
 if(ticket!==requestId||busy)throw Error('The active take has changed. Try again.')
 const t=setTake(action,audio.track.code,start,audio)
 return {duration:t.duration,code:t.code,blinks:t.speech.blinks,frames:t.frames.length}
}
function speak(text,action='Talk',start=false,voice=''){
 return loadAudio(voiceLine(text,voice),'Agent voice',action,start)
}
function chatLine(text,me=false){
 $('history').append(el('div',text,me?'me':'them'));$('history').scrollTop=$('history').scrollHeight
}
function updateStatus(){
 const b=$('brain').value
 $('voiceOptions').hidden=b==='command'||!$('voice').checked
 $('agentState').textContent=b==='script'?$('voice').checked?'Local speech · up to 60 seconds.':'Silent text estimate · 160 characters.':b==='dialogue'?model?'Connected locally · '+model:'Start Ollama and run npm start to use local dialogue.':'Offline commands include smile, wink, wave, dance and walk.'
 $('send').disabled=b==='dialogue'&&!model
 $('message').placeholder=b==='command'?'Try “Wave hello”, “Dance” or “Wink”':b==='script'?'Enter a line to perform…':'Talk to '+opts.name+'…'
}
async function detectAgent(){
 if(local){
  try{const info=await (await fetch('./status')).json();model=info.model||'';visionModel=info.vision||''}catch{model=''}
 }
 if(model){$('brain').value='dialogue';$('designer').hidden=false;$('restyle').hidden=false}
 updateStatus()
}
let chatLog=[]
async function perform(){
 const text=$('message').value.trim(),b=$('brain').value,token=generation
 if($('voice').checked&&b!=='command')clock.unlock()
 if(!text)return notice('Write a direction or a line first.')
 $('send').disabled=true;$('message').value='';chatLine(text,true)
 try{
  let action=automatic(text),reply=''
  if(b==='command'){
   if(/^[A-D][1-4]:/i.test(text)){setTake('Custom',text);chatLine('Playing '+take.frames.length+' cues.');return}
   if(action==='Idle'&&!/idle/i.test(text)){chatLine('Try “Smile”, “Walk”, “Dance” or “Wave hello”. Use Read my script to animate dialogue.');return}
  }
  if(b==='dialogue'){
   $('agentState').textContent='Thinking on this device…'
   const res=await fetch('./agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:opts.name,profile:$('profile').value,text,history:chatLog})})
   const answer=await res.json()
   if(token!==generation)return
   if(!res.ok)throw Error(answer.error||'Local dialogue unavailable.')
   reply=answer.reply;if(action==='Idle')action=answer.action
   chatLog=[...chatLog,{role:'user',content:text},{role:'assistant',content:reply}].slice(-6)
  }
  if(b==='script')reply=text.slice(0,$('voice').checked?500:160)
  if(b!=='script'&&['Walk','Welcome','Dance'].includes(action)&&!stage.full)setView('body')
  if(reply){
   const chosen=['Idle','Talk'].includes(action)?'Talk':action
   chatLine(reply+'  ·  '+chosen)
   if($('voice').checked){
    $('agentState').textContent='Synthesizing and measuring speech…'
    await speak(reply,chosen,true,$('voiceName').value.trim())
   }else setTake(chosen,say(reply))
  }else{setTake(action);chatLine(opts.name+'  ·  '+action)}
 }catch(e){chatLine(e.message)}finally{updateStatus()}
}
async function designCharacter(result){
 const {preset,properties,mode:m,profile}=result
 if(!Object.hasOwn(catalog,preset))throw Error('Invalid preset')
 await choose(preset,null,fxDefault,{...catalog[preset],...properties})
 $('profile').value=profile;setView('body');setTake(m,null,true)
 return {name:opts.name,profile,mode,opts}
}
async function saveToApex(){
 if(!apex||!sound)return
 $('modal').close()
 const name=opts.name
 const video=await output('video')
 notice('Saving to Apex Library…',0)
 const res=await fetch('/api/media',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({ext:'mp4',kind:'video',surface:'cypher',prompt:name+' · voice performance',provenance:'Fraymus · audio-driven cypher',dataBase64:(await dataURL(video)).split(',')[1]})})
 const result=await res.json()
 if(!res.ok)throw Error(result.error||'Apex could not save this take.')
 notice('Saved to Apex Library · '+result.id)
 return result
}
function wire(){
 bindStudio()
 $('flat').onclick=()=>setView(flat()?'face':'flipbook')
 $('swap').onclick=()=>$('tileInput').click()
 $('tileInput').onchange=guard(async()=>{
  const f=$('tileInput').files[0];$('tileInput').value=''
  if(!f)return
  if(f.size>16*1024*1024)throw Error('Choose an image smaller than 16 MB.')
  await swapCell(id,await dataURL(f))
 })
 $('clearTile').onclick=guard(()=>swapCell(id,null))
 $('designer').onclick=()=>{show('designPanel','Design with local AI');$('designState').textContent='Runs on this device with '+model}
 $('generate').onclick=async()=>{
  const text=$('brief').value.trim()
  if(!text){$('designState').textContent='Write your character idea first.';return}
  $('generate').disabled=true;$('designState').textContent='Sketching a character with '+model+'…'
  const controller=new AbortController()
  $('modal').addEventListener('close',()=>controller.abort(),{once:true})
  try{
   const res=await fetch('./design',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text}),signal:controller.signal})
   const result=await res.json()
   if(!res.ok)throw Error(result.error)
   await designCharacter(result)
   $('modal').close();notice('Created '+opts.name+' · '+mode)
  }catch(e){$('designState').textContent=e.message}
  finally{$('generate').disabled=false}
 }
 for(const b of all('[data-view]'))b.onclick=()=>setView(b.dataset.view)
 for(const b of all('button[data-bg]'))b.onclick=()=>{bg=b.dataset.bg;$('stage').dataset.bg=bg;for(const s of all('button[data-bg]'))s.classList.toggle('active',s===b)}
 for(const b of all('[data-tab]'))b.onclick=()=>{
  for(const t of all('[data-tab]')){$(t.dataset.tab).hidden=t!==b;t.classList.toggle('active',t===b)}
  updateStatus()
 }
 $('nickname').oninput=()=>{opts.name=$('current').textContent=$('nickname').value.trim()||'Actor'}
 $('voice').checked=local;$('voice').disabled=!local
 $('voice').title=local?'Speak through a system voice':'Start the local studio for speech synthesis. You can still add a recording.'
 $('voice').onchange=updateStatus
 $('mode').title='While a voice is attached, change the gesture without losing audio.'
 $('attach').onclick=()=>$('recording').click()
 $('recording').onchange=guard(async()=>{
  const f=$('recording').files[0];$('recording').value=''
  if(!f)return
  const t=await loadAudio(f,f.name,'Talk',true)
  notice(t.frames+' speech cues · '+t.blinks.length+' blinks · gold tick marks')
 })
 $('detach').onclick=()=>setTake('Custom',take.code,false)
 $('brain').onchange=updateStatus;$('send').onclick=guard(perform)
 $('message').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('send').click()}}
 for(const k of ['hat','beard','earrings'])$(k).onchange=()=>{opts[k]=k==='hat'?$(k).value:$(k).checked;rebuild();panel()}
 $('reset').onclick=guard(()=>choose(key,source))
 $('upload').onclick=()=>$('photo').click()
 $('photo').onchange=guard(async()=>{
  const f=$('photo').files[0];$('photo').value=''
  if(!f)return
  if(f.size>16*1024*1024)throw Error('Choose an image smaller than 16 MB.')
  await choose('custom',await dataURL(f));setView('face')
 })
 $('applyPhoto').onclick=guard(()=>refit())
 $('load').onclick=()=>$('project').click()
 $('project').onchange=guard(async()=>{
  const f=$('project').files[0];$('project').value=''
  if(!f)return
  if(f.size>30*1024*1024)throw Error('That file is too large.')
  await restore(JSON.parse(await f.text()));notice('Project loaded')
 })
 $('save').onclick=guard(()=>download('project'))
 $('report').onclick=guard(()=>{show('metrics','Zero-vision QA');reportUI()})
 $('export').onclick=()=>show('exportPanel','Export')
 for(const b of all('[data-export]'))b.onclick=guard(()=>download(b.dataset.export))
 $('toApex').onclick=guard(saveToApex)
 $('atlasZip').onclick=guard(()=>download('atlas'))
 $('close').onclick=()=>$('modal').close()
 $('edit').onclick=()=>openPose(id)
 $('insert').onclick=guard(()=>{
  const s=$('code').value.trim()+' '+id+':'+$('duration').value
  const t=compile(s,cells)
  setTake('Custom',s,false);time=t.frames.at(-1).start+t.frames.at(-1).ms*.85;paint()
  $('code').scrollTop=$('code').scrollHeight
 })
 $('compile').onclick=guard(()=>setTake('Custom',$('code').value,true,sound))
 for(const k of [...Object.keys(clips),'Custom'])$('mode').add(new Option(k,k))
 $('mode').onchange=guard(()=>{
  const m=$('mode').value
  if(['Dance','Walk','Welcome'].includes(m)&&!stage.full)setView('body')
  if(sound)setTake(m,take.code,true,sound)
  else setTake(m,clips[m]||$('code').value)
 })
 $('ease').onchange=()=>{smooth=$('ease').checked;paint()}
 $('play').onclick=guard(()=>{
  if($('code').value.trim()!==take.code)setTake('Custom',$('code').value,true,sound)
  else play(!playing)
 })
 $('seek').oninput=()=>{time=+$('seek').value;solo=false;play(false)}
 $('step').onclick=()=>{const next=take.frames[(current().index+1)%take.frames.length];time=next.start+next.ms*.8;solo=false;play(false)}
 document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.target===document.body&&!$('modal').open&&!busy){e.preventDefault();$('play').click()}
 })
 const c=$('viewport')
 let drag=null
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,stage.yaw,stage.pitch]}
 c.onpointermove=e=>{
  if(!drag)return
  stage.yaw=drag[2]+(e.clientX-drag[0])*.009;stage.pitch=clamp(drag[3]+(e.clientY-drag[1])*.007,-.61,.61);paint()
 }
 c.onlostpointercapture=()=>drag=null
 function zoom(v){stage.zoom=clamp(stage.zoom+v,.65,1.5);paint()}
 c.onwheel=e=>{e.preventDefault();zoom(-Math.sign(e.deltaY)*.06)}
 $('home').onclick=home;$('plus').onclick=()=>zoom(.1);$('minus').onclick=()=>zoom(-.1)
 new ResizeObserver(()=>{if(!busy){stage.resize();paint()}}).observe(c)
}
async function init(){
 stage=new Stage($('viewport'));stage.resize()
 thumbnails();wire();intensity()
 await choose('mira');setView('face');select('B2');setTake('Idle',null,!matchMedia('(prefers-reduced-motion: reduce)').matches)
 $('loadscreen').hidden=true
 window.fraymus={
  loadAudio,speak,saveToApex:apex?saveToApex:undefined,choose,setTake,select,setView,updateCell,metrics,restore,snapshot,designCharacter,
  photo:(url,f={})=>choose('custom',url,f),
  pause:()=>play(false),
  frame:(ms,size=512,style='frame')=>{const uri=frame(ms,size,style).toDataURL();stage.restore();paint();return uri},
  download:async type=>dataURL(await output(type)),
  inspect:()=>({key,mode,view,playing,time,id,pose:current().pose,take}),
  sheet:size=>{const c=atlas(size);paint();return c.toDataURL()},swapCell,atlasMetrics:()=>atlasReport(sheetCache,ids),styleInput,applyGrade,
  pinMetrics:clear=>{baseline=clear?null:metrics();if(baseline)delete baseline.comparison;return {reference:baseline}}
 }
 requestAnimationFrame(loop);detectAgent()
 const ref=new URLSearchParams(location.hash.slice(1)).get('speech')
 const media=apex&&/^art-[a-z0-9]+$/.test(ref)?'/api/media/'+ref:null
 if(media||apex&&ref?.startsWith('blob:'+location.origin+'/')){
  history.replaceState(null,'',location.pathname)
  try{
   const res=await fetch(media||ref)
   if(!res.ok)throw Error('Open the voice again in Apex.')
   await loadAudio(await res.blob(),'Apex voice')
   notice('Apex voice loaded. Press play to preview.')
  }catch(e){fail(e)}
 }
}
init().catch(e=>{$('loadscreen').textContent='Unable to start WebGL 2. '+e.message;console.error(e)})

function qaImage(){
 if(flat())return drawTile(blank(512),sheetCache,id)
 const c=stage.capture(cells[id].pose,0,512,{icon:true,full:false})
 stage.restore();paint();return c
}
function appliedSteps(){
 if(!photo||key==='art'||key==='original')return null
 return filterConfig(photo.preserveAlpha&&!fx.filterAlpha?{stylize:false}:fx).steps
}
function reportUI(){
 const m=metrics(),canvas=$('target'),ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,256,256)
 ctx.drawImage(qaImage(),0,0,256,256)
 const [x,y,r,b]=m.normalizedBBox
 ctx.strokeStyle='#c0f470';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.strokeRect(x*256,y*256,(r-x)*256,(b-y)*256)
 ctx.setLineDash([])
 const info=$('summary');info.replaceChildren(el('b',m.character+' · '+id),el('div',m.source.toUpperCase()+' / '+m.size.join(' × '),'micro'))
 for(const [k,s] of [['Height',m.heightRatio],['Coverage',m.coverage]])info.append(el('div',k+'  '+(s*100).toFixed(1)+'%'))
 info.append(el('div',m.headTriangles.toLocaleString()+' head triangles'))
 const zone=$('zones');zone.replaceChildren()
 const columns=['Region','L*   a*   b*','Lap. σ','ΔE76']
 const header=el('div',undefined,'zone')
 for(const s of columns)header.append(el('span',s))
 zone.append(header)
 for(const [k,label] of Object.entries({foreheadOrHat:'Crown',forehead:'Brow',cheek:'Cheek L',rightCheek:'Cheek R',nose:'Nose',chin:'Chin'})){
   const row=el('div',undefined,'zone'),d=m[k],title=el('span',label),diff=m.comparison?.zones[k].deltaE76
   if(d.hex)title.style.setProperty('--tint',d.hex)
   row.title=(d.hex||'No opaque pixels')+' · '+d.pixels+' pixels'
   row.append(title,el('span',d.lab?d.lab.map(v=>v.toFixed(1)).join('  '):'—'),el('span',d.laplacianStd?.toFixed(4)??'—'),el('span',diff?.toFixed(2)??'—'))
   zone.append(row)
   if(d.pixels){
    ctx.strokeStyle='#fff';ctx.strokeRect((d.center[0]-d.radius)/2,(d.center[1]-d.radius)/2,d.radius,d.radius)
   }
 }
 $('reference').textContent=baseline?'Compared with '+baseline.character+' · '+baseline.cell+'. Height change '+(m.comparison.deltaHeight*100).toFixed(2)+' percentage points.':'Pin a pose, then inspect a second pose to compare color and framing. Regions are estimated from the silhouette.'
 $('unpin').hidden=!baseline
 $('numbers').textContent=json(m)
}
async function refit(){
 const options={...fx,stop:+$('stop').value,stylize:+$('stop').value>1,filterAlpha:$('filterAlpha').checked}
 delete options.only
 await choose(key,source,options,opts)
}
async function styleInput(includeImage=false){
 if(!photo||['original','art'].includes(key))throw Error('Pick Photo or import a portrait first.')
 const raw=await photoFit(source,key,{stylize:false}),m=telemetry(raw.frame)
 const features={cheek:m.cheek.lab,skinDetail:m.cheek.laplacianStd,nose:m.nose.lab,top:m.foreheadOrHat.lab,headHeight:m.heightRatio}
 if(!includeImage)return {features}
 const c=blank(256),ctx=c.getContext('2d')
 ctx.fillStyle='#373b3c';ctx.fillRect(0,0,256,256);ctx.drawImage(raw.frame,0,0,256,256)
 return {features,thumbnail:c.toDataURL('image/jpeg',.88).split(',')[1]}
}
async function applyGrade(style){
 if(!photo||['original','art'].includes(key))throw Error('Choose an imported portrait first.')
 await choose(key,source,cleanFx({...style,stop:7,stylize:true,filterAlpha:true}),opts)
 setView('face');select('A1')
 return metrics()
}
function bindStudio(){
 for(const [i,[,label]] of pipeline.entries())$('stop').add(new Option((i+1)+' · '+label,i+1))
 $('stop').onchange=guard(refit)
 $('filterAlpha').onchange=guard(refit)
 $('pin').onclick=()=>{baseline=metrics();delete baseline.comparison;reportUI()}
 $('unpin').onclick=()=>{baseline=null;reportUI()}
 $('restyle').onclick=()=>{
   $('transformState').textContent=visionModel?'Optional local vision · '+visionModel:'Using local measurement data · '+model
   $('useVision').disabled=!visionModel
   if(!visionModel)$('useVision').checked=false
   show('aiPanel','AI portrait transform')
 }
 $('transform').onclick=async()=>{
   const ticket=generation,controller=new AbortController()
   $('modal').addEventListener('close',()=>controller.abort(),{once:true})
   try{
    $('transform').disabled=true;$('transformState').textContent='Analyzing the portrait locally…'
    const payload={text:$('stylePrompt').value,...await styleInput($('useVision').checked)}
    const res=await fetch('./grade',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
    const response=await res.json()
    if(!res.ok)throw Error(response.error)
    if(ticket!==generation||controller.signal.aborted)return
    await applyGrade(response.settings);$('modal').close();notice('Applied local AI settings · '+response.model)
   }catch(e){$('transformState').textContent=e.message}
   finally{$('transform').disabled=false}
 }
 let depth=0
 function isFile(e){return Array.from(e.dataTransfer.types).includes('Files')}
 window.addEventListener('dragover',e=>{if(isFile(e))e.preventDefault()})
 window.addEventListener('dragenter',e=>{if(isFile(e)){e.preventDefault();depth++;$('stage').classList.add('dropping')}})
 window.addEventListener('dragleave',()=>{depth=Math.max(0,depth-1);if(!depth)$('stage').classList.remove('dropping')})
 window.addEventListener('drop',guard(async e=>{
  if(!isFile(e))return
  e.preventDefault();depth=0;$('stage').classList.remove('dropping')
  if(busy||$('modal').open)return
  const f=e.dataTransfer.files[0]
  if(!f||f.size>16*1024*1024)throw Error('Drop a single image under 16 MB.')
  const target=e.target.closest('[data-cell]'),url=await dataURL(f)
  if(target)await swapCell(target.dataset.cell,url)
  else{await choose('custom',url);setView('face');select('A1')}
 }))
}
