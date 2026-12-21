// agency.mjs — the capability registry and the interpreter.
// "The system needs to be smart enough to know what it can do" — so the truth of
// what the studio can do lives here, machine-readable, and the LLM translates
// natural language into it. Unknown ops are refused, not improvised.

// the registry IS the truth: every op maps to a real, existing studio capability.
// params use json-schema-ish shapes the model can copy exactly.
export const REGISTRY = {
  navigate: { args: { surface: "enum: world,city,film,direct,stage,cast,styles,production,image,music,voice,fabricate,library,arena" }, desc: "switch the studio to a surface" },
  say: { args: { text: "string" }, desc: "speak text aloud through the voice system (the host reads it back)" },
  read_script: { args: {}, desc: "read the current Direct script aloud, beat by beat" },
  generate_image: { args: { prompt: "string" }, desc: "generate a real image through ComfyUI into the Library" },
  pose_npc: { args: { pose: "enum: stand,wave,point,sit,crouch,cheer" }, desc: "pose the selected stage NPC" },
  anim_npc: { args: { mode: "enum: idle,walk,pose" }, desc: "set the selected NPC animation" },
  add_scene: { args: { title: "string" }, desc: "append a scene to the production shot list" },
  cut_scene: { args: { index: "number" }, desc: "remove scene number N from the production shot list (1-based)" },
  move_scene: { args: { from: "number", to: "number" }, desc: "reorder a scene in the shot list" },
  list_scenes: { args: {}, desc: "read out the current shot list" },
  record_start: { args: { surface: "enum: stage,world,city,film" }, desc: "start recording a surface as video" },
  record_stop: { args: {}, desc: "stop recording — the video lands in the Library" },
  snapshot: { args: {}, desc: "capture the stage as a still image into the Library" },
  export_library: { args: {}, desc: "download the whole Library as a zip" },
  plan_production: { args: { topic: "string" }, desc: "AI-plans a full production — scenes, shot types, durations, scripts — from a topic" },
  voice_scene: { args: { index: "number" }, desc: "generate voice clips for every spoken line of scene N — clips attach to the scene" },
  mix_scene_audio: { args: { index: "number" }, desc: "mix scene N voice clips into one audio track in the Library" },
  assemble_cut: { args: {}, desc: "assemble the final cut — scene recordings concatenated in shot-list order into one video" },
  script_write: { args: { text: "string" }, desc: "replace the Direct script with the given text" },
  script_append: { args: { text: "string" }, desc: "append lines to the Direct script" },
  cast_register: { args: { tag: "string", name: "string", role: "string", kind: "string", proportions: "string", palette: "string", wardrobe: "string", material: "string", voice: "string", notes: "string" }, desc: "register or update a character in the bible — locked visual identity referenced as @tag" },
  cast_list: { args: {}, desc: "list the registered cast — the character bible" },
  cast_forget: { args: { tag: "string" }, desc: "remove a character from the bible" },
  actor_summon: { args: { id: "enum: courier,tech,june,tomas" }, desc: "bring a rigged actor onto the stage — real skeleton, real animation clips" },
  actor_play: { args: { clip: "string" }, desc: "play an animation clip on the rigged actors (clip name or first clip if omitted)" },
  set_aspect: { args: { mode: "enum: wide,vertical,square" }, desc: "set the stage format — vertical for shorts, wide for landscape, square for feeds" },
  camera_rig: { args: { rig: "enum: locked,bullet_orbit,fpv_dive,crash_dolly,crane_reveal,handheld_track,parallax_pan", duration: "number, optional — seconds, default 4" }, desc: "perform a named cinematic camera move on the stage — one move per shot, the discipline" },
  cue_play: { args: { name: "string — the saved cue name" }, desc: "play a saved cue on the stage — actors and camera directed by the document" },
  cue_stop: { args: {}, desc: "stop the playing cue — control returns to the operator" },
  cue_list: { args: {}, desc: "list the saved cues — the shot shelf" },
  compose_shot: { args: { template: "enum: reveal,demo,spot", actor: "string, optional — actor id like courier/june, default courier", name: "string, optional — save the composed shot to the shelf under this name" }, desc: "compose a directed shot from a beat template — camera and blocking authored by structure, not improvisation" },
  subtitle_scene: { args: { index: "number" }, desc: "generate measured captions (SRT) for scene N from its voiced lines" },
  burn_subtitles: { args: { index: "number, optional — scene number; omit to caption the latest cut" }, desc: "burn captions into video — the shorts read muted, captions are the voice" },
  style_reverse: { args: { name: "string — template name, lowercase-hyphen", description: "string — the reference described in words" }, desc: "reverse-engineer a reference into a locked written style template" },
  style_list: { args: {}, desc: "who owns the look — list the style templates and which is active" },
  style_use: { args: { name: "string" }, desc: "lock a style template — generations and the planner must obey it" },
  style_forget: { args: { name: "string" }, desc: "remove a style template" },
  critique_video: { args: { frames: "number, optional — 2-4, default 3" }, desc: "pre-export review — vision model judges the latest recording against cast and style, honest verdict" },
  layer_list: { args: {}, desc: "what is on stage — the full honest inventory of layers, visible and hidden" },
  layer_summon_prop: { args: { kind: "enum: orbit-can,poster", name: "string, optional — layer name", brand: "string, optional — repainted brand", line: "string, optional — repainted tagline" }, desc: "summon a product prop as its own isolated layer — movable, removable, cue-directable" },
  layer_remove: { args: { target: "string — layer name or id, e.g. prop-1 or vid-1" }, desc: "remove a layer — the composite recomputes; removal is how footage gets reused" },
  layer_visibility: { args: { target: "string", visible: "boolean" }, desc: "hide or show a layer — composition by subtraction, nothing destroyed" },
  layer_video: { args: { artifact: "string — library artifact id like art-128a652a", name: "string, optional" }, desc: "put library footage on stage as a reusable component — old video becomes a movable layer" },
};

