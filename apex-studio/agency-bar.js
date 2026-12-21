// agency-bar.js — the command surface. Not a page: a fixed presence at the
// bottom of the studio, because agency is everywhere. You direct; it executes;
// every execution leaves an honest receipt.
import { createAgency } from "/agency-client.js";

export function mountAgencyBar({ state, show, COMPANION }) {
  const css = document.createElement("style");
  css.textContent = [
    "#agency-bar{position:fixed;left:0;right:0;bottom:0;z-index:400;background:#0d0f14ee;backdrop-filter:blur(8px);border-top:1px solid #2a2f3a;padding:8px 14px;font-family:inherit}",
    "#agency-bar .ag-row{display:flex;gap:8px;align-items:center;max-width:1100px;margin:0 auto}",
    "#agency-bar input{flex:1;background:#161a22;border:1px solid #2a2f3a;color:#dfe4ee;border-radius:8px;padding:9px 12px;font-size:14px;outline:none}",
    "#agency-bar input:focus{border-color:#5b8def}",
    "#agency-bar .ag-go{background:#5b8def;border:none;color:#fff;border-radius:8px;padding:9px 16px;cursor:pointer;font-size:13px;white-space:nowrap}",
    "#agency-bar .ag-go:disabled{opacity:.4;cursor:default}",
    "#agency-bar .ag-receipts{max-width:1100px;margin:0 auto 6px;display:flex;flex-wrap:wrap;gap:6px}",
    "#agency-bar .ag-rcpt{font-size:11.5px;padding:3px 9px;border-radius:10px;background:#1c2230;color:#9fb2d8;border:1px solid #2a3345}",
    "#agency-bar .ag-rcpt.err{background:#2a1a1a;color:#d89f9f;border-color:#453030}",
    "#agency-bar .ag-glyph{color:#5b8def;font-size:15px}",
    "#agency-bar .ag-hint{font-size:11px;color:#5a6478;white-space:nowrap}",
    "body{padding-bottom:64px}",
  ].join(String.fromCharCode(10));
  document.head.append(css);

  // the voice of the agency, in order of truth: your clone (VoiceStudio) →
  // your ElevenLabs key → free natural neural (edge) → browser as the honest last resort
  async function speak(text, voice) {
    if (state.companion) {
      const local = { url: "/cypher/speech", body: { text }, mime: "audio/wav", system: true };
      // "system" is explicit local-only speech. Never send this line to another provider.
      const chain = voice === "system" ? [local] : [
        { url: "/api/generate/speech", body: { input: text, voice: voice ?? "vaughn-voice-1" }, mime: "audio/wav" },
        { url: "/api/generate/elevenlabs", body: { input: text }, mime: "audio/mpeg" },
        { url: "/api/generate/edge", body: { input: text }, mime: "audio/mpeg" }, local,
      ];
      for (const step of chain) {
        try {
          const r = await fetch(COMPANION + step.url, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(step.body),
            signal: AbortSignal.timeout(30000),
          });
          if (r.ok) {
            const d = step.system ? { engine: "system" } : await r.json();
            // the buffer voice: media elements die on gesture expiry (measured),
            // so speech decodes onto the running bus context and plays as a buffer.
            const rec = await import("/recorder.js").catch(() => null);
            if (!rec) continue;
            const bytes = step.system ? await r.arrayBuffer() : Uint8Array.from(atob(d.dataBase64), c => c.charCodeAt(0)).buffer;
            const playback = await rec.busPlay(bytes);
            if (playback.error) {
              // the honest report: voice generated but cannot sound without one real click
              return (d.engine ?? "clone") + " — generated but silent: " + playback.error;
            }
            speak.lastPlayback = playback;
            speak.lastCtl?.stop();
            if (speak.voiceURL) URL.revokeObjectURL(speak.voiceURL);
            const link = document.getElementById("cypher-studio");
            if (link) {
              link.textContent = playback.cypher ? "Animate last line ↗" : "Voice cypher ↗";
              link.href = COMPANION + "/cypher/";
              if (playback.cypher) {
                speak.voiceURL = URL.createObjectURL(new Blob([bytes], { type: step.mime }));
                link.href += "#speech=" + encodeURIComponent(speak.voiceURL);
              }
            }
            // the mouth of the stage: if a rigged actor is present, speech moves it.
            // waveform-driven — synchronized by construction, shapes honestly heuristic.
            const actor = state.lab?.actors?.find(a => a.getMorphs?.().some(m => m.startsWith("viseme_") || m === "open" || m === "jawOpen"));
            if (actor) {
              import("/lipsync.js").then(m => {
                const ctl = m.attachLipsync(playback, actor);
                if (ctl) { speak.lipsynced = (speak.lipsynced ?? 0) + 1; speak.lastCtl = ctl; speak.lastPlayback = playback; }
              }).catch(() => {});
            }
            return d.engine ?? "clone";
          }
        } catch {}
      }
    }
    if (voice === "system") return "local voice unavailable";
    const u = new SpeechSynthesisUtterance(text);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return "browser-robotic";
  }

  const agency = createAgency({ state, show, speak, companion: COMPANION });

  const receipts = document.createElement("div");
  receipts.className = "ag-receipts";
  const input = document.createElement("input");
  input.placeholder = "direct the studio — cut scene 2 · record the stage · make the npc walk · read the script";
  const go = document.createElement("button");
  go.className = "ag-go";
  go.textContent = "direct";
  const bar = document.createElement("div");
  bar.id = "agency-bar";
  const row = document.createElement("div");
  row.className = "ag-row";
  const glyph = document.createElement("span");
  glyph.className = "ag-glyph";
  glyph.textContent = "⚡";
  row.append(glyph, input, go);
  bar.append(receipts, row);
  document.body.append(bar);

  function receipt(op, text, err) {
    const r = document.createElement("span");
    r.className = "ag-rcpt" + (err ? " err" : "");
    r.textContent = op + " — " + text;
    receipts.append(r);
    while (receipts.children.length > 8) receipts.firstChild.remove();
  }

  const queue = [];
  let busy = false;
  async function pump() {
    if (busy || !queue.length) return;
    busy = true; go.style.opacity = "0.55";
    const text = queue.shift();
    receipt("you", text);
    try {
      const r = await fetch(COMPANION + "/api/agency/command", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const d = await r.json();
      if (d.error) { receipt("agency", d.error, true); }
      else if (!d.ops?.length) { receipt("agency", "nothing in the registry matches that — try rephrasing", true); }
      else {
        const SLOW = { plan_production: "the neural planner is thinking — this takes real seconds on this GPU", voice_scene: "voicing lines — each one is generated for real", assemble_cut: "the cut is being rendered — ffmpeg works in real time" };
        for (const o of d.ops) if (SLOW[o.op]) receipt(o.op, SLOW[o.op] + "…");
        const out = await agency.execute(d.ops);
        for (const o of out) receipt(o.op, o.receipt);
      }
    } catch (e) {
      receipt("agency", "companion unreachable: " + e.message, true);
    }
    busy = false; go.style.opacity = "";
    input.focus();
    pump();
  }
  function direct() {
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    queue.push(text);
    if (queue.length > 1) receipt("queue", "holding " + queue.length + " directions — they execute in order");
    pump();
  }
  go.onclick = direct;
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") direct(); });
  return { speak, agency };
}
