const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 p.on('pageerror',err=>console.error('error',err));p.on('console',msg=>{if(msg.type()==='error')console.error(msg.text())})
 await p.goto(pathToFileURL(path.resolve('tests/review.html')).href)
 await p.waitForTimeout(1100)
 console.log(await p.evaluate(()=>[document.body.dataset.ready,document.querySelector('#busy').innerText,document.querySelector('#message').innerText,window.study?.photo?.guides,window.study?.room.ren.info.render]))
 await p.screenshot({path:'tests/desktop.png'})
 const save=(name,uri)=>fs.writeFileSync(name+'.png',Buffer.from(uri.split(',')[1],'base64'))
 save('tests/neutral',await p.evaluate(()=>study.output))
 await p.click('#demo')
 await p.waitForFunction(()=>document.body.dataset.ready==='yes'&&document.querySelector('#title').innerText==='Studio test',null,{timeout:5000})
 console.log(await p.evaluate(()=>[study.photo.detected,study.photo.guides,study.eyes]))
 save('tests/sample',await p.evaluate(()=>study.output));save('tests/matte',await p.evaluate(()=>study.matte))
 await p.screenshot({path:'tests/demo.png'})
 await p.click('#fit',{timeout:3000});await p.waitForTimeout(250);await p.screenshot({path:'tests/fit.png'})
 await p.click('#close')
 await p.setViewportSize({width:393,height:852});await p.waitForTimeout(300);await p.screenshot({path:'tests/mobile.png',fullPage:true})
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

