import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
import fs from 'node:fs/promises'
import path from 'node:path'
import {start,root,bytes} from './driver.mjs'
import {ids,channels,clips,defaults,say,automatic} from '../src/motion.js'
import {reply,design,portraitGrade} from './ollama.mjs'
import {synthesize} from './voice.mjs'
import {pipeline} from '../src/pipeline.js'
const server=new McpServer({name:'fraymus-character-studio',version:'1.0.0'})
let driver,queue=Promise.resolve()
const input=path.join(root,'inputs'),dir=path.join(root,'outputs')
await fs.mkdir(input,{recursive:true});await fs.mkdir(dir,{recursive:true})
async function call(method,...args){
 driver??=await start()
 return driver.call(method,...args)
}
function tool(name,description,fields,fn){
 server.tool(name,description,fields,params=>{
  const job=queue.then(()=>fn(params))
  queue=job.catch(()=>{})
  return job.then(value=>({content:[{type:'text',text:JSON.stringify(value)}]})).catch(error=>({isError:true,content:[{type:'text',text:error.message.slice(0,300)}]}))
 })
}
const file=z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_ .-]{0,90}\.(jpe?g|png|webp)$/i)
const cell=z.enum(ids),take=z.enum(Object.keys(clips)),view=z.enum(['face','body','room','flipbook'])
const filters={stop:z.number().int().min(1).max(7).optional(),filterAlpha:z.boolean().optional(),shade:z.number().min(0).max(100).optional(),detail:z.number().min(0).max(100).optional(),stylize:z.boolean().optional(),smooth:z.number().min(0).max(100).optional(),eye:z.number().min(0).max(35).optional(),sheen:z.number().min(0).max(16).optional(),warmth:z.number().min(0).max(35).optional()}
async function image(file){
 const f=path.join(input,file),s=await fs.lstat(f)
 if(!s.isFile()||s.isSymbolicLink()||s.size>16777216)throw Error('Choose a regular file in inputs under 16 MB.')
 const mime=path.extname(f).toLowerCase().slice(1).replace(/^jpg$/,'jpeg')
 return 'data:image/'+mime+';base64,'+(await fs.readFile(f)).toString('base64')
}
async function report(){return call('metrics')}
async function exportFile(type){
 const ext={wav:'wav',speech:'json',frame:'png',sticker:'png',atlas:'zip',glb:'glb',gif:'gif',project:'json',metrics:'json'}[type]
 const data=await call('download',type),buf=bytes(data)
 const dest=path.join(dir,type+'-'+Date.now()+'.'+(type==='video'?data.startsWith('data:video/webm')?'webm':'mp4':ext))
 await fs.writeFile(dest,buf,{flag:'wx'})
 return {path:dest,bytes:buf.length,format:path.extname(dest).slice(1)}
}
tool('get_filter_schema','Describe the pose controls, timing grammar, local input directory and filters.',{},async()=>({
 input,output:dir,characters:['mira','pi','sol','nova','art','studio','original'],views:['face','body','room','flipbook'],clips,cells:defaults(),
 grammar:'A1:500 A2:60 A3:90 A2:60 B2:400. Durations in ms, 20–10000 per cue, 60 s total.',
 pipeline,filters:{stop:[1,7],shade:[0,100],detail:[0,100],eye:[0,35],smooth:[0,100],sheen:[0,16],warmth:[0,35],stylize:'boolean'},
 signed:['brow','gaze','turn','tilt','nod','stride','sway','smile'],channels
}))
tool('select_character','Load a built-in sculpt, emoji or portrait into this session.',{preset:z.enum(['mira','pi','sol','nova','art','studio','original']),view:view.optional()},async a=>{
 const config=await call('choose',a.preset);await call('setView',a.view||'face');return config
})
tool('deserialize_image','Measure the active rendered head, or load a portrait from inputs and measure its fitted head. Returns numeric data only.',{file:file.optional(),cell:cell.optional()},async a=>{
 if(a.file)await call('photo',await image(a.file),{stylize:false})
 if(a.cell)await call('select',a.cell)
 return report()
})
tool('apply_pure_code_pipeline','Fit a local JPEG, PNG or WebP in inputs, with optional clay, eye, smoothing, warmth and highlight parameters.',{file,...filters},async({file,...options})=>{
 await call('photo',await image(file),options)
 return {measurements:await report(),asset:await exportFile('sticker')}
})
tool('run_single_stage','Run only the requested transformation after a fitted cutout.',{file,stage:z.enum(pipeline.map(p=>p[0])),value:z.number().min(0).max(100).optional()},async({file,stage,value})=>{
 const [,,max,initial]=pipeline.find(p=>p[0]===stage)
 const settings={only:stage,filterAlpha:true,stylize:stage!=='cutout'}
 if(settings.stylize)settings[stage]=Math.min(value??initial,max)
 await call('photo',await image(file),settings)
 return {settings,report:await report(),asset:await exportFile('sticker')}
})
tool('evaluate_against_target','Compare current head height, coverage and cheek sRGB against numeric targets measured on an equivalent render.',{heightRatio:z.number().min(0).max(1),coverage:z.number().min(0).max(1),cheek:z.string().regex(/^#[a-f0-9]{6}$/i)},async t=>{
 const a=await report();if(!a.cheek.hex)throw Error('No opaque cheek sample.');const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))
 return {actual:a,deltaHeight:a.heightRatio-t.heightRatio,deltaCoverage:a.coverage-t.coverage,cheekRGBDistance:Math.hypot(...rgb(a.cheek.hex).map((v,i)=>v-rgb(t.cheek)[i]))}
})
tool('build_blind_spec_prompt','Return a brief derived from the measured render. Omits image bytes.',{},async()=>{
 const m=await report()
 return {brief:'Front-facing '+m.kind+' floating head, '+m.cell+'. Keep '+Math.round(m.heightRatio*100)+'% frame height on a transparent square. Upper head '+m.foreheadOrHat.hex+', cheek '+m.cheek.hex+', nose '+m.nose.hex+'.',metrics:m}
})
tool('hotswap_sprite_cell','Set pose channels or swap one sprite from inputs. Set restore to clear a sprite replacement.',{cell,pose:z.record(z.enum(channels),z.number().min(-1).max(1)).optional(),file:file.optional(),restore:z.boolean().optional(),label:z.string().max(18).optional()},async a=>{
 if([a.pose,a.file,a.restore].filter(Boolean).length!==1)throw Error('Choose one of pose, file, or restore.')
 if(a.file||a.restore)return call('swapCell',a.cell,a.file?await image(a.file):null)
 return call('updateCell',a.cell,a.pose,a.label)
})
tool('pin_qa_reference','Keep the selected measurement as a baseline. Later measurements include CIELAB differences. Pass clear to remove it.',{clear:z.boolean().optional()},a=>call('pinMetrics',a.clear))
tool('inspect_sprite_atlas','Return 16 machine-readable cell reports and per-frame differences relative to A1.',{},()=>call('atlasMetrics'))
tool('transform_portrait','Choose filter controls using local Ollama. Default mode sends only measured values. Vision uses a small thumbnail with an installed vision model.',{file:file.optional(),text:z.string().max(400),vision:z.boolean().optional()},async a=>{
 if(a.file)await call('photo',await image(a.file),{stylize:false})
 const result=await portraitGrade({text:a.text,...await call('styleInput',!!a.vision)})
 return {...result,measurements:await call('applyGrade',result.settings),asset:await exportFile('sticker')}
})
tool('compile_cypher_sequence','Validate and load a timed pose sequence. Returns each start, duration and atlas rectangle.',{code:z.string().max(10000)},a=>call('setTake','Custom',a.code,false))
tool('perform_take','Load a named take or approximate speech cues. Use body or room to see gestures.',{take,view,script:z.string().max(160).optional()},async a=>{
 await call('setView',a.view);return call('setTake',a.take,a.script?say(a.script):null,false)
})
tool('design_character','Use local Ollama to choose an editable character, palette, personality and movement from a written brief.',{text:z.string().min(1).max(480)},async a=>{
 const result=await call('designCharacter',await design(a))
 await call('pause')
 return result
})
const voice=z.string().max(120).optional()
async function spoken(text,voice,action){
 const buf=await synthesize({text,voice})
 return call('loadAudio','data:audio/wav;base64,'+buf.toString('base64'),'Agent voice',action,false)
}
tool('speak_line','Synthesize dialogue with a local system voice, analyze its waveform and prepare a synchronized take for video export.',{text:z.string().min(1).max(650),voice,action:take.optional(),view:view.optional()},async a=>{
 if(a.view)await call('setView',a.view)
 return spoken(a.text,a.voice,a.action||'Talk')
})
tool('audio_to_cypher','Drive an avatar from an existing recording in inputs, up to 60 seconds. No transcript needed.',{file:z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_ .-]{0,90}\.(wav|mp3|ogg|m4a|webm|flac)$/i),action:take.optional(),view:view.optional()},async a=>{
 const f=path.join(input,a.file),s=await fs.lstat(f)
 if(!s.isFile()||s.isSymbolicLink()||s.size>24*1024*1024)throw Error('Choose a regular file up to 24 MB in inputs.')
 const mime=path.extname(f).slice(1).toLowerCase()
 if(a.view)await call('setView',a.view)
 return call('loadAudio','data:audio/'+mime+';base64,'+(await fs.readFile(f)).toString('base64'),a.file,a.action||'Talk',false)
})
tool('agent_dialogue','Ask the local Ollama model for a spoken line and load its accompanying motion. Sends text to loopback only.',{name:z.string().max(32),profile:z.string().max(400),text:z.string().max(500),voice,sound:z.boolean().optional(),view:view.optional()},async a=>{
 const result=await reply(a),hint=automatic(a.text)
 const action=hint!=='Idle'?hint:result.action==='Idle'?'Talk':result.action
 await call('setView',a.view||'body')
 const t=a.sound===false?await call('setTake',action,say(result.reply),false):await spoken(result.reply,a.voice,action)
 return {...result,action,code:t.code,duration:t.duration,sound:a.sound!==false}
})
tool('generate_sprite_atlas','Write a ZIP with 16 transparent head sprites, 4×4 atlas and JSON cue timings into outputs.',{},()=>exportFile('atlas'))
tool('export_character','Write one asset using the current session to a new file in outputs.',{type:z.enum(['frame','sticker','project','metrics','video','gif','glb','atlas','speech','wav'])},a=>exportFile(a.type))
async function finish(){await driver?.close();process.exit(0)}
process.stdin.on('end',finish)
process.on('SIGTERM',finish)
await server.connect(new StdioServerTransport())

