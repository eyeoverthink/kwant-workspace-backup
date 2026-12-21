// agency-client.js — the hands. The server translates; the registry validates;
// this executes against the real studio. Every execution leaves a receipt in the bar.
// If an op cannot execute honestly (surface missing, npc absent) the receipt says so.
export function createAgency({ state, show, speak, companion }) {
  // a director never repeats himself: wait for a surface's async mount instead of bouncing
  async function awaitLab(timeoutMs = 8000) {
    if (state.lab && state.surface === "stage") return true;
    if (state.surface !== "stage") show("stage");
    const t0 = Date.now();
    while ((!state.lab || state.surface !== "stage") && Date.now() - t0 < timeoutMs) await new Promise(r => setTimeout(r, 200));
    return !!state.lab && state.surface === "stage";
  }

  // layer resolution — exact id first, then name substring, honest null when nothing answers.
  // "the can" finds prop layers whose name holds it; ambiguity resolves to the first match
  // and the receipt names what was hit, never hides it.
  function findLayer(lab, target) {
    if (!target) return null;
    const t = String(target).toLowerCase().replace(/^(prop|video|actor|npc):/, "");
    const inv = lab.layerInventory();
    const exact = inv.find(l => l.layer.toLowerCase() === String(target).toLowerCase()
      || l.layer.split(":")[1]?.toLowerCase() === t);
    if (exact) return exact.layer;
    const fuzzy = inv.find(l => l.name.toLowerCase().includes(t) || l.layer.toLowerCase().includes(t));
    return fuzzy?.layer ?? null;
  }

  const executors = {
    navigate: ({ surface }) => { show(surface); return "on " + surface; },
    say: async ({ text }) => { await speak(text); return "spoken"; },
    read_script: async () => {
      const ta = document.querySelector(".surface.active textarea") ?? document.querySelector("textarea");
      if (!ta || !ta.value.trim()) return "no script to read — write one first";
      const lines = ta.value.split(String.fromCharCode(10)).filter(l => l.trim() && !/^(SCENE|CAMERA)/i.test(l.trim()));
      for (const line of lines.slice(0, 20)) {
        const text = line.replace(/^(HOST|COHOST|NARRATOR):\s*/i, "");
        if (text.trim()) await speak(text);
      }
      return "read " + Math.min(lines.length, 20) + " lines";
    },
    generate_image: async ({ prompt }) => {
      show("image");
      const ta = document.querySelector(".surface.active textarea");
      if (ta) { ta.value = prompt; ta.dispatchEvent(new Event("input")); }
      const btns = [...document.querySelectorAll(".surface.active button")];
      const go = btns.find(b => /generate/i.test(b.textContent));
      if (go && !go.disabled) { go.click(); return "generating — " + prompt.slice(0, 40); }
      return "image surface not ready (provider offline?)";
    },
    pose_npc: async ({ pose }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      state.lab.poseSelected(pose);
      return "posed " + pose;
    },
    anim_npc: async ({ mode }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      state.lab.setAnimSelected(mode);
      return "animating " + mode;
    },
    add_scene: ({ title }) => {
      if (!state.project.scenes) state.project.scenes = [];
      state.project.scenes.push({ title: title ?? "SCENE " + (state.project.scenes.length + 1), type: "forge3d-scene", script: "", duration: 30, beats: [] });
      return "scene added — " + (title ?? "untitled") + " (" + state.project.scenes.length + " total)";
    },
    cut_scene: ({ index }) => {
      const scenes = state.project.scenes ?? [];
      const i = Number(index) - 1;
      if (i < 0 || i >= scenes.length) return "no scene " + index + " — the list has " + scenes.length;
      const gone = scenes.splice(i, 1)[0];
      if (state.surface === "production") show("production");
      return "cut scene " + index + " (" + (gone.title ?? "untitled").slice(0, 30) + ")";
    },
    move_scene: ({ from, to }) => {
      const scenes = state.project.scenes ?? [];
      const f = Number(from) - 1, t = Number(to) - 1;
      if (f < 0 || f >= scenes.length || t < 0 || t >= scenes.length) return "move out of range — " + scenes.length + " scenes";
      const [sc] = scenes.splice(f, 1);
      scenes.splice(t, 0, sc);
      return "moved scene " + from + " to " + to;
    },
    list_scenes: () => {
      const scenes = state.project.scenes ?? [];
      if (!scenes.length) return "the shot list is empty";
      return scenes.map((s, i) => (i + 1) + ". " + (s.title ?? "untitled")).join(" · ");
    },
    record_start: async ({ surface }) => {
      if (window.apexRecorder?.active?.()) return "already recording";
      if (state.surface !== surface) show(surface);
      if (surface === "film") {
        // Forge3D renders on demand and hidden canvases do not repaint at all —
        // put the inner app on its Studio view or the capture is a still life
        try {
          const frame = document.querySelector(".surface.active iframe");
          if (frame) {
            const doc = frame.contentDocument;
            const studioBtn = [...doc.querySelectorAll("button")].find(b => /^Studio/.test(b.textContent.trim()));
            if (studioBtn) studioBtn.click();
          }
        } catch {}
      }
      // wait for the surface's canvas to actually exist — recording an absent canvas is a lie
      const t0 = Date.now();
      let canvas = null;
      while (Date.now() - t0 < 8000) {
        const host = document.querySelector(".surface.active") ?? document.body;
        canvas = host.querySelector("canvas");
        if (!canvas) {
          const frame = host.querySelector("iframe");
          if (frame) try { canvas = frame.contentDocument.querySelector("canvas"); } catch {}
        }
        if (canvas && canvas.width > 100) break;
        await new Promise(r => setTimeout(r, 200));
      }
      if (!canvas) return "no canvas appeared on " + surface + " — nothing honest to record";
      return window.apexRecordStart ? window.apexRecordStart() : "recorder missing";
    },
    record_stop: () => window.apexRecordStop ? window.apexRecordStop() : "recorder missing",
    snapshot: () => {
      if (!state.lab) return "no stage mounted";
      const b = [...document.querySelectorAll(".surface.active button")].find(x => /snap/i.test(x.textContent));
      if (b) { b.click(); return "snapped"; }
      return "snapshot button not found";
    },
    export_library: () => {
      const a = document.createElement("a");
      a.href = companion + "/api/export/library.zip";
      a.click();
      return "exporting zip";
    },
    plan_production: async ({ topic }) => {
      try {
        const r = await fetch(companion + "/api/production/plan", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ topic: topic ?? "untitled production" }),
        });
        const d = await r.json();
        if (!d.scenes?.length) return "the planner refused: " + (d.error ?? "no scenes");
        state.project.scenes = d.scenes.map(sc => ({ ...sc, beats: [] }));
        // the Direct script derives itself from the plan — one surface feeds the other
        const scriptLines = [];
        for (const sc of d.scenes) {
          scriptLines.push("SCENE: " + sc.title);
          for (const line of (sc.script ?? "").split(String.fromCharCode(10))) {
            if (line.trim()) scriptLines.push(line.trim());
          }
          scriptLines.push("");
        }
        state.project.plannedScript = scriptLines.join(String.fromCharCode(10));
        show("production");
        return "planned — " + d.scenes.length + " scenes, " + d.scenes.reduce((a, x) => a + x.duration, 0) + "s total — the shot list is live";
      } catch (e) { return "planner unreachable: " + e.message; }
    },
    voice_scene: async ({ index }) => {
      const scenes = state.project.scenes ?? [];
      const sc = scenes[Number(index) - 1];
      if (!sc) return "no scene " + index + " — the list has " + scenes.length;
      const lines = (sc.script ?? "").split(String.fromCharCode(10)).filter(l => l.trim());
      if (!lines.length) return "scene " + index + " has no spoken lines";
      if (!sc.voiceClips) sc.voiceClips = [];
      const voiceFor = (speaker) => /cohost/i.test(speaker) ? "en-US-AvaMultilingualNeural" : "en-US-AndrewMultilingualNeural";
      let done = 0;
      for (const line of lines.slice(0, 12)) {
        const mm = line.match(/^(HOST|COHOST|NARRATOR):\s*(.+)/i);
        const speaker = mm ? mm[1] : "HOST";
        const text = mm ? mm[2] : line;
        try {
          const r = await fetch(companion + "/api/generate/edge", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ input: text, voice: voiceFor(speaker) }),
          });
          if (!r.ok) continue;
          const d = await r.json();
          const ar = await fetch(companion + "/api/media", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ kind: "voice", surface: "production", ext: "mp3", dataBase64: d.dataBase64, prompt: text.slice(0, 150), provenance: "scene " + index + " line — " + speaker + " via " + d.voice + " — voice-continuity: one speaker one voice" }),
          });
          const ad = await ar.json();
          if (ar.ok) {
            sc.voiceClips.push(ad.id);
            if (!sc.voiceLines) sc.voiceLines = [];
            sc.voiceLines.push({ id: ad.id, speaker, text: text.trim() });
            done++;
          }
        } catch {}
      }
      return "voiced " + done + " of " + Math.min(lines.length, 12) + " lines — clips attached to scene " + index;
    },
    mix_scene_audio: async ({ index }) => {
      const scenes = state.project.scenes ?? [];
      const sc = scenes[Number(index) - 1];
      if (!sc) return "no scene " + index;
      if (!sc.voiceClips?.length) return "scene " + index + " has no voice clips — voice it first";
      try {
        const r = await fetch(companion + "/api/production/mix-audio", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ ids: sc.voiceClips, label: "scene " + index + " — " + (sc.title ?? "untitled") }),
        });
        const d = await r.json();
        if (!r.ok) return "mix failed honestly: " + (d.error ?? r.status);
        sc.mixArtifact = d.id;
        return "mixed — " + sc.voiceClips.length + " clips layered, artifact " + d.id + " in the Library";
      } catch (e) { return "mix unreachable: " + e.message; }
    },
    assemble_cut: async () => {
      try {
        const lib = await (await fetch(companion + "/api/media")).json();
        const recordings = lib.filter(a => a.kind === "recording" && a.ext === "mp4").sort((a, b) => a.at - b.at);
        if (recordings.length < 2) return "need at least 2 recordings in the Library — record scenes first, then cut them together";
        const r = await fetch(companion + "/api/production/assemble", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ ids: recordings.map(x => x.id) }),
        });
        const d = await r.json();
        if (!r.ok) return "assembly failed honestly: " + (d.error ?? r.status);
        return "the final cut — " + recordings.length + " recordings in order, artifact " + d.id + " in the Library";
      } catch (e) { return "assembly unreachable: " + e.message; }
    },
    subtitle_scene: async ({ index }) => {
      const scenes = state.project.scenes ?? [];
      const sc = scenes[Number(index) - 1];
      if (!sc) return "no scene " + index + " — the list has " + scenes.length;
      if (!sc.voiceLines?.length) return "scene " + index + " has no voiced lines — voice it first, captions need real audio";
      try {
        const r = await fetch(companion + "/api/production/subtitles", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ entries: sc.voiceLines, label: "scene " + index + " — " + (sc.title ?? "untitled") }),
        });
        const d = await r.json();
        if (!r.ok) return "subtitles failed honestly: " + (d.error ?? r.status);
        sc.subtitlesId = d.id;
        return "captions measured — " + d.entries + " lines over " + d.totalSeconds + "s, artifact " + d.id + (d.skipped?.length ? " (" + d.skipped.length + " honestly skipped)" : "");
      } catch (e) { return "subtitles unreachable: " + e.message; }
    },
    burn_subtitles: async ({ index }) => {
      // burn scene N captions into the scene recording — or the latest cut if no index
      const scenes = state.project.scenes ?? [];
      let videoId = null, srtId = null, label = "";
      if (index) {
        const sc = scenes[Number(index) - 1];
        if (!sc) return "no scene " + index;
        if (!sc.subtitlesId) return "scene " + index + " has no captions — subtitle it first";
        if (!sc.recordingId) return "scene " + index + " has no recording linked — honest refusal, recordings are not scene-linked yet";
        videoId = sc.recordingId; srtId = sc.subtitlesId; label = "scene " + index;
      } else {
        try {
          const lib = await (await fetch(companion + "/api/media")).json();
          const cut = lib.filter(a => (a.kind === "final-cut" || a.kind === "recording") && a.ext === "mp4").sort((a, b) => b.at - a.at)[0];
          const sub = lib.filter(a => a.kind === "subtitles").sort((a, b) => b.at - a.at)[0];
          if (!cut) return "no video in the Library to caption";
          if (!sub) return "no subtitles in the Library — subtitle a scene first";
          videoId = cut.id; srtId = sub.id; label = "the latest cut";
        } catch (e) { return "library unreachable: " + e.message; }
      }
      try {
        const r = await fetch(companion + "/api/production/burn", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ video: videoId, subtitles: srtId, label }),
        });
        const d = await r.json();
        if (!r.ok) return "burn failed honestly: " + (d.error ?? r.status);
        return "captions burned into " + label + " — artifact " + d.id + " in the Library";
      } catch (e) { return "burn unreachable: " + e.message; }
    },
    style_reverse: async ({ name, description }) => {
      try {
        const r = await fetch(companion + "/api/styles/reverse", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ name, description }),
        });
        const d = await r.json();
        if (!r.ok) return "reverse-engineering refused honestly: " + (d.error ?? r.status);
        const t = d.template;
        const keys = Object.keys(t.traits).length;
        return "@" + t.name + " locked — " + keys + " traits written from the " + d.pathUsed + " reference" + (t.negative ? ", never: " + t.negative.slice(0, 60) : "");
      } catch (e) { return "style endpoint unreachable: " + e.message; }
    },
    style_list: async () => {
      try {
        const d = await (await fetch(companion + "/api/styles")).json();
        const names = Object.keys(d.styles ?? {});
        if (!names.length) return "no style templates yet — reverse-engineer a reference first";
        return names.length + " template" + (names.length > 1 ? "s" : "") + ": " + names.map(n => n + (d.active === n ? " (LOCKED)" : "")).join(", ");
      } catch (e) { return "styles unreachable: " + e.message; }
    },
    style_use: async ({ name }) => {
      try {
        const r = await fetch(companion + "/api/styles/active", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ name }),
        });
        const d = await r.json();
        if (!r.ok) return "lock refused: " + (d.error ?? r.status);
        return d.active ? "the style is locked — generation and planning obey @" + d.active + " now" : "style lock released";
      } catch (e) { return "styles unreachable: " + e.message; }
    },
    style_forget: async ({ name }) => {
      try {
        const r = await fetch(companion + "/api/styles/" + encodeURIComponent(name), { method: "DELETE" });
        const d = await r.json();
        if (!r.ok) return "forget refused: " + (d.error ?? r.status);
        return "@" + d.removed + " forgotten — " + d.count + " remain";
      } catch (e) { return "styles unreachable: " + e.message; }
    },
    critique_video: async ({ frames }) => {
      // find the reviewable: latest recording or cut in the library
      let target = null;
      try {
        const lib = await (await fetch(companion + "/api/media")).json();
        target = lib.filter(a => ["recording", "final-cut", "captioned-video"].includes(a.kind) && a.ext === "mp4").sort((a, b) => b.at - a.at)[0];
      } catch (e) { return "library unreachable: " + e.message; }
      if (!target) return "nothing recorded yet — critique needs a patient zero";
      try {
        const r = await fetch(companion + "/api/critique", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ artifact: target.id, frames: frames ?? 3 }),
        });
        const d = await r.json();
        if (!r.ok) return "critique refused honestly: " + (d.error ?? r.status);
        const s = d.synthesis ?? {};
        const verdict = s.verdict ?? "unparsed";
        return "the critic has seen " + d.framesReviewed + " frames — verdict: " + verdict.toUpperCase() + (s.summary ? " — " + String(s.summary).slice(0, 140) : "") + " — full review artifact " + d.critiqueId;
      } catch (e) { return "critique unreachable: " + e.message; }
    },
    camera_rig: async ({ rig, duration }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      const started = state.lab.cameraRig(rig, duration ?? 4);
      return started ? "camera: " + started + " — one move, then stillness" : "no such rig honestly — the seven are locked, bullet_orbit, fpv_dive, crash_dolly, crane_reveal, handheld_track, parallax_pan";
    },
    cue_play: async ({ name }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      try {
        const r = await fetch(companion + "/api/cues/" + encodeURIComponent(String(name ?? "").toLowerCase()));
        if (!r.ok) return "no such cue honestly — the shelf has only what was saved";
        const doc = await r.json();
        const result = state.lab.playCue(doc.cue);
        const un = result.unresolved.length ? " — unresolved layers honestly reported: " + result.unresolved.join(", ") : "";
        return "the shot plays: " + result.title + " — " + result.duration + "s of directed time" + un;
      } catch (e) {
        const msg = String(e.message ?? e);
        return msg.includes("apex-cue-1") || msg.includes("Key") || msg.includes("range")
          ? "the document was refused at the boundary: " + msg.slice(0, 90)
          : "cue playback failed honestly: " + msg.slice(0, 60);
      }
    },
    cue_stop: async () => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      const stopped = state.lab.stopCue();
      return stopped ? "the shot " + stopped + " is cut — control returns to your hand" : "no cue was playing — honestly nothing to stop";
    },
    cue_list: async () => {
      try {
        const r = await fetch(companion + "/api/cues");
        const cues = await r.json();
        if (!cues.length) return "the shot shelf is empty — cues are saved shots, waiting to be authored";
        return cues.length + " shot" + (cues.length > 1 ? "s" : "") + " on the shelf: " + cues.map(c => c.name + " (" + (c.duration ?? "?") + "s)").join(", ");
      } catch (e) { return "the shelf is unreachable: " + e.message; }
    },

    // ——— the layer system: everything on stage is a component ———
    layer_list: async () => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      const inv = state.lab.layerInventory();
      const lines = inv.map(l =>
        (l.visible ? "• " : "◦ ") + l.layer + " — " + l.name + (l.removable ? " (removable)" : "") + (l.visible ? "" : " — hidden"));
      return inv.length + " layers in the composite:\n" + lines.join("\n");
    },
    layer_summon_prop: async ({ kind, name, brand, line, tint }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      try {
        const r = state.lab.addProp(kind ?? "orbit-can", { name, brand, line, tint, id: name ? name.replace(/[^a-zA-Z0-9_-]/g, "-") : undefined });
        return "the " + (kind ?? "orbit-can") + " stands on stage as layer " + r.layer + " — grab it to move it, cue it like any actor, remove it when the shot is done";
      } catch (e) { return "the factory refused honestly: " + String(e.message ?? e).slice(0, 90); }
    },
    layer_remove: async ({ target }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      const hit = findLayer(state.lab, target);
      if (!hit) return "no layer answers to " + target + " — the inventory: " + state.lab.layerInventory().map(l => l.layer).join(", ");
      const removed = state.lab.removeLayer(hit);
      return removed
        ? "the layer is removed — " + removed + " leaves the composite. old footage, new parts: everything is reusable"
        : "that layer will not leave — only prop and video layers are removable; bodies are cast, not props";
    },
    layer_visibility: async ({ target, visible }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      const hit = findLayer(state.lab, target);
      if (!hit) return "no layer answers to " + target + " honestly";
      const ok = state.lab.setLayerVisible(hit, visible !== false);
      return ok
        ? (visible !== false ? "the layer shows again — composition by addition" : "the layer hides — composition by subtraction, nothing destroyed")
        : "visibility refused honestly for " + hit;
    },
    layer_video: async ({ artifact, name }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      try {
        let id = artifact;
        if (!id || id === "latest") {
          const r = await fetch(companion + "/api/media");
          const items = await r.json();
          const vids = items.filter(i => ["mp4", "webm"].includes(i.ext));
          if (!vids.length) return "the library holds no footage yet — record something first";
          id = vids[0].id;
        }
        const res = state.lab.addVideoPlane(companion + "/api/media/" + id, { name: name ?? id });
        return "footage " + id + " plays on stage as layer " + res.layer + " — muted picture, movable, removable. reuse is the point";
      } catch (e) { return "the footage layer failed honestly: " + String(e.message ?? e).slice(0, 90); }
    },
    compose_shot: async ({ template, actor, name }) => {
      try {
        const saveName = name ?? ((template ?? "reveal") + "-" + (actor ?? "courier"));
        const r = await fetch(companion + "/api/shots/compose", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ template, actor: actor ? "actor:" + actor : undefined, save: saveName }),
        });
        const d = await r.json();
        if (!r.ok) return "composition refused honestly: " + (d.error ?? r.status);
        return "the " + template + " is composed — " + d.duration + "s, " + d.beats + " beats, saved as \"" + d.saved + "\" — say \"shoot the " + d.saved + " shot\" and it plays";
      } catch (e) { return "composition unreachable: " + e.message; }
    },
    set_aspect: async ({ mode }) => {
      state.stageAspect = mode;
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      state.lab.setAspect(mode);
      return "the stage is " + mode + " now — compose for what you ship";
    },
    actor_summon: async ({ id }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      try {
        const actor = await state.lab.addActor(id);
        const info = state.lab.actorInfo(id);
        return "the " + id + " is on stage — " + info.bones + " bones, " + (info.clips.length ? info.clips.length + " clips playing" : "rigged, awaiting clips");
      } catch (e) { return "summon failed honestly: " + String(e.message ?? e).slice(0, 60); }
    },
    actor_play: async ({ clip }) => {
      if (!await awaitLab()) return "the stage never mounted — honestly refused";
      if (!state.lab.actors?.length) return "no rigged actors on stage — summon one first";
      const played = state.lab.playActorClip(null, clip);
      return played ? "playing " + played : "no such clip honestly";
    },
    cast_register: async ({ tag, name, role, kind, proportions, palette, wardrobe, material, voice, notes }) => {
      try {
        const r = await fetch(companion + "/api/cast", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ tag, name, role, kind, proportions, palette: typeof palette === "string" ? palette.split(",").map(s => s.trim()).filter(Boolean) : palette, wardrobe, material, voice, notes }),
        });
        const d = await r.json();
        if (!r.ok) return "registration refused: " + (d.error ?? r.status);
        return "@" + d.member.tag + " locked in the bible — " + d.member.name + " (" + d.count + " in cast)";
      } catch (e) { return "bible unreachable: " + e.message; }
    },
    cast_list: async () => {
      try {
        const d = await (await fetch(companion + "/api/cast")).json();
        if (!d.members?.length) return "the bible is empty — register a character first";
        const line = d.members.map(m => "@" + m.tag + " " + m.name + (m.role ? " (" + m.role + ")" : "")).join(", ");
        return d.members.length + " in cast: " + line;
      } catch (e) { return "bible unreachable: " + e.message; }
    },
    cast_forget: async ({ tag }) => {
      try {
        const t = String(tag ?? "").replace(/^@/, "");
        const r = await fetch(companion + "/api/cast/" + encodeURIComponent(t), { method: "DELETE" });
        const d = await r.json();
        if (!r.ok) return "forget refused: " + (d.error ?? r.status);
        return "@" + d.removed + " forgotten — " + d.count + " remain";
      } catch (e) { return "bible unreachable: " + e.message; }
    },
    script_write: ({ text }) => {
      show("direct");
      return new Promise(res => setTimeout(() => {
        const ta = document.querySelector(".surface.active textarea");
        if (!ta) return res("direct surface not ready");
        ta.value = text;
        ta.dispatchEvent(new Event("input"));
        res("script written — " + text.split(String.fromCharCode(10)).length + " lines");
      }, 400));
    },
    script_append: ({ text }) => {
      const ta = document.querySelector(".surface.active textarea") ?? document.querySelector("textarea");
      if (!ta) { show("direct"); return "opening direct — append again"; }
      ta.value += (ta.value.endsWith(String.fromCharCode(10)) ? "" : String.fromCharCode(10)) + text;
      ta.dispatchEvent(new Event("input"));
      return "appended";
    },
  };

  return {
    registrySize: 0,
    async execute(ops) {
      const receipts = [];
      for (const o of ops) {
        const fn = executors[o.op];
        if (!fn) { receipts.push({ op: o.op, receipt: "no executor — honestly refused" }); continue; }
        try { receipts.push({ op: o.op, receipt: await fn(o.args ?? o) }); }
        catch (e) { receipts.push({ op: o.op, receipt: "failed honestly: " + e.message }); }
      }
      return receipts;
    },
  };
}
