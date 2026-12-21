// recap.mjs — the episode recap. Adoption from the EyeOverThink vision:
// "automatically generated episode recaps." The documentary crew films the
// living world; the recap is what makes footage into STORY — a vision model
// watches the frames, a writer model narrates what actually happened, in
// documentary voice, with the artifact's own provenance as ground truth.
// Law: the recap may only narrate what the vision passes actually saw.
// What cannot be seen is confessed, never invented.

import { readFileSync, existsSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { extractFrames, ollamaVision, ollamaChat } from "./critique.mjs";

const NL = String.fromCharCode(10);

function witnessPrompt() {
  return [
    "You are a documentary witness. Describe this frame from a capture of a living virtual world.",
    "Answer with strict JSON only:",
    '{"setting":"what place/terrain is visible","time_of_day":"dawn/midday/dusk/night/unclear","figures":"who or what is present — describe honestly, name tags count","action":"what is happening, even if still","mood":"the frame\'s atmosphere","notable":"anything unusual or worth narrating, or empty"}',
    "Be concrete. If the frame is dark, say what little is visible. Never invent detail that is not in the pixels.",
  ].join(NL);
}

function recapWriterPrompt(witnesses, meta) {
  return [
    "You are the narrator of a nature documentary series about a living virtual world — its citizens are AI agents who really live there.",
    "Below are witness reports from frames of one captured event, plus the capture's own provenance. Write the episode recap: 3-5 sentences of documentary narration, present or past tense, concrete and honest.",
    "Rules: narrate ONLY what the witnesses saw. The provenance tells you what was ATTEMPTED; the witnesses tell you what is REAL — never narrate an attempted detail as visible unless a witness confirms it. If their reports are thin or dark, narrate thinness honestly. Mention the event kind and the world-time if the provenance carries them. No hype, no invention — the audience trusts this series because it never lies.",
    "Return strict JSON: {\"recap\":\"the narration\",\"title\":\"a short episode title\"}",
    "",
    "PROVENANCE:",
    JSON.stringify({ kind: meta.documentary?.event ?? meta.prompt ?? "capture", at: meta.at, world: meta.documentary ?? undefined }, null, 1).slice(0, 800),
    "",
    "WITNESS REPORTS:",
    JSON.stringify(witnesses, null, 1).slice(0, 3000),
  ].join(NL);
}

function parseJson(text) {
  const m = String(text).match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch { return null; }
}

export async function recapArtifact(DATA, artifactId, opts = {}) {
  const videoPath = join(DATA, "media", artifactId + ".mp4");
  if (!existsSync(videoPath)) return { error: "no such video artifact", status: 404 };
  let meta = {};
  try { meta = JSON.parse(readFileSync(join(DATA, "media", artifactId + ".json"), "utf8")); } catch {}
  const ollama = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
  const frameCount = Math.min(3, Math.max(2, opts.frames ?? 2));
  const tmpDir = join(DATA, "media");
  let pattern;
  try {
    pattern = await extractFrames(videoPath, tmpDir, frameCount);
  } catch (e) {
    return { error: e.message };
  }
  const frames = [];
  for (let i = 1; i <= frameCount + 2; i++) {
    const p = pattern.replace("%02d", String(i).padStart(2, "0"));
    if (existsSync(p)) frames.push(p);
  }
  if (!frames.length) return { error: "no frames extracted — the capture may be empty" };

  const witnesses = [];
  for (let i = 0; i < frames.length; i++) {
    try {
      const b64 = readFileSync(frames[i]).toString("base64");
      const raw = await ollamaVision(ollama, b64, witnessPrompt());
      witnesses.push({ frame: i + 1, ...(parseJson(raw) ?? { parse_failed: true, raw: raw.slice(0, 250) }) });
    } catch (e) {
      witnesses.push({ frame: i + 1, error: "witness failed honestly: " + e.message });
    }
  }
  for (const f of frames) { try { unlinkSync(f); } catch {} }

  let episode = null;
  try {
    const raw = await ollamaChat(ollama, recapWriterPrompt(witnesses, meta));
    episode = parseJson(raw) ?? { parse_failed: true, raw: raw.slice(0, 400) };
  } catch (e) {
    episode = { error: "the writer failed honestly: " + e.message };
  }

  const report = {
    source: artifactId,
    framesWitnessed: frames.length,
    witnesses,
    episode,
    at: Date.now(),
    provenance: "recap by llava witness passes + gemma3 narration — narrates only what was seen",
  };
  const id = "art-" + randomUUID().slice(0, 8);
  writeFileSync(join(DATA, "media", id + ".recap.json"), JSON.stringify(report, null, 1));
  const metaOut = {
    id, at: Date.now(), kind: "recap", surface: "world", ext: "recap.json",
    bytes: Buffer.byteLength(JSON.stringify(report)),
    prompt: "episode recap of " + artifactId,
    title: episode?.title ?? null,
    recap: episode?.recap ?? null,
    source: artifactId,
    provenance: report.provenance,
  };
  writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(metaOut));
  return { ...report, recapId: id };
}

