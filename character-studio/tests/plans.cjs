const {chromium}=require('playwright'),{pathToFileURL}=require('url'),path=require('path'),fs=require('fs')
;(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 p.on('pageerror',e=>console.error(e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
 await p.goto(pathToFileURL(path.resolve('tests/review.html')).href)
 await p.waitForFunction(()=>document.body.dataset.ready==='yes')
 const save=(name,uri)=>fs.writeFileSync('review/'+name+'.png',Buffer.from(uri.split(',')[1],'base64'))
 for(const n of ['lower','ceiling','north','south','east','west'])save('plans/'+n,await p.evaluate(n=>study.room.plan(n),n))
 await p.screenshot({path:'review/renders/studio.png'})
 await p.locator('#world').screenshot({path:'review/renders/stage.png'})
 await p.mouse.move(910,440);await p.mouse.down();await p.mouse.move(665,385,{steps:4});await p.mouse.up()
 await p.screenshot({path:'review/renders/angle.png'})
 await p.click('[data-mode="1"]');await p.screenshot({path:'review/renders/portrait.png'})
 await p.click('#demo');await p.waitForFunction(()=>document.body.dataset.ready==='yes')
 await p.click('[data-mode="2"]');await p.screenshot({path:'review/renders/cutout.png'})
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

