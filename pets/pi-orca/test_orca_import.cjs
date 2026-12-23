/* Test the installed Orca source's actual import pipeline in scratch storage.
   Only Electron window/dialog/app boundaries are stubbed; all schema, path,
   WebP layout, UUID assignment, staged copy and state selection code is real.
   Run: node test_orca_import.cjs /path/to/orca-fork
*/
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {createRequire}=require('node:module');
const root=path.resolve(process.argv[2] || '');
const orcaRequire=createRequire(path.join(root,'package.json'));
const esbuild=orcaRequire('esbuild');
const source=path.join(root,'src');
const bundle=path.join(__dirname,'Pi.codex-pet');
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'pi-orca-import-'));
const calls={picked:bundle,root:scratch};
globalThis.__PI_IMPORT_TEST=calls;
let checks=0;
function pass(name){checks++; console.log('PASS '+name);}
const mocks={
  electron:"export const dialog={showOpenDialog:async()=>({canceled:!globalThis.__PI_IMPORT_TEST.picked,filePaths:[globalThis.__PI_IMPORT_TEST.picked]})};export const app={getPath:()=>globalThis.__PI_IMPORT_TEST.root};export const nativeImage={createFromBuffer:()=>{throw Error('WebP should use native header parser')}};",
  '../../window/app-window-registry':'export const focusedWindow=()=>null;',
  '../../window/app-window-routing':'export const resolveSenderWindow=()=>null;',
  '../../i18n/main-i18n':'export const translateMain=(_key,fallback)=>fallback;',
};
async function load(p){
  const built=await esbuild.build({entryPoints:[path.join(source,p)],bundle:true,write:false,platform:'node',format:'cjs',alias:{'@':path.join(source,'renderer','src')},plugins:[{name:'electron-ui-boundary',setup(b){
    b.onResolve({filter:/^(electron|\.\.\/\.\.\/window\/app-window-(registry|routing)|\.\.\/\.\.\/i18n\/main-i18n)$/},a=>({path:a.path,namespace:'pi-test-mock'}));
    b.onLoad({filter:/.*/,namespace:'pi-test-mock'},a=>({contents:mocks[a.path],loader:'js'}));
  }}]});
  const m={exports:{}};new Function('require','module','exports',built.outputFiles[0].text)(orcaRequire,m,m.exports);return m.exports;
}
const original=JSON.parse(fs.readFileSync(path.join(bundle,'pet.json'),'utf8'));
async function main(){
  const {importPetBundle}=await load('main/ipc/pets/pet-bundle-import.ts');
  const result=await importPetBundle({sender:{}});
  assert.equal(result.kind,'bundle');assert.equal(result.label,original.displayName);assert.equal(result.mimeType,'image/webp');
  assert.deepEqual(result.sprite.animations,original.animations);assert.deepEqual([result.sprite.frameWidth,result.sprite.frameHeight,result.sprite.columns,result.sprite.rows],[192,208,8,9]);pass('real Orca import, schema, WebP header, frame and duration metadata');
  const installed=path.join(scratch,'sidekicks','custom',result.id);assert.match(result.id,/^[0-9a-f-]{36}$/);
  for(const file of ['pet.json','spritesheet.webp'])assert.deepEqual(fs.readFileSync(path.join(installed,file)),fs.readFileSync(path.join(bundle,file)));
  pass('staged copy, manifest and spritesheet readback byte-identical');
  calls.picked=path.join(bundle,'pet.json');const second=await importPetBundle({sender:{}});assert.notEqual(second.id,result.id);pass('file selection and repeated import use a fresh UUID');
  calls.picked=null;assert.equal(await importPetBundle({sender:{}}),null);pass('cancel makes no import');
  async function invalid(label,mutate,code){
    const dir=fs.mkdtempSync(path.join(scratch,'invalid-'));fs.copyFileSync(path.join(bundle,'spritesheet.webp'),path.join(dir,'spritesheet.webp'));
    const m=structuredClone(original);mutate(m);fs.writeFileSync(path.join(dir,'pet.json'),JSON.stringify(m));calls.picked=dir;
    const before=fs.readdirSync(path.join(scratch,'sidekicks','custom')).length;
    await assert.rejects(()=>importPetBundle({sender:{}}),e=>e.failure?.errorCode===code, label);
    assert.equal(fs.readdirSync(path.join(scratch,'sidekicks','custom')).length,before);pass(label);
  }
  await invalid('reject mismatched duration array',m=>m.animations.idle.frameDurationsMs.pop(),'animationDurationMismatch');
  await invalid('reject frame grid mismatch',m=>m.frame.width=191,'sheetFrameMismatch');
  await invalid('reject row beyond grid',m=>m.animations.idle.row=9,'animationRowOutOfRange');
  await invalid('reject count beyond grid',m=>{m.animations.idle.frames=9;delete m.animations.idle.frameDurationsMs},'animationTooManyFrames');
  await invalid('reject unknown default animation',m=>m.defaultAnimation='unknown','defaultAnimationMissing');
  await invalid('reject traversal manifest',m=>m.spritesheetPath='../spritesheet.webp','manifestParseFailed');
  const {selectPetAnimationName}=await load('renderer/src/components/pet/pet-agent-state.ts');
  const now=10000; const base={entries:[],acknowledgedAgentsByPaneKey:{},now,staleAfterMs:1000,dragging:false,dragAnimation:null,hovering:false};
  const entry=(state,extra={})=>({state,prompt:'',updatedAt:now,stateStartedAt:now,paneKey:'one',stateHistory:[],...extra});
  const cases=[['idle',{}],['running',{entries:[entry('working')]}],['waiting',{entries:[entry('blocked')]}],['waiting',{entries:[entry('working'),entry('waiting')]}],['review',{entries:[entry('done')]}],['idle',{entries:[entry('done')],acknowledgedAgentsByPaneKey:{one:now}}],['idle',{entries:[entry('working',{updatedAt:now-2000})]}],['idle',{entries:[entry('working',{workingMode:'monitoring'})]}],['jumping',{hovering:true}],['running-right',{dragging:true,dragAnimation:'running-right'}],['running-left',{dragging:true,dragAnimation:'running-left'}]];
  for(const [name,input] of cases){const actual=selectPetAnimationName({...base,...input});assert.equal(actual,name);assert.ok(result.sprite.animations[actual]);pass('actual Orca state resolves '+name);}
  const {buildSpriteAnimationCss}=await load('renderer/src/components/pet/sprite-animation-css.ts');
  for(const [name,a] of Object.entries(result.sprite.animations)) {const style=buildSpriteAnimationCss({keyframesId:'pi-'+name,frames:a.frames,fps:8,frameWidth:192,scale:.375,rowOffsetY:-a.row*78,frameDurationsMs:a.frameDurationsMs});assert.match(style.animationCss,/step-end infinite/);assert.equal((style.keyframesCss.match(/background-position:/g)||[]).length,a.frames);assert.ok(style.animationCss.includes((a.frameDurationsMs.reduce((n,x)=>n+x)/1000)+'s'));}
  pass('Orca CSS renderer retains all 9 rows and explicit timing');
  if(process.argv[3]==='--overlay'){
    await invalid('reject flat indices in place of row and frame count',m=>{
      for(const a of Object.values(m.animations)){
        a.frames=Array.from({length:a.frames},(_,i)=>a.row*8+i);
        delete a.row;
      }
    },'manifestParseFailed');
    await require('./test_orca_overlay.cjs')(root,result,installed,process.argv[4],process.argv[5]);
  }
  console.log(JSON.stringify({checks,scope:'Real installed Orca source import and state/CSS functions; mocked native dialog/window/storage root; not a live installed UI',result:{label:result.label,frameCount:Object.values(original.animations).reduce((n,a)=>n+a.frames,0),sheet:[result.sprite.sheetWidth,result.sprite.sheetHeight]}}));
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>{delete globalThis.__PI_IMPORT_TEST; // Scratch only; never alter real Orca profile.
  const prefix=path.join(os.tmpdir(),'pi-orca-import-'); if(scratch.startsWith(prefix))fs.rmSync(scratch,{recursive:true,force:true});});