export function registryPrompt() {
  const lines = Object.entries(REGISTRY).map(([name, op]) => {
    const args = Object.entries(op.args).map(([k, v]) => k + ": " + v).join(", ");
    return "- " + name + "(" + args + ") — " + op.desc;
  }).join(String.fromCharCode(10));
  return `You are the agency layer of Apex Studio, a media production studio. Translate the user direction into operations.
Reply ONLY with a JSON array of operations, each {"op": name, ...args}. No prose, no markdown.
Available operations:
${lines}
If the request cannot be done with these operations, reply with an empty array [].
Examples:
"cut scene 2" -> [{"op":"cut_scene","index":2}]
"read the script back to me" -> [{"op":"read_script"}]
"record the stage" -> [{"op":"record_start","surface":"stage"}]
"make the npc walk then wave" -> [{"op":"anim_npc","mode":"walk"},{"op":"pose_npc","pose":"wave"}]`;
}

export function validateOps(ops) {
  if (!Array.isArray(ops)) return { ok: false, error: "not an array" };
  const clean = [];
  for (const raw of ops) {
    const o = (raw && typeof raw.args === "object" && raw.args !== null) ? { ...raw.args, op: raw.op } : raw;
    if (!o || typeof o.op !== "string") return { ok: false, error: "op missing name" };
    if (!(o.op in REGISTRY)) return { ok: false, error: "unknown op: " + o.op + " — refused, not improvised" };
    const spec = REGISTRY[o.op];
    const args = {};
    for (const key of Object.keys(spec.args)) {
      const optional = /optional/.test(spec.args[key]);
      if (o[key] === undefined && key in spec.args) {
        if (optional) continue; // absent optional args simply do not travel
        if (Object.keys(spec.args).length === 1) {
          // single-arg ops tolerate the value under any key the model chose
          const vals = Object.keys(o).filter(k => k !== "op" && k !== "args");
          if (vals.length) { args[key] = o[vals[0]]; continue; }
        }
        return { ok: false, error: o.op + " missing arg: " + key };
      }
      args[key] = o[key];
    }
    clean.push({ op: o.op, args });
  }
  return { ok: true, ops: clean };
}

