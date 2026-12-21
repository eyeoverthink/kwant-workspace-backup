import {start} from '../tools/driver.mjs'
import assert from 'node:assert/strict'
const url='http://127.0.0.1:4816/'
const forbidden=await fetch(url+'agent',{method:'POST',headers:{Origin:'http://example.org','Content-Type':'application/json'},body:'{}'})
assert.equal(forbidden.status,403)
const d=await start(url)
const {page,call}=d
try{
 await page.locator('[data-tab=chat]').click()
 await page.waitForFunction(()=>document.querySelector('#brain').value==='dialogue')
 await page.locator('#message').fill('Wave and welcome me to the character studio in one short sentence.')
 await page.locator('#send').click()
 await page.waitForFunction(()=>document.querySelectorAll('#history div').length>1,{},{timeout:95000})
 const lines=await page.locator('#history').innerText()
 console.log(lines)
 assert.equal((await call('inspect')).mode,'Welcome')
 await page.locator('#seek').evaluate(e=>{e.value=Math.round(e.max*.4);e.dispatchEvent(new Event('input'))})
 await page.screenshot({path:'evidence/Agent.png'})
 await page.locator('#designer').click()
 await page.locator('#brief').fill('Create Tavi, a jazz singer with a purple fedora, green eyes, and a yellow jacket. Always starts with Dance.')
 await page.locator('#generate').click()
 await page.waitForFunction(()=>!document.querySelector('#generate').disabled,{},{timeout:95000})
 assert(!await page.locator('#modal').isVisible(),await page.locator('#designState').textContent())
 await call('pause')
 const project=await call('snapshot')
 console.log(JSON.stringify(project.opts))
 assert(project.profile.length>0)
 assert.equal(project.opts.hat,'fedora')
 assert.equal(project.opts.coat,'#efa730')
 assert.equal(project.opts.iris,'#63ac70')
 assert.equal(project.opts.cap,'#864ec1')
 assert.equal(project.mode,'Dance')
 await page.screenshot({path:'evidence/Designer.png'})
}finally{await d.close()}

