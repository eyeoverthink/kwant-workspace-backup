// lipsync.js — waveform-driven speech shapes. The honest architecture:
// the mouth follows the very signal the ears hear, so synchronization is
// perfect by construction. The SHAPES are heuristic — spectral features
// mapped onto the Oculus viseme families — and this module says so plainly.
// It is not phoneme recognition and never claims to be.
//
// engine-agnostic by design: whatever voice engine produced the audio —
// clone, elevenlabs, edge — the waveform is the waveform.


// viseme families, honestly grouped by what the spectrum can actually tell apart:
//   fricatives (s/f/sh noise) — high-frequency energy dominance
//   round vowels (o/u) — low-frequency body dominance, high amplitude
//   open vowels (ah) — mid dominance, high amplitude
//   wide vowels (ee/eh) — upper-mid dominance
//   closures/nasals (m/n/t/d) — low amplitude periodic remnants
// the fourteen-shape Oculus set collapses into these five audible families;
// pretending finer resolution would be a lie the spectrum cannot support.
import { attachCypher } from "./fraymus/rig.js";
const FAMILIES = {
  fricative: ["viseme_SS", "viseme_FF"],
  round: ["viseme_O", "viseme_U"],
  open: ["viseme_aa"],
  wide: ["viseme_E", "viseme_I"],
  closure: ["viseme_nn", "viseme_DD"],
};
const ALL_VISEMES = [...new Set(Object.values(FAMILIES).flat())];

function classify(amp, lowR, midR, highR) {
  // amp: 0..1 rms. lowR/midR/highR: band energy ratios summing ~1.
  if (amp < 0.012) return { family: null, weight: 0 };
  const openness = Math.min(1, amp * 5.5);
  if (highR > 0.42 && amp < 0.09) return { family: "fricative", weight: Math.min(1, openness * 1.2) };
  if (lowR > 0.62) return { family: "round", weight: openness };
  if (midR > 0.38 && highR < 0.3) return { family: "open", weight: openness };
  if (midR > 0.3) return { family: "wide", weight: openness * 0.9 };
  if (amp < 0.03) return { family: "closure", weight: 0.5 };
  return { family: "open", weight: openness * 0.8 };
}

export function attachLipsync(playback, actor, opts = {}) {
  // playback: the busPlay handle — {analyser, context, duration, ended}.
  // (the element-era signature died with the gesture-expiry bug; buffers are the voice now.)
  if (playback?.cypher) {
    const controller = attachCypher(playback, actor);
    if (controller) return controller;
  }
  const tap = playback?.analyser ? playback : null;
  if (!tap) return null;
  const morphs = actor.getMorphs();
  const available = ALL_VISEMES.filter(v => morphs.includes(v));
  if (!available.length) return null;
  const canBlink = morphs.includes("Blink");

  const ctx = tap.context;
  const analyser = tap.analyser;
  const td = new Uint8Array(analyser.fftSize);
  const fd = new Uint8Array(analyser.frequencyBinCount);
  const binHz = ctx.sampleRate / analyser.fftSize;
  const bin = (hz) => Math.max(1, Math.round(hz / binHz));
  // bands: vowel body 200-900, mids 900-2600, fricative noise 3400+
  const LOW = [bin(200), bin(900)], MID = [bin(900), bin(2600)], HIGH = [bin(3400), bin(8000)];

  // current influence state per shape — attack fast, release slower, like a real mouth
  const state = {};
  for (const v of available) state[v] = 0;
  let blinkT = 2.5 + Math.random() * 2;
  let blinkPhase = 0;
  let running = true;
  let last = performance.now();
  let framesDriving = 0;
  let peakWeight = 0;
  let started = false; // the attach lands before play() — paused-at-birth is not death.
  // scar tissue: the first version read paused-at-attach as speech-over and never drove once.

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!playback.ended()) started = true;
    if (started && playback.ended()) {
      // speech over — release everything to rest and stop driving
      let maxI = 0;
      for (const v of available) {
        state[v] = Math.max(0, state[v] - dt * 8);
        actor.setMorph(v, state[v]);
        maxI = Math.max(maxI, state[v]);
      }
      if (canBlink) actor.setMorph("Blink", 0);
      if (maxI <= 0.001) { running = false; return; }
      requestAnimationFrame(frame);
      return;
    }
    if (!started) { requestAnimationFrame(frame); return; }
    analyser.getByteTimeDomainData(td);
    analyser.getByteFrequencyData(fd);
    let sum = 0;
    for (let i = 0; i < td.length; i += 4) { const d = (td[i] - 128) / 128; sum += d * d; }
    const amp = Math.sqrt(sum / (td.length / 4));
    const bandE = ([a, b]) => { let e = 0; for (let i = a; i < Math.min(b, fd.length); i++) e += fd[i] / 255; return e; };
    const le = bandE(LOW), me = bandE(MID), he = bandE(HIGH);
    const tot = le + me + he + 1e-6;
    const { family, weight } = classify(amp, le / tot, me / tot, he / tot);
    if (weight > peakWeight) peakWeight = weight;

    const targets = {};
    for (const v of available) targets[v] = 0;
    if (family) for (const v of FAMILIES[family]) if (v in targets) targets[v] = weight;

    for (const v of available) {
      const t = targets[v];
      const cur = state[v];
      // attack ~50ms, release ~140ms — lips are faster closing on plosives than opening
      const rate = t > cur ? dt / 0.05 : dt / 0.14;
      state[v] = cur + (t - cur) * Math.min(1, rate);
      actor.setMorph(v, state[v]);
      if (state[v] > 0.02) framesDriving++;
    }

    if (canBlink) {
      blinkT -= dt;
      if (blinkT <= 0 && blinkPhase === 0) { blinkPhase = 0.12; blinkT = 2 + Math.random() * 3; }
      if (blinkPhase > 0) {
        blinkPhase -= dt;
        actor.setMorph("Blink", blinkPhase > 0.06 ? 1 : Math.max(0, blinkPhase / 0.06));
        if (blinkPhase <= 0) { actor.setMorph("Blink", 0); blinkPhase = 0; }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return {
    stop() { running = false; for (const v of available) actor.setMorph(v, 0); if (canBlink) actor.setMorph("Blink", 0); },
    stats() { return { framesDriving, peakWeight: +peakWeight.toFixed(3) }; },
    honestLabel: "waveform-driven speech shapes — synchronized by construction, shapes heuristic",
  };
}