// the deterministic layer. "cut scene 2" cannot wait two minutes for a GPU —
// the registry is closed and small, so the imperative core is pattern-matched
// in microseconds. The LLM handles only what these patterns honestly refuse.
export function interpretLocally(text) {
  const t = text.trim().toLowerCase();
  const num = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, first: 1, second: 2, third: 3, fourth: 4, fifth: 5 };
  const toNum = (w) => num[w] ?? (isNaN(Number(w)) ? null : Number(w));
  let m;

  // scene surgery — the exact phrases a director uses
  if ((m = t.match(/(?:cut|delete|remove|drop)\s+(?:the\s+)?scene\s+(\w+)/)) || (m = t.match(/(?:cut|delete|remove)\s+(?:the\s+)?(\w+)(?:st|nd|rd|th)?\s+scene/))) {
    const n = toNum(m[1]);
    if (n) return [{ op: "cut_scene", args: { index: n } }];
  }
  if ((m = t.match(/move\s+scene\s+(\w+)\s+to\s+(?:position\s+)?(\w+)/))) {
    const a = toNum(m[1]), b = toNum(m[2]);
    if (a && b) return [{ op: "move_scene", args: { from: a, to: b } }];
  }
  if ((m = t.match(/(?:add|new|create)\s+(?:a\s+)?scene(?:\s+(?:called|named|titled)\s+(.+))?/))) {
    return [{ op: "add_scene", args: { title: m[1] ? m[1].trim() : undefined } }];
  }
  if (/^(?:what|which|list|show)(?:\s+scenes|\s+are\s+(?:the|my)\s+scenes)?/.test(t) && /scene/.test(t)) {
    return [{ op: "list_scenes", args: {} }];
  }

  // navigation
  if ((m = t.match(/(?:go\s+to|open|show\s+me|switch\s+to|take\s+me\s+to)\s+(?:the\s+)?(\w+)/))) {
    const target = m[1];
    const SURFACES = ["world","city","film","direct","stage","cast","styles","production","image","music","voice","fabricate","library","arena","projects","connections"];
    if (SURFACES.includes(target)) return [{ op: "navigate", args: { surface: target } }];
  }

  // recording
  if (/^(?:start\s+)?record(?:ing)?\s+(?:the\s+)?(\w+)/.test(t) && !/stop/.test(t)) {
    const surf = (t.match(/record(?:ing)?\s+(?:the\s+)?(\w+)/) ?? [])[1];
    const SURFACES = ["world","city","film","stage"];
    if (surf && SURFACES.includes(surf)) return [{ op: "record_start", args: { surface: surf } }];
    if (/^record$/.test(t)) return [{ op: "record_start", args: { surface: "stage" } }];
  }
  if (!/final\s+cut/.test(t) && (/stop\s+record|end\s+(?:the\s+)?record|finish\s+record|that's\s+a\s+wrap|^cut\s*$|^stop\s*$|^stop\s+it\s*$/.test(t))) {
    // bare "stop" means the recording — the most consequential stoppable thing.
    // if nothing is recording the executor says so honestly.
    return [{ op: "record_stop", args: {} }];
  }

  // the cast
  if ((m = t.match(/(?:make\s+)?(?:the\s+)?(?:npc|actor|character|figure)\s+(?:should\s+)?(walk|idle|wave|point|sit|crouch|cheer)/))) {
    const v = m[1];
    if (v === "walk" || v === "idle") return [{ op: "anim_npc", args: { mode: v } }];
    return [{ op: "pose_npc", args: { pose: v } }];
  }
  if (/^(?:make\s+)?(?:him|her|them|it)\s+(walk|wave|sit|idle)/.test(t)) {
    const v = t.match(/(walk|wave|sit|idle)/)[1];
    return v === "walk" || v === "idle" ? [{ op: "anim_npc", args: { mode: v } }] : [{ op: "pose_npc", args: { pose: v } }];
  }

  // voice
  if ((m = t.match(/(?:say|speak|read)\s+["''](.+)["''`]?$/))) {
    return [{ op: "say", args: { text: m[1] } }];
  }
  if (/read\s+(?:me\s+)?(?:the\s+)?script|read\s+it\s+(?:back|aloud)|read\s+back/.test(t)) {
    return [{ op: "read_script", args: {} }];
  }

  // the critique
  if (/critique|review\s+(?:the\s+)?(?:video|recording|cut)|check\s+(?:the\s+)?(?:video|recording)|does\s+it\s+hold\s+up/.test(t)) {
    return [{ op: "critique_video", args: {} }];
  }

  // the style bible
  if ((m = t.match(/reverse.?engineer\s+(?:a\s+)?style\s+(?:called\s+|named\s+)?([a-z][a-z0-9-]*)\s+(?:from|as|using)[:\s]+(.+)/))) {
    return [{ op: "style_reverse", args: { name: m[1], description: m[2].trim() } }];
  }
  if (/^(?:list\s+)?(?:the\s+)?styles\??$|^what styles|^which styles/.test(t)) {
    return [{ op: "style_list", args: {} }];
  }
  if ((m = t.match(/(?:use|lock|activate|apply)\s+(?:the\s+)?style\s+([a-z][a-z0-9-]*)/)) || (m = t.match(/style\s+([a-z][a-z0-9-]*)\s+(?:locked|active)/))) {
    return [{ op: "style_use", args: { name: m[1] } }];
  }
  if ((m = t.match(/forget\s+(?:the\s+)?style\s+([a-z][a-z0-9-]*)/))) {
    return [{ op: "style_forget", args: { name: m[1] } }];
  }

  // captions
  if ((m = t.match(/(?:subtitle|caption)\s+(?:scene\s+)?(\w+)/))) {
    const n = toNum(m[1]);
    if (n) return [{ op: "subtitle_scene", args: { index: n } }];
  }
  if ((m = t.match(/burn\s+(?:the\s+)?(?:captions|subtitles)\s+(?:into|on|for)\s+scene\s+(\w+)/))) {
    const n = toNum(m[1]);
    if (n) return [{ op: "burn_subtitles", args: { index: n } }];
  }
  if (/burn\s+(?:the\s+)?(?:captions|subtitles)|caption\s+(?:the\s+)?(?:cut|video)/.test(t)) {
    return [{ op: "burn_subtitles", args: {} }];
  }

  // the direction layer — cues are shots as files
  if ((m = t.match(/(?:play|run|perform|shoot|direct)\s+(?:the\s+)?(?:cue|shot)\s+([a-z][a-z0-9-]*)/))) {
    return [{ op: "cue_play", args: { name: m[1] } }];
  }
  if ((m = t.match(/(?:play|run|perform|shoot|direct)\s+(?:the\s+)?([a-z][a-z0-9-]*)\s+(?:cue|shot)\s*$/))) {
    return [{ op: "cue_play", args: { name: m[1] } }];
  }
  if (/stop\s+(?:the\s+)?(?:cue|shot)|cut\s+(?:the\s+)?(?:cue|shot)|end\s+(?:the\s+)?(?:cue|shot)/.test(t)) {
    return [{ op: "cue_stop", args: {} }];
  }
  if (/(?:what|which|list|show)\s+(?:cues|shots)|(?:the\s+)?shot\s+shelf|cues?\s+(?:do\s+I\s+have|on\s+(?:the\s+)?shelf)/.test(t) && !/play|record|shot\s+list/.test(t)) {
    return [{ op: "cue_list", args: {} }];
  }
  if ((m = t.match(/compose\s+(?:a\s+)?(reveal|demo|spot)\s+(?:shot|cue)(?:\s+(?:with|for)\s+(?:the\s+)?(courier|tech|june|tomas))?(?:\s+(?:save[d]?\s+(?:it\s+)?as|called|named)\s+([a-z][a-z0-9-]*))?/))) {
    return [{ op: "compose_shot", args: { template: m[1], actor: m[2], name: m[3] } }];
  }
  if ((m = t.match(/compose\s+(?:a\s+)?shot\s+(?:with\s+(?:the\s+)?(courier|tech|june|tomas)\s+)?(?:save[d]?\s+as\s+([a-z][a-z0-9-]*)\s*)?$/))) {
    return [{ op: "compose_shot", args: { template: "reveal", actor: m[1], name: m[2] } }];
  }

  // the layer system — everything on stage is a component
  if ((m = t.match(/summon\s+(?:the\s+)?(orbit[\s-]?can|poster|product)(?:\s+(?:called|named|as)\s+([a-z][a-z0-9-]*))?/)) ||
      (m = t.match(/(?:put|place|add)\s+(?:the\s+)?(orbit[\s-]?can|poster|product)\s+on\s+(?:the\s+)?stage(?:\s+(?:called|named|as)\s+([a-z][a-z0-9-]*))?/))) {
    const kind = /poster/.test(m[1]) ? "poster" : "orbit-can";
    return [{ op: "layer_summon_prop", args: { kind, name: m[2] } }];
  }
  if ((m = t.match(/put\s+(?:the\s+)?(art-[a-f0-9]+)\s+on\s+(?:the\s+)?stage/)) ||
      (m = t.match(/(?:reuse|add|place)\s+(?:the\s+)?(?:footage|recording|video|take)\s+(art-[a-f0-9]+)/))) {
    return [{ op: "layer_video", args: { artifact: m[1] } }];
  }
  if ((m = t.match(/(?:put|reuse)\s+(?:the\s+)?(?:last|latest)\s+(?:recording|take|footage)\s+on\s+(?:the\s+)?stage/))) {
    return [{ op: "layer_video", args: { artifact: "latest" } }];
  }
  if ((m = t.match(/remove\s+(?:the\s+)?([a-z0-9-]*(?:can|poster|prop|vid|video|layer)[a-z0-9-]*)\s*(?:layer)?\s*$/)) ||
      (m = t.match(/remove\s+(?:the\s+)?layer\s+([a-z][a-z0-9-]*)/)) ||
      (m = t.match(/(?:delete|drop)\s+(?:the\s+)?layer\s+([a-z][a-z0-9-]*)/))) {
    return [{ op: "layer_remove", args: { target: m[1] } }];
  }
  if ((m = t.match(/hide\s+(?:the\s+)?([a-z0-9-]*(?:can|poster|prop|vid|video|layer)[a-z0-9-]*)\s*(?:layer)?\s*$/))) {
    return [{ op: "layer_visibility", args: { target: m[1], visible: false } }];
  }
  if ((m = t.match(/(?:show|unhide)\s+(?:the\s+)?([a-z0-9-]*(?:can|poster|prop|vid|video|layer)[a-z0-9-]*)\s*(?:layer)?\s*$/))) {
    return [{ op: "layer_visibility", args: { target: m[1], visible: true } }];
  }
  if (/(?:what|which)\s+(?:is\s+)?(?:on\s+(?:the\s+)?stage|layers)|list\s+(?:the\s+)?layers|layer\s+(?:inventory|stack)/.test(t)) {
    return [{ op: "layer_list", args: {} }];
  }

  // camera rigs — the seven named moves
  if ((m = t.match(/(bullet[\s-]?time|bullet\s+orbit|360\s*orbit)/))) {
    return [{ op: "camera_rig", args: { rig: "bullet_orbit" } }];
  }
  if ((m = t.match(/(fpv|dive)/)) && /cam|dive|fpv|fly/.test(t)) {
    return [{ op: "camera_rig", args: { rig: "fpv_dive" } }];
  }
  if ((m = t.match(/(crash\s+dolly|dolly\s+(?:in|zoom)|push\s+in)/))) {
    return [{ op: "camera_rig", args: { rig: "crash_dolly" } }];
  }
  if ((m = t.match(/(crane|reveal|rise|crane\s+up)/)) && !/record/.test(t)) {
    return [{ op: "camera_rig", args: { rig: "crane_reveal" } }];
  }
  if ((m = t.match(/(handheld|kinetic\s+track|tracking\s+shot)/))) {
    return [{ op: "camera_rig", args: { rig: "handheld_track" } }];
  }
  if ((m = t.match(/(parallax|pan\s+(?:across|around))/))) {
    return [{ op: "camera_rig", args: { rig: "parallax_pan" } }];
  }
  if (/lock(?:ed)?\s+(?:the\s+)?(?:camera|tripod|shot)|tripod/.test(t)) {
    return [{ op: "camera_rig", args: { rig: "locked" } }];
  }
  if (/orbit\s+(?:the\s+)?(?:camera|around|stage)/.test(t)) {
    return [{ op: "camera_rig", args: { rig: "bullet_orbit" } }];
  }

  // format
  if (/(?:go|make|switch|set).*(?:vertical|9:16|portrait|shorts\s+format)/.test(t) || /^vertical$/.test(t)) {
    return [{ op: "set_aspect", args: { mode: "vertical" } }];
  }
  if (/(?:go|make|switch|set).*(?:wide|16:9|landscape)/.test(t) && /format|aspect|stage|wide|landscape/.test(t)) {
    return [{ op: "set_aspect", args: { mode: "wide" } }];
  }

  // rigged actors
  if ((m = t.match(/(?:bring|summon|add|load|cast)(?:\s+(?:in|out|the))?\s+(?:the\s+)?(courier|tech|june|tomas)/))) {
    return [{ op: "actor_summon", args: { id: m[1] } }];
  }
  if (/^(?:the\s+)?(courier|tech|june|tomas)(?:\s+on\s+(?:the\s+)?stage)?$/.test(t)) {
    return [{ op: "actor_summon", args: { id: t.match(/(courier|tech|june|tomas)/)[1] } }];
  }

  // the character bible
  if ((m = t.match(/(?:register|add|lock|create)(?:\s+(?:a|an|the))?\s+(?:new\s+)?(?:character|cast\s+member|actor)(?:\s+(?:called|named|as))?\s+(?:@?(\w+))?/)) && m[1]) {
    return [{ op: "cast_register", args: { tag: m[1].toLowerCase(), name: m[1] } }];
  }
  if ((m = t.match(/(?:register|lock)\s+@?(\w+)\s+(?:as\s+(?:a\s+|an\s+)?(.+))?/)) && /character|cast|bible/.test(t)) {
    return [{ op: "cast_register", args: { tag: m[1].toLowerCase(), name: m[1], kind: m[2] ? m[2].trim() : undefined } }];
  }
  if (/(?:who'?s|who is|list|show)\s+(?:in\s+)?(?:the\s+)?cast|(?:the\s+)?character\s+bible|cast\s+list/.test(t) && !/register|add|forget|remove/.test(t)) {
    return [{ op: "cast_list", args: {} }];
  }
  if ((m = t.match(/(?:forget|remove|delete)\s+@?(\w+)(?:\s+from\s+the\s+(?:cast|bible))?/)) && !/scene/.test(t)) {
    return [{ op: "cast_forget", args: { tag: m[1].toLowerCase() } }];
  }

  // the production grammar
  if ((m = t.match(/(?:plan|write|draft|create)\s+(?:a\s+)?(?:production|episode|podcast|show|video)(?:\s+(?:about|on|for)\s+(.+))?/))) {
    return [{ op: "plan_production", args: { topic: m[1] ? m[1].trim() : t } }];
  }
  if (/^plan\s+(.+)/.test(t) && !/scene/.test(t)) {
    return [{ op: "plan_production", args: { topic: t.replace(/^plan\s+/, "") } }];
  }
  if ((m = t.match(/voice\s+scene\s+(\w+)/))) {
    const n = toNum(m[1]);
    if (n) return [{ op: "voice_scene", args: { index: n } }];
  }
  if ((m = t.match(/mix\s+(?:scene\s+)?(\w+)?\s*(?:audio)?$/)) && /mix/.test(t)) {
    const n = m[1] ? toNum(m[1]) : null;
    if (n) return [{ op: "mix_scene_audio", args: { index: n } }];
  }
  if (/assemble|final\s+cut|cut\s+it\s+together|put\s+it\s+together/.test(t)) {
    return [{ op: "assemble_cut", args: {} }];
  }

  // export & capture
  if (/^snap|^screenshot|^capture\s+(?:the\s+)?(?:stage|still)/.test(t)) return [{ op: "snapshot", args: {} }];
  if (/export\s+(?:the\s+)?library|download\s+(?:the\s+)?library|zip\s+(?:the\s+)?library/.test(t)) return [{ op: "export_library", args: {} }];

  return null; // honestly refused — the LLM gets its chance
}
