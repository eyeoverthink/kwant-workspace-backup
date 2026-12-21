// styles.mjs — the style template registry. The viral-shorts method: reverse-
// engineer a reference into a WRITTEN template, then the planner and the image
// path must obey it. Style here is traits, never names — the same law as the
// style-by-traits router: a template says "soft pastel anime, morning light,
// minimal backgrounds", and no artist's name ever reaches a model.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const NAME_RE = /^[a-z][a-z0-9-]{0,31}$/;
const TRAIT_KEYS = ["medium", "palette", "lighting", "composition", "camera", "texture", "mood"];

export function loadStyles(DATA) {
  const file = join(DATA, "styles.json");
  if (!existsSync(file)) return { styles: {}, active: null };
  try { return JSON.parse(readFileSync(file, "utf8")); } catch { return { styles: {}, active: null }; }
}
export function saveStyles(DATA, reg) {
  writeFileSync(join(DATA, "styles.json"), JSON.stringify(reg, null, 1));
}

export function validateTemplate(body) {
  const errors = [];
  const name = String(body.name ?? "").trim().toLowerCase();
  if (!NAME_RE.test(name)) errors.push("name must match " + NAME_RE + " — lowercase, hyphens, 32 max");
  const traits = {};
  for (const k of TRAIT_KEYS) {
    const v = String(body.traits?.[k] ?? "").trim();
    if (v) traits[k] = v.slice(0, 220);
  }
  if (!Object.keys(traits).length) errors.push("a template with no traits is not a template — give at least one of: " + TRAIT_KEYS.join(", "));
  const negative = String(body.negative ?? "").trim().slice(0, 300);
  return { errors, name, traits, negative };
}

// the compiler — same philosophy as the cast bible: the written template
// becomes a locked block inside the prompt, visible to the user, obeyed by the model.
export function compileStyle(tpl) {
  const lines = ["[STYLE — locked, do not deviate]"];
  for (const k of TRAIT_KEYS) {
    if (tpl.traits[k]) lines.push(k + ": " + tpl.traits[k]);
  }
  if (tpl.negative) lines.push("never: " + tpl.negative);
  return lines.join("\n");
}

export function getStyle(DATA, name) {
  const reg = loadStyles(DATA);
  return reg.styles[name] ?? null;
}

// reverse-engineering structure extraction — the schema the model must fill.
// strict JSON, no prose: the parser refuses anything else honestly.
export const EXTRACTION_SCHEMA = `{"medium":"…","palette":"…","lighting":"…","composition":"…","camera":"…","texture":"…","mood":"…","negative":"…"}`;

export function extractionPrompt(source) {
  return [
    "You are a cinematography analyst. Reverse-engineer the visual style described below into written production traits.",
    "Return ONLY a JSON object with exactly these keys, each a short concrete phrase (or empty string if honestly unknowable):",
    EXTRACTION_SCHEMA,
    "Rules: traits not names — never output an artist, franchise, or brand name; translate anything named into its visual traits. Be concrete and cinematic. Each value MUST be a short phrase of at most 12 words — compressed, not sentences.",
    "negative: what this style must NEVER look like.",
    "",
    "REFERENCE:",
    source.slice(0, 1500),
  ].join("\n");
}

export function visionPrompt() {
  return [
    "Analyze this image as a cinematography analyst. Describe its visual style as production traits:",
    "medium (what kind of image is it — 3d render, anime cel, photoreal, pixel art…), palette, lighting, composition, camera language, texture, mood.",
    "Be concrete. No artist names — traits only.",
  ].join("\n");
}

// parse-and-refuse: strict JSON extraction with honest error
export function parseExtraction(text) {
  const m = String(text).match(/\{[\s\S]*\}/);
  if (!m) return { error: "the model returned no JSON — honestly refused" };
  try {
    const obj = JSON.parse(m[0]);
    const traits = {};
    for (const k of TRAIT_KEYS) if (typeof obj[k] === "string" && obj[k].trim()) traits[k] = obj[k].trim().slice(0, 220);
    const negative = typeof obj.negative === "string" ? obj.negative.trim().slice(0, 300) : "";
    if (!Object.keys(traits).length) return { error: "the extraction held no traits — honestly refused" };
    return { traits, negative };
  } catch (e) {
    return { error: "malformed JSON — honestly refused" };
  }
}
