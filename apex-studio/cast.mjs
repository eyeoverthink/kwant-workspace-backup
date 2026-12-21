// cast.mjs — the character bible: visual identity as infrastructure.
// Extraction from the Creator Factory atlas (entry 4.03, methods 1.02/1.03):
// a character is registered ONCE as a tagged, locked visual spec; every
// prompt that mentions the tag is deterministically expanded with the full
// spec before it touches any model. Identity never drifts because identity
// is compiled in, not re-invented per prompt.
// Law: expansion is honest — unknown tags are reported, never silently dropped.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const NL = String.fromCharCode(10);

export function castPath(DATA) {
  return join(DATA, "cast.json");
}

export function loadCast(DATA) {
  const p = castPath(DATA);
  if (!existsSync(p)) return { members: [] };
  try {
    const d = JSON.parse(readFileSync(p, "utf8"));
    return { members: Array.isArray(d.members) ? d.members : [] };
  } catch {
    return { members: [] };
  }
}

export function saveCast(DATA, cast) {
  if (!existsSync(DATA)) mkdirSync(DATA, { recursive: true });
  writeFileSync(castPath(DATA), JSON.stringify(cast, null, 2));
}

export function normalizeTag(tag) {
  const t = String(tag ?? "").trim().replace(/^@/, "").toLowerCase();
  return /^[a-z][a-z0-9-]{0,31}$/.test(t) ? t : null;
}

export function getMember(cast, tag) {
  const t = normalizeTag(tag);
  if (!t) return null;
  return cast.members.find(m => m.tag === t) ?? null;
}

// ——— the character file: experience as accreting document ———
// adopted from the EyeOverThink vision: "the character's experiences become its brand
// history." entries append only from REAL events — a generation the member was compiled
// into, a verdict the critic returned on their work. bounded, honest, never invented.
export function appendHistory(cast, tag, entry) {
  const m = getMember(cast, tag);
  if (!m) return false;
  if (!Array.isArray(m.history)) m.history = [];
  m.history.unshift({
    at: entry.at ?? Date.now(),
    kind: String(entry.kind ?? "note").slice(0, 30),
    detail: String(entry.detail ?? "").slice(0, 200),
    artifact: entry.artifact ? String(entry.artifact).slice(0, 40) : undefined,
  });
  m.history.length = Math.min(40, m.history.length);
  return true;
}

// canon — the adoption of Gemini's weighted-memory idea, with one honest deviation:
// canon is AUTHORED, never weight-voted. Gemini's scheme promotes facts by audience
// ballot; this system has no audience yet, and auto-detected significance is theater.
// here the director alone writes canon — the defining facts of a character's story.
// canon is narrative, not visual: it joins the PLANNER context (story continuity)
// but NEVER describeMember (image prompts — a fear of water is not a wardrobe).
export function addCanon(cast, tag, fact) {
  const m = getMember(cast, tag);
  if (!m) return false;
  if (!Array.isArray(m.canon)) m.canon = [];
  m.canon.push({ at: Date.now(), fact: String(fact ?? "").slice(0, 200) });
  m.canon.length = Math.min(12, m.canon.length);
  return true;
}

export function upsertMember(cast, spec) {
  const tag = normalizeTag(spec.tag);
  if (!tag) return { error: "tag required — one lowercase word, e.g. rex or red" };
  const member = {
    tag,
    name: String(spec.name ?? tag).slice(0, 60),
    role: String(spec.role ?? "").slice(0, 120),
    kind: String(spec.kind ?? "humanoid").slice(0, 60),
    proportions: String(spec.proportions ?? "").slice(0, 200),
    palette: Array.isArray(spec.palette) ? spec.palette.map(c => String(c).slice(0, 30)).slice(0, 8) : [],
    wardrobe: String(spec.wardrobe ?? "").slice(0, 300),
    material: String(spec.material ?? "").slice(0, 200),
    voice: String(spec.voice ?? "").slice(0, 60),
    notes: String(spec.notes ?? "").slice(0, 400),
    locked: true,
    created: spec.created ?? Date.now(),
    updated: Date.now(),
  };
  const i = cast.members.findIndex(m => m.tag === tag);
  if (i >= 0) cast.members[i] = member; else cast.members.push(member);
  return { member };
}


// ——— the compiler: deterministic prompt expansion ———
// The atlas law: every @tag in a prompt is expanded with the member's full
// locked spec BEFORE the prompt touches any model. Unknown tags are reported
// in missing[] — never silently dropped, never guessed.

