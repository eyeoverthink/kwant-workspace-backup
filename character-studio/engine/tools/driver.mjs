import {fileURLToPath,pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import path from 'node:path'
import fs from 'node:fs'
import {mux} from './voice.mjs'
export const root=fileURLToPath(new URL('../',import.meta.url))
export const html=path.join(root,'Fraymus Character Studio.html')
export function bytes(data){return Buffer.from(data.split(',')[1],'base64')}
export async function start(url=pathToFileURL(html).href){
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 const page=await browser.newPage({viewport:{width:1480,height:934},acceptDownloads:true})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error('Page error',e.message.slice(0,300))})
 page.on('console',e=>{if(['error','warning'].includes(e.type()))console.error(e.text().slice(0,200))})
 try{
  if(url===pathToFileURL(html).href)await page.exposeFunction('fraymusMux',async(video,wav)=>
   'data:video/mp4;base64,'+(await mux(bytes(video),bytes(wav))).toString('base64'))
  await page.goto(url)
  await page.waitForFunction(()=>!!window.fraymus||document.querySelector('#loadscreen')?.textContent.includes('Unable'),{},{timeout:60000})
  if(!await page.evaluate(()=>!!window.fraymus))throw Error(await page.locator('#loadscreen').textContent())
  await page.evaluate(()=>fraymus.pause())
  const call=(key,...args)=>page.evaluate(([method,args])=>window.fraymus[method](...args),[key,args])
  const save=async(file,key,...args)=>{const b=bytes(await call(key,...args));fs.writeFileSync(path.resolve(root,file),b);return b.length}
  return {page,call,save,errors,close:()=>browser.close()}
 }catch(e){await browser.close();throw e}
}

