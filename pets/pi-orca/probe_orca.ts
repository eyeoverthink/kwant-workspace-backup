/** Run with the installed Orca checkout's tsx and tsconfig. No install, Electron window,
 * user profile write, or model call. Checks the actual importer helpers and state selector. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFileSync } from 'node:child_process'

async function main() {
  const [orcaArg,bundleArg] = process.argv.slice(2)
  assert.ok(orcaArg && bundleArg, 'Usage: tsx probe_orca.ts ORCA_CHECKOUT BUNDLE_DIR')
  const orca=resolve(orcaArg), bundle=resolve(bundleArg)
  const pin=execFileSync('git',['-C',orca,'rev-parse','HEAD'],{encoding:'utf8'}).trim()
  const load=(relative:string)=>import(pathToFileURL(join(orca,relative)).href)
  const {PetManifestSchema}=await load('src/main/ipc/pets/pet-bundle-manifest-schema.ts')
  const {applyCodexPetDefaults,readWebpDimensionsFromBuffer}=await load('src/main/ipc/pets/pet-bundle.ts')
  const {resolveBundleSpritesheetSource}=await load('src/main/ipc/pets/pet-bundle-spritesheet-source.ts')
  const {buildBundleSprite}=await load('src/main/ipc/pets/pet-bundle-sprite-metadata.ts')
  const {selectPetAnimationName}=await load('src/renderer/src/components/pet/pet-agent-state.ts')
  const raw=JSON.parse(await readFile(join(bundle,'pet.json'),'utf8'))
  const manifest=applyCodexPetDefaults(PetManifestSchema.parse(raw))
  assert.equal(manifest.displayName,'Pi - FRAYMUS Nano Pet')
  assert.equal(manifest.spritesheetPath,'spritesheet.webp')
  const {sheetSrc,sheetClass}=await resolveBundleSpritesheetSource(manifest,bundle)
  assert.deepEqual(readWebpDimensionsFromBuffer(await readFile(sheetSrc)),{width:1536,height:1872})
  assert.equal(sheetClass.mimeType,'image/webp')
  const sprite=await buildBundleSprite(manifest,sheetSrc)
  assert.deepEqual([sprite.frameWidth,sprite.frameHeight,sprite.columns,sprite.rows],[192,208,8,9])
  assert.deepEqual(sprite.animations,raw.animations)
  for (const [name,alteration] of [
    ['bad row',{row:9}], ['extra frames',{frames:9}], ['bad holds',{frameDurationsMs:[100]}]
  ] as const) {
    const bad={...manifest,animations:{...manifest.animations,idle:{...manifest.animations.idle,...alteration}}}
    await assert.rejects(()=>buildBundleSprite(bad,sheetSrc),undefined,name)
  }
  assert.ok(!PetManifestSchema.safeParse({...raw,spritesheetPath:'../outside.webp'}).success)
  const now=10000
  const entry=(state:string,updatedAt=now)=>({state,prompt:'',updatedAt,stateStartedAt:now,paneKey:'a',stateHistory:[]})
  const select=(entries:unknown[], extra:object={})=>selectPetAnimationName({
    entries,acknowledgedAgentsByPaneKey:{},now,staleAfterMs:1000,dragging:false,dragAnimation:null,hovering:false,...extra
  })
  const rows=[
    ['idle',select([])],['running',select([entry('working')])],
    ['waiting',select([entry('waiting')])],['waiting',select([entry('working'),entry('blocked')])],
    ['review',select([entry('done')])],['idle',select([entry('done')],{acknowledgedAgentsByPaneKey:{a:now}})],
    ['idle',select([entry('working',now-2000)])],['jumping',select([],{hovering:true})],
    ['running-left',select([],{dragging:true,dragAnimation:'running-left'})],
    ['running-right',select([],{dragging:true,dragAnimation:'running-right'})]
  ]
  for (const [expected,actual] of rows) {
    assert.equal(actual,expected)
    assert.ok(sprite.animations[actual], 'Selected state has a real row: '+actual)
  }
  console.log(JSON.stringify({orca_source_commit:pin,importer_helpers:'passed',frame:[192,208],
    sheet:[1536,1872],rows:9,negative_controls:4,state_cases:rows.length,
    limitation:'Importer helper and native selector replay only; not an interactive installed-app import or live agent run'},null,2))
}
main().catch(err=>{console.error(err);process.exitCode=1})
