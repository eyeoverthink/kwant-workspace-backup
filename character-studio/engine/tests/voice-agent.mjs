import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js'
import {execFileSync} from 'node:child_process'
import {copyFileSync,unlinkSync,constants} from 'node:fs'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
const client=new Client({name:'speech-test',version:'1.0'})
const transport=new StdioClientTransport({command:process.execPath,args:['tools/agent.mjs'],stderr:'pipe'})
async function call(name,args){
 const r=await client.callTool({name,arguments:args},undefined,{timeout:240000})
 if(r.isError)throw Error(r.content[0].text)
 return JSON.parse(r.content[0].text)
}
try{
 await client.connect(transport)
 await call('select_character',{preset:'art',view:'face'})
 const voice=process.platform==='win32'?'Microsoft Zira Desktop':undefined
 const line=await call('speak_line',{text:'Hello, my name is Muse.',voice})
 const wav=await call('export_character',{type:'wav'})
 const file=randomUUID()+'.wav'
 copyFileSync(wav.path,'inputs/'+file,constants.COPYFILE_EXCL)
 try{
  const decoded=await call('audio_to_cypher',{file})
  assert.equal(decoded.code,line.code)
 }finally{unlinkSync('inputs/'+file)}
 const ai=await call('agent_dialogue',{name:'Muse',profile:'You are a studio presenter. Reply in six words or fewer.',text:'Welcome viewers to Apex Studio in one short sentence.',voice,view:'face'})
 console.log(ai.model,ai.reply,ai.duration)
 assert(ai.sound&&ai.code.includes('D2'))
 const movie=await call('export_character',{type:'video'})
 console.log(movie)
 const {streams}=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=codec_name,duration','-of','json',movie.path]))
 assert.deepEqual(streams.map(s=>s.codec_name),['h264','aac'])
 assert(streams.every(s=>Math.abs(s.duration-ai.duration/1000)<.05))
 console.log('MCP agent voice and uploaded recording passed.')
}finally{await client.close()}
