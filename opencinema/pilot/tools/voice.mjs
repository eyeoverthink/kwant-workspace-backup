// Reuse Character Studio's local synthesis and acoustic analysis. A supplied
// recorded project is an explicit alternative, never an implicit claim of TTS.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';

const sha = b => createHash('sha256').update(b).digest('hex');
export function recordedWavs(brief, project) {
  if (!Array.isArray(project.scenes) || new Set(project.scenes.map(s=>s.id)).size !== project.scenes.length) throw Error('Recorded project must have unique scene IDs.');
  return Object.fromEntries(brief.script.map(scene=>{
    const match=project.scenes.find(s=>s.id===scene.id);
    if (!match || match.speaker_id!=='pi' || match.dialogue!==scene.line) throw Error(`Recording dialogue or speaker mismatch: ${scene.id}`);
    const prefix='data:audio/wav;base64,';
    if (typeof match.voice_wav!=='string' || !match.voice_wav.startsWith(prefix)) throw Error(`Missing recorded WAV: ${scene.id}`);
    const encoded=match.voice_wav.slice(prefix.length);
    if(encoded.length>8_000_000) throw Error('Recorded WAV exceeds the local limit.');
    const wav=Buffer.from(encoded,'base64');
    if(wav.toString('base64')!==encoded) throw Error('Malformed recorded WAV encoding.');
    return [scene.id,wav];
  }));
}
export function decodeWav(wav) {
  if(wav.length<44 || wav.toString('ascii',0,4)!=='RIFF' || wav.toString('ascii',8,12)!=='WAVE' || wav.readUInt32LE(4)+8!==wav.length) throw Error('Expected a complete RIFF WAV.');
  let rate=0, pcm=null;
  for (let offset=12; offset+8<=wav.length;) {
    const type=wav.toString('ascii',offset,offset+4), size=wav.readUInt32LE(offset+4), start=offset+8;
    if(start+size>wav.length) throw Error('Truncated WAV chunk.');
    if(type==='fmt ') {
      if(size<16 || wav.readUInt16LE(start)!==1 || wav.readUInt16LE(start+2)!==1 || wav.readUInt16LE(start+14)!==16) throw Error('The voice must be mono PCM16 WAV.');
      rate=wav.readUInt32LE(start+4);
    }
    if(type==='data') {
      if(size===0 || size%2 || pcm!==null) throw Error('Invalid WAV sample data.');
      pcm=new Float32Array(size/2);
      for(let i=0;i<pcm.length;i++) pcm[i]=wav.readInt16LE(start+i*2)/32768;
    }
    offset=start+size+(size%2);
  }
  if(rate<8000 || rate>96000 || !pcm || pcm.length/rate>60) throw Error('Expected a 1-60 second local mono voice recording.');
  return {pcm,rate};
}
export async function buildVoiceTakes(enginePath,brief,project=null){
  const engine=resolve(enginePath);
  const {synthesize}=await import(pathToFileURL(join(engine,'tools/voice.mjs')));
  const {analyzeSpeech}=await import(pathToFileURL(join(engine,'src/speech.js')));
  const {attachSpeech,compile}=await import(pathToFileURL(join(engine,'src/motion.js')));
  const recorded=project?recordedWavs(brief,project):null;
  const takes={};
  for(const scene of brief.script){
    const wav=recorded?recorded[scene.id]:await synthesize({text:scene.line,voice:process.platform==='win32'?'Microsoft David Desktop':undefined});
    const {pcm,rate}=decodeWav(wav);
    const performance=analyzeSpeech(pcm,rate);
    const take=attachSpeech(compile(performance.code),performance);
    takes[scene.id]={take,voice_wav:'data:audio/wav;base64,'+wav.toString('base64'),source:{kind:recorded?'approved-recorded-project':'local-tts',sha256:sha(wav),sample_rate_hz:rate,samples:pcm.length}};
  }
  return takes;
}
if(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [enginePath,briefPath,output,flag,recordedPath]=process.argv.slice(2);
  if(!enginePath||!briefPath||!output||flag&&flag!=='--recorded-project'||flag&&!recordedPath) throw Error('Usage: voice.mjs <engine> <brief> <output> [--recorded-project <project.json>]');
  const readJson=async p=>JSON.parse((await readFile(p,'utf8')).replace(/^\uFEFF/,''));
  const takes=await buildVoiceTakes(enginePath,await readJson(briefPath),flag?await readJson(recordedPath):null);
  await writeFile(output,JSON.stringify(takes),'utf8');
}
