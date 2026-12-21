// Run after the Fraymus engine build. Copy a fixed list, never private recordings.
import {mkdir,copyFile} from 'node:fs/promises'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(process.argv[2]||resolve(here,'../../fraymus-avatar-face-studio/engine'))
for(const name of ['Fraymus Character Studio.html','src/motion.js','src/speech.js','tools/service.mjs','tools/ollama.mjs','tools/voice.mjs','examples/Talking.mp4','examples/Talking.json','examples/Muse-voice.mp4','examples/Agent-reply.mp4']){
 const file=resolve(here,name)
 await mkdir(dirname(file),{recursive:true})
 await copyFile(resolve(root,name),file)
}
console.log('Updated the Fraymus runtime and public demo.')
