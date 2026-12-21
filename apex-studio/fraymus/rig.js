import {speechPose} from './src/speech.js'

// Map the same performance to the morph names exposed by the live GLB.
// Different actors expose different subsets. Leave unrelated animation alone.
export function attachCypher(playback, actor) {
  const names = new Set(actor.getMorphs());
  const tracks = [];
  function bind(options, fn, all = false) {
    for (const key of options) if (names.has(key)) {
      tracks.push([key, fn]);
      if (!all) break;
    }
  }
  bind(['viseme_aa', 'jawOpen', 'open'], p => p.open * (1 - p.round * .87) * (1 - p.wide * .72));
  bind(['viseme_O', 'viseme_U', 'mouthFunnel', 'round'], p => p.round);
  bind(['viseme_E', 'viseme_I', 'wide'], p => p.wide);
  bind(['Blink', 'blink', 'eyeBlinkLeft', 'eyeBlinkRight'], p => p.blink, true);
  bind(['cheekSquintLeft', 'cheekSquintRight', 'cheek', 'CheekPuff', 'cheekPuff'], p => p.cheek * .7, true);
  bind(['mouthSmileLeft', 'mouthSmileRight', 'smile', 'Smile'], p => p.smile, true);
  bind(['browInnerUp', 'brow'], p => p.brow);
  if (!tracks.length) return null;
  let framesDriving = 0, peakWeight = 0, raf;
  function stop() {
    cancelAnimationFrame(raf);
    for (const [key] of tracks) actor.setMorph(key, 0);
  }
  function drive() {
    if (playback.ended()) return stop();
    const ms = (playback.context.currentTime - playback.startedAt) * 1000;
    const pose = speechPose(playback.cypher, ms);
    const weight = Math.max(pose.round, pose.wide, pose.open);
    if (weight > .02) framesDriving++;
    peakWeight = Math.max(peakWeight, weight);
    for (const [key, fn] of tracks) actor.setMorph(key, fn(pose));
    raf = requestAnimationFrame(drive);
  }
  drive();
  return {
    stop, cypher: playback.cypher,
    stats: () => ({framesDriving, peakWeight: +peakWeight.toFixed(3)}),
    honestLabel: 'Audio-derived cypher with estimated vowel shapes and procedural blinks',
  };
}
