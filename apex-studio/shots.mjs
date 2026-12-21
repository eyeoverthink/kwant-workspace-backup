// shots.mjs — shot templates: the beat skeletons of the factory's creator method,
// adapted for the stage. A template is a time skeleton with named beats and frame
// assignments; composing one produces a validated apex-cue-1 — direction authored
// by anything that can pick a template and an actor. The planner's missing hand:
// it no longer needs to invent keyframes, it chooses structures that already work.
// Pure module — no DOM, no three.

import { validateCue } from "./cue.mjs";

// the three factory templates, honestly carried over — the times ARE the structure
// of a short that holds attention: hook fast, build with purpose, land the payoff.
export const TEMPLATES = {
  reveal: {
    title: "The reveal",
    times: [0, 4, 9, 12],
    beats: ["Withhold the subject", "Reveal one detail", "Arrive and hold"],
    frames: ["wide", "detail", "medium"],
  },
  demo: {
    title: "The demonstration",
    times: [0, 4, 12, 16],
    beats: ["Show the result first", "Demonstrate the step", "Repeat the payoff"],
    frames: ["medium", "detail", "medium"],
  },
  spot: {
    title: "The story spot",
    times: [0, 5, 18, 24],
    beats: ["Set the scene", "Follow the change", "Land the line"],
    frames: ["wide", "medium", "detail"],
  },
};

// frame grammar — what a frame means in stage coordinates, relative to a subject
// at the origin. these are cinematography, not arbitrary numbers: a wide establishes,
// a detail intimate, a medium converses.
const FRAMES = {
  wide: { x: 0.5, y: 2.6, z: 7.2, ly: 1.0 },
  detail: { x: 0.4, y: 1.5, z: 2.2, ly: 1.3 },
  medium: { x: 0.8, y: 1.7, z: 4.2, ly: 1.1 },
};

// composeShot — compile a template into a validated cue.
// actorLayer: "actor:courier" | "npc:0" — the subject the frames serve.
// The subject walks on during the first beat unless walkOn is false.
export function composeShot(templateName, { actorLayer = "actor:courier", walkOn = true } = {}) {
  const tpl = TEMPLATES[templateName];
  if (!tpl) throw new Error("no such template — the three are reveal, demo, spot");
  const [t0, t1, t2, t3] = tpl.times;
  const keys = [];

  // camera: one key per beat boundary, the frame language of that beat
  tpl.frames.forEach((frame, i) => {
    const f = FRAMES[frame];
    keys.push({
      layer: "camera",
      t: tpl.times[i],
      values: { x: f.x, y: f.y, z: f.z, lx: 0, ly: f.ly, lz: 0 },
    });
  });
  // the final beat holds its frame to the end — pin it
  const last = FRAMES[tpl.frames[tpl.frames.length - 1]];
  keys.push({ layer: "camera", t: t3, values: { x: last.x, y: last.y, z: last.z, lx: 0, ly: last.ly, lz: 0 } });

  // subject: the walk-on — offstage at zero, center by the end of beat one,
  // a slight settling turn through the middle beat, squared up for the payoff
  if (walkOn) {
    keys.push({ layer: actorLayer, t: t0, values: { x: -4.2, y: 0, z: -0.6, ry: 1.1 } });
    keys.push({ layer: actorLayer, t: t1, values: { x: 0, y: 0, z: 0.3, ry: 0.25 } });
    keys.push({ layer: actorLayer, t: t2, values: { x: 0, y: 0, z: 0.3, ry: -0.15 } });
    keys.push({ layer: actorLayer, t: t3, values: { x: 0, y: 0, z: 0.3, ry: 0 } });
  } else {
    keys.push({ layer: actorLayer, t: t0, values: { x: 0, y: 0, z: 0.3, ry: 0 } });
  }

  const cue = validateCue({
    format: "apex-cue-1",
    title: tpl.title.toLowerCase() + " — " + actorLayer,
    duration: t3,
    keys,
  });

  return {
    format: "apex-shot-1",
    template: templateName,
    beats: tpl.times.slice(0, -1).map((t, i) => ({ at: t, until: tpl.times[i + 1], beat: tpl.beats[i], frame: tpl.frames[i] })),
    cue,
  };
}

// shotSheet — the human-readable direction, for the shot list and the critic
export function shotSheet(shot) {
  return shot.beats.map((b) => `${b.at}s–${b.until}s  ${b.frame.padEnd(6)}  ${b.beat}`).join("\n");
}
