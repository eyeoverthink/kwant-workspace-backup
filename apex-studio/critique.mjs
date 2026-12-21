// critique.mjs — the pre-export review. The atlas culture: verification is not
// policy, it is scar tissue. Before anything ships, the studio looks at its own
// frames with a vision model and answers honestly: is the character the same
// character, does the style hold, is the composition right for the format.
// what the vision model cannot judge, the report openly says it cannot judge.
import { execFile } from "node:child_process";
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";

const NL = String.fromCharCode(10);

export function extractFrames(videoPath, outDir, count) {
  // evenly spaced frames across the video — honest sampling, not cherry-picking.
  // the fps filter spreads count frames across the measured duration exactly.
  return new Promise((resolve, reject) => {
    const ffmpeg = process.env.APEX_FFMPEG ?? "ffmpeg";
    const ffprobe = process.env.APEX_FFPROBE ?? "ffprobe";
    execFile(ffprobe, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", videoPath], { timeout: 20000 }, (perr, pout) => {
      const dur = parseFloat(String(pout).trim());
      const span = isFinite(dur) && dur > 0.5 ? dur : 5;
      const fps = Math.max(0.05, count / span).toFixed(3);
      const pattern = join(outDir, "crit-%02d.png");
      execFile(ffmpeg, ["-y", "-i", videoPath, "-vf", "fps=" + fps + ",scale=512:-1", "-frames:v", String(count), pattern], { timeout: 60000 }, (err, so, se) => {
        if (err) return reject(new Error("frame extraction failed: " + String(se ?? err.message).slice(-200)));
        resolve(pattern);
      });
    });
  });
}

function critiquePrompt(context) {
  const lines = [
    "You are the consistency critic for a film studio. Review this frame and answer with strict JSON only:",
    '{"character_consistent":"yes/no/unsure — is the main subject the same character as described","character_notes":"…","style_obeyed":"yes/no/unsure","style_notes":"…","composition":"vertical-correct/landscape-correct/off-center/empty","subject_visible":"yes/no","caption_present":"yes/no","caption_legible":"yes/no/none","problems":"…"}',
    "Be brutal and honest — a missed inconsistency ships to the audience. If you cannot tell, say unsure. Never invent detail.",
  ];
  if (context.cast?.length) {
    lines.push("", "THE CAST — these characters must not drift:");
    for (const c of context.cast) lines.push("@" + c.tag + " = " + (c.name ?? "") + " — " + (c.kind ?? "") + (c.proportions ? "; proportions: " + c.proportions : "") + (c.wardrobe ? "; wardrobe: " + c.wardrobe : ""));
  }
  if (context.style) {
    lines.push("", "THE LOCKED STYLE — every frame must obey:");
    lines.push(context.style);
  }
  return lines.join(NL);
}

function synthesisPrompt(frameReports, context) {
  return [
    "You are the studio's pre-export critic. A vision model reviewed frames from a video artifact. Synthesize their observations into a verdict.",
    "Return strict JSON: {\"verdict\":\"ship/fix/reshoot\",\"confidence\":\"high/medium/low\",\"summary\":\"2-3 honest sentences\",\"consistency_issues\":[\"…\"],\"style_drift\":[\"…\"],\"composition_issues\":[\"…\"],\"what_cannot_be_judged\":[\"…\"]}",
    "ship: frames are consistent and on-style. fix: salvageable issues. reshoot: fundamental inconsistency.",
    "Never inflate. If frames contradict each other, say so. List what cannot be judged from stills (motion quality, audio sync, timing).",
    "",
    "FRAME REPORTS:",
    JSON.stringify(frameReports, null, 1).slice(0, 4000),
  ].join(NL);
}

export async function ollamaVision(ollama, imageB64, prompt, timeoutMs = 180000) {
  const r = await fetch(ollama + "/api/generate", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: "llava:latest", prompt, images: [imageB64], stream: false, keep_alive: "10m" }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const d = await r.json();
  return String(d.response ?? "");
}

export async function ollamaChat(ollama, prompt, timeoutMs = 180000) {
  const r = await fetch(ollama + "/v1/chat/completions", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: "gemma3:latest", messages: [{ role: "user", content: prompt }], temperature: 0.3, max_tokens: 800, keep_alive: "10m" }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const d = await r.json();
  return d.choices?.[0]?.message?.content ?? "";
}

function parseJson(text) {
  const m = String(text).match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch { return null; }
}

export async function critiqueVideo(DATA, artifactId, context, opts = {}) {
  const videoPath = join(DATA, "media", artifactId + ".mp4");
  if (!existsSync(videoPath)) return { error: "no such video artifact", status: 404 };
  const ollama = process.env.APEX_OLLAMA ?? "http://127.0.0.1:11434";
  const frameCount = Math.min(4, Math.max(2, opts.frames ?? 3));
  const tmpDir = join(DATA, "media");
  let pattern;
  try {
    pattern = await extractFrames(videoPath, tmpDir, frameCount);
  } catch (e) {
    return { error: e.message };
  }
  // collect the frames that actually exist
  const frames = [];
  for (let i = 1; i <= frameCount + 2; i++) {
    const p = pattern.replace("%02d", String(i).padStart(2, "0"));
    if (existsSync(p)) frames.push(p);
  }
  if (!frames.length) return { error: "no frames extracted — the video may be empty" };

  const prompt = critiquePrompt(context);
  const frameReports = [];
  for (let i = 0; i < frames.length; i++) {
    try {
      const b64 = readFileSync(frames[i]).toString("base64");
      const raw = await ollamaVision(ollama, b64, prompt);
      const parsed = parseJson(raw);
      frameReports.push({ frame: i + 1, ...(parsed ?? { parse_failed: true, raw: raw.slice(0, 300) }) });
    } catch (e) {
      frameReports.push({ frame: i + 1, error: "vision failed honestly: " + e.message });
    }
  }
  // cleanup frames — they are evidence-in-transit, not artifacts
  const { unlinkSync } = await import("node:fs");
  for (const f of frames) { try { unlinkSync(f); } catch {} }

  let synthesis = null;
  try {
    const raw = await ollamaChat(ollama, synthesisPrompt(frameReports, context));
    synthesis = parseJson(raw) ?? { parse_failed: true, raw: raw.slice(0, 400) };
  } catch (e) {
    synthesis = { error: "synthesis failed honestly: " + e.message };
  }

  const report = {
    artifact: artifactId,
    framesReviewed: frames.length,
    frameReports,
    synthesis,
    context: { castCount: context.cast?.length ?? 0, styleLocked: !!context.style },
    at: Date.now(),
    provenance: "critique by llava vision + gemma3 synthesis — local models, honest limits stated",
  };
  // persist the critique as a first-class artifact — the review is part of the work
  const id = "art-" + randomUUID().slice(0, 8);
  writeFileSync(join(DATA, "media", id + ".critique.json"), JSON.stringify(report, null, 1));
  const meta = { id, at: Date.now(), kind: "critique", surface: "production", ext: "critique.json", bytes: Buffer.byteLength(JSON.stringify(report)), prompt: "pre-export review of " + artifactId, provenance: report.provenance };
  writeFileSync(join(DATA, "media", id + ".json"), JSON.stringify(meta));
  return { ...report, critiqueId: id };
}
