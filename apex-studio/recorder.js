// recorder.js — live capture. Vaughn's law: "it says export, but it doesn't capture."
// Now it captures. MediaRecorder on the surface's real canvas + the studio audio bus,
// uploaded to the Library as a first-class artifact with honest provenance.

// the audio bus: everything the studio says can flow into recordings.
// speak() routes through this when it exists; browser speechSynthesis cannot be
// captured (OS-level audio, no API) — that limitation stays honestly documented.
import { analyzeSpeech, mono } from "./fraymus/src/speech.js";
let actx = null;
let busDest = null;
let keeperOsc = null;
export function audioBus() {
  if (!actx) {
    actx = new (window.AudioContext ?? window.webkitAudioContext)();
    busDest = actx.createMediaStreamDestination();
    // the keeper: a silent track is a dead track — an unfed MediaStreamDestination
    // produces no frames at all and stalls MediaRecorder entirely (measured: 1 chunk,
    // 0 bytes). this inaudible oscillator keeps the audio track flowing forever.
    keeperOsc = actx.createOscillator();
    const g = actx.createGain();
    g.gain.value = 0;
    keeperOsc.connect(g);
    g.connect(busDest);
    keeperOsc.start();
  }
  if (actx.state === "suspended") actx.resume().catch(() => {});
  return { actx, dest: busDest };
}

// the buffer path — the gestureless voice. the autoplay policy gates a context's
// INITIAL resume only; once the context runs (armed by the first real gesture),
// buffers play freely for the session. this is why the studio's voice moved here:
// media elements demand a gesture at play() time, and neural generation latency
// (measured 8-14s) outlives chrome's transient activation every single time.
let voiceAnalyser = null;
export function voiceTap() { return voiceAnalyser; }
export async function busPlay(arrayBuffer) {
  const { actx: ac, dest } = audioBus();
  if (ac.state === "suspended") await ac.resume().catch(() => {});
  if (ac.state !== "running") return { error: "audio context not running — the studio needs one real click first", state: ac.state };
  const buf = await ac.decodeAudioData(arrayBuffer.slice(0));
  if (!voiceAnalyser) {
    voiceAnalyser = ac.createAnalyser();
    voiceAnalyser.fftSize = 2048;
    voiceAnalyser.smoothingTimeConstant = 0.4;
    voiceAnalyser.connect(dest);
    voiceAnalyser.connect(ac.destination);
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.connect(voiceAnalyser);
  // Precompute before starting the clock. Long takes keep the original live analyser.
  const cypher = buf.duration >= .04 && buf.duration <= 60 ? analyzeSpeech(mono(buf), buf.sampleRate) : null;
  const startedAt = ac.currentTime;
  src.start();
  return {
    duration: buf.duration, cypher,
    source: src,
    analyser: voiceAnalyser,
    context: ac,
    startedAt,
    ended: () => ac.currentTime - startedAt >= buf.duration || src._done === true,
    onended(cb) { src.onended = () => { src._done = true; cb?.(); }; },
  };
}

// one element, one source — createMediaElementSource throws on a second call,
// so the chain is built once here and shared: source → analyser → bus + speakers.
// lipsync reads the same analyser — the mouth follows the signal the ears hear.
const taps = new WeakMap();
export function analyserFor(audioEl) { return taps.get(audioEl) ?? null; }

// connect an HTMLAudioElement into the bus — the voice lands in recordings
export function busConnect(audioEl) {
  try {
    const { actx: ac, dest } = audioBus();
    const src = ac.createMediaElementSource(audioEl);
    const analyser = ac.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.4;
    src.connect(analyser);
    analyser.connect(dest);
    analyser.connect(ac.destination); // still audible live
    taps.set(audioEl, { analyser, context: ac });
    return true;
  } catch { return false; }
}

function findCanvas() {
  // the active surface's own canvas first — never a hidden one
  const active = document.querySelector(".surface.active") ?? document.body;
  const direct = [...active.querySelectorAll("canvas")].filter(c => c.width > 100 && c.height > 100 && c.getClientRects().length);
  if (direct.length) return direct.sort((a, b) => b.width * b.height - a.width * a.height)[0];
  // Forge3D embedded: reach into the same-origin iframe
  const frame = active.querySelector("iframe");
  if (frame) {
    try {
      const inner = [...frame.contentDocument.querySelectorAll("canvas")].filter(c => c.width > 100 && c.height > 100);
      // visible first — a hidden canvas does not repaint, and its capture is a still life
      const vis = inner.filter(c => c.getClientRects().length);
      const pool = vis.length ? vis : inner;
      if (pool.length) return pool.sort((a, b) => b.width * b.height - a.width * a.height)[0];
    } catch {}
  }
  return null;
}

let unlocked = false;
export function armAudioUnlock() {
  if (unlocked) return;
  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    try {
      const { actx: ac } = audioBus();
      ac.resume().catch(() => {});
      // a real media-element play inside the gesture — this is what flips Chrome's autoplay policy
      const silence = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=");
      silence.volume = 0.01;
      silence.play().catch(() => {});
    } catch {}
    document.removeEventListener("pointerdown", unlock, true);
    document.removeEventListener("keydown", unlock, true);
  };
  document.addEventListener("pointerdown", unlock, true);
  document.addEventListener("keydown", unlock, true);
}

export function mountRecorder(COMPANION) {
  armAudioUnlock();
  let rec = null, chunks = [], startedAt = 0, surfaceName = null;

  window.apexRecordStart = () => {
    if (rec) return "already recording — say stop first";
    const canvas = findCanvas();
    if (!canvas) return "no visible canvas on this surface — nothing honest to capture";
    const stream = canvas.captureStream(30);
    // mix in the studio voice if the bus has been used (or will be)
    try {
      const { dest } = audioBus();
      for (const t of dest.stream.getAudioTracks()) stream.addTrack(t);
    } catch {}
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? "video/webm;codecs=vp9,opus"
      : MediaRecorder.isTypeSupported("video/webm") ? "video/webm" : "";
    if (!mime) return "this browser cannot record webm — honestly refused";
    chunks = [];
    rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6e6 });
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.start(250);
    startedAt = Date.now();
    surfaceName = document.querySelector(".nav button.active")?.textContent?.trim() ?? "unknown";
    return "recording — " + canvas.width + "x" + canvas.height + " at 30fps";
  };

  window.apexRecordStop = () => new Promise((resolve) => {
    if (!rec) return resolve("not recording");
    const dur = (Date.now() - startedAt) / 1000;
    rec.onstop = async () => {
      rec = null;
      const blob = new Blob(chunks, { type: "video/webm" });
      chunks = [];
      if (blob.size < 2000) return resolve("capture too small — honestly refused to archive noise");
      const buf = await blob.arrayBuffer();
      const b64 = btoa(new Uint8Array(buf).reduce((s, b) => s + String.fromCharCode(b), ""));
      try {
        const r = await fetch(COMPANION + "/api/media", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            kind: "recording", surface: "recorder", ext: "webm", dataBase64: b64,
            provenance: "live capture — " + surfaceName + " surface, " + dur.toFixed(1) + "s at 30fps, real pixels off the canvas",
          }),
        });
        const d = await r.json();
        if (!r.ok) return resolve("archive failed: " + (d.error ?? r.status));
        resolve("captured " + dur.toFixed(1) + "s — artifact " + d.id + " in the Library");
      } catch (e) { resolve("archive failed: " + e.message); }
    };
    rec.stop();
  });

  return { active: () => !!rec };
}