// the season recap — the arc of a whole day, narrated from the episodes themselves.
// cheap and honest by design: no new vision passes — the writer synthesizes from
// the recaps already written (each itself witness-verified) plus the capture
// provenance of any episodes not yet recapped. a narration of documentation,
// sources cited, never of invention.
export async function seasonRecap(DATA, opts = {}) {
  const ollama = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
  const windowMs = opts.windowMs ?? 24 * 3600 * 1000;
  const since = Date.now() - windowMs;
  const mediaDir = join(DATA, "media");
  const { readdirSync } = await import("node:fs");
  let metas;
  try {
    metas = readdirSync(mediaDir)
      .filter(f => /^art-[a-z0-9]+\.json$/.test(f))
      .map(f => { try { return JSON.parse(readFileSync(join(mediaDir, f), "utf8")); } catch { return null; } })
      .filter(Boolean);
  } catch { return { error: "media unreadable" }; }
  const captures = metas
    .filter(m => m.kind === "documentary" && (m.at ?? 0) >= since)
    .sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
  if (!captures.length) return { error: "no captures in the window — the world has done nothing worth narrating, and the season recap says so rather than inventing" };
  const recapsBySource = new Map(
    metas.filter(m => m.kind === "recap" && m.source).map(m => [m.source, m])
  );
  const episodes = captures.map(c => {
    const r = recapsBySource.get(c.id);
    const when = new Date(c.at ?? 0).toISOString().slice(11, 19);
    // the event is structured in new metas; older captures carry it inside the
    // provenance string ("documentary crew — <event> · Ns autonomous…") — parsed
    // honestly, and "capture" only when neither source knows what happened.
    let event = c.event ?? null;
    if (!event && typeof c.provenance === "string") {
      const m = c.provenance.match(/documentary crew — (.+?) · \d+s autonomous/);
      if (m) event = m[1];
    }
    return {
      capture: c.id,
      when,
      event: event ?? c.prompt ?? "capture",
      narrated: r ? { title: r.title, recap: r.recap } : null,
    };
  });
  const writerPrompt = [
    "You are the narrator of a documentary series about a living virtual world. Below are the captures of the last day, in order — some already narrated as episodes (witness-verified), some only documented by their capture provenance.",
    "Write the SEASON recap: 4-7 sentences narrating the arc of the day — what happened first, what followed, how the day closed. Honor the order. Where an episode narration exists, you may use its substance; where only provenance exists, say only what the provenance documents.",
    "Never invent events. If the day was thin, narrate thinness honestly — a quiet day is a true story too.",
    "Return strict JSON: {\"recap\":\"the narration\",\"title\":\"a season title\"}",
    "",
    "THE DAY'S CAPTURES, IN ORDER:",
    JSON.stringify(episodes, null, 1).slice(0, 4500),
  ].join(NL);
  let episode = null;
  try {
    const raw = await ollamaChat(ollama, writerPrompt);
    episode = parseJson(raw) ?? { parse_failed: true, raw: raw.slice(0, 400) };
  } catch (e) {
    episode = { error: "the writer failed honestly: " + e.message };
  }
  const report = {
    window: { since, captures: captures.length },
    episodes,
    episode,
    at: Date.now(),
    provenance: "season recap — narrated from witness-verified episodes and capture provenance, no new vision passes, sources cited",
  };
  const id = "art-" + randomUUID().slice(0, 8);
  writeFileSync(join(DATA, "media", id + ".recap.json"), JSON.stringify(report, null, 1));
  const metaOut = {
    id, at: Date.now(), kind: "recap", surface: "world", ext: "recap.json",
    bytes: Buffer.byteLength(JSON.stringify(report)),
    prompt: "season recap — the arc of the day in " + captures.length + " captures",
    title: episode?.title ?? null,
    recap: episode?.recap ?? null,
    scope: "season",
    sources: captures.map(c => c.id),
    provenance: report.provenance,
  };
  writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(metaOut));
  return { ...report, recapId: id };
}

