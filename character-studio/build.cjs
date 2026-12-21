const fs=require('fs'),esbuild=require('esbuild'),icons=require('lucide')
const read=file=>fs.readFileSync(file,'utf8'),base=file=>fs.readFileSync(file).toString('base64')
const faces=fs.readdirSync('assets').filter(n=>n.endsWith('.png')).sort().map(n=>({name:n.split('.')[0].replace(/^\d\d_/,'').replace(/^./,s=>s.toUpperCase()),url:'data:image/png;base64,'+base('assets/'+n)}))
const css=read('src/style.css').replace('--sans--',base('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2')).replace('--mono--',base('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'))
const names={camera:'Camera',lock:'LockKeyhole',upload:'Upload',down:'Download',cube:'Box',face:'ScanFace',grid:'Grid2X2',minus:'Minus',center:'Scan',plus:'Plus',expand:'Maximize',orbit:'Orbit',image:'Image',tune:'SlidersHorizontal',undo:'RotateCcw',sun:'Sun',left:'ArrowDownRight',right:'ArrowDownLeft',compare:'Columns2',x:'X'}
function icon(_,n){
 const body=icons[names[n]].map(([tag,att])=>'<'+tag+' '+Object.entries(att).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
 return '<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+body+'</svg>'
}
const js=esbuild.buildSync({entryPoints:['src/app.js'],bundle:true,write:false,target:'es2021',minify:true,legalComments:'inline',define:{TEST:process.argv.includes('--test')?'true':'false'}}).outputFiles[0].text
const license=read('NOTICE.txt')+'\n\nLucide\n'+read('node_modules/lucide/LICENSE')
const page=read('src/studio.html').replace(/<i data-i="(\w+)"><\/i>/g,icon).replace('/*--css--*/',()=>css).replace('/*--js--*/',()=>'const FACES='+JSON.stringify(faces)+';\n'+js.replace(/<\/script/gi,'<\\/script')+'\n/*\n'+license.replaceAll('*/','* /')+'\n*/')
fs.writeFileSync(process.argv.includes('--test')?'tests/review.html':'Pi Portrait Studio.html',page)

