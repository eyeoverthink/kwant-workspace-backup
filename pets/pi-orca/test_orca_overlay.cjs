// Run through test_orca_import.cjs --overlay after importing in an isolated directory.
// Browser component test. No Electron window, persistent profile or agent connection.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {createRequire} = require('node:module')

module.exports = async function checkOverlay(root, model, installed, executablePath, output) {
  const req = createRequire(path.join(root,'package.json'))
  const src = path.join(root,'src/renderer/src')
  const fixtures = {
    '../../store':'export const useAppStore = select => select(window.fixture)',
    '@/store/use-app-store-keys':'export const useAppStoreKey = key => window.fixture[key]',
    '@/i18n/i18n':'export const translate = (key, fallback) => fallback'
  }
  const {outputFiles} = await req('esbuild').build({
    stdin: {resolveDir:src, loader:'jsx', contents:`
      import {createRoot} from 'react-dom/client'
      import PetOverlay from './components/pet/PetOverlay'
      const root = createRoot(document.querySelector('main'))
      const pet = window.model
      window.api = {pet:{read:async(id,file,kind)=>{
        if (id!==pet.id || file!==pet.fileName || kind!=='bundle') throw Error('Unexpected pet read')
        return Uint8Array.from(atob(window.sheet), c=>c.charCodeAt(0)).buffer
      }}}
      window.fixture = {petId:pet.id, customPets:[pet], petSize:156, agentStatusEpoch:0}
      window.sample = (status, ack=false) => {
        const now=Date.now()
        const entry={state:status, paneKey:'demo', prompt:'', updatedAt:now,
                     stateStartedAt:now,stateHistory:[]}
        Object.assign(window.fixture,{
          agentStatusByPaneKey:new Map(status ? [['demo',entry]] : []),
          acknowledgedAgentsByPaneKey:ack ? {demo:now} : {},
          agentStatusEpoch:window.fixture.agentStatusEpoch+1
        })
        root.render(<PetOverlay/>)
      }
      window.sample(null)
    `},
    write:false, bundle:true, platform:'browser', jsx:'automatic',
    alias:{'@':src}, loader:{'.webp':'empty'},
    define:{'process.env.NODE_ENV':'"production"'},
    plugins:[{name:'fixture',setup(b){
      b.onResolve({filter:/.*/}, a => {
        if (Object.hasOwn(fixtures,a.path)) return {path:a.path,namespace:'fixture'}
      })
      b.onLoad({filter:/.*/,namespace:'fixture'}, a => ({contents:fixtures[a.path]}))
    }}]
  })
  const browser = await req('playwright').chromium.launch({
    headless:true, ...(executablePath ? {executablePath}:{}),
    args:['--disable-background-networking','--disable-component-update','--no-first-run']
  })
  try {
    const page = await browser.newPage({viewport:{width:284,height:220},reducedMotion:'no-preference'})
    page.setDefaultTimeout(5000)
    const errors=[]
    page.on('pageerror', e=>{errors.push(e.message);console.error(e.message)})
    const html = '<style>body{margin:0;background:#162337}.fixed{position:fixed}.flex{display:flex}.size-full{height:100%;width:100%}.items-center{align-items:center}.justify-end{justify-content:flex-end}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}</style><main></main>'
    await page.route('**/*',r=>r.request().url()==='http://fixture.invalid/' ?
      r.fulfill({contentType:'text/html',body:html}):r.abort())
    await page.goto('http://fixture.invalid/')
    const sheet = fs.readFileSync(path.join(installed,'spritesheet.webp')).toString('base64')
    await page.evaluate(data=>Object.assign(window,data),{model,sheet})
    await page.addScriptTag({content:outputFiles[0].text})
    const actor = page.locator('main [style*="background-image"]')
    await actor.waitFor({state:'visible'})
    await actor.evaluate(async node=>{
      const img=new Image()
      img.src=getComputedStyle(node).backgroundImage.split('"')[1]
      await img.decode()
      if(img.width!==1536 || img.height!==1872) throw Error('Incorrect decoded texture')
    })
    const states=[], pictures=[]
    const expectRow = async key => {
      const {row,frameDurationsMs}=model.sprite.animations[key]
      await page.waitForFunction(y=>{
        const node=document.querySelector('main [style*="background-image"]')
        return node && parseFloat(getComputedStyle(node).backgroundPositionY)===y
      },-row*156)
      const ms=await actor.evaluate(n=>n.getAnimations()[0].effect.getTiming().duration)
      assert.equal(ms,frameDurationsMs.reduce((a,b)=>a+b,0))
      states.push(key)
    }
    for(const [status,key] of [[null,'idle'],['working','running'],['blocked','waiting'],['done','review']]){
      await page.evaluate(s=>window.sample(s),status)
      await expectRow(key)
      if(status==='working'){
        const x=await actor.evaluate(n=>getComputedStyle(n).backgroundPositionX)
        await page.waitForFunction(prev=>getComputedStyle(document.querySelector('main [style*="background-image"]')).backgroundPositionX!==prev,x)
      }
      if(output){
        await actor.evaluate(n=>{const a=n.getAnimations()[0]; a.pause();a.currentTime=0})
        pictures.push((await page.screenshot({clip:{x:52,y:31,width:180,height:180}})).toString('base64'))
        await actor.evaluate(n=>n.getAnimations()[0].play())
      }
    }
    await page.evaluate(()=>window.sample('done',true))
    await expectRow('idle')
    // Pi bobs continuously. Move the pointer to the live center without waiting for stillness.
    const box=await actor.boundingBox()
    const x=box.x+box.width/2, y=box.y+box.height/2
    await page.mouse.move(x,y)
    await expectRow('jumping')
    await page.mouse.down()
    await page.mouse.move(x+24,y)
    await expectRow('running-right')
    await page.mouse.move(x-24,y)
    await expectRow('running-left')
    await page.mouse.up()
    await page.mouse.move(2,2)
    await expectRow('idle')
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(()=>document.querySelector('main [style*="background-image"]').getAnimations()[0].playState==='paused')
    const time=await actor.evaluate(n=>n.getAnimations()[0].currentTime)
    await page.waitForTimeout(320)
    assert.equal(await actor.evaluate(n=>n.getAnimations()[0].currentTime),time)
    assert.deepEqual(errors,[])
    console.log({browser:browser.version(),states,workingAdvanced:true,reducedMotionPaused:true})
    if(output){
      const gallery=await browser.newPage({viewport:{width:1000,height:384}})
      await gallery.setContent(`<style>
        body{background:#0b1422;color:#f1f6ff;margin:36px;font:16px Arial}
        header{color:#80e5d5;letter-spacing:3px;font:bold 14px Arial}
        h1{font-size:28px;margin:10px 0 24px}section{display:flex;gap:16px}
        article{border-radius:18px;text-align:center;background:#162337;width:220px;padding-bottom:19px;font:bold 17px Arial}
        img{display:block;margin:auto;border-radius:14px}
      </style><header>FRAYMUS &nbsp; / &nbsp; PI &nbsp; + &nbsp; ORCA</header>
      <h1>Pi in the Orca overlay · simulated activity</h1><section>`+
        pictures.map((p,i)=>'<article><img src="data:image/png;base64,'+p+'">'+['Idle','Working','Needs input','Ready for review'][i]+'</article>').join('')+'</section>')
      await gallery.screenshot({path:output})
    }
  } finally {await browser.close()}
}

