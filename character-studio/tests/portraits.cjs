const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 await p.goto(pathToFileURL(path.resolve('tests/review.html')).href)
 fs.mkdirSync('review/images/portraits',{recursive:true})
 await p.waitForFunction(()=>document.body.dataset.ready==='yes')
 for(let i=0;i<10;i++){
   if(i<9)await p.locator('#frames button').nth(i).click()
   else await p.click('#demo')
   await p.waitForFunction(()=>document.body.dataset.ready==='yes')
   const [name,url]=await p.evaluate(()=>[document.getElementById('title').textContent,study.output])
   fs.writeFileSync('review/images/portraits/'+String(i+1).padStart(2,'0')+' '+name+'.png',Buffer.from(url.split(',')[1],'base64'))
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
