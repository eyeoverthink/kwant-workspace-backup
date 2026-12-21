const {chromium}=require('playwright')
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1440,height:900},acceptDownloads:true})
 p.setDefaultTimeout(9000)
 const errors=[],network=[],passed=[],ok=s=>{passed.push(s);console.log('ok',s)}
 p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())})
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const ready=()=>p.waitForFunction(()=>document.body.dataset.ready==='yes')
 const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1)))))
 const signature=()=>p.evaluate(()=>{let a=document.getElementById('view').getContext('2d').getImageData(0,0,768,768).data,h=5381;for(let i=0;i<a.length;i+=13)h=(Math.imul(33,h)^a[i])>>>0;return h})
 const save=async (id,name)=>{
   const [d]=await Promise.all([p.waitForEvent('download'),p.click('#'+id)])
   await d.saveAs('tests/'+name+'.png')
   const meta=await p.evaluate(async uri=>{
     const im=new Image();im.src=uri;await im.decode()
     const c=document.createElement('canvas');c.width=im.width;c.height=im.height
     const ctx=c.getContext('2d');ctx.drawImage(im,0,0)
     const data=ctx.getImageData(0,0,c.width,c.height).data
     let x1=c.width,x2=0,y1=c.height,y2=0,solid=0,edge=0
     for(let i=0;i<data.length;i+=4){
       if(data[i+3]>10&&data[i+3]<240)edge++
       if(data[i+3]<13)continue
       let x=(i/4)%c.width,y=Math.floor(i/4/c.width)
       x1=Math.min(x,x1);x2=Math.max(x,x2);y1=Math.min(y,y1);y2=Math.max(y,y2);solid++
     }
     return {w:im.width,h:im.height,x1,x2,y1,y2,solid,edge,center:data[4*(Math.floor(c.height/2)*c.width+Math.floor(c.width/2))+3]}
   },'data:image/png;base64,'+fs.readFileSync('tests/'+name+'.png').toString('base64'))
   console.log(name,meta);if(id==='save'){
     assert.equal(meta.w,768);assert.equal(meta.h,768);assert(meta.x1>45&&meta.y1>45&&meta.y2<723&&meta.x2<723)
     assert(meta.center===(name==='pi-neutral'?253:255)&&meta.solid>100000&&meta.edge>500&&meta.edge<meta.solid*.1)
   }else{assert(meta.w>900&&meta.h>500&&meta.solid===meta.w*meta.h)}
   return meta
 }
 await p.goto(pathToFileURL(path.resolve('Pi Portrait Studio.html')).href);await ready()
 assert.equal(await p.title(),'Pi • Portrait Studio')
 await save('capture','studio-view');const pi=await save('save','pi-neutral')
 ok('Independent scene and transparent avatar saves')
 await p.click('[data-mode="2"]');await frame()
 const baseline=await signature()
 for(const n of ['eye','smooth','sheen','warmth']){
   await p.locator('#'+n).press('End');await frame()
   assert.notEqual(await signature(),baseline)
   await p.click('#reset');await frame();assert.equal(await signature(),baseline)
 }
 ok('Each slider changes pixels and reset restores the image')
 await p.click('#compare');await frame();assert.notEqual(await signature(),baseline)
 await p.click('#compare');await frame();assert.equal(await signature(),baseline)
 ok('Compare toggles the original cutout')
 const signatures=new Set()
 for(let i=0;i<9;i++){
   await p.locator('#frames button').nth(i).click();await ready();await frame()
   assert.equal(await p.locator('#frames button').nth(i).getAttribute('aria-pressed'),'true')
   signatures.add(await signature())
 }
 assert.equal(signatures.size,9);ok('Nine distinct Pi cutouts')
 await p.setInputFiles('#file','assets/demo.png');await ready();await frame()
 assert.equal(await p.locator('#title').innerText(),'demo')
 const photo=await save('save','studio-test');ok('Local photo detection and RGBA export')
 const base=await signature()
 await p.click('#fit');const rect=await p.locator('#fitCanvas').boundingBox()
 await p.mouse.move(rect.x+rect.width*.51,rect.y+rect.height*.731)
 await p.mouse.down();await p.mouse.move(rect.x+rect.width*.51,rect.y+rect.height*.687,{steps:4});await p.mouse.up()
 await p.locator('#tolerance').press('ArrowRight')
 await p.click('#apply');await frame()
 assert.notEqual(await signature(),base);ok('Manual jaw fit and background tolerance')
 const fitted=await signature()
 await p.click('#fit');await p.locator('#tools button').nth(1).click()
 const brush=await p.locator('#fitCanvas').boundingBox()
 await p.mouse.click(brush.x+brush.width*.5,brush.y+brush.height*.5)
 await p.click('#apply');await frame();assert.notEqual(fitted,await signature())
 await p.click('#fit');await p.click('#undoMark');await p.click('#apply');await frame();assert.equal(fitted,await signature())
 ok('Edge refinement stroke and undo')
 await p.locator('#frames button').first().click();await ready();await p.click('#mine');await frame()
 assert.equal(await p.locator('#title').innerText(),'demo');ok('Switch between user image and Pi')
 await p.locator('#colors button').nth(2).click()
 for(let i=0;i<3;i++){await p.locator('#lights button').nth(i).click();await p.locator('#presets button').nth(i).click()}
 await p.click('#in');await p.click('#center')
 await p.locator('#viewport').press('ArrowRight')
 await p.screenshot({path:'tests/alternate.png'})
 ok('Lighting, background, presets and camera')
 await p.setInputFiles('#file','assets/01_neutral.png');await ready();await frame()
 await p.click('#fit');assert(await p.isHidden('#maskControls'));await p.click('#close')
 ok('Transparent imports retain their own outline')
 for(const [width,height] of [[1280,720],[1024,768],[820,1080],[390,844],[360,740]]){
   await p.setViewportSize({width,height});await frame()
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   if(width===390)await p.screenshot({path:'tests/phone.png',fullPage:true})
 }
 ok('No page width overflow at five viewport sizes')
 await p.goto(pathToFileURL(path.resolve('review/index.html')).href)
 for(const sel of ['#views button','#layers button','#blend button'])for(const button of await p.locator(sel).all()){
    await button.click();await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())))
 }
 ok('All review views and engineering drawings open')
 assert.deepEqual(network,[]);assert.deepEqual(errors,[]);ok('No external requests or browser errors')
 fs.writeFileSync('tests/results.json',JSON.stringify({tested:new Date().toISOString(),browser:b.version(),passed,network,errors,pi,photo},null,2))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
