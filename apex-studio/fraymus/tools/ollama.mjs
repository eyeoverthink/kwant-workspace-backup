import {clips,automatic} from '../src/motion.js'
const ollama='http://127.0.0.1:11434/api/'
export async function getModel(){
 try{
  const res=await fetch(ollama+'tags',{signal:AbortSignal.timeout(3000)})
  const installed=(await res.json()).models.map(m=>m.name).filter(n=>!n.toLowerCase().includes('cloud'))
  return [process.env.FRAYMUS_MODEL,'llama3.2:latest','fraymus-genesis:latest','qwen3:8b','gemma3:latest','llama3:latest'].find(n=>n&&installed.includes(n))||''
 }catch{return ''}
}
export async function reply({name='Mira',profile='',text='',history=[]}){
 const model=await getModel()
 if(!model)throw Error('No compatible Ollama model. Run npm start with a local model installed.')
 if(typeof text!=='string'||!text.trim())throw Error('Enter a line first.')
 const actions=Object.keys(clips)
 const messages=[
  {role:'system',content:'You are a performer called '+String(name).slice(0,32)+'. '+String(profile).slice(0,400)+' Answer the latest user message in character. Keep your spoken reply under 26 words. Return JSON with reply and action. Choose one action from '+actions.join(', ')+'.'},
  ...(Array.isArray(history)?history:[]).slice(-6).filter(m=>['assistant','user'].includes(m?.role)).map(m=>({role:m.role,content:String(m.content).slice(0,500)})),
  {role:'user',content:text.slice(0,500)}
 ]
 const response=await fetch(ollama+'chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
   model,messages,stream:false,think:false,format:{type:'object',properties:{reply:{type:'string'},action:{type:'string',enum:actions}},required:['reply','action']},options:{temperature:.53,num_ctx:2048,num_predict:150}
 }),signal:AbortSignal.timeout(90000)})
 if(!response.ok)throw Error('Ollama could not start '+model+'. Check available memory or choose another installed model.')
 const out=JSON.parse((await response.json()).message.content)
 if(typeof out.reply!=='string'||!out.reply.trim())throw Error('No spoken response. Try again.')
 return {model,reply:out.reply.trim().slice(0,160),action:actions.includes(out.action)?out.action:automatic(text)}
}


const option=values=>({type:'string',enum:values})
const palette=['#157b75','#cd4843','#864ec1','#705cb8','#4f7cc6','#efa730','#e8ded3','#313441','#d4719b','#63ac70','#633b2a','#141418']
const spec={name:{type:'string'},personality:{type:'string'},preset:option(['mira','pi','sol','nova']),
 headwear:option(['knit','fedora','none','curls']),jacket:option(palette),hatColor:option(palette),
 eyes:option(['#864b27','#327c52','#4778a4','#342325','#735195']),earrings:{type:'boolean'},goatee:{type:'boolean'},motion:option(Object.keys(clips))}