// the episode poster — the vision's "merchandise concepts inspired by memorable
// events." the recap is the concept's source of truth: its title and narration
// compile into a poster prompt, the image pipeline renders it, and the artifact
// carries the full chain of custody: poster → recap → capture → the real event.
// the workflow shape is kin to /api/generate/image — same sampler, same honest
// 1660 Ti polling discipline — duplicated small rather than coupled large.
export async function posterFromRecap(DATA, recapId, opts = {}) {
  let recapMeta;
  try { recapMeta = JSON.parse(readFileSync(join(DATA, "media", recapId + ".json"), "utf8")); } catch { return { error: "no such recap artifact", status: 404 }; }
  if (recapMeta.kind !== "recap") return { error: "artifact is not a recap — posters are written from recaps, not invented from nothing", status: 400 };
  const title = String(recapMeta.title ?? "untitled episode").slice(0, 80);
  const narration = String(recapMeta.recap ?? "").slice(0, 500);
  if (!narration) return { error: "the recap carries no narration — no poster without a story" };
  const prompt = [
    "documentary series poster, cinematic wide composition, dramatic key art",
    narration.replace(/[<>]/g, " ").slice(0, 320),
    "mood: " + title,
    "no text, no letters, no watermark, painterly light, high detail",
  ].join(", ").slice(0, 900);
  const ckpt = "sd_xl_base_1.0.safetensors";
  const seed = Number.isInteger(opts.seed) ? opts.seed : Math.floor(Math.random() * 2 ** 31);
  const size = 768;
  const steps = Math.min(30, Math.max(10, opts.steps ?? 20));
  const comfyBase = process.env.APEX_COMFYUI ?? "http://127.0.0.1:8188";
  const wf = {
    "3": { class_type: "KSampler", inputs: { seed, steps, cfg: 7, sampler_name: "euler", scheduler: "normal", denoise: 1, model: ["4", 0], positive: ["6", 0], negative: ["7", 0], latent_image: ["5", 0] } },
    "4": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: ckpt } },
    "5": { class_type: "EmptyLatentImage", inputs: { width: size, height: size, batch_size: 1 } },
    "6": { class_type: "CLIPTextEncode", inputs: { text: prompt, clip: ["4", 1] } },
    "7": { class_type: "CLIPTextEncode", inputs: { text: "blurry, low quality, watermark, text, letters, words", clip: ["4", 1] } },
    "8": { class_type: "VAEDecode", inputs: { samples: ["3", 0], vae: ["4", 2] } },
    "9": { class_type: "SaveImage", inputs: { filename_prefix: "apex", images: ["8", 0] } },
  };
  let promptId;
  try {
    const pr = await fetch(comfyBase + "/prompt", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: wf }) });
    const pd = await pr.json();
    promptId = pd.prompt_id;
    if (!promptId) return { error: "comfyui refused the workflow", detail: pd };
  } catch (e) {
    return { error: "comfyui unreachable: " + e.message };
  }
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
      if (entry?.status?.status_str === "error") return { error: "comfyui execution error", detail: entry.status };
    } catch { /* keep polling */ }
  }
  if (!out) return { error: "poster generation timed out — the GPU is a 1660 Ti; it is honest about being slow" };
  const imgBytes = Buffer.from(await (await fetch(comfyBase + `/view?filename=${encodeURIComponent(out.filename)}&subfolder=${encodeURIComponent(out.subfolder ?? "")}&type=${out.type ?? "output"}`)).arrayBuffer());
  const id = "art-" + randomUUID().slice(0, 8);
  writeFileSync(join(DATA, "media", id + ".png"), imgBytes);
  const meta = {
    id, at: Date.now(), kind: "poster", surface: "world", ext: "png",
    prompt, seed, bytes: imgBytes.length,
    recap: recapId, source: recapMeta.source ?? null,
    title: "poster — " + title,
    provenance: `episode poster — comfyui/${ckpt}/${steps}steps — concept from recap ${recapId}, chain: poster → recap → capture → the real event`,
  };
  writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
  return { ...meta, posterId: id };
}
