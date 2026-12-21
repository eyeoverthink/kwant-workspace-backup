import {start,root,bytes} from '../tools/driver.mjs'
import assert from 'node:assert/strict'
import {unzipSync} from 'fflate'
import fs from 'node:fs'
import {ids} from '../src/motion.js'
process.chdir(root)
const d=await start(),{call,page:p}=d
try{
 // Validate the actual browser drag/drop event path, including a photograph with no alpha.
 const drop=async(selector,path,mime)=>{
  const data=fs.readFileSync(path).toString('base64')
  await p.evaluate(([selector,data,mime])=>{
   const t=new DataTransfer()
   t.items.add(new File([Uint8Array.from(atob(data),v=>v.charCodeAt(0))],'test.'+mime.split('/')[1],{type:mime}))
   document.querySelector(selector).dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:t}))
  },[selector,data,mime])
 }
 await drop('#viewport','assets/Studio.jpg','image/jpeg')
 await p.waitForFunction(()=>fraymus.inspect().key==='custom')
 const stages=[]
 for(let i=1;i<=7;i++){
  await p.locator('#stop').selectOption(String(i))
  await p.waitForFunction(i=>fraymus.snapshot().fx.stop===i,i)
  const m=await call('metrics')
  assert.equal(m.pipeline.filter(s=>s.enabled).length,i)
  stages.push({step:i,cheek:m.cheek.lab,detail:m.cheek.laplacianStd,nose:m.nose.hex})
 }
 console.log('Stages fit',stages.length)
 await call('choose','art')
 await call('select','A1')
 await p.locator('#report').click();await p.locator('#pin').click();await p.locator('#close').click()
 await p.locator('[data-cell=B3]').click();await p.locator('#report').click()
 const m=JSON.parse(await p.locator('#numbers').textContent())
 assert(m.comparison.zones.cheek.deltaE76>0)
 assert(m.normalizedBBox.every(v=>v>=0&&v<=1))
 await p.screenshot({path:'evidence/QA.png'})
 await p.locator('#close').click()
 await call('setTake','Custom','A1:500 A2:60 A3:90 A2:60 B2:280 B3:460 C1:250 C2:280 D2:120 D3:130 D4:120 A1:420',false)
 await p.locator('#flat').click()
 await call('select','B2')
 await p.screenshot({path:'evidence/Flipbook.png'})
 const original=bytes(await call('download','atlas')),clean=unzipSync(original)
 const manifest=JSON.parse(Buffer.from(clean['take.json']).toString())
 assert.equal(Object.keys(manifest.qa.cells).length,16)
 assert.equal(manifest.qa.cells.A1.vsA1.changedPixels,0)
 assert(manifest.qa.cells.A3.vsA1.changedPixels>0)
 fs.writeFileSync('examples/Muse-sprites.zip',original)
 fs.writeFileSync('examples/Muse-atlas.png',clean['atlas.png'])
 fs.writeFileSync('examples/Muse-manifest.json',JSON.stringify(manifest,null,2))
 const a1=await call('frame',20,256,'sticker'),a3=await call('frame',590,256,'sticker')
 await drop('button[data-cell=A3]','examples/Sol.png','image/png')
 await p.waitForFunction(()=>!!fraymus.snapshot().tiles.A3)
 const edited=unzipSync(bytes(await call('download','atlas')))
 const diffs=ids.filter(id=>Buffer.compare(edited['sprites/'+id+'.png'],clean['sprites/'+id+'.png'])!==0)
 assert.deepEqual(diffs,['A3'])
 assert.equal(await call('frame',20,256,'sticker'),a1)
 const replacement=await call('frame',590,256,'sticker')
 assert.notEqual(replacement,a3)
 const project=await call('snapshot')
 await call('choose','pi')
 await call('restore',project)
 assert.equal(await call('frame',590,256,'sticker'),replacement)
 await p.locator('#clearTile').click()
 assert.equal(await call('frame',590,256,'sticker'),a3)
 await call('select','A1')
 await d.save('examples/Flipbook.gif','download','gif')
 const movie=await call('download','video')
 const ext=movie.startsWith('data:video/webm')?'webm':'mp4'
 fs.writeFileSync('outputs/cypher.'+ext,bytes(movie))
 assert.equal(manifest.frames.length,12)
 assert.deepEqual(d.errors,[])
 fs.writeFileSync('evidence/flipbook.json',JSON.stringify({stages,diffs,otherCellsUnchanged:15,persisted:true,restored:true},null,2))
 console.log('Passed. Changed sprite IDs',diffs)
}finally{await d.close()}
