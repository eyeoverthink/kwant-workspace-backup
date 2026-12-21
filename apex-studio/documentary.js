// documentary.js — the autonomous camera crew.
// Adopted from Vaughn's EyeOverThink vision: "a documentary crew captured the entire process."
// The crew has its own lens — a private mirror renderer independent of what the user watches —
// notices real transitions in the living world, films them within an honest attention budget,
// and keeps a journal that confesses what it saw, what it filmed, and what it refused.
// It never invents events; the journal's refusals are first-class because an autonomous
// system that hides its inaction is theater.

import { mountWorld } from "/world-view.js";

const ATTENTION = {
  maxPerHour: 6,          // the lens does not film everything — it chooses
  cooldownMs: 8 * 60e3,   // per event-kind cooldown
  defaultSeconds: 40,     // a moment, not a surveillance feed
  constructionSeconds: 65,
};

// ——— event detection: pure reduction over successive truths ———
// returns events with kind/label/seconds and, where known, the place to aim the lens.
export function detectEvents(prev, next) {
  const events = [];
  if (!prev || !next) return events;

  // world-time boundaries — minecraft days are 20 real minutes; the crossings are real events
  if (prev.time != null && next.time != null) {
    const marks = [
      [0, "dawn breaks over the world"], [6000, "midday"], [12000, "dusk falls"], [18000, "midnight"],
    ];
    for (const [mark, label] of marks) {
      const a = prev.time % 24000, b = next.time % 24000;
      // circular crossing: prev behind the mark, next at or past it (with wraparound)
      const crossed = a <= b ? (a < mark && b >= mark) : (a < mark || b >= mark);
      if (crossed && Math.abs(((b - a) + 24000) % 24000) < 3000) {
        events.push({ kind: "time-" + mark, label, seconds: ATTENTION.defaultSeconds });
      }
    }
  }

  // citizen arrivals and departures — the world gaining or losing a soul
  const pn = new Set(prev.names ?? []), nn = new Set(next.names ?? []);
  for (const n of nn) if (!pn.has(n)) events.push({ kind: "arrival", label: n + " enters the world", seconds: 30 });
  for (const n of pn) if (!nn.has(n)) events.push({ kind: "departure", label: n + " leaves the world", seconds: 20 });

  return events;
}

export function detectCivEvents(prev, next) {
  const events = [];
  if (!prev?.present || !next?.present) return events;
  if (next.day > prev.day) events.push({ kind: "new-day", label: "day " + next.day + " begins in the city", seconds: ATTENTION.defaultSeconds });
  const ps = prev.district?.structures ?? 0, ns = next.district?.structures ?? 0;
  if (ns > ps) events.push({ kind: "construction", label: "construction completed — the city grows (" + ps + "→" + ns + ")", seconds: ATTENTION.constructionSeconds });
  const prevProps = new Map((prev.district?.proposals ?? []).map(p => [p.id, p.status]));
  for (const p of next.district?.proposals ?? []) {
    const was = prevProps.get(p.id);
    if (was && was !== "built" && p.status === "built") {
      events.push({ kind: "construction", label: p.id + " finished — proposal becomes structure", seconds: ATTENTION.constructionSeconds });
    }
  }
  return events;
}

