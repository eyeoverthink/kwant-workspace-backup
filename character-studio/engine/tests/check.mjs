import {start,root,bytes} from '../tools/driver.mjs'
import {compile,sample,defaults,clips,say,ids,automatic} from '../src/motion.js'
import {unzipSync} from 'fflate'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import path from 'node:path'
process.chdir(root)
fs.mkdirSync('outputs',{recursive:true});fs.mkdirSync('evidence',{recursive:true})
const log={}
for(const m of Object.keys(clips)){
 const t=compile(clips[m])
 assert.deepEqual(sample(t.duration,t,defaults(),m),sample(0,t,defaults(),m))
 for(let i=0;i<t.duration;i+=30){
   const p=sample(i,t,defaults(),m)
   assert(Object.values(p.pose).every(v=>Number.isFinite(v)&&v>=-1&&v<=1))
 }
}
for(const seq of ['D5:30','A1:-20','alert','D1:0','A2:20 '.repeat(1025),'B1:10000 '.repeat(7),'C2:10001',''])assert.throws(()=>compile(seq))
assert.equal(compile('D2:40 '.repeat(1024)).frames.length,1024)
assert.equal(compile('a1:20 -> B1:300 → A1:90').duration,410)
assert.equal(automatic('wink'),'Wink')
assert(compile(say('Hello!')).frames.some(f=>f.id==='D3'))
log.clips=Object.keys(clips).length
const d=await start()
const {page:p,call}=d
try{
 assert.equal(await p.locator('#atlas button').count(),16)
 await p.locator('[data-cell=A3]').click();assert.equal((await call('inspect')).pose.blink,1)
 await p.locator('#edit').click()
 await p.locator('#label').fill('Close')
 await p.locator('#channels input').first().evaluate(e=>{e.value='90';e.dispatchEvent(new Event('input'))})
 await p.locator('#update').click()
 await p.locator('#insert').click()
 assert.equal((await call('inspect')).take.frames.at(-1).id,'A3')
 await p.locator('#code').fill('A1:400 A3:90 B2:130')
 await p.locator('#compile').click();await call('pause')
 const project=await call('snapshot')
 assert.equal(project.cells.A3.pose.blink,.9)
 assert.equal(project.cells.A3.label,'Close')
 assert.equal((await call('inspect')).take.duration,620)
 await p.locator('#photo').setInputFiles('assets/Studio.jpg')
 await p.waitForFunction(()=>fraymus.inspect().key==='custom')
 assert.equal((await call('metrics')).kind,'portrait')
 const local=await call('snapshot')
 await call('restore',project)
 assert.equal((await call('snapshot')).cells.A3.pose.blink,.9)
 await call('restore',local)
 assert.equal((await call('inspect')).key,'custom')
 await call('choose','nova');await call('setView','body')
 const zip=unzipSync(bytes(await call('download','atlas')))
 assert.equal(Object.keys(zip).length,18)
 const manifest=JSON.parse(Buffer.from(zip['take.json']).toString('utf8'))
 assert.equal(manifest.duration,620)
 for(const id of ids)assert.equal(zip['sprites/'+id+'.png'][0],137)
 log.atlas=Object.keys(zip).length
 const glb=bytes(await call('download','glb'))
 assert.equal(glb.toString('utf8',0,4),'glTF')
 const j=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
 assert(j.animations[0].channels.some(c=>c.target.path==='weights'))
 assert(j.animations[0].channels.some(c=>c.target.path==='rotation'))
 log.tracks=j.animations[0].channels.length
 const movie=await call('download','video')
 const ext=movie.startsWith('data:video/webm')?'webm':'mp4'
 const data=bytes(movie)
 assert(data.length>1024)
 fs.writeFileSync('outputs/test.'+ext,data);log.video=ext
 await p.locator('[data-tab=chat]').click();await p.locator('#message').fill('Dance')
 await p.locator('#send').click();assert.equal((await call('inspect')).mode,'Dance')
 await p.locator('#brain').selectOption('script')
 await p.locator('#message').fill('My name is Nova.');await p.locator('#send').click()
 await call('pause');assert((await call('inspect')).take.code.includes('D2'))
 await p.locator('[data-tab=expressions]').click()
 await p.setViewportSize({width:390,height:852});await p.waitForTimeout(250)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:'evidence/Phone.png',fullPage:true})
 log.phone=true
 assert.deepEqual(d.errors,[])
}finally{await d.close()}
const transport=new StdioClientTransport({command:process.execPath,args:[path.join(root,'tools','agent.mjs')],stderr:'pipe'})
const client=new Client({name:'studio-qa',version:'1.0.0'})
try{
 await client.connect(transport)
 const names=(await client.listTools()).tools.map(t=>t.name)
 log.mcp=names
 assert.equal(names.length,19)
 const send=async(name,args={})=>{
  const r=await client.callTool({name,arguments:args})
  if(r.isError)throw Error(r.content[0].text)
  return JSON.parse(r.content[0].text)
 }
 const schema=await send('get_filter_schema')
 assert.equal(schema.channels.length,18)
 await send('select_character',{preset:'sol'})
 await send('hotswap_sprite_cell',{cell:'B3',pose:{smile:.63},label:'Custom'})
 assert.equal((await send('compile_cypher_sequence',{code:'B3:550'})).frames[0].label,'Custom')
 const r=await send('deserialize_image',{cell:'B3'})
 await send('pin_qa_reference')
 assert.equal((await send('deserialize_image')).comparison.zones.cheek.deltaE76,0)
 assert.equal(Object.keys((await send('inspect_sprite_atlas')).cells).length,16)
 assert.equal((await send('evaluate_against_target',{heightRatio:r.heightRatio,coverage:r.coverage,cheek:r.cheek.hex})).cheekRGBDistance,0)
 assert((await send('build_blind_spec_prompt')).brief.includes('emoji'))
 await send('perform_take',{take:'Walk',view:'body'})
 const saved=await send('export_character',{type:'sticker'})
 assert(fs.statSync(saved.path).size>1024)
 const bad=await client.callTool({name:'apply_pure_code_pipeline',arguments:{file:'../assets/Mira.jpg'}})
 assert(bad.isError)
 const blocked=await client.callTool({name:'audio_to_cypher',arguments:{file:'../examples/Talking.wav'}})
 assert(blocked.isError)
}finally{await client.close()}
fs.writeFileSync('evidence/tests.json',JSON.stringify(log,null,2))
console.log('All checks passed',log)
