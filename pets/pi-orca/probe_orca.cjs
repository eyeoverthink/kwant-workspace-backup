/** Bundle the probe using the existing Orca checkout's esbuild, avoiding tsx's
 * OS-user lookup on restricted Windows runners. No dependency installation. */
const fs=require('node:fs'), path=require('node:path'), os=require('node:os')
const {spawnSync}=require('node:child_process')
const [orcaArg,bundleArg]=process.argv.slice(2)
if(!orcaArg||!bundleArg){console.error('Usage: node probe_orca.cjs ORCA_CHECKOUT BUNDLE_DIR');process.exit(2)}
const orca=path.resolve(orcaArg), bundle=path.resolve(bundleArg)
const esbuild=require(path.join(orca,'node_modules','esbuild'))
const contents=fs.readFileSync(path.join(__dirname,'probe_orca.ts'),'utf8')
  .replace(/await load\('([^']+)'\)/g,(_,relative)=>'await import('+JSON.stringify(path.join(orca,relative).replace(/\\/g,'/'))+')')
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'pi-orca-probe-'))
const dest=path.join(scratch,'probe.cjs')
try {
  esbuild.buildSync({stdin:{contents,loader:'ts',resolveDir:orca},bundle:true,
    platform:'node',format:'cjs',external:['electron'],tsconfig:path.join(orca,'tsconfig.json'),outfile:dest})
  const result=spawnSync(process.execPath,[dest,orca,bundle],{stdio:'inherit',env:{...process.env,NODE_PATH:path.join(orca,'node_modules')}})
  if(result.error)throw result.error
  process.exitCode=result.status??1
} finally {
  // Only the single generated file. Keep caller workspace and profile untouched.
  if(fs.existsSync(dest))fs.unlinkSync(dest)
  fs.rmdirSync(scratch)
}
