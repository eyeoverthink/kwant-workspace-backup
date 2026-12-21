// Reuse Character Studio's local synthesis and acoustic analysis.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';

const [enginePath, briefPath, output] = process.argv.slice(2);
const engine = resolve(enginePath);
const { synthesize } = await import(pathToFileURL(join(engine, 'tools/voice.mjs')));
const { analyzeSpeech } = await import(pathToFileURL(join(engine, 'src/speech.js')));
const { attachSpeech, compile } = await import(pathToFileURL(join(engine, 'src/motion.js')));
const brief = JSON.parse((await readFile(briefPath, 'utf8')).replace(/^\uFEFF/, ''));
const takes = {};
for (const scene of brief.script) {
  const wav = await synthesize({ text: scene.line, voice: process.platform === 'win32' ? 'Microsoft David Desktop' : undefined });
  let rate = 0;
  let pcm = null;
  for (let offset = 12; offset + 8 <= wav.length;) {
    const type = wav.toString('ascii', offset, offset + 4);
    const size = wav.readUInt32LE(offset + 4);
    if (type === 'fmt ') {
      if (wav.readUInt16LE(offset + 8) !== 1 || wav.readUInt16LE(offset + 10) !== 1 || wav.readUInt16LE(offset + 22) !== 16) {
        throw new Error('The local voice must output mono PCM16 WAV.');
      }
      rate = wav.readUInt32LE(offset + 12);
    }
    if (type === 'data') {
      pcm = new Float32Array(size / 2);
      for (let i = 0; i < pcm.length; i++) pcm[i] = wav.readInt16LE(offset + 8 + i * 2) / 32768;
      break;
    }
    offset += 8 + size + (size % 2);
  }
  if (!rate || !pcm) throw new Error('The system voice returned an empty recording.');
  const performance = analyzeSpeech(pcm, rate);
  const take = attachSpeech(compile(performance.code), performance);
  takes[scene.id] = { take, voice_wav: 'data:audio/wav;base64,' + wav.toString('base64') };
}
await writeFile(output, JSON.stringify(takes), 'utf8');
