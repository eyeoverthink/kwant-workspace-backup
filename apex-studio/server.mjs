#!/usr/bin/env node
// Apex Studio companion server. Zero dependencies, Node 24+.
// Unlocking persistence, provider proxying, orchestration and the
// approval queue. The studio works without it in degraded, honestly
// labeled modes; nothing here ever auto-approves anything.
import { serveStudio } from "./fraymus/tools/service.mjs";
import { createServer } from "node:http";
import { renderGlbToPng } from "./glb-render.mjs";
import { rconConnect, worldState } from "./rcon.mjs";
import { extractHeightfield } from "./terrain.mjs";
import { REGISTRY, registryPrompt, validateOps, interpretLocally } from "./agency.mjs";
import { planProduction, mixAudio, assembleCut, generateSubtitles, burnSubtitles, stillSceneVideo } from "./production.mjs";
import { appendHistory, addCanon, loadCast, saveCast, upsertMember, expandPrompt, plannerCastBlock, verdictsBlock, normalizeTag } from "./cast.mjs";
import { loadStyles, saveStyles, validateTemplate, compileStyle, extractionPrompt, visionPrompt, parseExtraction } from "./styles.mjs";
import { critiqueVideo } from "./critique.mjs";
import { recapArtifact, posterFromRecap, seasonRecap } from "./recap.mjs";
import { validateCue } from "./cue.mjs";
import { composeShot } from "./shots.mjs";
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, extname, normalize } from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const DATA = join(ROOT, ".apex-data");
const PORT = Number(process.env.APEX_PORT ?? 5179);
mkdirSync(join(DATA, "projects"), { recursive: true });
mkdirSync(join(DATA, "media"), { recursive: true });

const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".wav": "audio/wav", ".glb": "model/gltf-binary" };

// ---- approval queue: fail-closed, human-only, never auto-approved ----
const approvals = new Map(); // id -> {id, at, kind, summary, payload, state}
function approvalRequest(kind, summary, payload) {
  const id = "appr-" + randomUUID().slice(0, 8);
  approvals.set(id, { id, at: Date.now(), kind, summary, payload, state: "pending" });
  return approvals.get(id);
}
function approvalAnswer(id, decision) {
  const a = approvals.get(id);
  if (!a) throw Error("Unknown approval " + id);
  if (a.state !== "pending") throw Error("Approval already decided; decisions are immutable.");
  if (!["allow-once", "deny"].includes(decision)) throw Error("Decision must be allow-once or deny. There is no always-allow.");
  a.state = decision;
  a.decidedAt = Date.now();
  return a;
}

// ---- providers: honest detection, no pretending ----
async function probe(url, timeoutMs = 1500) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    const r = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    return r.ok;
  } catch { return false; }
}
async function capabilities() {
  const comfy = process.env.APEX_COMFYUI ?? "http://127.0.0.1:8188";
  const ollama = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
  const vs = process.env.APEX_VOICESTUDIO ?? "http://127.0.0.1:3900";
  const [comfyOk, ollamaOk, vsOk] = await Promise.all([probe(comfy + "/system_stats"), probe(ollama + "/api/tags"), probe(vs + "/health")]);
  let vsVoices = [];
  if (vsOk) {
    try {
      const vr = await fetch(vs + "/v1/voices", { headers: { authorization: "Bearer local" } });
      if (vr.ok) { const vd = await vr.json(); vsVoices = (vd.voices ?? vd.data ?? []).map((v) => v.id ?? v.voice ?? v.name ?? v).filter(Boolean); }
    } catch { /* voice list shape varies */ }
  }
  let ollamaModels = [];
  if (ollamaOk) {
    try {
      const tags = await (await fetch(ollama + "/api/tags")).json();
      ollamaModels = (tags.models ?? []).map((m) => m.name);
    } catch { /* probe said reachable; tag read failure is honest empty list */ }
  }
  return {
    companion: true,
    providers: {
      comfyui: { url: comfy, reachable: comfyOk, role: "image/video generation" },
      ollama: { url: ollama, reachable: ollamaOk, role: "local chat/pitch models", models: ollamaModels, defaultModel: ollamaModels[0] ?? null },
      voicestudio: { url: vs, reachable: vsOk, role: "voice cloning/synthesis — vaughn-voice profiles", voices: vsVoices },
    },
    persistence: true,
    approvals: [...approvals.values()].filter((a) => a.state === "pending").length,
    honesty: "Capabilities are measured, not assumed. Unreachable providers are labeled unavailable.",
  };
}

const json = (res, code, obj) => {
  res.writeHead(code, { "content-type": "application/json", "access-control-allow-origin": "*" });
  res.end(JSON.stringify(obj));
};
const body = (req) =>
  new Promise((ok, no) => {
    let data = "";
    req.on("data", (c) => (data += c.length < 5e6 ? c : ""));
    req.on("end", () => { try { ok(JSON.parse(data || "{}")); } catch (e) { no(e); } });
    req.on("error", no);
  });

// ---- avatar operational truth: what the studio is actually doing right now ----
// Instrumented at the HTTP boundary, never inside route logic: a request open on a
// heavy path IS work in flight — that is not a simulation, it is the truth of the socket.
// The expression contract mirrors the soul-stack schema (FRAYMUS-Works/avatar/expressions.mjs):
// surfaces render operational state, never performed emotion.
const opsInFlight = { generating: 0, critiquing: 0, documenting: 0, planning: 0 };
const HEAVY_OPS = [
  ["/api/generate/image", "generating"],
  ["/api/generate/speech", "generating"],
  ["/api/production/assemble", "generating"],
  ["/api/production/still-scene", "generating"],
  ["/api/critique", "critiquing"],
  ["/api/documentary/recap", "documenting"],
  ["/api/documentary/poster", "documenting"],
  ["/api/documentary/season", "documenting"],
  ["/api/production/plan", "planning"],
];
const SOUL_DIR = process.env.AVATAR_SOUL_DIR ?? "V:\\FRAYMUS-Works\\avatar\\pi-overthink";

function readSoulExpression() {
  // read-only integration seam: the parallel driver's state file. Never written here.
  try {
    const file = join(SOUL_DIR, "expression-state.json");
    if (!existsSync(file)) return null;
    const state = JSON.parse(readFileSync(file, "utf8"));
    const age = Date.now() - new Date(state.ts ?? 0).getTime();
    if (!state.name || age > 45000) return null; // stale means the driver is not live — derive instead
    return { ...state, ageMs: age };
  } catch { return null; }
}

function deriveAvatarState() {
  // fallback when no soul driver is live: the studio's own operational truth.
  const inFlight = Object.entries(opsInFlight).filter(([, n]) => n > 0).map(([k]) => k);
  let name = "idle", meaning = "the studio is quiet — present, watching";
  if (inFlight.includes("critiquing")) { name = "verifying"; meaning = "the critic is measuring frames against claims"; }
  else if (inFlight.includes("generating")) { name = "thinking"; meaning = "pixels are cooking — honest latency, not theater"; }
  else if (inFlight.includes("documenting")) { name = "observing"; meaning = "the documentary crew is witnessing the world"; }
  else if (inFlight.includes("planning")) { name = "thinking"; meaning = "the planner is composing scenes from canon and career"; }
  else {
    // recent completion: a media artifact younger than 90s means work just landed
    try {
      const mediaDir = join(DATA, "media");
      const freshest = readdirSync(mediaDir).filter((f) => f.endsWith(".json"))
        .map((f) => { try { return JSON.parse(readFileSync(join(mediaDir, f), "utf8")).at ?? 0; } catch { return 0; } })
        .sort((a, b) => b - a)[0] ?? 0;
      if (Date.now() - freshest < 90000) { name = "satisfied"; meaning = "work just landed — satisfaction is earned, not performed"; }
    } catch { /* no media yet — idle is honest */ }
  }
  return { name, meaning, inFlight, ts: new Date().toISOString() };
}

