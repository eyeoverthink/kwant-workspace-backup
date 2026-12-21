// cue.mjs — the direction layer: shots as data.
// Extraction from the OUROBORUS Studio Factory (dimension-cue-1), adapted for a real
// 3D stage: layers are actors, NPCs, and the camera; channels are full transforms.
// The Dimension discipline holds: hard channel ranges, fail-closed validation,
// smoothstep interpolation, keyframes pinned in sorted order. A cue is a document —
// authorable by the planner, reviewable by the critic, re-playable forever.
// Pure module: no DOM, no three.js — runs identically server-side and client-side.

// channel ranges — validation refuses anything outside these, before anything moves
export const CHANNELS = {
  x: [-30, 30], y: [-2, 30], z: [-30, 30],        // position (stage metres)
  rx: [-6.3, 6.3], ry: [-6.3, 6.3], rz: [-6.3, 6.3], // rotation radians
  scale: [0.1, 4],
  lx: [-30, 30], ly: [-2, 30], lz: [-30, 30],     // camera look-at target (camera layer only)
};

export const LAYER_KINDS = ["camera", "actor", "npc", "prop"];

function layerParts(layer) {
  // "camera" | "actor:courier" | "npc:0" | "prop:crate" | "video:take-1"
  if (layer === "camera") return { kind: "camera", id: "camera" };
  const m = /^(actor|npc|prop|video):([A-Za-z0-9_-]{1,40})$/.exec(layer ?? "");
  if (!m) return null;
  return { kind: m[1], id: m[2] };
}

function channelsFor(kind) {
  // camera carries look-at; everything carries position/rotation/scale
  return kind === "camera"
    ? ["x", "y", "z", "rx", "ry", "rz", "scale", "lx", "ly", "lz"]
    : ["x", "y", "z", "rx", "ry", "rz", "scale"];
}

function fail(why) { throw new Error(why); }

// validateCue — total, fail-closed. Returns the normalized cue or throws with the reason.
export function validateCue(cue) {
  if (!cue || cue.format !== "apex-cue-1") fail("Expected format apex-cue-1");
  if (typeof cue.title !== "string" || cue.title.length > 120) fail("Title missing or overlong");
  if (!Number.isFinite(cue.duration) || cue.duration <= 0 || cue.duration > 600) fail("Duration must be 0–600 seconds");
  if (!Array.isArray(cue.keys) || cue.keys.length === 0 || cue.keys.length > 2000) fail("Expected 1–2000 keys");
  const seen = new Set();
  const keys = cue.keys.map((k, i) => {
    const parts = layerParts(k.layer);
    if (!parts) fail(`Key ${i}: unknown layer "${k.layer}" — use camera, actor:<id>, npc:<n>, prop:<id>, video:<id>`);
    if (!Number.isFinite(k.t) || k.t < 0 || k.t > cue.duration) fail(`Key ${i}: time out of range`);
    if (!k.values || typeof k.values !== "object" || !Object.keys(k.values).length) fail(`Key ${i}: missing values`);
    const allowed = channelsFor(parts.kind);
    const values = {};
    for (const [ch, v] of Object.entries(k.values)) {
      if (!allowed.includes(ch)) fail(`Key ${i}: channel "${ch}" is not valid on ${parts.kind}`);
      if (!Number.isFinite(v) || v < CHANNELS[ch][0] || v > CHANNELS[ch][1]) {
        fail(`Key ${i}: ${ch}=${v} outside range ${CHANNELS[ch][0]}..${CHANNELS[ch][1]}`);
      }
      values[ch] = v;
    }
    const dedupe = `${k.layer}@${k.t}`;
    if (seen.has(dedupe)) fail(`Key ${i}: duplicate key for ${dedupe}`);
    seen.add(dedupe);
    return { layer: k.layer, t: k.t, values };
  });
  keys.sort((a, b) => a.t - b.t);
  return { format: "apex-cue-1", title: cue.title, duration: cue.duration, keys };
}

// tracksFor — group a validated cue's keys by layer, time-sorted
export function tracksFor(cue) {
  const tracks = new Map();
  for (const k of cue.keys) {
    if (!tracks.has(k.layer)) tracks.set(k.layer, []);
    tracks.get(k.layer).push({ t: k.t, values: k.values });
  }
  return tracks;
}

// smoothstep — the Dimension interpolation: ease in, ease out, no linear mechanical feel
function smooth(u) { return u * u * (3 - 2 * u); }

// poseAt — the interpolated channel values of one track at time t.
// Before the first key: hold it. After the last: hold it. Between: smoothstep.
export function poseAt(track, t) {
  if (!track.length) return {};
  if (t <= track[0].t) return { ...track[0].values };
  if (t >= track[track.length - 1].t) return { ...track[track.length - 1].values };
  let i = track.findIndex((k) => k.t > t);
  const p = track[i - 1], q = track[i];
  const u = smooth((t - p.t) / (q.t - p.t));
  const out = {};
  const channels = new Set([...Object.keys(p.values), ...Object.keys(q.values)]);
  for (const ch of channels) {
    // a channel absent at one end holds its nearest pinned value — no teleport to zero
    const a = p.values[ch] ?? q.values[ch];
    const b = q.values[ch] ?? p.values[ch];
    out[ch] = a + (b - a) * u;
  }
  return out;
}

// cueState — everything a renderer needs at time t: { layer: pose }
export function cueState(cue, t) {
  const out = {};
  for (const [layer, track] of tracksFor(cue)) out[layer] = poseAt(track, t);
  return out;
}

// keyframe — pin a key into a track immutably (sorted insert, replace at same t)
export function pinKey(track, t, values) {
  const time = Math.round(t * 1000) / 1000;
  const next = track.filter((k) => k.t !== time);
  const at = next.findIndex((k) => k.t > time);
  const entry = { t: time, values: { ...values } };
  if (at < 0) next.push(entry); else next.splice(at, 0, entry);
  return next;
}