export function describeMember(m) {
  const parts = [m.name + " (" + m.kind + ")"];
  if (m.proportions) parts.push("proportions: " + m.proportions);
  if (m.palette.length) parts.push("palette: " + m.palette.join(", "));
  if (m.wardrobe) parts.push("wardrobe: " + m.wardrobe);
  if (m.material) parts.push("material: " + m.material);
  if (m.notes) parts.push(m.notes);
  return parts.join("; ");
}

export function findTags(text) {
  const out = [];
  const re = /@([a-z][a-z0-9-]{0,31})/gi;
  let match;
  while ((match = re.exec(text)) !== null) {
    const t = match[1].toLowerCase();
    if (!out.includes(t)) out.push(t);
  }
  return out;
}

export function expandPrompt(cast, text) {
  const tags = findTags(text);
  const found = [];
  const missing = [];
  const expansions = [];
  for (const t of tags) {
    const m = getMember(cast, t);
    if (m) {
      found.push(t);
      expansions.push("@" + t + " = " + describeMember(m));
    } else {
      missing.push(t);
    }
  }
  // the expanded prompt: original text + a continuity block the model reads.
  // the @tags stay in the text as anchors; the block defines them exactly.
  let expanded = text;
  if (expansions.length) {
    const block = ["", "[CAST CONTINUITY — locked, do not deviate]", ...expansions, "[END CAST]"].join(NL);
    expanded = text + block;
  }
  return { expanded, found, missing, tags };
}

// the planner context: a compact cast list so the neural planner writes
// scripts that cast real registered characters instead of inventing drift.
// the character file rides along — recent career entries, so storylines
// CONTINUE where the character left off instead of restarting every time.
// bounded: the latest two entries per member, trimmed. the file accretes;
// the prompt stays small.
export function plannerCastBlock(cast) {
  if (!cast.members.length) return "";
  const lines = cast.members.map(m => {
    let line = "@" + m.tag + " — " + m.name + ", " + m.role + " (" + m.kind + ")" + (m.voice ? ", voice " + m.voice : "");
    // canon first — the authored defining facts, always present, outranking recency
    const canon = (m.canon ?? []).slice(-4).map(c => String(c.fact ?? "").slice(0, 90));
    if (canon.length) line += " — CANON (never contradict): " + canon.join(" · ");
    const recent = (m.history ?? []).slice(0, 2);
    if (recent.length) {
      const bits = recent.map(h => h.kind + ": " + String(h.detail ?? "").slice(0, 80));
      line += " — career so far: " + bits.join(" · ");
    }
    return line;
  });
  return ["Registered cast — prefer these characters, reference as @tag, and continue their careers rather than restarting them:", ...lines].join(NL);
}

// the outcome-learning loop: real verdicts feed back into future planning.
// the critic's judgments are first-class artifacts already (kind "critique");
// this reads the most recent few and formats them as lessons — what shipped,
// what was judged fix or reshoot, and WHY. the planner that never reads its
// own reviews repeats its own mistakes.
export function verdictsBlock(DATA, limit = 4) {
  const mediaDir = join(DATA, "media");
  if (!existsSync(mediaDir)) return "";
  let metas;
  try {
    metas = readdirSync(mediaDir)
      .filter(f => /^art-[a-z0-9]+\.json$/.test(f))
      .map(f => {
        try { return JSON.parse(readFileSync(join(mediaDir, f), "utf8")); } catch { return null; }
      })
      .filter(m => m && m.kind === "critique")
      .sort((a, b) => (b.at ?? 0) - (a.at ?? 0))
      .slice(0, limit);
  } catch { return ""; }
  const lines = [];
  for (const meta of metas) {
    try {
      const report = JSON.parse(readFileSync(join(mediaDir, meta.id + ".critique.json"), "utf8"));
      const syn = report.synthesis ?? {};
      const verdict = syn.verdict ?? "unparsed";
      const summary = String(syn.summary ?? "").slice(0, 160);
      if (!summary) continue;
      lines.push("- " + verdict.toUpperCase() + " — " + summary);
    } catch { /* an unreadable report is a skipped lesson, never a failure */ }
  }
  if (!lines.length) return "";
  return ["Recent verdicts from the studio's own critic — learn from them, do not repeat the mistakes:", ...lines].join(NL);
}
