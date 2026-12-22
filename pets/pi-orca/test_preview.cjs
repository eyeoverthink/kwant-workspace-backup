// Expects Playwright from the local Orca checkout, not a new dependency install.
// node test_preview.cjs /path/to/orca [chromium-executable] [screenshot-path]
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {createRequire}=require('node:module');
const localRequire=createRequire(path.join(path.resolve(process.argv[2]),'package.json'));
const {chromium}=localRequire('playwright');
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.argv[3]?{executablePath:process.argv[3]}:{}),args:['--disable-background-networking','--disable-component-update','--no-first-run']});
  try{
    const page=await browser.newPage({viewport:{width:960,height:740}});
    await page.route('http**/*',r=>r.abort());
    await page.goto(pathToFileURL(path.join(__dirname,'preview.html')).href);
    await page.getByRole('checkbox').check();
    for(const name of ['Idle','Working','Needs input','Ready','Jump','Move right','Move left','Wave','Failed']){
      const button=page.getByRole('button',{name,exact:true});await button.click();
      assert.equal(await page.locator('#state').textContent(),name);assert.equal(await button.getAttribute('aria-pressed'),'true');
    }
    await page.getByRole('button',{name:'Working',exact:true}).click();await page.getByRole('checkbox').uncheck();
    const before=await page.locator('#pet').evaluate(e=>e.style.backgroundPosition);
    await page.waitForFunction(pos=>document.querySelector('#pet').style.backgroundPosition!==pos,before,{timeout:3000});
    await page.getByRole('checkbox').check();await page.getByRole('button',{name:'Ready',exact:true}).click();
    const stopped=await page.locator('#pet').evaluate(e=>e.style.backgroundPosition);await page.waitForTimeout(500);assert.equal(await page.locator('#pet').evaluate(e=>e.style.backgroundPosition),stopped);
    if(process.argv[4])await page.screenshot({path:process.argv[4],fullPage:true});
    await page.setViewportSize({width:320,height:740});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
    console.log('PASS: nine selectors; timed sprite playback; pause; 320 CSS-pixel layout; screenshot when requested');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
