import {readFile} from 'node:fs/promises'
import {getModel,reply,design,portraitGrade,visionModel} from './ollama.mjs'
import {synthesize,mux} from './voice.mjs'
const routes={'/agent':reply,'/grade':portraitGrade,'/design':design,'/speech':synthesize}
async function readBody(req,max){
 const chunks=[]
 let length=0
 for await(const chunk of req){
  length+=chunk.length
  if(length>max)throw Error('Request too large.')
  chunks.push(chunk)
 }
 return Buffer.concat(chunks)
}
export async function serveStudio(req,res,html,port,prefix=''){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 const send=(status,payload,type='application/json')=>{
  res.writeHead(status,{'Content-Type':type});res.end(type==='application/json'?JSON.stringify(payload):payload)
 }
 try{
  const host=req.headers.host,origin=req.headers.origin,path=req.url.slice(prefix.length).split('?')[0]
  if(!['127.0.0.1:'+port,'localhost:'+port].includes(host)||origin&&origin!=='http://'+host)return send(403,{error:'Local access only'})
  if(req.method==='GET'&&path==='/')return send(200,await readFile(html),'text/html; charset=utf-8')
  if(req.method==='GET'&&path==='/status')return send(200,{app:'Fraymus Character Studio',model:await getModel(),vision:await visionModel()})
  if(req.method==='GET'&&path==='/favicon.ico')return send(204,'','image/x-icon')
  if(req.method==='POST'){
   if(!origin)return send(403,{error:'Use the studio on localhost.'})
   if(path==='/mux'&&req.headers['content-type']==='application/octet-stream'){
    const split=Number(req.headers['x-video-bytes']),data=await readBody(req,64*1024*1024)
    if(!Number.isInteger(split)||split<=0||split>=data.length)return send(400,{error:'Invalid sound packet.'})
    return send(200,await mux(data.subarray(0,split),data.subarray(split)),'video/mp4')
   }
   if(Object.hasOwn(routes,path)&&req.headers['content-type']==='application/json'){
    const result=await routes[path](JSON.parse(await readBody(req,path==='/grade'?165000:10000)))
    return send(200,result,path==='/speech'?'audio/wav':'application/json')
   }
  }
  send(404,{error:'Unknown request'})
 }catch(e){send(502,{error:e.message.slice(0,185)})}
}