// ——— the crew itself ———
export function mountDocumentary(host, { companion, onJournal }) {
  const state = {
    enabled: localStorage.getItem("apex.documentary") === "on",
    recording: false,
    journal: JSON.parse(localStorage.getItem("apex.documentary.journal") ?? "[]"),
    prevWorld: null, prevCiv: null,
    filmedAt: [], kindCooldown: {},
    lens: null, error: null,
  };

  function writeJournal(entry) {
    entry.at = new Date().toISOString();
    state.journal.unshift(entry);
    state.journal.length = Math.min(40, state.journal.length);
    localStorage.setItem("apex.documentary.journal", JSON.stringify(state.journal));
    onJournal?.(state.journal);
  }

  // the crew's own lens — mounted in whatever host the surface gives it.
  // independent of the user's view: the crew can watch the world while the user directs the stage.
  async function ensureLens() {
    if (state.lens) return state.lens;
    try {
      const lensHost = document.createElement("div");
      lensHost.style.cssText = "width:960px;height:540px";
      host.append(lensHost);
      state.lens = mountWorld(lensHost, {
        fetchState: async () => {
          try { const r = await fetch(companion + "/api/world/state"); return await r.json(); } catch { return { online: false, reason: "companion error" }; }
        },
        fetchCivilization: null, // the lens is pure picture — no desk in frame
      });
      // the crew's own clock — measured truth: requestAnimationFrame stops entirely in hidden
      // tabs (rafPerSec 0 measured), and the crew's whole purpose is filming when nobody
      // watches. a lens that only renders when observed is worthless. 15fps manual drives
      // are cheap; the capture reads canvas paints, not the compositor.
      if (!state.drive) {
        state.drive = setInterval(() => {
          try {
            if (state.lens?.renderer && state.lens?.scene && state.lens?.camera) {
              state.lens.placeCamera?.();
              state.lens.renderer.render(state.lens.scene, state.lens.camera);
            }
          } catch { /* a dead frame is honest; a crashed driver is not */ }
        }, 66);
      }
      return state.lens;
    } catch (e) {
      state.error = "lens failed: " + e.message;
      return null;
    }
  }

  let rec = null, chunks = [];
  function startCapture(seconds, event) {
    const canvas = state.lens?.renderer?.domElement;
    if (!canvas || !canvas.width) return { ok: false, reason: "lens not rendering yet" };
    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    chunks = [];
    rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5e6 });
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.start(250);
    state.recording = true;
    setTimeout(() => stopCapture(event), seconds * 1000);
    return { ok: true };
  }

  function stopCapture(event) {
    if (!rec) return;
    rec.onstop = async () => {
      rec = null;
      state.recording = false;
      const blob = new Blob(chunks, { type: "video/webm" });
      chunks = [];
      if (blob.size < 2000) {
        writeJournal({ event: event.label, action: "refused", reason: "capture too small — the lens saw nothing real" });
        return;
      }
      const buf = await blob.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = "";
      for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
      try {
        const r = await fetch(companion + "/api/media", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            kind: "documentary", surface: "world-crew", ext: "webm", dataBase64: btoa(bin),
            event: event.label,
            provenance: "documentary crew — " + event.label + " · " + event.seconds + "s autonomous capture of the real world mirror",
          }),
        });
        const d = await r.json();
        if (r.ok && d.id) {
          writeJournal({ event: event.label, action: "filmed", artifact: d.id, seconds: event.seconds });
        } else {
          writeJournal({ event: event.label, action: "refused", reason: "archive failed: " + (d.error ?? r.status) });
        }
      } catch (e) {
        writeJournal({ event: event.label, action: "refused", reason: "archive unreachable: " + e.message });
      }
    };
    rec.stop();
  }

  // the attention budget, honestly enforced: an autonomous crew that films everything
  // is surveillance; a crew that chooses is a documentary. refusals are journaled.
  function mayFilm(event) {
    const now = Date.now();
    state.filmedAt = state.filmedAt.filter(t => now - t < 3600e3);
    if (state.filmedAt.length >= ATTENTION.maxPerHour) return { ok: false, reason: "hour budget spent (" + ATTENTION.maxPerHour + " films) — the crew chooses" };
    if (state.recording) return { ok: false, reason: "already filming another moment" };
    const last = state.kindCooldown[event.kind] ?? 0;
    if (now - last < ATTENTION.cooldownMs) return { ok: false, reason: event.kind + " filmed recently — the same moment twice is not news" };
    return { ok: true };
  }

  async function onEvent(event) {
    const permit = mayFilm(event);
    if (!permit.ok) {
      writeJournal({ event: event.label, action: "noticed-not-filmed", reason: permit.reason });
      return;
    }
    const lens = await ensureLens();
    if (!lens) { writeJournal({ event: event.label, action: "noticed-not-filmed", reason: state.error ?? "lens unavailable" }); return; }
    // aim the lens where the event is, when the place is known
    if (event.at && lens.rig) {
      lens.rig.pin = { x: event.at.x, z: event.at.z };
      lens.rig.dist = 30;
    }
    const start = startCapture(event.seconds, event);
    if (!start.ok) {
      writeJournal({ event: event.label, action: "noticed-not-filmed", reason: start.reason });
      return;
    }
    state.filmedAt.push(Date.now());
    state.kindCooldown[event.kind] = Date.now();
    writeJournal({ event: event.label, action: "filming", seconds: event.seconds });
    // release the pin after the shot — the lens returns to following the citizens
    setTimeout(() => { if (lens.rig) lens.rig.pin = null; }, (event.seconds + 2) * 1000);
  }

  async function poll() {
    if (!state.enabled) return;
    try {
      const [wRes, cRes] = await Promise.all([
        fetch(companion + "/api/world/state").then(r => r.json()).catch(() => null),
        fetch(companion + "/api/civilization").then(r => r.json()).catch(() => null),
      ]);
      if (wRes?.online) {
        for (const ev of detectEvents(state.prevWorld, wRes)) await onEvent(ev);
        state.prevWorld = { time: wRes.time, names: wRes.names ?? [] };
      }
      if (cRes?.present) {
        for (const ev of detectCivEvents(state.prevCiv, cRes)) {
          // construction events carry a place when the district knows it — aim the lens
          await onEvent(ev);
        }
        state.prevCiv = cRes;
      }
    } catch { /* a poll failure is a quiet frame, not a fabricated event */ }
  }

  const iv = setInterval(poll, 4000);

  return {
    state,
    journal: () => state.journal,
    ensureLens,
    enable(on) {
      state.enabled = !!on;
      localStorage.setItem("apex.documentary", on ? "on" : "off");
      if (on) { ensureLens(); poll(); }
    },
    // test hook — a synthetic event through the real pipeline. honestly labeled when journaled.
    testFire(label) { onEvent({ kind: "test", label: label ?? "test moment — synthetic, honestly labeled", seconds: 12 }); },
    stop() { clearInterval(iv); clearInterval(state.drive); state.lens?.stop?.(); },
  };
}