export async function design({text}){
 const model=await getModel()
 if(!model)throw Error('Start Ollama with a local model first.')
 if(typeof text!=='string'||!text.trim())throw Error('Describe the character to create.')
 const messages=[
  {role:'system',content:'Design a character for a family-friendly stylized vinyl figure studio. Choose only from the supported controls. Presets mira, pi and nova are human. sol is an emoji. Use the colors closest to the request. Give the personality as one short roleplaying instruction. Name must be short. Include a signature motion.'},
  {role:'user',content:text.slice(0,480)}
 ]
 const response=await fetch(ollama+'chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  model,messages,stream:false,think:false,format:{type:'object',properties:spec,required:Object.keys(spec)},options:{temperature:.35,num_ctx:2048,num_predict:260}
 }),signal:AbortSignal.timeout(90000)})
 if(!response.ok)throw Error('Could not generate a character on this device.')
 const o=JSON.parse((await response.json()).message.content)
 for(const [k,d] of Object.entries(spec))if(typeof o[k]!==d.type||(d.enum&&!d.enum.includes(o[k])))throw Error('Invalid design from model, please try again.')
 // Honor direct wardrobe color phrases even when the small model swaps swatches.
 const colors={teal:'#157b75',red:'#cd4843',purple:'#864ec1',violet:'#705cb8',blue:'#4f7cc6',yellow:'#efa730',gold:'#efa730',white:'#e8ded3',gray:'#313441',grey:'#313441',pink:'#d4719b',green:'#63ac70',brown:'#633b2a',black:'#141418',orange:'#e27e35'}
 for(const [,c,item] of text.toLowerCase().matchAll(/\b([a-z]+)\s+(?:knit\s+)?(fedora|cap|hat|beanie|jacket|hoodie|coat|eyes)\b/g)){
  if(!Object.hasOwn(colors,c))continue
  if(item==='eyes')o.eyes=colors[c]
  else if(['jacket','hoodie','coat'].includes(item))o.jacket=colors[c]
  else o.hatColor=colors[c]
 }
 const words=text.toLowerCase()
 if(/\bfedora\b/.test(words))o.headwear='fedora'
 if(/\bbeanie\b|\bknit cap\b/.test(words))o.headwear='knit'
 if(/\bno (hat|cap|headwear)\b/.test(words))o.headwear='none'
 if(/\bemoji\b/.test(words))o.preset='sol'
 const motion=automatic(text)
 if(motion!=='Idle')o.motion=motion
 return {model,preset:o.preset,profile:o.personality.slice(0,400),mode:o.motion,
   properties:{name:o.name.trim().slice(0,24)||'Star',coat:o.jacket,iris:o.eyes,cap:o.hatColor,hat:o.headwear,beard:o.goatee,earrings:o.earrings}}
}

export async function visionModel(){
 try{
  const tags=await (await fetch(ollama+'tags',{signal:AbortSignal.timeout(2500)})).json()
  for(const name of [process.env.FRAYMUS_VISION,'gemma3:latest','llava:latest','gemma4:latest']){
   if(!name||name.toLowerCase().includes('cloud')||!tags.models.some(m=>m.name===name))continue
   const r=await fetch(ollama+'show',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:name}),signal:AbortSignal.timeout(3200)})
   if(r.ok&&(await r.json()).capabilities?.includes('vision'))return name
  }
 }catch{}
 return ''
}
export async function portraitGrade({features,thumbnail,text=''}){
 if(typeof text!=='string'||text.length>400||!features||JSON.stringify(features).length>750)throw Error('Use a short style description and a fitted portrait.')
 if(thumbnail&&(typeof thumbnail!=='string'||thumbnail.length>160000||!/^\/9j\/[a-zA-Z0-9+/=]+$/.test(thumbnail)))throw Error('Invalid thumbnail.')
 const model=thumbnail?await visionModel():await getModel()
 if(!model)throw Error('The requested local model is unavailable. Check Ollama or turn off vision.')
 const limits={eye:35,smooth:100,shade:100,sheen:16,warmth:35,detail:100}
 const properties=Object.fromEntries(Object.entries(limits).map(([k,max])=>[k,{type:'integer',minimum:0,maximum:max}]))
 const user={role:'user',content:'Style request: '+text+'\nMeasured CIELAB D65 zones and normalized skin detail: '+JSON.stringify(features)}
 if(thumbnail)user.images=[thumbnail]
 const messages=[{role:'system',content:'Choose six integer shader controls for a floating 3D portrait. Retain likeness and use the measured colors and texture. Eye enlarges eyes 0-35, smooth softens skin 0-100, shade adds shadows 0-100, sheen adds specular highlights 0-16, warmth increases skin saturation 0-35, detail sharpens accessories and eye highlights 0-100. Neutral stylization uses 15,65,60,6,8,65 respectively. Vary them according to the requested style. Return only the JSON controls.'},user]
 const r=await fetch(ollama+'chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  model,stream:false,messages,format:{type:'object',properties,required:Object.keys(limits)},options:{temperature:.15,num_ctx:3072,num_predict:140}
 }),signal:AbortSignal.timeout(100000)})
 if(!r.ok)throw Error('Ollama could not apply this grade. Try the numeric mode.')
 const out=JSON.parse((await r.json()).message.content),settings={}
 for(const [k,max] of Object.entries(limits)){
  if(!Number.isFinite(out[k]))throw Error('The local model returned an incomplete grade. Try again.')
  settings[k]=Math.round(Math.max(0,Math.min(max,out[k])))
 }
 return {model,settings,mode:thumbnail?'vision':'telemetry'}
}