export function avatarState() {
  const soul = readSoulExpression();
  if (soul) return { source: "soul-driver", expression: soul.name, meaning: soul.meaning ?? "", operationalState: soul.operationalState ?? {}, ts: soul.ts, ageMs: soul.ageMs };
  const derived = deriveAvatarState();
  return { source: "studio-derived", expression: derived.name, meaning: derived.meaning, operationalState: { inFlight: derived.inFlight }, ts: derived.ts };
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const path = url.pathname;
  if (path.startsWith("/cypher/")) {
    return serveStudio(req, res, join(ROOT, "fraymus", "Fraymus Character Studio.html"), PORT, "/cypher");
  }
  // operational-truth instrumentation: an open request on a heavy path is work in flight
  const heavy = HEAVY_OPS.find(([p]) => path === p);
  if (heavy && req.method === "POST") {
    opsInFlight[heavy[1]]++;
    res.on("close", () => { opsInFlight[heavy[1]] = Math.max(0, opsInFlight[heavy[1]] - 1); });
  }
  try {
    if (path === "/api/capabilities") return json(res, 200, await capabilities());
    if (path === "/api/avatar/state") return json(res, 200, avatarState());

    // ---- projects ----
    if (path === "/api/projects" && req.method === "GET") {
      return json(res, 200, readdirSync(join(DATA, "projects")).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, "")));
    }
    if (path.startsWith("/api/projects/") ) {
      const name = decodeURIComponent(path.split("/").pop()).replace(/[^a-z0-9_-]/gi, "");
      const file = join(DATA, "projects", name + ".json");
      if (req.method === "GET") return existsSync(file) ? json(res, 200, JSON.parse(readFileSync(file, "utf8"))) : json(res, 404, { error: "no such project" });
      if (req.method === "PUT") {
        const doc = await body(req);
        writeFileSync(file, JSON.stringify({ ...doc, savedAt: Date.now() }));
        return json(res, 200, { saved: name });
      }
    }

    // ---- approvals ----
    if (path === "/api/approvals" && req.method === "GET") return json(res, 200, [...approvals.values()]);
    if (path === "/api/approvals" && req.method === "POST") {
      const b = await body(req);
      if (!b.kind || !b.summary) return json(res, 400, { error: "kind and summary required" });
      return json(res, 200, approvalRequest(b.kind, b.summary, b.payload ?? null));
    }
    if (path.startsWith("/api/approvals/") && req.method === "POST") {
      const id = path.split("/").pop();
      const b = await body(req);
      return json(res, 200, approvalAnswer(id, b.decision));
    }

    // ---- provider proxy (CORS bridge; loopback targets only) ----
    if (path.startsWith("/api/provider/") && req.method === "POST") {
      const b = await body(req);
      const base = b.provider === "comfyui" ? (process.env.APEX_COMFYUI ?? "http://127.0.0.1:8188") : b.provider === "ollama" ? (process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434") : null;
      if (!base) return json(res, 400, { error: "unknown provider" });
      if (!/^\/[a-z0-9/_-]*$/i.test(b.path ?? "")) return json(res, 400, { error: "invalid provider path" });
      const r = await fetch(base + b.path, { method: b.method ?? "POST", headers: { "content-type": "application/json" }, body: b.payload ? JSON.stringify(b.payload) : undefined });
      const text = await r.text();
      res.writeHead(r.status, { "content-type": r.headers.get("content-type") ?? "application/json" });
      return res.end(text);
    }

    // ---- OpenAI-compatible bridge: embedded Forge3D "Ultimate" brain, host chat ----
    // Ollama exposes /v1 natively; the studio proxies it so embedded apps find intelligence on-origin.
    if (path.startsWith("/v1/")) {
      const ollamaBase = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
      try {
        const bodyBuf = req.method === "POST" || req.method === "PUT" ? Buffer.from(JSON.stringify(await body(req))) : null;
        const up = await fetch(ollamaBase + path + (url.search ?? ""), {
          method: req.method,
          headers: { "content-type": "application/json" },
          body: bodyBuf,
        });
        const data = Buffer.from(await up.arrayBuffer());
        res.writeHead(up.status, { "content-type": up.headers.get("content-type") ?? "application/json" });
        return res.end(data);
      } catch (e) {
        return json(res, 502, { error: "ollama bridge unreachable: " + e.message });
      }
    }

    // ---- media library: every artifact the studio makes, persisted ----
    if (path === "/api/media" && req.method === "GET") {
      // exact meta names only — report bodies (art-x.recap.json, art-x.critique.json)
      // are evidence-in-detail, not library entries; the meta links to them.
      const files = existsSync(join(DATA, "media")) ? readdirSync(join(DATA, "media")).filter((f) => /^art-[a-z0-9]+\.json$/.test(f)) : [];
      const items = files.map((f) => JSON.parse(readFileSync(join(DATA, "media", f), "utf8"))).sort((a, b) => b.at - a.at);
      return json(res, 200, items);
    }
    if (path.startsWith("/api/media/") && req.method === "GET") {
      const id = path.split("/").pop().replace(/[^a-z0-9-]/gi, "");
      const metaFile = join(DATA, "media", id + ".json");
      if (!existsSync(metaFile)) return json(res, 404, { error: "no such artifact" });
      const meta = JSON.parse(readFileSync(metaFile, "utf8"));
      const binFile = join(DATA, "media", id + "." + meta.ext);
      if (!existsSync(binFile)) return json(res, 404, { error: "artifact bytes missing" });
      const mime = { wav: "audio/wav", png: "image/png", svg: "image/svg+xml", json: "application/json", mp4: "video/mp4", webm: "video/webm", glb: "model/gltf-binary" }[meta.ext] ?? "application/octet-stream";
      res.writeHead(200, { "content-type": mime, "content-disposition": `inline; filename="${id}.${meta.ext}"` });
      return res.end(readFileSync(binFile));
    }
    if (path === "/api/media" && req.method === "POST") {
      // body: {kind, surface, ext, prompt?, seed?, dataBase64}
      const b = await body(req);
      if (!b.ext || !b.dataBase64 || !b.surface) return json(res, 400, { error: "ext, surface, dataBase64 required" });
      if (!/^[a-z0-9]{2,4}$/.test(b.ext)) return json(res, 400, { error: "bad ext" });
      const id = "art-" + randomUUID().slice(0, 8);
      const bytes = Buffer.from(b.dataBase64, "base64");
      if (bytes.length > 64e6) return json(res, 413, { error: "artifact too large" });
      writeFileSync(join(DATA, "media", id + "." + b.ext), bytes);
      const meta = { id, at: Date.now(), kind: b.kind ?? "artifact", surface: b.surface, ext: b.ext, prompt: b.prompt ?? null, seed: b.seed ?? null, event: typeof b.event === "string" ? b.event.slice(0, 140) : null, bytes: bytes.length, provenance: b.provenance ?? "studio" };
      writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
      if (b.ext === "webm") {
        // the capture is webm because browsers speak webm; editors speak mp4.
        // ffmpeg transcodes honestly — if it fails, the webm remains the truth.
        const { execFile } = await import("node:child_process");
        const webmPath = join(DATA, "media", id + ".webm");
        const mp4Path = join(DATA, "media", id + ".mp4");
        execFile("ffmpeg", ["-y", "-i", webmPath, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart", mp4Path], { timeout: 120000 }, (err) => {
          if (!err && existsSync(mp4Path)) {
            meta.ext = "mp4";
            meta.provenance = (meta.provenance ?? "") + " — transcoded webm→mp4 by ffmpeg for editing software; original webm kept";
            writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
          }
        });
      }
      return json(res, 200, meta);
    }






    // ---- the character bible — visual identity as infrastructure ----
    if (path === "/api/cast" && req.method === "GET") {
      return json(res, 200, loadCast(DATA));
    }
    if (path === "/api/cast" && req.method === "POST") {
      const b = await body(req);
      const cast = loadCast(DATA);
      const out = upsertMember(cast, b);
      if (out.error) return json(res, 400, out);
      saveCast(DATA, cast);
      return json(res, 200, { member: out.member, count: cast.members.length });
    }
    if (path?.startsWith("/api/cast/") && req.method === "DELETE") {
      const tag = normalizeTag(path.slice("/api/cast/".length));
      const cast = loadCast(DATA);
      const before = cast.members.length;
      cast.members = cast.members.filter(m => m.tag !== tag);
      if (cast.members.length === before) return json(res, 404, { error: "no such tag" });
      saveCast(DATA, cast);
      return json(res, 200, { removed: tag, count: cast.members.length });
    }
    if (path === "/api/cast/expand" && req.method === "POST") {
      const b = await body(req);
      return json(res, 200, expandPrompt(loadCast(DATA), String(b.text ?? "").slice(0, 2000)));
    }
    if (path === "/api/cast/canon" && req.method === "POST") {
      // the director writes canon — the defining facts that outrank recency in
      // every future plan. authored, never auto-detected: significance by vote
      // is theater in a system without an audience.
      const b = await body(req);
      const cast = loadCast(DATA);
      if (!String(b.fact ?? "").trim()) return json(res, 400, { error: "fact required — the defining truth of the character" });
      if (!addCanon(cast, b.tag, b.fact)) return json(res, 404, { error: "no such tag" });
      saveCast(DATA, cast);
      return json(res, 200, { tag: normalizeTag(b.tag), canon: (loadCast(DATA).members.find(m => m.tag === normalizeTag(b.tag))?.canon ?? []).length });
    }

    // ---- the style bible — reverse-engineered templates the production must obey ----
    if (path === "/api/styles" && req.method === "GET") {
      return json(res, 200, loadStyles(DATA));
    }
    if (path === "/api/styles" && req.method === "POST") {
      const b = await body(req);
      const v = validateTemplate(b);
      if (v.errors.length) return json(res, 400, { error: v.errors.join("; ") });
      const reg = loadStyles(DATA);
      reg.styles[v.name] = { name: v.name, traits: v.traits, negative: v.negative, source: String(b.source ?? "written directly").slice(0, 300), created: Date.now() };
      saveStyles(DATA, reg);
      return json(res, 200, { template: reg.styles[v.name], count: Object.keys(reg.styles).length });
    }
    if (path?.startsWith("/api/styles/") && req.method === "DELETE") {
      const name = decodeURIComponent(path.slice("/api/styles/".length));
      const reg = loadStyles(DATA);
      if (!reg.styles[name]) return json(res, 404, { error: "no such template" });
      delete reg.styles[name];
      if (reg.active === name) reg.active = null;
      saveStyles(DATA, reg);
      return json(res, 200, { removed: name, count: Object.keys(reg.styles).length });
    }
    if (path === "/api/styles/active" && req.method === "POST") {
      const b = await body(req);
      const reg = loadStyles(DATA);
      const name = String(b.name ?? "").trim().toLowerCase();
      if (name && !reg.styles[name]) return json(res, 404, { error: "no such template" });
      reg.active = name || null;
      saveStyles(DATA, reg);
      return json(res, 200, { active: reg.active });
    }

    // ---- the direction layer: cues — shots as validated files ----
    // the dimension discipline: validate totally at the boundary; refuse malformed
    // documents rather than letting half-a-shot reach the stage. the file is the
    // truth; playback anywhere revalidates against it.
    if (path === "/api/cues" && req.method === "GET") {
      const dir = join(DATA, "cues");
      const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : [];
      return json(res, 200, files.map((f) => {
        try {
          const doc = JSON.parse(readFileSync(join(dir, f), "utf8"));
          return { name: doc.name, title: doc.cue?.title, duration: doc.cue?.duration, keys: doc.cue?.keys?.length ?? 0, updated: doc.updated };
        } catch { return { name: f.replace(/\.json$/, ""), corrupt: true }; }
      }));
    }
    if (path === "/api/cues" && req.method === "POST") {
      const b = await body(req);
      const name = String(b.name ?? "").trim().toLowerCase();
      if (!/^[a-z][a-z0-9-]{0,39}$/.test(name)) return json(res, 400, { error: "name required — lowercase letters, digits, hyphens" });
      let cue;
      try {
        cue = validateCue(b.cue);
      } catch (e) {
        return json(res, 400, { error: "cue refused: " + e.message });
      }
      mkdirSync(join(DATA, "cues"), { recursive: true });
      const file = join(DATA, "cues", name + ".json");
      let created = Date.now();
      if (existsSync(file)) {
        try { created = JSON.parse(readFileSync(file, "utf8")).created ?? created; } catch { /* corrupt prior — replaced honestly */ }
      }
      const doc = { name, cue, created, updated: Date.now() };
      writeFileSync(file, JSON.stringify(doc, null, 1));
      return json(res, 200, { name, duration: cue.duration, keys: cue.keys.length });
    }
    if (path?.startsWith("/api/cues/") && req.method === "GET") {
      const name = decodeURIComponent(path.slice("/api/cues/".length)).replace(/[^a-z0-9-]/g, "");
      const file = join(DATA, "cues", name + ".json");
      if (!existsSync(file)) return json(res, 404, { error: "no such cue" });
      return json(res, 200, JSON.parse(readFileSync(file, "utf8")));
    }
    if (path?.startsWith("/api/cues/") && req.method === "DELETE") {
      const name = decodeURIComponent(path.slice("/api/cues/".length)).replace(/[^a-z0-9-]/g, "");
      const file = join(DATA, "cues", name + ".json");
      if (!existsSync(file)) return json(res, 404, { error: "no such cue" });
      const { unlinkSync } = await import("node:fs");
      unlinkSync(file);
      return json(res, 200, { removed: name });
    }
    if (path === "/api/cues/validate" && req.method === "POST") {
      const b = await body(req);
      try {
        const cue = validateCue(b.cue);
        return json(res, 200, { valid: true, duration: cue.duration, keys: cue.keys.length, layers: [...new Set(cue.keys.map((k) => k.layer))] });
      } catch (e) {
        return json(res, 200, { valid: false, error: e.message });
      }
    }
    if (path === "/api/shots/compose" && req.method === "POST") {
      // the creator method: pick a template and a subject — receive a validated
      // direction document. optionally saved straight to the shelf.
      const b = await body(req);
      const actorLayer = /^actor:[a-z0-9_-]+$|^npc:\d+$/.test(String(b.actor ?? "")) ? String(b.actor) : "actor:courier";
      let shot;
      try {
        shot = composeShot(String(b.template ?? ""), { actorLayer, walkOn: b.walkOn !== false });
      } catch (e) {
        return json(res, 400, { error: e.message });
      }
      if (b.save) {
        const name = String(b.save).trim().toLowerCase();
        if (!/^[a-z][a-z0-9-]{0,39}$/.test(name)) return json(res, 400, { error: "save name must be lowercase-hyphen" });
        mkdirSync(join(DATA, "cues"), { recursive: true });
        const doc = { name, cue: shot.cue, shot: { template: shot.template, beats: shot.beats }, created: Date.now(), updated: Date.now() };
        writeFileSync(join(DATA, "cues", name + ".json"), JSON.stringify(doc, null, 1));
        return json(res, 200, { saved: name, duration: shot.cue.duration, keys: shot.cue.keys.length, beats: shot.beats.length });
      }
      return json(res, 200, shot);
    }

    if (path === "/api/styles/reverse" && req.method === "POST") {
      // reverse-engineer a reference into a written template. two honest paths:
      // description → gemma3 structures it; image → llava sees it, then structure.
      const b = await body(req);
      const name = String(b.name ?? "").trim().toLowerCase();
      if (!/^[a-z][a-z0-9-]{0,31}$/.test(name)) return json(res, 400, { error: "name required — lowercase, hyphens" });
      const ollamaBase = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
      let analysisText = "";
      let pathUsed = "";
      if (b.image) {
        // vision path — llava looks at the reference itself
        pathUsed = "vision";
        const imgB64 = String(b.image).replace(/^data:image\/\w+;base64,/, "");
        try {
          const vr = await fetch(ollamaBase + "/api/generate", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ model: "llava:latest", prompt: visionPrompt(), images: [imgB64], stream: false, keep_alive: "10m" }),
            signal: AbortSignal.timeout(240000),
          });
          const vd = await vr.json();
          analysisText = String(vd.response ?? "");
          if (!analysisText.trim()) return json(res, 502, { error: "llava returned nothing — honestly refused" });
        } catch (e) {
          return json(res, 502, { error: "vision analysis failed honestly: " + e.message });
        }
      } else if (String(b.description ?? "").trim()) {
        pathUsed = "description";
        analysisText = String(b.description).slice(0, 1500);
      } else {
        return json(res, 400, { error: "a reference is required — description text or image" });
      }
      // structure the analysis into the strict trait schema
      try {
        const sr = await fetch(ollamaBase + "/v1/chat/completions", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({
            model: "gemma3:latest",
            messages: [{ role: "user", content: extractionPrompt(analysisText) }],
            temperature: 0.3, max_tokens: 900, keep_alive: "10m",
          }),
          signal: AbortSignal.timeout(240000),
        });
        const sd = await sr.json();
        const raw = sd.choices?.[0]?.message?.content ?? "";
        const parsed = parseExtraction(raw);
        if (parsed.error) return json(res, 502, { error: parsed.error, raw: raw.slice(0, 200) });
        const reg = loadStyles(DATA);
        reg.styles[name] = {
          name, traits: parsed.traits, negative: parsed.negative,
          source: "reverse-engineered from " + pathUsed + (b.source ? " — " + String(b.source).slice(0, 200) : ""),
          analysis: analysisText.slice(0, 800),
          created: Date.now(),
        };
        saveStyles(DATA, reg);
        return json(res, 200, { template: reg.styles[name], count: Object.keys(reg.styles).length, pathUsed });
      } catch (e) {
        return json(res, 502, { error: "structuring failed honestly: " + e.message });
      }
    }

    if (path === "/api/critique" && req.method === "POST") {
      // the pre-export review: frames extracted, vision-judged against the bible.
      // slow by nature — honest tens of seconds per frame on this GPU.
      const b = await body(req);
      if (!/^[a-z0-9-]+$/.test(b.artifact ?? "")) return json(res, 400, { error: "video artifact id required" });
      const cast = loadCast(DATA);
      const styleReg3 = loadStyles(DATA);
      const activeTpl2 = styleReg3.active ? styleReg3.styles[styleReg3.active] : null;
      const context = {
        cast: cast.members ?? [],
        style: activeTpl2 ? compileStyle(activeTpl2) : null,
      };
      const out = await critiqueVideo(DATA, b.artifact, context, { frames: b.frames });
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      // the verdict accretes to the careers of the members the artifact actually features —
      // resolved through its own prompt/provenance, never through the whole bible
      try {
        const artMeta = JSON.parse(readFileSync(join(DATA, "media", b.artifact + ".json"), "utf8"));
        const haystack = ((artMeta.prompt ?? "") + " " + (artMeta.provenance ?? "")).toLowerCase();
        const castDoc = loadCast(DATA);
        // the verdict lives in the synthesis, not the top level — reading the wrong
        // layer wrote "[object Object]" into real career files (measured in the loop).
        const verdictWord = out.synthesis?.verdict ?? "judged";
        let touched = 0;
        for (const m of castDoc.members) {
          if (haystack.includes("@" + m.tag) || haystack.includes(m.tag)) {
            appendHistory(castDoc, m.tag, { kind: "judged", detail: (verdictWord + " — " + String(out.synthesis?.summary ?? "").slice(0, 90)).slice(0, 120), artifact: b.artifact });
            touched++;
          }
        }
        if (touched) saveCast(DATA, castDoc);
      } catch { /* a missing meta is a skipped accretion, never a failure */ }
      return json(res, 200, out);
    }

    if (path === "/api/documentary/recap" && req.method === "POST") {
      // the episode recap: witness passes over the capture's own frames, then
      // the writer narrates only what was seen. slow honestly — tens of seconds.
      const b = await body(req);
      if (!/^[a-z0-9-]+$/.test(b.artifact ?? "")) return json(res, 400, { error: "video artifact id required" });
      const out = await recapArtifact(DATA, b.artifact, { frames: b.frames });
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, out);
    }

    if (path === "/api/documentary/season" && req.method === "POST") {
      // the arc of the day: narrated from the episodes themselves — cheap, honest,
      // no new vision passes. documentation of documentation, sources cited.
      const out = await seasonRecap(DATA, {});
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, out);
    }

    if (path === "/api/documentary/poster" && req.method === "POST") {
      // event-driven merchandise: the episode poster, concept compiled from the
      // recap's own narration. slow honestly — the GPU does not care about your deadlines.
      const b = await body(req);
      if (!/^[a-z0-9-]+$/.test(b.recap ?? "")) return json(res, 400, { error: "recap artifact id required" });
      const out = await posterFromRecap(DATA, b.recap, { seed: b.seed, steps: b.steps });
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, out);
    }

    // ---- the production engine — thin routes over production.mjs ----
    if (path === "/api/production/plan" && req.method === "POST") {
      const b = await body(req);
      if (!b.topic?.trim()) return json(res, 400, { error: "topic required" });
      try {
        const styleReg2 = loadStyles(DATA);
        const activeTpl = styleReg2.active ? styleReg2.styles[styleReg2.active] : null;
        const styleBlock = activeTpl ? "THE LOCKED STYLE — every scene must be writable in this style:\n" + compileStyle(activeTpl) : "";
        const blocks = [plannerCastBlock(loadCast(DATA)), verdictsBlock(DATA), styleBlock].filter(Boolean).join("\n\n");
        const out = await planProduction(b.topic, b.model ?? "gemma3:latest", process.env.OLLAMA_HOST ?? "http://127.0.0.1:11434", blocks);
        return json(res, 200, out.scenes?.length ? { scenes: out.scenes, planner: "neural" } : { scenes: [], error: out.error });
      } catch (e) {
        return json(res, 200, { scenes: [], error: "planner offline: " + e.message });
      }
    }
    if (path === "/api/production/mix-audio" && req.method === "POST") {
      const b = await body(req);
      const ids = Array.isArray(b.ids) ? b.ids.filter(id => /^[a-z0-9-]+$/.test(id)) : [];
      if (!ids.length) return json(res, 400, { error: "ids required — the clips to layer, in order" });
      const out = await mixAudio(DATA, ids);
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      if (b.label) { out.meta.prompt = b.label; writeFileSync(join(DATA, "media", out.meta.id + ".json"), JSON.stringify(out.meta)); }
      return json(res, 200, out.meta);
    }
    if (path === "/api/production/subtitles" && req.method === "POST") {
      const b = await body(req);
      const entries = Array.isArray(b.entries) ? b.entries.filter(e => e && /^[a-z0-9-]+$/.test(e.id ?? "")).slice(0, 60) : [];
      if (!entries.length) return json(res, 400, { error: "entries required — [{id, text, speaker}] the clips and the words they speak" });
      const out = await generateSubtitles(DATA, entries);
      if (out.error) return json(res, 500, out);
      if (b.save !== false) {
        const id = "art-" + randomUUID().slice(0, 8);
        writeFileSync(join(DATA, "media", id + ".srt"), out.srt);
        const meta = { id, at: Date.now(), kind: "subtitles", surface: "production", ext: "srt", bytes: Buffer.byteLength(out.srt), prompt: b.label ?? "subtitles", provenance: "measured by ffprobe from " + out.entries + " real clips — " + out.totalSeconds + "s captioned" };
        writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
        return json(res, 200, { ...meta, srt: out.srt, entries: out.entries, skipped: out.skipped, totalSeconds: out.totalSeconds });
      }
      return json(res, 200, out);
    }
    if (path === "/api/production/burn" && req.method === "POST") {
      const b = await body(req);
      if (!/^[a-z0-9-]+$/.test(b.video ?? "")) return json(res, 400, { error: "video artifact id required" });
      let srtText = String(b.srt ?? "");
      if (!srtText.trim() && /^[a-z0-9-]+$/.test(b.subtitles ?? "")) {
        const sp = join(DATA, "media", b.subtitles + ".srt");
        if (existsSync(sp)) srtText = readFileSync(sp, "utf8");
      }
      if (!srtText.trim()) return json(res, 400, { error: "srt text or a subtitles artifact id required" });
      const out = await burnSubtitles(DATA, b.video, srtText, b.label);
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, out.meta);
    }
    if (path === "/api/production/still-scene" && req.method === "POST") {
      // the comfyui-still primitive: a generated frame held over its voice line —
      // the card video, a real genre format, honestly labeled.
      const b = await body(req);
      if (!/^[a-z0-9-]+$/.test(b.image ?? "")) return json(res, 400, { error: "image artifact id required" });
      const audio = /^[a-z0-9-]+$/.test(b.audio ?? "") ? b.audio : null;
      const out = await stillSceneVideo(DATA, b.image, audio, { duration: b.duration });
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, { ...out.meta, duration: out.duration, durationTruth: out.durationTruth });
    }
    if (path === "/api/production/assemble" && req.method === "POST") {
      const b = await body(req);
      const ids = Array.isArray(b.ids) ? b.ids.filter(id => /^[a-z0-9-]+$/.test(id)) : [];
      if (ids.length < 2) return json(res, 400, { error: "at least two video artifacts — a cut is an ordering" });
      const out = await assembleCut(DATA, ids);
      if (out.error) return json(res, out.status ?? 500, { error: out.error });
      return json(res, 200, out.meta);
    }

    // ---- natural voices: edge-tts (free neural), elevenlabs (owner key), keys honest ----
    if (path === "/api/generate/edge" && req.method === "POST") {
      const b = await body(req);
      if (!b.input?.trim()) return json(res, 400, { error: "input required" });
      const voice = /^[a-zA-Z0-9-]+$/.test(b.voice ?? "") ? b.voice : "en-US-AndrewMultilingualNeural";
      const { execFile } = await import("node:child_process");
      const tmpIn = join(DATA, "edge-" + randomUUID().slice(0, 8) + ".mp3");
      const args = ["-m", "edge_tts", "--voice", voice, "--text", b.input.slice(0, 3000), "--write-media", tmpIn];
      // python resolution honesty: a bare "python" can hit the WindowsApps store stub,
      // which exits silently doing nothing (measured). prefer the real interpreter:
      // env override, then the standard install location, then bare python as last resort.
      const pyCandidates = [
        process.env.APEX_PYTHON,
        "C:\\Users\\eyeka\\AppData\\Local\\Programs\\Python\\Python312\\python.exe",
        "python",
      ].filter(Boolean);
      try {
        let done = false, lastErr = null;
        for (const py of pyCandidates) {
          if (done) break;
          if (py.includes("\\") && !existsSync(py)) continue;
          await new Promise((resolve) => {
            execFile(py, args, { timeout: 60000 }, (err) => {
              if (err) lastErr = err; else done = true;
              resolve();
            });
          });
        }
        if (!done) throw lastErr ?? new Error("no python interpreter could run edge_tts");
        const bytes = readFileSync(tmpIn);
        try { (await import("node:fs")).unlinkSync(tmpIn); } catch {}
        if (bytes.length < 500) return json(res, 502, { error: "edge-tts produced nothing — honestly reported" });
        return json(res, 200, { dataBase64: bytes.toString("base64"), voice, engine: "edge-tts", ext: "mp3", provenance: "Microsoft neural voice " + voice + " — free tier, no key, not a clone" });
      } catch (e) {
        return json(res, 502, { error: "edge-tts failed: " + String(e.message ?? e).slice(0, 200) });
      }
    }
    if (path === "/api/voices" && req.method === "GET") {
      // the honest catalog: what can actually speak right now
      const out = { sources: [] };
      try {
        const r = await fetch("http://127.0.0.1:3900/v1/models", { signal: AbortSignal.timeout(1500) });
        out.sources.push({ id: "voicestudio", live: r.ok, note: r.ok ? "your cloned voices — VoiceStudio running" : "installed but not running" });
      } catch { out.sources.push({ id: "voicestudio", live: false, note: "installed but not running" }); }
      const keys = existsSync(join(DATA, "keys.json")) ? JSON.parse(readFileSync(join(DATA, "keys.json"), "utf8")) : {};
      out.sources.push({ id: "elevenlabs", live: !!keys.elevenlabs, note: keys.elevenlabs ? "key present — cloud natural voices" : "no key — paste one in Connections" });
      out.sources.push({ id: "edge", live: true, note: "Microsoft neural voices — free, natural, always available" });
      out.sources.push({ id: "browser", live: true, note: "last resort — robotic, audition only" });
      return json(res, 200, out);
    }
    if (path === "/api/keys" && req.method === "POST") {
      // owner secrets live in .apex-data/keys.json — gitignored, never in the repo
      const b = await body(req);
      if (!b.name || !/^[a-z]+$/.test(b.name)) return json(res, 400, { error: "name required (lowercase letters)" });
      const keys = existsSync(join(DATA, "keys.json")) ? JSON.parse(readFileSync(join(DATA, "keys.json"), "utf8")) : {};
      if (typeof b.value === "string" && b.value.trim()) keys[b.name] = b.value.trim();
      else delete keys[b.name];
      writeFileSync(join(DATA, "keys.json"), JSON.stringify(keys));
      return json(res, 200, { stored: b.name, present: !!keys[b.name], note: "lives in .apex-data/keys.json — never committed" });
    }
    if (path === "/api/generate/elevenlabs" && req.method === "POST") {
      const b = await body(req);
      if (!b.input?.trim()) return json(res, 400, { error: "input required" });
      const keys = existsSync(join(DATA, "keys.json")) ? JSON.parse(readFileSync(join(DATA, "keys.json"), "utf8")) : {};
      if (!keys.elevenlabs) return json(res, 400, { error: "no elevenlabs key — paste one in Connections" });
      const voiceId = b.voice ?? "21m00Tcm4TlvDq8ikWAM"; // Rachel — the default free voice
      try {
        const r = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + voiceId, {
          method: "POST",
          headers: { "xi-api-key": keys.elevenlabs, "content-type": "application/json" },
          body: JSON.stringify({ text: b.input.slice(0, 2500), model_id: "eleven_multilingual_v2" }),
        });
        if (!r.ok) return json(res, 502, { error: "elevenlabs " + r.status + " — " + (await r.text()).slice(0, 150) });
        const bytes = Buffer.from(await r.arrayBuffer());
        return json(res, 200, { dataBase64: bytes.toString("base64"), voice: voiceId, engine: "elevenlabs", ext: "mp3", provenance: "ElevenLabs cloud voice — owner key" });
      } catch (e) {
        return json(res, 502, { error: "elevenlabs unreachable: " + e.message });
      }
    }

    // ---- the agency: natural language → typed studio operations ----
    // The model translates; the registry validates; unknown ops are refused, not improvised.
    if (path === "/api/agency/registry" && req.method === "GET") {
      return json(res, 200, { registry: REGISTRY, law: "this is the truth of what the studio can do — nothing else exists" });
    }
    if (path === "/api/agency/command" && req.method === "POST") {
      const b = await body(req);
      if (!b.text || typeof b.text !== "string") return json(res, 400, { error: "text required" });
      const local = interpretLocally(b.text);
      if (local) {
        const v = validateOps(local);
        if (v.ok) return json(res, 200, { ops: v.ops, layer: "deterministic", ms: 0 });
      }
      const ollama = process.env.OLLAMA_HOST ?? "http://127.0.0.1:11434";
      const model = b.model ?? "gemma3:latest"; // measured: only small model that maps NL → registry ops correctly
      try {
        const r = await fetch(ollama + "/v1/chat/completions", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: registryPrompt() },
              { role: "user", content: b.text },
            ],
            temperature: 0.1, max_tokens: 400, keep_alive: "30m",
          }),
        });
        if (!r.ok) throw Error("ollama " + r.status);
        const d = await r.json();
        const raw = d.choices?.[0]?.message?.content ?? "";
        const unfenced = raw.replace(/```(?:json)?/g, "");
        const jsonish = unfenced.slice(unfenced.indexOf("["), unfenced.lastIndexOf("]") + 1);
        let parsed;
        try { parsed = JSON.parse(jsonish || "[]"); } catch { parsed = null; }
        if (!parsed) return json(res, 200, { ops: [], error: "the model did not produce operations", raw: raw.slice(0, 300) });
        const v = validateOps(parsed);
        if (!v.ok) return json(res, 200, { ops: [], error: v.error, raw: raw.slice(0, 300) });
        return json(res, 200, { ops: v.ops, model, layer: "neural", registrySize: Object.keys(REGISTRY).length });
      } catch (e) {
        return json(res, 200, { ops: [], error: "interpreter offline: " + e.message });
      }
    }

    // ---- the real world: live state through RCON (minecraft-arena adoption) ----
    // Config lives in .apex-data/world.json (never committed): {host, rconPort, password}.
    // When unreachable the answer says so honestly — a mirror with no world behind it is dark, not fake.
    if (path === "/api/world/state" && req.method === "GET") {
      const cfgPath = join(DATA, "world.json");
      if (!existsSync(cfgPath)) return json(res, 200, { online: false, reason: "no world.json — the world is not configured on this machine" });
      try {
        const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
        const conn = await rconConnect(cfg.host ?? "127.0.0.1", cfg.rconPort ?? 25575, cfg.password);
        const state = await worldState(conn);
        try {
          const chat = await conn.command("say ");
        } catch {}
        conn.close();
        return json(res, 200, { online: true, ...state, mirror: "positions are the agents' real coordinates — nothing here is simulated" });
      } catch (e) {
        return json(res, 200, { online: false, reason: "world unreachable: " + e.message });
      }
    }
    if (path === "/api/world/terrain" && req.method === "GET") {
      // the surface truth of the real world, read off disk — not protocol, not fabrication.
      // columns walked to the server's own heightmap-verified surface; unknown blocks confessed.
      const q = new URL(req.url, "http://x").searchParams;
      const cx = Math.round(Number(q.get("cx") ?? 0) / 4) * 4;   // quantize: cache-friendly centers
      const cz = Math.round(Number(q.get("cz") ?? 0) / 4) * 4;
      const r = Math.max(16, Math.min(80, Number(q.get("r") ?? 48)));
      try {
        const t0 = Date.now();
        const hf = extractHeightfield(cx, cz, r);
        return json(res, 200, { ...hf, ms: Date.now() - t0, truth: "heights and colors are the world's own blocks — heightfield, no overhangs" });
      } catch (e) {
        return json(res, 200, { present: false, reason: "terrain unreadable: " + e.message });
      }
    }
    if (path === "/api/world/say" && req.method === "POST") {
      const cfgPath = join(DATA, "world.json");
      if (!existsSync(cfgPath)) return json(res, 404, { error: "no world configured" });
      const b = await body(req);
      if (!b.text || typeof b.text !== "string" || b.text.length > 200) return json(res, 400, { error: "text required, 200 chars max" });
      try {
        const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
        const conn = await rconConnect(cfg.host ?? "127.0.0.1", cfg.rconPort ?? 25575, cfg.password);
                        const safe = [...b.text].filter(ch => ch.charCodeAt(0) >= 32).join("");
        const r2 = await conn.command("say " + safe);
        conn.close();
        return json(res, 200, { spoken: true, echo: r2 });
      } catch (e) { return json(res, 502, { error: "world unreachable: " + e.message }); }
    }
    if (path === "/api/civilization" && req.method === "GET") {
      // the living city's truth, read-only. the sim writes these files; we render them.
      // honesty rules: staleness is measured and shown; absence is dark, never faked.
      const civRoot = process.env.APEX_CIVILIZATION ?? "V:\\FRAYMUS-Works\\civilization\\world-state";
      const cityFile = join(civRoot, "city.json");
      if (!existsSync(cityFile)) {
        return json(res, 200, { present: false, reason: "no city.json at " + civRoot + " — the civilization has not written here" });
      }
      try {
        const { statSync } = await import("node:fs");
        const cityAge = Math.round((Date.now() - statSync(cityFile).mtimeMs) / 1000);
        const city = JSON.parse(readFileSync(cityFile, "utf8"));
        const citizens = (city.citizens ?? []).map((c) => {
          const cz = c.citizen ?? c;
          return {
            name: c.name ?? cz.name,
            job: cz.job ?? "unassigned",
            needs: cz.needs ?? {},
            crowns: cz.wallet?.crowns ?? 0,
            ledgerTail: (cz.wallet?.ledger ?? []).slice(-3),
          };
        });
        let district = null;
        const distFile = join(civRoot, "district-live.json");
        if (existsSync(distFile)) {
          const d = JSON.parse(readFileSync(distFile, "utf8"));
          district = {
            name: d.name ?? "unnamed",
            structures: (d.structures ?? []).length,
            zones: (d.zones ?? []).length,
            proposals: (d.proposals ?? []).map((p) => ({ id: p.id, status: p.status, title: p.title ?? p.id })),
          };
        }
        return json(res, 200, {
          present: true,
          day: city.day ?? 0,
          citizens,
          district,
          staleness: cityAge,
          truth: "needs decay as world-truth; crowns are paid only for what the world verifies — nothing here is theater",
        });
      } catch (e) {
        return json(res, 200, { present: false, reason: "city files unreadable honestly: " + e.message });
      }
    }

    if (path === "/api/civilization/district" && req.method === "GET") {
      // the full declarative district, served raw for the harbor renderer.
      // the sim writes it; we never mutate it. staleness is measured and returned.
      const civRoot = process.env.APEX_CIVILIZATION ?? "V:\\FRAYMUS-Works\\civilization\\world-state";
      const distFile = join(civRoot, "district-live.json");
      if (!existsSync(distFile)) {
        return json(res, 200, { present: false, reason: "no district-live.json — the city has not surveyed itself here" });
      }
      try {
        const { statSync } = await import("node:fs");
        const age = Math.round((Date.now() - statSync(distFile).mtimeMs) / 1000);
        const district = JSON.parse(readFileSync(distFile, "utf8"));
        return json(res, 200, { present: true, district, staleness: age });
      } catch (e) {
        return json(res, 200, { present: false, reason: "district unreadable honestly: " + e.message });
      }
    }

    // ---- GLB preview: software-rendered thumbnails, no GPU, no browser (chandra mesh3d adoption) ----
    if (path === "/api/preview/glb" && req.method === "POST") {
      const b = await body(req);
      try {
        let buf = null;
        if (b.glbBase64) buf = Buffer.from(b.glbBase64, "base64");
        else if (b.id) {
          const metaPath = join(DATA, "media", b.id + ".json");
          if (!existsSync(metaPath)) return json(res, 404, { error: "no such artifact" });
          const meta = JSON.parse(readFileSync(metaPath, "utf8"));
          const binPath = join(DATA, "media", b.id + "." + (meta.ext ?? "glb"));
          if (!existsSync(binPath)) return json(res, 404, { error: "artifact payload missing" });
          buf = readFileSync(binPath);
        } else return json(res, 400, { error: "give id or glbBase64" });
        const r = renderGlbToPng(buf, { w: b.w ?? 384, h: b.h ?? 384, yaw: b.yaw ?? 0.6 });
        if (r.coverage < 0.01) return json(res, 422, { error: "render shows nothing — coverage " + r.coverage.toFixed(4) + " — that is a failure, not a picture" });
        return json(res, 200, { pngBase64: r.png.toString("base64"), coverage: +r.coverage.toFixed(3), vertices: r.vertices, triangles: r.triangles, provenance: "glb-render.mjs software rasterizer · zero deps · no GPU" });
      } catch (e) { return json(res, 422, { error: "glb render failed: " + e.message }); }
    }

    // ---- real ComfyUI generation: submit, poll, collect, library ----
    if (path === "/api/generate/image" && req.method === "POST") {
      const b = await body(req);
      const rawPrompt = String(b.prompt ?? "").slice(0, 1200);
      if (!rawPrompt.trim()) return json(res, 400, { error: "prompt required" });
      // the character bible compiles identity in before any model sees the prompt
      const castExp = expandPrompt(loadCast(DATA), rawPrompt);
      // the style lock compiles in beside the cast — the active template or an explicit one
      const styleReg = loadStyles(DATA);
      const styleName = String(b.style ?? styleReg.active ?? "").trim().toLowerCase();
      const styleTpl = styleName ? styleReg.styles[styleName] : null;
      const styled = castExp.expanded + (styleTpl ? "\n\n" + compileStyle(styleTpl) : "");
      const prompt = styled.slice(0, 2000);
      const ckpt = ["sd_xl_base_1.0.safetensors", "animagine-xl-4.0-opt.safetensors"].includes(b.checkpoint) ? b.checkpoint : "sd_xl_base_1.0.safetensors";
      const seed = Number.isInteger(b.seed) ? b.seed : Math.floor(Math.random() * 2 ** 31);
      const size = b.size === 1024 ? 1024 : 768;
      const steps = Math.min(30, Math.max(10, b.steps ?? 20));
      const comfyBase = process.env.APEX_COMFYUI ?? "http://127.0.0.1:8188";
      const wf = {
        "3": { class_type: "KSampler", inputs: { seed, steps, cfg: 7, sampler_name: "euler", scheduler: "normal", denoise: 1, model: ["4", 0], positive: ["6", 0], negative: ["7", 0], latent_image: ["5", 0] } },
        "4": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: ckpt } },
        "5": { class_type: "EmptyLatentImage", inputs: { width: size, height: size, batch_size: 1 } },
        "6": { class_type: "CLIPTextEncode", inputs: { text: prompt, clip: ["4", 1] } },
        "7": { class_type: "CLIPTextEncode", inputs: { text: "blurry, low quality, watermark, text", clip: ["4", 1] } },
        "8": { class_type: "VAEDecode", inputs: { samples: ["3", 0], vae: ["4", 2] } },
        "9": { class_type: "SaveImage", inputs: { filename_prefix: "apex", images: ["8", 0] } },
      };
      // reference-conditioned generation (img2img): an existing artifact anchors the
      // character — the measured answer to single-pass identity drift (~20% consistency
      // by lottery is a finding, not a pipeline). denoise governs how far we may wander:
      // low keeps the reference's composition, high re-imagines. default 0.62.
      let referenceUsed = null;
      if (b.reference) {
        const refId = String(b.reference).replace(/[^a-z0-9-]/gi, "");
        const refPath = join(DATA, "media", refId + ".png");
        if (!existsSync(refPath)) return json(res, 404, { error: "reference artifact not found: " + refId });
        const refBytes = readFileSync(refPath);
        const form = new FormData();
        form.append("image", new Blob([refBytes], { type: "image/png" }), refId + ".png");
        try {
          const up = await (await fetch(comfyBase + "/upload/image", { method: "POST", body: form })).json();
          if (!up?.name) return json(res, 502, { error: "comfyui refused the reference upload", detail: up });
          wf["10"] = { class_type: "LoadImage", inputs: { image: up.name } };
          wf["11"] = { class_type: "VAEEncode", inputs: { pixels: ["10", 0], vae: ["4", 2] } };
          wf["3"].inputs.latent_image = ["11", 0];
          wf["3"].inputs.denoise = Math.min(0.95, Math.max(0.3, Number(b.denoise) || 0.62));
          referenceUsed = { artifact: refId, denoise: wf["3"].inputs.denoise };
        } catch (e) {
          return json(res, 502, { error: "reference upload failed: " + e.message });
        }
      }
      let promptId;
      try {
        const pr = await fetch(comfyBase + "/prompt", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: wf }) });
        const pd = await pr.json();
        promptId = pd.prompt_id;
        if (!promptId) return json(res, 502, { error: "comfyui refused the workflow", detail: pd });
      } catch (e) {
        return json(res, 502, { error: "comfyui unreachable: " + e.message });
      }
      // poll history up to 8 minutes (1660 Ti reality)
      const deadline = Date.now() + 480000;
      let out = null;
      while (Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 2500));
        try {
          const h = await (await fetch(comfyBase + "/history/" + promptId)).json();
          const entry = h[promptId];
          if (entry?.status?.completed || entry?.outputs) {
            const imgs = entry.outputs?.["9"]?.images;
            if (imgs?.length) { out = imgs[0]; break; }
          }
          if (entry?.status?.status_str === "error") return json(res, 502, { error: "comfyui execution error", detail: entry.status });
        } catch { /* keep polling */ }
      }
      if (!out) return json(res, 504, { error: "generation timed out after 8 minutes — the GPU is a 1660 Ti; try fewer steps or smaller size" });
      const imgBytes = Buffer.from(await (await fetch(comfyBase + `/view?filename=${encodeURIComponent(out.filename)}&subfolder=${encodeURIComponent(out.subfolder ?? "")}&type=${out.type ?? "output"}`)).arrayBuffer());
      const id = "art-" + randomUUID().slice(0, 8);
      writeFileSync(join(DATA, "media", id + ".png"), imgBytes);
      const meta = { id, at: Date.now(), kind: "image", surface: "image", ext: "png", prompt, seed, bytes: imgBytes.length, provenance: `comfyui/${ckpt}/${steps}steps/${size}px` + (referenceUsed ? `/img2img-from-${referenceUsed.artifact}-at-denoise-${referenceUsed.denoise}` : ""), checkpoint: ckpt, cast: { found: castExp.found, missing: castExp.missing }, style: styleTpl ? styleName : null };
      writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
      // the character file accretes: this performance is now part of each member's history
      if (castExp.found.length) {
        const castDoc = loadCast(DATA);
        for (const tag of castExp.found) {
          appendHistory(castDoc, tag, { kind: "performed", detail: "image generation — " + rawPrompt.slice(0, 90), artifact: id });
        }
        saveCast(DATA, castDoc);
      }
      return json(res, 200, { ...meta, dataBase64: imgBytes.toString("base64") });
    }

    // ---- library export: real zip, uncompressed STORE method, correct CRC32 ----
    if (path === "/api/export/library.zip" && req.method === "GET") {
      const crcTable = [];
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        crcTable[n] = c >>> 0;
      }
      const crc32 = (buf) => {
        let c = 0xffffffff;
        for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
        return (c ^ 0xffffffff) >>> 0;
      };
      const mdir = join(DATA, "media");
      const files = existsSync(mdir) ? readdirSync(mdir) : [];
      const entries = [];
      const parts = [];
      let offset = 0;
      const manifestItems = [];
      for (const f of files.filter((x) => !x.endsWith(".json"))) {
        const data = readFileSync(join(mdir, f));
        const name = Buffer.from("apex-library/" + f);
        const crc = crc32(data);
        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0, 6);
        local.writeUInt16LE(0, 8); local.writeUInt16LE(0, 10); local.writeUInt32LE(crc, 14);
        local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22);
        local.writeUInt16LE(name.length, 26); local.writeUInt16LE(0, 28);
        parts.push(local, name, data);
        entries.push({ name, crc, size: data.length, offset });
        offset += 30 + name.length + data.length;
      }
      // include metadata manifest
      const manifest = JSON.stringify(files.filter((x) => x.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(mdir, f), "utf8"))), null, 1);
      {
        const data = Buffer.from(manifest);
        const name = Buffer.from("apex-library/MANIFEST.json");
        const crc = crc32(data);
        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0, 6);
        local.writeUInt16LE(0, 8); local.writeUInt16LE(0, 10); local.writeUInt32LE(crc, 14);
        local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22);
        local.writeUInt16LE(name.length, 26); local.writeUInt16LE(0, 28);
        parts.push(local, name, data);
        entries.push({ name, crc, size: data.length, offset });
        offset += 30 + name.length + data.length;
      }
      const central = [];
      for (const e of entries) {
        const rec = Buffer.alloc(46);
        rec.writeUInt32LE(0x02014b50, 0); rec.writeUInt16LE(20, 4); rec.writeUInt16LE(20, 6);
        rec.writeUInt16LE(0, 8); rec.writeUInt16LE(0, 10); rec.writeUInt16LE(0, 12); rec.writeUInt16LE(0, 14);
        rec.writeUInt32LE(e.crc, 16); rec.writeUInt32LE(e.size, 20); rec.writeUInt32LE(e.size, 24);
        rec.writeUInt16LE(e.name.length, 28); rec.writeUInt16LE(0, 30); rec.writeUInt16LE(0, 32);
        rec.writeUInt16LE(0, 34); rec.writeUInt16LE(0, 36); rec.writeUInt32LE(0, 38); rec.writeUInt32LE(e.offset, 42);
        central.push(rec, e.name);
      }
      const centralBuf = Buffer.concat(central);
      const eocd = Buffer.alloc(22);
      eocd.writeUInt32LE(0x06054b50, 0); eocd.writeUInt16LE(entries.length, 8); eocd.writeUInt16LE(entries.length, 10);
      eocd.writeUInt32LE(centralBuf.length, 12); eocd.writeUInt32LE(offset, 16);
      const zip = Buffer.concat([...parts, centralBuf, eocd]);
      res.writeHead(200, { "content-type": "application/zip", "content-disposition": 'attachment; filename="apex-library.zip"', "content-length": zip.length });
      return res.end(zip);
    }

    // ---- VoiceStudio speech: proxy, then library ----
    if (path === "/api/generate/speech" && req.method === "POST") {
      const b = await body(req);
      const text = String(b.input ?? "").slice(0, 4000);
      if (!text.trim()) return json(res, 400, { error: "input text required" });
      const voice = String(b.voice ?? "").slice(0, 120);
      if (!voice) return json(res, 400, { error: "voice profile id required" });
      const vsBase = process.env.APEX_VOICESTUDIO ?? "http://127.0.0.1:3900";
      try {
        const vr = await fetch(vsBase + "/v1/audio/speech", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: "Bearer local" },
          body: JSON.stringify({ model: "tts-1", voice, input: text, response_format: "wav" }),
        });
        if (!vr.ok) {
          const errText = (await vr.text().catch(() => "")).slice(0, 300);
          return json(res, 502, { error: `voicestudio ${vr.status}: ${errText || "generation refused"}` });
        }
        const audioBytes = Buffer.from(await vr.arrayBuffer());
        if (audioBytes.length < 100) return json(res, 502, { error: "voicestudio returned empty audio" });
        const id = "art-" + randomUUID().slice(0, 8);
        writeFileSync(join(DATA, "media", id + ".wav"), audioBytes);
        const meta = { id, at: Date.now(), kind: "voice", surface: "voice", ext: "wav", prompt: text.slice(0, 200), seed: null, bytes: audioBytes.length, provenance: "voicestudio/" + voice, voice };
        writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
        return json(res, 200, { ...meta, dataBase64: audioBytes.toString("base64") });
      } catch (e) {
        return json(res, 502, { error: "voicestudio unreachable — is the app open? " + e.message });
      }
    }

    // ---- orchestration: what a driving bot may know and ask ----
    if (path === "/api/orchestrate/manifest" && req.method === "GET") {
      return json(res, 200, {
        surfaces: ["film", "image", "music", "voice", "fabricate", "arena", "projects"],
        actions: [
          { id: "image.generate", consequence: "uses provider compute", needsApproval: "only-if-paid" },
          { id: "arena.pitch", consequence: "uses local model compute", needsApproval: false },
          { id: "project.publish", consequence: "transmits data off-machine", needsApproval: "always" },
        ],
        rule: "Approval-needing actions must be POSTed to /api/approvals and decided by the human. Bots never decide.",
      });
    }

    // ---- static ----
    if (req.method !== "GET") return json(res, 405, { error: "method" });
    let rel = path === "/" ? "/studio.html" : path;
    const file = normalize(join(ROOT, rel));
    if (!file.startsWith(normalize(ROOT)) || !existsSync(file)) return json(res, 404, { error: "not found" });
    // loopback is not a cdn — heuristic caching has already lied once this session.
    // every load revalidates; the cost is microseconds on loopback, the truth is fresh code.
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream", "cache-control": "no-cache" });
    res.end(readFileSync(file));
  } catch (e) {
    json(res, 500, { error: String(e.message ?? e) });
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Apex Studio companion on http://127.0.0.1:${PORT} — loopback only, fail-closed approvals`));
