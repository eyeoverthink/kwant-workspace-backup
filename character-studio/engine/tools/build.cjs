const fs=require('node:fs'),icons=require('lucide'),esbuild=require('esbuild')
const read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64')
const faces=Object.fromEntries([['art','assets/Mira.jpg'],['studio','assets/Studio.jpg'],['original','../assets/01_neutral.png']].map(([k,file])=>[k,'data:image/'+(file.endsWith('jpg')?'jpeg':'png')+';base64,'+b64(file)]))
const js=esbuild.buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,legalComments:'inline',write:false,target:'es2021'}).outputFiles[0].text
const css=read('src/style.css').replace('--sans--',b64('../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2')).replace('--mono--',b64('../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'))
const licenses=['../NOTICE.txt','../node_modules/lucide/LICENSE','node_modules/gifenc/LICENSE.md','node_modules/fflate/LICENSE','node_modules/mediabunny/LICENSE'].map(read).join('\n')
function icon(_,n){
 const body=icons[n].map(([tag,att])=>'<'+tag+' '+Object.entries(att).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')
 return '<svg class="ico '+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+body+'</svg>'
}
const html=read('src/index.html').replace(/<i id="(\w+)"><\/i>/g,icon).replace('/*--css--*/',()=>css).replace('/*--js--*/',()=>'const FACES='+JSON.stringify(faces)+';\n'+js.replace(/<\/script/gi,'<\\/script')+'\n/*\n'+licenses.replaceAll('*/','* /')+'\n*/')
fs.writeFileSync('Fraymus Character Studio.html',html)
console.log('Offline studio ready',html.length)
esbuild.buildSync({entryPoints:['src/runtime.js'],bundle:true,format:'esm',target:'es2021',minify:true,legalComments:'inline',outfile:'Fraymus.mjs',footer:{js:'/*\n'+licenses.replaceAll('*/','* /')+'\n*/'}})
