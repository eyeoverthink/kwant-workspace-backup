import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {mkdtemp,readFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const run=promisify(execFile)
async function workspace(fn){
 const dir=await mkdtemp(join(tmpdir(),'fraymus-speech-'))
 try{return await fn(dir)}finally{await rm(dir,{recursive:true,force:true})}
}
// Fixed source, with script and voice passed as data. No command interpolation or SSML.
const script=String.raw`
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Speech
$s=New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
 $p=Get-Content -Raw -Encoding UTF8 -LiteralPath 'line.json' | ConvertFrom-Json
 if($p.voice){$s.SelectVoice($p.voice)}
 $s.SetOutputToWaveFile((Join-Path (Get-Location) 'line.wav'))
 $s.Speak([string]$p.text)
} finally {$s.Dispose()}
`
export async function synthesize({text,voice}){
 if(typeof text!=='string'||!text.trim()||text.length>650||voice!=null&&(typeof voice!=='string'||voice.length>120))throw Error('Use 1–650 characters and an installed local voice.')
 return workspace(async cwd=>{
  await writeFile(join(cwd,'line.json'),JSON.stringify({text,voice}))
  const opts={cwd,windowsHide:true,timeout:45000}
  try{
   if(process.platform==='win32')await run('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],opts)
   else if(process.platform==='darwin')await run('say',['-o','line.wav','--file-format=WAVE','--data-format=LEI16@24000',...(voice?['-v',voice]:[]),'--',text],opts)
   else{
    await writeFile(join(cwd,'line.txt'),text)
    await run('espeak-ng',['-w','line.wav',...(voice?['-v',voice]:[]),'-f','line.txt'],opts)
   }
  }catch{throw Error('Speech failed. Check your system voice or import a recording. Linux needs espeak-ng.')}
  return readFile(join(cwd,'line.wav'))
 })
}
export async function mux(movie,wav){
 const mp4=movie.toString('ascii',4,8)==='ftyp'
 if(!mp4&&movie.subarray(0,4).toString('hex')!=='1a45dfa3')throw Error('Expected an encoded studio video.')
 if(wav.length<44||wav.length>5800000||wav.toString('ascii',0,4)!=='RIFF'||wav.toString('ascii',8,12)!=='WAVE'||wav.readUInt32LE(24)!==48000||wav.readUInt16LE(22)!==1||wav.readUInt16LE(34)!==16||wav.readUInt32LE(40)!==wav.length-44)throw Error('Expected mono studio WAV.')
 const seconds=(wav.length-44)/96000
 if(seconds<.039||seconds>60.001)throw Error('Maximum audio duration is 60 seconds.')
 return workspace(async cwd=>{
  await writeFile(join(cwd,'video'),movie)
  await writeFile(join(cwd,'sound.wav'),wav)
  try{
   await run('ffmpeg',['-nostdin','-v','error','-protocol_whitelist','file','-threads','2','-f',mp4?'mov':'matroska','-i','video','-f','wav','-i','sound.wav',
    '-map','0:v:0','-map','1:a:0','-map_metadata','-1','-t',seconds.toFixed(6),'-c:v',...(mp4?['copy']:['libx264','-threads','2','-preset','fast','-crf','16','-pix_fmt','yuv420p']),
    '-c:a','aac','-b:a','128k','-movflags','+faststart','take.mp4'],{cwd,windowsHide:true,timeout:180000})
  }catch(e){throw Error(e.code==='ENOENT'?'Install FFmpeg on PATH to export sound.':'FFmpeg could not combine this video and voice.')}
  return readFile(join(cwd,'take.mp4'))
 })
}
