import http from 'node:http'
import {serveStudio} from './service.mjs'
const port=Number(process.env.FRAYMUS_PORT||4816),host='127.0.0.1:'+port,base='http://'+host
const file=new URL('../Fraymus Character Studio.html',import.meta.url)
const s=http.createServer((req,res)=>serveStudio(req,res,file,port))
s.on('error',async err=>{
 if(err.code==='EADDRINUSE'){
  try{const a=await (await fetch(base+'/status')).json();if(a.app==='Fraymus Character Studio'){console.log('Studio is ready at '+base);return}}catch{}
 }
 console.error(err.message);process.exitCode=1
})
s.listen(port,'127.0.0.1',()=>{console.log('Fraymus Character Studio is running at '+base+'. Press Ctrl+C to stop.')})

