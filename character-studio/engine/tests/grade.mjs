import {start,root} from '../tools/driver.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
process.chdir(root)
const d=await start('http://127.0.0.1:4816/')
const p=d.page,results=[]
try{
 await d.call('choose','studio');await d.call('select','A1')
 const initial=await d.call('metrics')
 for(const vision of [false,true]){
  await p.locator('#restyle').click()
  await p.locator('#stylePrompt').fill(vision?'Warm vinyl, exaggerated eyes, strong rim light and a smooth forehead':'Gentle highlights and restrained warmth on soft clay')
  await p.locator('#useVision').setChecked(vision)
  await p.locator('#transform').click()
  await p.waitForFunction(()=>!document.querySelector('#transform').disabled,{},{timeout:110000})
  assert(!await p.locator('#modal').isVisible(),await p.locator('#transformState').textContent())
  const m=await d.call('metrics'),settings=(await d.call('snapshot')).fx
  console.log({vision,settings})
  assert.notDeepEqual(m.cheek,initial.cheek)
  results.push({vision,settings,measurements:m})
 }
 await p.screenshot({path:'evidence/Grade.png'})
 fs.writeFileSync('evidence/grade.json',JSON.stringify(results,null,2))
}finally{await d.close()}
