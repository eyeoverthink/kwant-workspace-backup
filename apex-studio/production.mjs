// production.mjs — the media-studio engine: AI planning, layering, mixing, assembly.
// ffmpeg does the cutting; the neural layer does the planning; the registry does the truth.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const NL = String.fromCharCode(10);

export function plannerPrompt() {
  return [
    "You are the scene planner of Apex Studio. Plan a production as JSON.",
    "Reply ONLY with a JSON array of scenes. No prose, no markdown fences.",
    'Each scene: {"title": string, "type": "voice-only|forge3d-scene|comfyui-still|live-footage|title-card", "duration": seconds-number, "script": "speaker lines, one per line, prefixed HOST: or COHOST:"}',
    "Rules: 3-6 scenes unless told otherwise. Durations realistic (15-60s). A title-card opens it. Script lines are literally spoken — short, speakable, well-written. EVERY scene needs 3-6 spoken lines minimum — a scene with one line is not a scene, it is a note. Write real dialogue with a beginning, a turn, and a landing.",
  ].join(NL);
}

export function validatePlan(raw) {
  const unfenced = raw.replace(/```(?:json)?/g, "");
  const jsonish = unfenced.slice(unfenced.indexOf("["), unfenced.lastIndexOf("]") + 1);
  let scenes;
  try { scenes = JSON.parse(jsonish); } catch { return { scenes: [], error: "planner output was not json" }; }
  if (!Array.isArray(scenes) || !scenes.length) return { scenes: [], error: "no usable scenes" };
  const TYPES = ["voice-only","forge3d-scene","comfyui-still","live-footage","title-card"];
  return {
    scenes: scenes.slice(0, 8).map((sc, i) => ({
      title: String(sc.title ?? "SCENE " + (i + 1)).slice(0, 80),
      type: TYPES.includes(sc.type) ? sc.type : "voice-only",
      duration: Math.max(5, Math.min(120, Number(sc.duration) || 30)),
      script: String(sc.script ?? ""),
      voiceClips: [],
    })),
  };
}

export async function planProduction(topic, model, ollama, castBlock = "") {
  const r = await fetch(ollama + "/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: plannerPrompt() + (castBlock ? NL + NL + castBlock : "") },
        { role: "user", content: "Plan this production: " + topic.slice(0, 600) },
      ],
      temperature: 0.7, max_tokens: 1800, keep_alive: "30m",
    }),
  });
  if (!r.ok) throw Error("ollama " + r.status);
  const d = await r.json();
  return validatePlan(d.choices?.[0]?.message?.content ?? "");
}

async function ffmpeg(args, timeout = 180000) {
  const { execFile } = await import("node:child_process");
  return new Promise((res, rej) => execFile("ffmpeg", args, { timeout }, (e) => e ? rej(e) : res()));
}

// the still-scene video — the missing primitive of the comfyui-still scene type.
// a generated frame plus a spoken line becomes a real scene video: the image holds
// for the measured duration of its audio (or a declared duration, honestly labeled).
// this is a real format of the genre — the card video — not a simulated scene:
// the provenance says exactly what it is.
export async function stillSceneVideo(DATA, imageId, audioId, opts = {}) {
  const imgMetaFile = join(DATA, "media", imageId + ".json");
  if (!existsSync(imgMetaFile)) return { error: "no image artifact " + imageId, status: 404 };
  const imgMeta = JSON.parse(readFileSync(imgMetaFile, "utf8"));
  const imgPath = join(DATA, "media", imageId + "." + imgMeta.ext);
  if (!existsSync(imgPath)) return { error: "image bytes missing", status: 404 };
  let audioPath = null, audioMeta = null;
  if (audioId) {
    const aMetaFile = join(DATA, "media", audioId + ".json");
    if (!existsSync(aMetaFile)) return { error: "no audio artifact " + audioId, status: 404 };
    audioMeta = JSON.parse(readFileSync(aMetaFile, "utf8"));
    audioPath = join(DATA, "media", audioId + "." + audioMeta.ext);
    if (!existsSync(audioPath)) return { error: "audio bytes missing", status: 404 };
  }
  // duration truth: measured from the audio when there is audio; declared otherwise.
  let duration = null, durationTruth = "declared";
  if (audioPath) {
    duration = await probeDuration(audioPath);
    if (duration) durationTruth = "measured from the voice clip";
  }
  if (!duration) duration = Math.max(4, Math.min(60, Number(opts.duration) || 10));
  const outId = "art-" + randomUUID().slice(0, 8);
  const outPath = join(DATA, "media", outId + ".mp4");
  try {
    const args = ["-y", "-loop", "1", "-i", imgPath];
    if (audioPath) args.push("-i", audioPath);
    args.push(
      "-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p",
      "-c:v", "libx264", "-preset", "fast",
    );
    if (audioPath) args.push("-c:a", "aac", "-ar", "44100");
    args.push("-t", duration.toFixed(2), "-movflags", "+faststart");
    if (audioPath) args.push("-shortest");
    args.push(outPath);
    await ffmpeg(args, 120000);
    const bytes = readFileSync(outPath);
    if (bytes.length < 2000) return { error: "ffmpeg produced an empty scene — honestly reported" };
    const meta = {
      id: outId, at: Date.now(), kind: "scene-video", surface: "production", ext: "mp4", bytes: bytes.length,
      prompt: imgMeta.prompt ?? null, seed: imgMeta.seed ?? null,
      provenance: "still-scene (card video) — image " + imageId + " held " + duration.toFixed(1) + "s (" + durationTruth + ")" + (audioId ? " over voice " + audioId : ", silent") + " — a real genre format, not a simulated motion scene",
      sources: audioId ? [imageId, audioId] : [imageId],
    };
    writeFileSync(join(DATA, "media", outId + ".json"), JSON.stringify(meta));
    return { meta, duration, durationTruth };
  } catch (e) {
    return { error: "still-scene assembly failed: " + String(e.message ?? e).slice(0, 200), status: 502 };
  }
}

export async function mixAudio(DATA, ids) {
  const files = [];
  for (const id of ids) {
    const metaFile = join(DATA, "media", id + ".json");
    if (!existsSync(metaFile)) return { error: "no artifact " + id, status: 404 };
    const meta = JSON.parse(readFileSync(metaFile, "utf8"));
    const fp = join(DATA, "media", id + "." + meta.ext);
    if (!existsSync(fp)) return { error: "bytes missing for " + id, status: 404 };
    files.push({ id, fp });
  }
  const outId = "art-" + randomUUID().slice(0, 8);
  const outPath = join(DATA, "media", outId + ".mp3");
  try {
    const wavs = [];
    for (const f of files) {
      const wp = f.fp + ".mix.wav";
      await ffmpeg(["-y", "-i", f.fp, "-ar", "44100", "-ac", "1", wp], 60000);
      wavs.push(wp);
    }
    const listPath = join(DATA, "media", outId + ".concat.txt");
    writeFileSync(listPath, wavs.map(w => "file '" + w.split(String.fromCharCode(92)).join("/") + "'").join(NL));
    await ffmpeg(["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-ar", "44100", outPath], 120000);
    const { unlinkSync } = await import("node:fs");
    for (const w of wavs) try { unlinkSync(w); } catch {}
    try { unlinkSync(listPath); } catch {}
    const bytes = readFileSync(outPath);
    const meta = {
      id: outId, at: Date.now(), kind: "mix", surface: "production", ext: "mp3", bytes: bytes.length,
      prompt: null, seed: null,
      provenance: "audio mix — " + files.length + " clips layered in order: " + ids.join(", ") + " — assembled by ffmpeg",
    };
    writeFileSync(join(DATA, "media", outId + ".json"), JSON.stringify(meta));
    return { meta };
  } catch (e) {
    return { error: "ffmpeg mix failed: " + String(e.message ?? e).slice(0, 200), status: 502 };
  }
}

export async function assembleCut(DATA, ids) {
  // the final cut: scene recordings concatenated in shot-list order.
  // resolution honesty: everything normalizes to 1280x720 — mixed inputs produce one honest output.
  const parts = [];
  for (const id of ids) {
    const metaFile = join(DATA, "media", id + ".json");
    if (!existsSync(metaFile)) return { error: "no artifact " + id, status: 404 };
    const meta = JSON.parse(readFileSync(metaFile, "utf8"));
    if (!["mp4", "webm"].includes(meta.ext)) return { error: id + " is " + meta.ext + " — not video", status: 400 };
    parts.push({ id, fp: join(DATA, "media", id + "." + meta.ext) });
  }
  const outId = "art-" + randomUUID().slice(0, 8);
  try {
    const norm = [];
    for (const p of parts) {
      const np = p.fp + ".norm.mp4";
      await ffmpeg(["-y", "-i", p.fp, "-vf", "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "44100", np], 300000);
      norm.push(np);
    }
    const listPath = join(DATA, "media", outId + ".concat.txt");
    writeFileSync(listPath, norm.map(w => "file '" + w.split(String.fromCharCode(92)).join("/") + "'").join(NL));
    const outPath = join(DATA, "media", outId + ".mp4");
    await ffmpeg(["-y", "-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", "-movflags", "+faststart", outPath], 180000);
    const { unlinkSync } = await import("node:fs");
    for (const w of norm) try { unlinkSync(w); } catch {}
    try { unlinkSync(listPath); } catch {}
    const bytes = readFileSync(outPath);
    const meta = {
      id: outId, at: Date.now(), kind: "final-cut", surface: "production", ext: "mp4", bytes: bytes.length,
      prompt: null, seed: null,
      provenance: "final cut — " + parts.length + " scenes in order: " + ids.join(", ") + " — normalized to 1280x720, cut by ffmpeg",
    };
    writeFileSync(join(DATA, "media", outId + ".json"), JSON.stringify(meta));
    return { meta };
  } catch (e) {
    return { error: "assembly failed: " + String(e.message ?? e).slice(0, 200), status: 502 };
  }
}


// ——— subtitles: captions are not optional in the shorts genre ———
// the atlas lesson (4.09): frame-accurate SRT driven by MEASURED clip
// durations. ffprobe measures; nothing is estimated.

async function probeDuration(file) {
  const { execFile } = await import("node:child_process");
  const ffprobe = process.env.APEX_FFPROBE ?? "ffprobe";
  return new Promise((resolve) => {
    execFile(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { timeout: 20000 }, (err, stdout) => {
      const s = parseFloat(String(stdout).trim());
      resolve(!err && isFinite(s) && s > 0 ? s : null);
    });
  });
}

function srtTime(sec) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  const pad = (n, w) => String(n).padStart(w, "0");
  return pad(h, 2) + ":" + pad(m, 2) + ":" + pad(s, 2) + "," + pad(r, 3);
}

export async function generateSubtitles(DATA, entries) {
  // entries: [{ id, text, speaker? }] — artifact ids with the words they speak.
  // timings measured from the real audio files, laid end to end.
  const { join } = await import("node:path");
  const { existsSync, writeFileSync } = await import("node:fs");
  const lines = [];
  let cursor = 0;
  const placed = [];
  const skipped = [];
  for (const e of entries) {
    const file = join(DATA, "media", e.id + ".mp3");
    if (!existsSync(file)) { skipped.push({ id: e.id, reason: "no audio file" }); continue; }
    const dur = await probeDuration(file);
    if (!dur) { skipped.push({ id: e.id, reason: "unmeasurable — honestly skipped" }); continue; }
    placed.push({ start: cursor, end: cursor + dur, speaker: e.speaker ?? "", text: String(e.text ?? "").trim() });
    cursor += dur;
  }
  if (!placed.length) return { error: "no measurable clips — nothing honest to caption" };
  const NL2 = String.fromCharCode(10);
  const body = placed.map((p, i) =>
    (i + 1) + NL2 + srtTime(p.start) + " --> " + srtTime(p.end) + NL2 + (p.speaker ? p.speaker.toUpperCase() + ": " : "") + p.text + NL2
  ).join(NL2);
  return { srt: body, entries: placed.length, skipped, totalSeconds: +cursor.toFixed(2) };
}

export async function burnSubtitles(DATA, videoId, srtText, outLabel) {
  // burn captions into video. the ffmpeg subtitles filter hates windows paths —
  // the honest workaround: write the srt into the media dir and run ffmpeg
  // with cwd there, referring to everything by bare filename.
  const { join } = await import("node:path");
  const { existsSync, writeFileSync, readFileSync } = await import("node:fs");
  const { randomUUID } = await import("node:crypto");
  const videoPath = join(DATA, "media", videoId + ".mp4");
  if (!existsSync(videoPath)) return { error: "no such video artifact", status: 404 };
  const srtName = "burn-" + randomUUID().slice(0, 8) + ".srt";
  writeFileSync(join(DATA, "media", srtName), srtText);
  // honesty guard — captions longer than the video silently truncate.
  // measure both timelines and admit the truth in the provenance.
  const vidDur = await probeDuration(videoPath);
  let captionEnd = 0;
  const re = /(\d{2}):(\d{2}):(\d{2}),(\d{3})/g;
  let mm;
  while ((mm = re.exec(srtText)) !== null) {
    const t = (+mm[1]) * 3600 + (+mm[2]) * 60 + (+mm[3]) + (+mm[4]) / 1000;
    if (t > captionEnd) captionEnd = t;
  }
  let truncation = null;
  if (vidDur && captionEnd > vidDur + 0.05) {
    truncation = "caption timeline runs " + captionEnd.toFixed(2) + "s but the video is " + vidDur.toFixed(2) + "s — the tail beyond " + vidDur.toFixed(2) + "s cannot appear; the honest fix is recording with the voice in it";
  }
  const id = "art-" + randomUUID().slice(0, 8);
  const outName = id + ".mp4";
  const { execFile } = await import("node:child_process");
  const ffmpegBin = process.env.APEX_FFMPEG ?? "ffmpeg";
  const args = ["-y", "-i", videoId + ".mp4", "-vf", "subtitles=" + srtName + ":force_style='FontSize=14,FontName=Arial,Bold=1,PrimaryColour=&HFFFFFF,OutlineColour=&H80000000,BorderStyle=3,Outline=1,Shadow=0,MarginV=20'", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "copy", outName];
  try {
    await new Promise((resolve, reject) => {
      execFile(ffmpegBin, args, { timeout: 180000, cwd: join(DATA, "media") }, (err, stdout, stderr) => err ? reject(new Error(String(stderr ?? err.message).slice(-300))) : resolve());
    });
  } catch (e) {
    return { error: "burn failed honestly: " + e.message };
  }
  if (!existsSync(join(DATA, "media", outName))) return { error: "ffmpeg produced nothing" };
  const bytes = readFileSync(join(DATA, "media", outName)).length;
  const meta = { id, at: Date.now(), kind: "captioned-video", surface: "production", ext: "mp4", bytes, prompt: outLabel ?? "captioned", provenance: "subtitles burned into " + videoId + " — captions measured from real audio, never estimated" + (truncation ? ". HONEST WARNING: " + truncation : ""), truncation: truncation ?? undefined };
  writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
  return { meta };
}
