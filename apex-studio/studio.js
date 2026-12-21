// Apex Studio — surface logic. The one law: everything says what it
// actually is. Capability badges are measured, never assumed.
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const k of kids) n.append(k);
  return n;
};

// ---------- companion detection ----------
const COMPANION = location.protocol.startsWith("http") ? location.origin : "http://127.0.0.1:5179";
const state = { companion: false, caps: null, surface: "film", project: { scenes: [], arena: [], agents: null } };

async function detectCompanion() {
  try {
    const r = await fetch(COMPANION + "/api/capabilities", { signal: AbortSignal.timeout(2000) });
    if (!r.ok) throw 0;
    state.caps = await r.json();
    state.companion = true;
  } catch {
    state.companion = false;
  }
  $("#comp-dot").className = "dot " + (state.companion ? "on" : "off");
  $("#comp-text").textContent = state.companion
    ? "companion: live — persistence, providers, approvals"
    : "companion: absent — file mode, local-procedural only";
  refreshBadges();
  checkApprovals();
}

function badge(kind, text) {
  return `<span class="badge ${kind}">${text}</span>`;
}
function capBadges(providerKey, localLabel) {
  if (!state.companion) return badge("local", localLabel + " · file mode");
  const p = state.caps?.providers?.[providerKey];
  if (p?.reachable) return badge("provider", providerKey + " · live") + badge("companion", "companion");
  return badge("local", localLabel) + badge("unavailable", providerKey + " unreachable");
}

// ---------- surfaces ----------
const SURFACES = [
  { id: "world", glyph: "🌍", label: "World", note: "the live mirror — agents where they REALLY are" },
  { id: "city", glyph: "🌆", label: "City", note: "the studio renders itself — every artifact a building" },
  { id: "film", glyph: "🎬", label: "Film", note: "the verified-geometry crew — the real Forge3D, embedded whole" },
  { id: "direct", glyph: "🎥", label: "Direct", note: "write the script — the floor plan derives itself live" },
  { id: "stage", glyph: "🧍", label: "Stage", note: "parametric articulated NPCs — pose, animate, direct" },
  { id: "cast", glyph: "📖", label: "Cast", note: "the character bible — register once, identity compiles forever" },
  { id: "styles", glyph: "🎭", label: "Styles", note: "the style bible — reverse-engineer a reference, lock the look" },
  { id: "production", glyph: "📋", label: "Production", note: "shot lists for real content — podcasts, footage, renders" },
  { id: "image", glyph: "🎨", label: "Image", note: "provider-backed generation or honest procedural art" },
  { id: "music", glyph: "🎼", label: "Music", note: "seeded synthesis — real PCM, no paid API" },
  { id: "voice", glyph: "🎙", label: "Voice", note: "speech audition and podcast assembly" },
  { id: "fabricate", glyph: "⚙️", label: "Fabricate", note: "vinyl-ready SVG preparation from images" },
  { id: "library", glyph: "🗃", label: "Library", note: "everything the studio has made — persisted, provenance-labeled" },
  { id: "arena", glyph: "⚔️", label: "Arena", note: "agents pitch — you pick the winner" },
  { id: "projects", glyph: "🗂", label: "Projects", note: "save and recall the whole studio" },
  { id: "connections", glyph: "🔌", label: "Connections", note: "what is actually connected, measured" },
];

function buildNav() {
  const nav = $("#nav");
  nav.innerHTML = "";
  for (const s of SURFACES) {
    nav.append(el("div", { class: "navitem" + (state.surface === s.id ? " active" : ""), onclick: () => show(s.id) },
      el("span", { class: "glyph" }, s.glyph), el("span", { class: "label" }, s.label)));
  }
}

function show(id) {
  state.surface = id;
  buildNav();
  const meta = SURFACES.find((s) => s.id === id);
  $("#surface-title").textContent = meta.label;
  $("#surface-note").textContent = meta.note;
  const vp = $("#viewport");
  vp.innerHTML = "";
  const host = el("div", { class: "surface active" + (id === "film" ? " frameless" : "") });
  vp.append(host);
  SURFACE_BUILDERS[id](host);
}

function refreshBadges() {
  // Never tear down the film surface — reloading the Forge3D iframe
  // would destroy unsaved work inside it.
  if (state.surface && state.surface !== "film") show(state.surface);
}

// ---------- FILM: the real Forge3D, embedded whole ----------
const SURFACE_BUILDERS = {
  film(host) {
    host.append(el("iframe", { src: "Forge3D.html", title: "Forge3D film studio" }));
  },

  // ---------- STAGE (NPC lab) ----------
  async cast(host) {
    const mod = await import("/cast-view.js");
    const p = el("div", { class: "panel", style: "max-width:none" });
    p.append(el("h3", { html: "Cast — the character bible" + badge("local", "identity as infrastructure") }));
    p.append(el("div", { class: "honest-note" },
      "Register a character once; reference it forever as @tag. Every image prompt mentioning the tag is deterministically expanded with the full locked spec before any model sees it — Rex never changes face between scenes because the model is never asked to guess. Unknown tags are honestly reported, never silently dropped."));
    host.append(p);
    const cHost = el("div");
    host.append(cHost);
    state.castView = mod.mountCast(cHost, {
      fetchCast: async () => {
        if (!state.companion) return { members: [] };
        try { return await (await fetch(COMPANION + "/api/cast")).json(); } catch { return { members: [] }; }
      },
      saveMember: async (spec) => {
        try {
          const r = await fetch(COMPANION + "/api/cast", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(spec) });
          return await r.json();
        } catch (e) { return { error: e.message }; }
      },
      forgetMember: async (tag) => {
        try { await fetch(COMPANION + "/api/cast/" + encodeURIComponent(tag), { method: "DELETE" }); } catch {}
      },
      canonize: async (tag, fact) => {
        try {
          const r = await fetch(COMPANION + "/api/cast/canon", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tag, fact }) });
          return await r.json();
        } catch (e) { return { error: e.message }; }
      },
      testExpand: async (text) => {
        try {
          const r = await fetch(COMPANION + "/api/cast/expand", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
          return await r.json();
        } catch (e) { return { error: e.message, expanded: text, tags: [], missing: [] }; }
      },
    });
  },

  async world(host) {
    const mod = await import("/world-view.js");
    const p = el("div", { class: "panel", style: "max-width:none" });
    const modeRow = el("div", { style: "display:flex;gap:8px;align-items:center;margin-bottom:8px" });
    const mirrorBtn = el("button", { class: "btn", html: "🌍 mirror — positions" });
    const lightBtn = el("button", { class: "btn", html: "⚓ first light — the district" });
    const modeNote = el("span", { style: "font-size:11px;opacity:.7;margin-left:6px" });
    modeRow.append(mirrorBtn, lightBtn, modeNote);
    p.append(modeRow);
    p.append(el("div", { class: "honest-note" },
      "Two truths of the same world. The mirror shows where agents REALLY stand in the persistent minecraft world. First Light is the civilization’s own surveyed district — compiled declaratively, rendered with its docks, structures and walkers; buildings the citizens invented beyond the harbor’s six known types stand as honestly-labeled frames, never disguised."));
    host.append(p);
    const wHost = el("div");
    host.append(wHost);
    const world = mod.mountWorld(wHost, {
      fetchState: async () => {
        if (!state.companion) return { online: false, reason: "companion offline" };
        try { const r = await fetch(COMPANION + "/api/world/state"); return await r.json(); } catch { return { online: false, reason: "companion error" }; }
      },
      fetchCivilization: async () => {
        try { const r = await fetch(COMPANION + "/api/civilization"); return await r.json(); } catch { return { present: false, reason: "companion error" }; }
      },
    });
    state.world = world;

    // First Light — the harbor renderer over the live compiled district.
    // lazily mounted on first open: compile once per district staleness change.
    let harborHost = null, harbor = null, harborStale = null;
    mirrorBtn.onclick = () => {
      if (harborHost) harborHost.style.display = "none";
      wHost.style.display = "";
      modeNote.textContent = "positions mirrored live — the mirror never invents";
    };
    lightBtn.onclick = async () => {
      if (!state.companion) { modeNote.textContent = "companion offline — the district cannot be read"; return; }
      try {
        const r = await fetch(COMPANION + "/api/civilization/district");
        const d = await r.json();
        if (!d.present) { modeNote.textContent = d.reason; return; }
        if (!harborHost) {
          harborHost = el("div");
          host.append(harborHost);
          const hv = await import("/harbor-view.js");
          const dc = await import("/district-core.mjs");
          const g = dc.compile(d.district);
          harbor = hv.mountHarbor(harborHost, {});
          harbor.build(g);
          harborStale = d.staleness;
        } else if (d.staleness !== harborStale) {
          const dc = await import("/district-core.mjs");
          harbor.build(dc.compile(d.district));
          harborStale = d.staleness;
        }
        wHost.style.display = "none";
        harborHost.style.display = "";
        modeNote.textContent = "district truth — written " + d.staleness + "s ago · drag orbits · shift-drag pans · wheel zooms";
      } catch (e) { modeNote.textContent = "district read failed honestly: " + e.message; }
    };
    modeNote.textContent = "positions mirrored live — the mirror never invents";
    // deep link extension: ?surface=world&mode=district opens First Light directly —
    // the shareable view of the living city
    if (new URLSearchParams(location.search).get("mode") === "district") lightBtn.click();

    // ——— the documentary crew ———
    // adopted from the EyeOverThink vision: "a documentary crew captured the entire process."
    // the crew has its own lens, notices real transitions, films within an honest attention
    // budget, and journals everything — including what it noticed and refused to film.
    const crewRow = el("div", { style: "display:flex;gap:8px;align-items:center;margin-top:8px" });
    const crewBtn = el("button", { class: "btn", html: "🎥 documentary crew" });
    const recapBtn = el("button", { class: "btn", html: "📝 recap", style: "display:none" });
    const crewNote = el("span", { style: "font-size:11px;opacity:.7" });
    crewRow.append(crewBtn, recapBtn, crewNote);
    p.append(crewRow);
    // the viewfinder: the lens must COMPOSITE to record — offscreen-positioned elements are
    // culled by the browser compositor and capture black (measured). so the viewfinder is a
    // feature, not hidden machinery: the user sees what the crew sees. transparency as design.
    // the shell is a SURVIVOR: surfaces remount (activation races measured), and anything
    // built inside a mount's panel dies with it. the crew's viewfinder is created once and
    // re-parented into each fresh mount — the lens, its context and its footage never die.
    if (!state.crewShell) {
      const host2 = el("div", { style: "width:960px;height:540px;transform:scale(0.34);transform-origin:top left;pointer-events:none" });
      const frame = el("div", { style: "width:326px;height:183px;overflow:hidden;margin-top:6px;border:1px solid var(--line);border-radius:6px;display:none" });
      frame.append(host2);
      state.crewShell = { host: host2, frame };
    }
    const crewHost = state.crewShell.host;
    const crewFrame = state.crewShell.frame;
    p.append(crewFrame); // re-parenting is the survival mechanism — append moves, never copies
    const journalBox = el("div", { style: "display:none;margin-top:6px;font:11px monospace;background:#0006;border:1px solid var(--line);border-radius:6px;padding:8px 10px;max-height:180px;overflow:auto" });
    p.append(journalBox);

    function renderJournal(journal) {
      if (!journal?.length) { journalBox.innerHTML = '<div style="color:#667">the crew has seen nothing yet — the world decides what happens</div>'; return; }
      journalBox.innerHTML = journal.slice(0, 20).map((j) => {
        const t = (j.at ?? "").slice(11, 19);
        const color = j.action === "filmed" ? "#6c6" : j.action === "filming" ? "#cc6" : "#888";
        const tail = j.artifact ? ` → <span style="color:#8af">${j.artifact}</span>` : j.reason ? ` — <span style="color:#977">${j.reason}</span>` : "";
        return `<div style="margin:2px 0"><span style="color:#556">${t}</span> <span style="color:${color}">${j.action}</span> ${j.event}${tail}</div>`;
      }).join("");
    }

    // crew machinery initializes once per surface mount — the button only flips enable.
    // (the first version raced inside onclick: two clicks during the async import created
    // the crew twice and toggled it back off. initialization is not a click effect anymore.)
    let crewReady = null;
    function ensureCrew() {
      if (state.crew) return Promise.resolve(state.crew);
      if (!crewReady) {
        crewReady = import("/documentary.js").then((dm) => {
          const crew = dm.mountDocumentary(crewHost, { companion: COMPANION, onJournal: renderJournal });
          state.crew = crew;
          window.apexCrew = crew; // the test hook — same discipline as window.apexLab
          return crew;
        });
      }
      return crewReady;
    }
    function paintCrewUI(crew) {
      const on = crew?.state.enabled;
      crewBtn.textContent = on ? "🎥 documentary crew — ON" : "🎥 documentary crew";
      crewNote.textContent = on
        ? "the crew watches with its own lens — events are filmed, choices journaled, nothing invented"
        : "crew idle — the world decides when the shift starts";
      crewFrame.style.display = on ? "" : "none";
      journalBox.style.display = on ? "" : "none";
      recapBtn.style.display = on ? "" : "none";
      renderJournal(crew?.journal?.() ?? []);
    }
    crewBtn.onclick = async () => {
      const crew = await ensureCrew();
      crew.enable(!crew.state.enabled);
      paintCrewUI(crew);
    };
    // the episode recap — the vision's "automatically generated episode recaps."
    // the latest filmed capture goes to the server: witness passes watch its frames,
    // the writer narrates only what was seen. slow honestly (vision is tens of seconds);
    // the button confesses the wait instead of pretending it is instant.
    recapBtn.onclick = async () => {
      const crew = await ensureCrew();
      const filmed = (crew.journal?.() ?? []).find((j) => j.artifact);
      if (!filmed) {
        crewNote.textContent = "nothing filmed yet — the crew writes no recap of what it did not capture";
        return;
      }
      recapBtn.disabled = true;
      recapBtn.textContent = "📝 the witnesses are watching…";
      try {
        const r = await fetch(COMPANION + "/api/documentary/recap", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ artifact: filmed.artifact }),
        });
        const d = await r.json();
        if (d.episode?.recap) {
          const ep = el("div", { style: "margin:6px 0;padding:8px 10px;border-left:2px solid #8af;background:#0008;border-radius:4px" });
          ep.innerHTML = `<div style="color:#8af;font-weight:bold">${d.episode.title ?? "episode"}</div><div style="color:#dde;margin-top:3px">${d.episode.recap}</div><div style="color:#556;margin-top:3px">${d.recapId} — narrates only what the witnesses saw</div>`;
          // the merchandise link in the chain: the episode can become key art.
          // one click, honestly slow — the button confesses the GPU's pace.
          const posterBtn = el("button", { class: "btn", html: "🖼 poster", style: "margin-top:5px;font-size:10px;padding:2px 8px" });
          posterBtn.addEventListener("click", async () => {
            posterBtn.disabled = true;
            posterBtn.textContent = "🖼 the painter is working…";
            try {
              const pr = await fetch(COMPANION + "/api/documentary/poster", {
                method: "POST", headers: { "content-type": "application/json" },
                body: JSON.stringify({ recap: d.recapId }),
              });
              const pd = await pr.json();
              if (pd.posterId) {
                posterBtn.textContent = "🖼 " + pd.posterId;
                crewNote.textContent = "poster minted — chain: poster → recap → capture → the real event";
              } else {
                posterBtn.textContent = "🖼 refused: " + (pd.error ?? "?").slice(0, 60);
              }
            } catch (e2) {
              posterBtn.textContent = "🖼 failed honestly";
              crewNote.textContent = "poster failed honestly: " + e2.message;
            }
          });
          ep.append(posterBtn);
          journalBox.prepend(ep);
          crewNote.textContent = "episode written — " + d.recapId;
        } else {
          crewNote.textContent = "recap refused honestly: " + (d.error ?? d.episode?.error ?? "the writer could not narrate");
        }
      } catch (e) {
        crewNote.textContent = "recap failed honestly: " + e.message;
      }
      recapBtn.disabled = false;
      recapBtn.textContent = "📝 recap";
    };
    // the shift persists across remounts — restore without racing
    ensureCrew().then((crew) => {
      if (localStorage.getItem("apex.documentary") === "on" && !crew.state.enabled) crew.enable(true);
      paintCrewUI(crew);
    });
  },
  async city(host) {
    const mod = await import("/city-view.js");
    const p = el("div", { class: "panel", style: "max-width:none" });
    p.append(el("h3", { html: "City — the studio renders itself" + badge("local", "measured, not decorative") }));
    p.append(el("div", { class: "honest-note" },
      "The machine-city pattern: every surface is a district, every artifact in the Library a real building — height measured from its bytes, windows glowing with recency, red beacons pulsing over artifacts awaiting approval. Double-click a building to open its artifact. WASD moves, drag orbits, wheel zooms. Nothing here is decorative: every light means something measured."));
    host.append(p);
    const cityHost = el("div");
    host.append(cityHost);
    const city = mod.mountCity(cityHost, {
      fetchArtifacts: async () => {
        if (!state.companion) return [];
        try { const r = await fetch(COMPANION + "/api/media"); return r.ok ? await r.json() : []; } catch { return []; }
      },
      fetchApprovals: async () => {
        if (!state.companion) return [];
        try { const r = await fetch(COMPANION + "/api/approvals"); return r.ok ? await r.json() : []; } catch { return []; }
      },
      openArtifact: (it) => { state.libraryFocus = it.id; show("library"); },
    });
    state.city = city;
    const stats = await city.refresh();
    p.append(el("div", { style: "font-size:11px;color:var(--bone-dim)" },
      stats.buildings + " buildings · " + stats.beacons + " approval beacons" + (state.companion ? "" : " · companion offline — the city is empty without its data, honestly")));
  },
  async stage(host) {
    const mod = await import("/npc-lab.js");
    const p = el("div", { class: "panel", style: "max-width:none" });
    p.append(el("h3", { html: "Stage — parametric NPC direction" + badge("local", "three.js · local · articulated") }));
    p.append(el("div", { class: "honest-note" },
      "Fully parametric articulated figures: sixteen skeletal joints each, anatomically proportioned, physics-ready joint metadata (mass and rotation limits on every joint). Pose them by hand, run procedural walk and idle cycles, orbit the camera freely. Honest label: stylized parametric figures — the augmentable foundation, not scanned humans."));
    host.append(p);
    const labHost = el("div");
    host.append(labHost);
    // the layer stack — the compositional vision made visible: everything on stage
    // is a component. visibility toggles compose; removal deletes; the composite recomputes.
    const stackBox = el("div", { style: "display:flex;flex-direction:column;gap:3px;margin-top:6px" });
    const LAYER_ICONS = { actor: "🧍", npc: "🚶", prop: "⬡", video: "▶", camera: "🎥" };
    function refreshStack() {
      if (!state.lab?.layerInventory) return;
      stackBox.replaceChildren();
      for (const l of state.lab.layerInventory()) {
        const row = el("div", { style: "display:flex;align-items:center;gap:8px;font-size:12px;padding:3px 7px;border:1px solid var(--line);border-radius:4px" + (l.visible ? "" : ";opacity:.45") });
        row.append(el("span", { style: "width:18px;text-align:center" }, LAYER_ICONS[l.kind] ?? "▧"));
        row.append(el("span", { style: "flex:1;font-family:monospace" }, l.name));
        row.append(el("span", { style: "font-size:10px;color:var(--bone-dim);font-family:monospace" }, l.layer));
        const tog = el("button", { class: "ghost", style: "font-size:10px;padding:1px 7px" }, l.visible ? "ON" : "OFF");
        tog.onclick = () => { state.lab.setLayerVisible(l.layer, !l.visible); refreshStack(); };
        row.append(tog);
        if (l.removable) {
          const rm = el("button", { class: "ghost", style: "font-size:10px;padding:1px 7px;color:#e07a6a" }, "remove");
          rm.onclick = () => { state.lab.removeLayer(l.layer); refreshStack(); };
          row.append(rm);
        }
        stackBox.append(row);
      }
    }
    const lab = mod.mountLab(labHost, { onChange: () => refreshStack() });
    state.lab = lab;
    window.apexLab = lab;   // test hook — the stage is the studio's most-verified surface
    // the format is a production decision, not a renderer accident — a remount keeps it
    if (state.stageAspect && state.stageAspect !== "wide") lab.setAspect(state.stageAspect);

    const deck = el("div", { class: "panel", style: "margin-top:12px;max-width:none" });
    const poseRow = el("div", { class: "row" });
    for (const name of ["stand", "wave", "point", "sit", "crouch", "cheer"]) {
      const b = el("button", { class: "ghost" }, name);
      b.onclick = () => lab.poseSelected(name);
      poseRow.append(b);
    }
    const animRow = el("div", { class: "row" });
    for (const pair of [["idle", "idle breathing"], ["walk", "walk cycle"], ["pose", "hold pose"]]) {
      const b = el("button", { class: "ghost" }, pair[1]);
      b.onclick = () => lab.setAnimSelected(pair[0]);
      animRow.append(b);
    }
    // ——— rigged actors: real skeletons, real clips, honest labels ———
    const actorRow = el("div", { class: "row", style: "margin-top:8px;flex-wrap:wrap" });
    const actorStatus = el("span", { style: "font-size:11px;color:var(--bone-dim);align-self:center" }, "rigged actors — real skeletons, real animation data");
    actorRow.append(actorStatus);
    const ACTOR_DEFS = [
      ["courier", "The Courier"], ["tech", "The Tech"], ["june", "June Vale"], ["tomas", "Tomas Reed"],
    ];
    const actorInfoBox = el("div", { style: "font-size:11px;color:var(--bone-dim);margin-top:4px;min-height:14px" });
    for (const pair of ACTOR_DEFS) {
      const b = el("button", { class: "ghost" }, "+ " + pair[1]);
      b.onclick = async () => {
        b.disabled = true;
        b.textContent = "loading…";
        try {
          const actor = await lab.addActor(pair[0]);
          const info = lab.actorInfo(pair[0]);
          actorInfoBox.textContent = pair[1] + " on stage — " + info.bones + " bones, " +
            (info.clips.length ? info.clips.length + " clips playing: " + info.clips.map(c => c.name).slice(0, 3).join(", ") : "no embedded clips — rigged, awaiting animation") +
            (info.morphs.length ? ", " + info.morphs.length + " morph targets" : "");
        } catch (e) {
          actorInfoBox.textContent = pair[1] + " honestly failed to load: " + (e.message ?? e);
        }
        b.disabled = false;
        b.textContent = "+ " + pair[1];
      };
      actorRow.append(b);
    }

    // ——— pipeline controls: wired to the lab methods that were verified programmatically ———
    const expB = el("button", { class: "ghost" }, "Export GLB");
    expB.onclick = async () => {
      try {
        const glb = lab.exportGlb();
        if (!glb) { expB.textContent = "no npc selected"; setTimeout(() => expB.textContent = "Export GLB", 2000); return; }
        const blob = glb instanceof Blob ? glb : new Blob([glb], { type: "model/gltf-binary" });
        if (state.companion) {
          const buf = await blob.arrayBuffer();
          const b64 = btoa(String.fromCharCode(...new Uint8Array(buf.slice(0, 20 * 1024 * 1024))));
          const r = await fetch(COMPANION + "/api/media", { method: "POST", body: JSON.stringify({ kind: "model", surface: "stage", ext: "glb", dataBase64: b64, provenance: "npc-lab/glb-export" }) });
          const d = await r.json();
          expB.textContent = "in Library — " + d.id;
        } else {
          const a = el("a", { href: URL.createObjectURL(blob), download: "npc.glb" });
          a.click();
          expB.textContent = "downloaded";
        }
      } catch (e) { expB.textContent = "export failed: " + String(e.message ?? e).slice(0, 40); }
      setTimeout(() => { expB.textContent = "Export GLB"; }, 3000);
    };
    const photoIn = el("input", { type: "file", accept: "image/*", style: "font-size:10px;max-width:150px" });
    const colorB = el("button", { class: "ghost" }, "Colorize from photo");
    colorB.onclick = () => {
      if (!photoIn.files?.length) { colorB.textContent = "pick a photo first"; setTimeout(() => colorB.textContent = "Colorize from photo", 2000); return; }
      const img = new Image();
      img.onload = () => {
        const cv = el("canvas");
        cv.width = img.width; cv.height = img.height;
        const ctx = cv.getContext("2d");
        ctx.drawImage(img, 0, 0);
        lab.colorize(null, ctx.getImageData(0, 0, cv.width, cv.height));
        colorB.textContent = "colorized";
        setTimeout(() => colorB.textContent = "Colorize from photo", 2000);
      };
      img.src = URL.createObjectURL(photoIn.files[0]);
    };
    const discSel = el("select", { style: "font-size:11px" },
      el("option", { value: "1" }, "on ones"), el("option", { value: "2", selected: "" }, "on twos"), el("option", { value: "3" }, "on threes"));
    const stripB = el("button", { class: "ghost" }, "Motion strip");
    stripB.onclick = async () => {
      stripB.disabled = true;
      stripB.textContent = "capturing…";
      try {
        const strip = await lab.captureStrip({ discipline: Number(discSel.value) });
        if (state.companion) {
          const r = await fetch(COMPANION + "/api/media", { method: "POST", body: JSON.stringify({ kind: "motion-strip", surface: "stage", ext: "png", dataBase64: strip.dataUrl.split(",")[1], provenance: "npc-lab/strip/" + strip.discipline }) });
          const d = await r.json();
          stripB.textContent = "in Library — " + d.id;
        } else {
          const a = el("a", { href: strip.dataUrl, download: "strip.png" });
          a.click();
          stripB.textContent = "downloaded";
        }
      } catch (e) { stripB.textContent = "strip failed honestly"; }
      stripB.disabled = false;
      setTimeout(() => { stripB.textContent = "Motion strip"; }, 3000);
    };
    const addB = el("button", { class: "act" }, "Add NPC");
    addB.onclick = () => { lab.addNPC(); refreshCast(); };
    const snapB = el("button", { class: "ghost" }, state.companion ? "Snapshot to Library" : "Snapshot (download)");
    snapB.onclick = async () => {
      const dataUrl = lab.snapshot();
      if (!state.companion) {
        const a = el("a", { href: dataUrl, download: "stage.png" }); a.click(); return;
      }
      const b64 = dataUrl.split(",")[1];
      const r = await fetch(COMPANION + "/api/media", { method: "POST", body: JSON.stringify({ kind: "stage-frame", surface: "stage", ext: "png", dataBase64: b64, provenance: "npc-lab/parametric" }) });
      const d = await r.json();
      snapB.textContent = "stored as " + d.id;
      setTimeout(() => { snapB.textContent = "Snapshot to Library"; }, 2500);
    };

    const castRow = el("div", { class: "row", style: "margin-top:8px;flex-wrap:wrap" });
    function refreshCast() {
      castRow.innerHTML = "";
      lab.npcs.forEach((n, i) => {
        const b = el("button", { class: "ghost" + (lab.selected === n ? " act" : ""), style: "font-size:11px" }, "NPC " + (i + 1));
        b.onclick = () => { lab.select(n); refreshCast(); buildJointDeck(); };
        castRow.append(b);
      });
    }

    const jointDeck = el("div", { style: "margin-top:12px" });
    const MAIN_JOINTS = ["head", "neck", "spine", "shoulderL", "elbowL", "shoulderR", "elbowR", "hipL", "kneeL", "hipR", "kneeR"];
    function buildJointDeck() {
      jointDeck.innerHTML = "";
      const npc = lab.selected;
      if (!npc) return;
      const grid = el("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 16px" });
      for (const jn of MAIN_JOINTS) {
        const j = npc.joints[jn];
        if (!j) continue;
        const cell = el("div", { style: "font-size:11px" });
        cell.append(el("div", { style: "color:var(--bone-dim);margin-bottom:2px" }, jn));
        for (const pair of [["x", "pitch"], ["y", "yaw"], ["z", "roll"]]) {
          const axis = pair[0], label = pair[1];
          const lim = (j.userData.limits && j.userData.limits[axis]) || [-90, 90];
          if (lim[0] === 0 && lim[1] === 0) continue;
          const rowEl = el("div", { style: "display:flex;align-items:center;gap:6px" });
          rowEl.append(el("span", { style: "width:34px;color:var(--bone-dim);font-size:10px" }, label));
          const slider = el("input", { type: "range", min: lim[0], max: lim[1], value: Math.round(j.rotation[axis] * 57.3), style: "flex:1" });
          slider.oninput = () => lab.rotateSelected(jn, axis, Number(slider.value));
          rowEl.append(slider);
          cell.append(rowEl);
        }
        grid.append(cell);
      }
      jointDeck.append(grid);
    }

    const bodyRow = el("div", { class: "row", style: "margin-top:10px;flex-wrap:wrap;align-items:center" });
    const hIn = el("input", { type: "range", min: 1.4, max: 2.1, step: 0.01, value: 1.75, style: "width:90px" });
    const bIn = el("input", { type: "range", min: 0.7, max: 1.5, step: 0.01, value: 1.0, style: "width:90px" });
    bodyRow.append(el("span", { style: "font-size:11px;color:var(--bone-dim)" }, "height"), hIn,
      el("span", { style: "font-size:11px;color:var(--bone-dim)" }, "build"), bIn);
    const rebuildB = el("button", { class: "ghost", style: "font-size:11px" }, "rebuild selected");
    rebuildB.onclick = () => {
      const idx = lab.npcs.indexOf(lab.selected);
      if (idx < 0) return;
      const old = lab.selected;
      const pos = old.root.position.clone();
      const npc = lab.addNPC({ height: Number(hIn.value), build: Number(bIn.value) });
      lab.scene.remove(old.root);
      lab.npcs.splice(lab.npcs.indexOf(old), 1);
      lab.npcs.splice(lab.npcs.indexOf(npc), 1);
      lab.npcs.splice(idx, 0, npc);
      npc.root.position.copy(pos);
      lab.select(npc);
      refreshCast(); buildJointDeck();
    };
    bodyRow.append(rebuildB);

    deck.append(
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin-bottom:6px" }, "POSE LIBRARY"),
      poseRow,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:10px 0 6px" }, "ANIMATION"),
      animRow,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:10px 0 6px" }, "FORMAT — compose for what you ship"),
      (() => {
        const row = el("div", { class: "row" });
        for (const pair of [["wide", "wide 16:9"], ["vertical", "vertical 9:16 — shorts"], ["square", "square 1:1"]]) {
          const b = el("button", { class: "ghost" }, pair[1]);
          b.onclick = () => {
            lab.setAspect(pair[0]);
            row.querySelectorAll("button").forEach(x => x.classList.remove("act"));
            b.classList.add("act");
          };
          row.append(b);
        }
        return row;
      })(),
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:10px 0 6px" }, "RIGGED ACTORS — 163 bones, visemes, real clips"),
      actorRow,
      actorInfoBox,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:10px 0 6px" }, "LAYERS — everything on stage is a component"),
      (() => {
        const row = el("div", { class: "row", style: "flex-wrap:wrap" });
        const canB = el("button", { class: "ghost" }, "+ orbit can");
        canB.onclick = () => {
          try {
            const r = lab.addProp("orbit-can", {});
            refreshStack();
            canB.textContent = "on stage: " + r.id;
            setTimeout(() => canB.textContent = "+ orbit can", 1800);
          } catch (e) { canB.textContent = e.message.slice(0, 40); setTimeout(() => canB.textContent = "+ orbit can", 2200); }
        };
        const posterB = el("button", { class: "ghost" }, "+ poster");
        posterB.onclick = () => {
          try {
            const r = lab.addProp("poster", { x: 0, y: 2.1, z: -2.2 });
            refreshStack();
            posterB.textContent = "on stage: " + r.id;
            setTimeout(() => posterB.textContent = "+ poster", 1800);
          } catch (e) { posterB.textContent = e.message.slice(0, 40); setTimeout(() => posterB.textContent = "+ poster", 2200); }
        };
        const hint = el("span", { style: "font-size:10px;color:var(--bone-dim);align-self:center" },
          "grab a layer to move it · shift-drag lifts · alt-drag turns · wheel zooms camera");
        row.append(canB, posterB, hint);
        return row;
      })(),
      stackBox,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:10px 0 6px" }, "PIPELINE"),
      el("div", { class: "row" }, expB, colorB, photoIn, discSel, stripB),
      el("div", { class: "row", style: "margin-top:10px" }, addB, snapB),
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:12px 0 4px" }, "CAST"),
      castRow,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:12px 0 4px" }, "BODY PARAMETERS"),
      bodyRow,
      el("div", { style: "font-size:12px;color:var(--gold);letter-spacing:.08em;margin:12px 0 4px" }, "JOINT-BY-JOINT — direct manipulation, anatomical limits"),
      jointDeck);
    host.append(deck);
    refreshCast();
    buildJointDeck();
  },

  // ---------- IMAGE ----------
  image(host) {
    const comfy = state.companion && state.caps?.providers?.comfyui?.reachable;
    const p = el("div", { class: "panel" });
    p.append(el("h3", { html: "Image generation" + capBadges("comfyui", "procedural canvas") }));
    p.append(el("div", { class: "honest-note" }, comfy
      ? "ComfyUI is live. Generation is real and slow — one to several minutes on this GPU, stated before you press the button. Results land in the Library with full provenance."
      : "No image provider is reachable. What you can use now is the procedural canvas — a deterministic seeded landscape renderer. It is not a learned model and it does not pretend to be one."));

    // ── style-by-traits-not-names (chandra recipes.js adoption) ──
    // Artist/studio/franchise names ROUTE to a recipe but never reach the image prompt.
    // Style is described by its traits, not by whose it is. Franchise characters become original characters.
    const STYLE_RECIPES = {
      "miyazaki|ghibli|totoro": { traits: "hand-painted pastoral anime, soft watercolor skies, lush detailed nature, gentle golden light, whimsical quiet mood", finish: "painterly texture, warm palette" },
      "shinkai|your name|weathering": { traits: " luminous digital anime, dramatic lens flare, hyper-detailed clouds, deep blue and violet skies, emotional atmosphere", finish: "crisp digital finish, high dynamic range" },
      "cyberpunk|blade runner": { traits: "rain-soaked neon metropolis, reflective wet asphalt, volumetric haze, teal and magenta signage, cinematic dystopian mood", finish: "anamorphic lens, film grain" },
      "noir|sin city": { traits: "high-contrast black and white, hard shadows, venetian blind light, selective single-color accent, graphic novel ink", finish: "heavy ink blacks, halftone texture" },
      "ukiyo|hokusai|woodblock": { traits: "flat woodblock print planes, bold contour lines, limited pigment palette, visible grain texture, asymmetric composition", finish: "paper texture, pigment registration" },
      "pixar|dreamworks|disney": { traits: "stylized 3d animated feature look, soft subsurface skin, expressive oversized eyes, warm key light with cool fill, clean appealing shapes", finish: "soft global illumination, gentle depth of field" },
      "wes anderson": { traits: "symmetric centered composition, pastel color story, flat frontal staging, meticulous production design, deadpan stillness", finish: "planimetric framing, matte finish" },
    };
    const FRANCHISE_NAMES = ["goku", "astro boy", "totoro", "miles morales", "spider-man", "spiderman", "batman", "superman", "mickey mouse", "pikachu", "naruto", "luffy", "sailor moon", "mario", "luigi", "zelda", "link"];
    function routeStyle(text) {
      const hits = [];
      const traits = [];
      for (const [keys, r] of Object.entries(STYLE_RECIPES)) {
                const re = new RegExp("(^|[^a-z])(" + keys + ")([^a-z]|$)", "i");
        const m = text.match(re);
        if (m) { hits.push(m[0]); traits.push(r.traits); }
      }
      return { hits, traits };
    }
    function cleanSubject(text) {
      const stripped = [];
      let out = text;
      for (const name of FRANCHISE_NAMES) {
        let low = out.toLowerCase(), at = low.indexOf(name);
        while (at >= 0) {
          const before = at === 0 ? " " : low[at - 1];
          const after = at + name.length >= low.length ? " " : low[at + name.length];
          if (!/[a-z]/.test(before) && !/[a-z]/.test(after)) {
            stripped.push(out.slice(at, at + name.length));
            out = out.slice(0, at) + "an original character" + out.slice(at + name.length);
            low = out.toLowerCase();
            at = low.indexOf(name, at + 21);
          } else at = low.indexOf(name, at + 1);
        }
      }
      return { out, stripped };
    }
    window.apexStyleLaw = { buildHonestPrompt, routeStyle, cleanSubject };   // test hook
    function buildHonestPrompt(raw) {
      const { hits, traits } = routeStyle(raw);
      let subject = raw;
            for (const h of hits) { const low = subject.toLowerCase(); let at = low.indexOf(h.toLowerCase()); while (at >= 0) { subject = (subject.slice(0, at) + " " + subject.slice(at + h.length)).replace(/\s{2,}/g, " "); at = subject.toLowerCase().indexOf(h.toLowerCase()); } }
      const cleaned = cleanSubject(subject);
      const prompt = (cleaned.out.trim() + (traits.length ? ", " + traits.join(", ") : "")).trim();
      return { prompt, routedFrom: hits, stripped: cleaned.stripped, traitsApplied: traits.length };
    }
    const prompt = el("textarea", { placeholder: "a mountain at sunset, cinematic light" });
    const ckpt = el("select", { style: "width:auto" },
      el("option", { value: "sd_xl_base_1.0.safetensors" }, "SDXL base — general"),
      el("option", { value: "animagine-xl-4.0-opt.safetensors" }, "Animagine XL — anime"));
    const steps = el("input", { type: "number", value: "20", min: "10", max: "30", style: "width:70px", title: "steps" });
    const seedInput = el("input", { type: "number", value: "42", style: "width:100px", title: "seed (procedural mode)" });
    const go = el("button", { class: "act" }, comfy ? "Generate — really" : "Render procedural");
    const status = el("div", { class: "result-meta" });
    const canvas = el("canvas", { class: "artboard", width: 640, height: 400 });
    const imgOut = el("img", { class: "artboard", style: "display:none;max-width:512px" });
    p.append(prompt,
      el("div", { class: "row", style: "margin-top:10px" }, comfy ? ckpt : seedInput, comfy ? el("span", {}, "steps") : "", comfy ? steps : "", go),
      canvas, imgOut, status);
    host.append(p);
    if (comfy) canvas.style.display = "none";
    go.onclick = async () => {
      if (!comfy) {
        imgOut.style.display = "none"; canvas.style.display = "";
        proceduralLandscape(canvas, prompt.value + "|" + seedInput.value);
        status.textContent = "procedural canvas · seed " + seedInput.value + " · deterministic — same seed, same image · not AI";
        return;
      }
      if (!prompt.value.trim()) { status.textContent = "write a prompt first"; return; }
      const honest = buildHonestPrompt(prompt.value);
      if (honest.routedFrom.length || honest.stripped.length) {
        status.textContent = "style routed by traits, not names" + (honest.routedFrom.length ? " — routed: " + honest.routedFrom.join(", ") : "") + (honest.stripped.length ? " — rewritten to original characters: " + honest.stripped.join(", ") : "");
        await new Promise(r => setTimeout(r, 1200));
      }
      go.disabled = true;
      imgOut.style.display = "none";
      status.textContent = "submitted to ComfyUI — this takes minutes on a 1660 Ti, not seconds…";
      const t0 = Date.now();
      try {
        const r = await fetch(COMPANION + "/api/generate/image", {
          method: "POST",
          body: JSON.stringify({ prompt: honest.prompt, rawPrompt: prompt.value, checkpoint: ckpt.value, steps: Number(steps.value) }),
        });
        const d = await r.json();
        if (!r.ok) throw Error(d.error ?? "generation failed");
        imgOut.src = "data:image/png;base64," + d.dataBase64;
        imgOut.style.display = "";
        status.innerHTML = "";
        status.append(
          document.createTextNode(`${d.provenance} · seed ${d.seed} · ${(d.bytes/1024|0)} KB · ${((Date.now()-t0)/1000).toFixed(0)}s · stored in Library as ${d.id} · `),
          (() => { const a = el("button", { class: "ghost" }, "open in Library"); a.onclick = () => show("library"); return a; })());
      } catch (e) {
        status.textContent = "generation failed honestly: " + e.message;
      }
      go.disabled = false;
    };
  },

  // ---------- MUSIC ----------
  music(host) {
    const p = el("div", { class: "panel" });
    p.append(el("h3", { html: "Seeded instrumentals" + badge("local", "local synthesis · real PCM") }));
    p.append(el("div", { class: "honest-note" },
      "A deterministic synth: seed in, sixteen seconds of original instrumental out, exportable as PCM WAV. This is composition by arithmetic — pleasant, ownable, and honest about not being an orchestra."));
    const seedInput = el("input", { type: "number", value: "7", style: "width:110px" });
    const playB = el("button", { class: "act" }, "Compose + play");
    const dlB = el("button", { class: "ghost" }, "Download WAV");
    const meta = el("div", { class: "result-meta" });
    let lastWav = null;
    p.append(el("div", { class: "row" }, seedInput, playB, dlB), meta);
    host.append(p);
    playB.onclick = () => {
      const seed = Number(seedInput.value);
      const wav = synthSeed(seed);
      lastWav = wav;
      playPcm(wav.pcm, wav.rate);
      meta.textContent = "seed " + seed + " · " + wav.seconds + "s · " + wav.rate + "Hz mono · deterministic — same seed, same recording";
    };
    dlB.onclick = () => {
      if (!lastWav) return;
      downloadBlob(lastWav.blob, "apex-seed-" + seedInput.value + ".wav");
    };
    if (state.companion) {
      const libB = el("button", { class: "ghost" }, "Store in Library");
      libB.onclick = async () => {
        if (!lastWav) { meta.textContent = "compose first"; return; }
        const buf = await lastWav.blob.arrayBuffer();
        const b64 = btoa(new Uint8Array(buf).reduce((a, c) => a + String.fromCharCode(c), ""));
        const r = await fetch(COMPANION + "/api/media", { method: "POST", body: JSON.stringify({ kind: "music", surface: "music", ext: "wav", seed: Number(seedInput.value), dataBase64: b64, provenance: "seeded-synth/deterministic" }) });
        const d = await r.json();
        meta.textContent = "stored in Library as " + d.id + " — deterministic, same seed same recording";
      };
      dlB.parentElement.append(libB);
    }
  },

  // ---------- VOICE ----------
  voice(host) {
    const vs = state.companion && state.caps?.providers?.voicestudio?.reachable;
    const p = el("div", { class: "panel" });
    p.append(el("h3", { html: "Voice" + (vs ? badge("provider", "voicestudio · live") : badge("local", "browser speech fallback")) }));
    const voices = state.caps?.providers?.voicestudio?.voices ?? [];
    p.append(el("div", { class: "honest-note" }, vs
      ? "VoiceStudio is live — generation uses your cloned profiles and lands in the Library as real WAVs. "
      : "VoiceStudio is not running (open the app — its API listens on port 3900 while it runs). The browser's speech synthesis remains as an audition fallback — it is not your cloned voice and does not claim to be."));
    const voiceId = el("input", { type: "text", placeholder: "voice profile id — e.g. vaughn-voice-1", value: "vaughn-voice-1", list: "vs-voices" });
    const dl = el("datalist", { id: "vs-voices" }, ...voices.map((v) => el("option", { value: v })));
    const text = el("textarea", {}, "Welcome to Apex Studio. You don't create — you direct.");
    const genB = el("button", { class: "act", disabled: vs ? null : "" }, "Generate in this voice");
    const auditB = el("button", { class: "ghost" }, "Browser audition");
    const status = el("div", { class: "result-meta" });
    const audio = el("audio", { controls: "", style: "width:100%;margin-top:10px;display:none" });
    p.append(el("div", { class: "row" }, voiceId), dl, text, el("div", { class: "row", style: "margin-top:10px" }, genB, auditB), audio, status);
    host.append(p);

    // natural voices — free Microsoft neural tier, always available, honestly not a clone
    if (state.companion) {
      const np = el("div", { class: "panel" });
      np.append(el("h3", { html: "Natural voices" + badge("provider", "edge neural · free · live") }));
      np.append(el("div", { class: "honest-note" },
        "Microsoft's neural voices — genuinely natural, free, no key. Not your clone and never claimed to be. For your own voice: open VoiceStudio, or paste an ElevenLabs key in Connections."));
      const EDGE_VOICES = [
        ["en-US-AndrewMultilingualNeural", "Andrew — warm, confident (male)"],
        ["en-US-BrianMultilingualNeural", "Brian — casual, sincere (male)"],
        ["en-US-ChristopherNeural", "Christopher — authority, news (male)"],
        ["en-US-AvaMultilingualNeural", "Ava — expressive, friendly (female)"],
        ["en-US-EmmaMultilingualNeural", "Emma — cheerful, conversational (female)"],
        ["en-US-AriaNeural", "Aria — positive, news (female)"],
      ];
      const sel = el("select", { style: "width:100%" }, ...EDGE_VOICES.map(([v, label]) => el("option", { value: v }, label)));
      const ntext = el("textarea", {}, "The studio doesn't create. You direct.");
      const ngen = el("button", { class: "act" }, "Generate natural");
      const nstatus = el("div", { class: "result-meta" });
      const naudio = el("audio", { controls: "", style: "width:100%;margin-top:10px;display:none" });
      const nlib = el("button", { class: "ghost", style: "display:none" }, "Send to Library");
      np.append(sel, ntext, el("div", { class: "row", style: "margin-top:10px" }, ngen, nlib), naudio, nstatus);
      host.append(np);
      let lastClip = null;
      ngen.onclick = async () => {
        if (!ntext.value.trim()) { nstatus.textContent = "write something first"; return; }
        ngen.disabled = true;
        nstatus.textContent = "generating with " + sel.value + " — natural neural speech…";
        try {
          const r = await fetch(COMPANION + "/api/generate/edge", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ input: ntext.value, voice: sel.value }),
          });
          const d = await r.json();
          if (!r.ok) throw Error(d.error ?? "failed");
          naudio.src = "data:audio/mpeg;base64," + d.dataBase64;
          naudio.style.display = "";
          naudio.play().catch(() => {});
          lastClip = d;
          nlib.style.display = "";
          nstatus.textContent = "generated — real neural speech. Send it to the Library to keep it.";
        } catch (e) { nstatus.textContent = "failed: " + e.message; }
        ngen.disabled = false;
      };
      nlib.onclick = async () => {
        if (!lastClip) return;
        const r = await fetch(COMPANION + "/api/media", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: "voice", surface: "voice", ext: "mp3", dataBase64: lastClip.dataBase64, prompt: ntext.value.slice(0, 200), provenance: lastClip.provenance }),
        });
        const d = await r.json();
        nstatus.textContent = r.ok ? "in the Library — artifact " + d.id : "archive failed: " + (d.error ?? r.status);
      };
    }
    if (!vs) genB.disabled = true;
    auditB.onclick = () => {
      const u = new SpeechSynthesisUtterance(text.value);
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      status.textContent = "browser synthesis — audition only, not a production voice";
    };
    genB.onclick = async () => {
      if (!text.value.trim()) { status.textContent = "write something first"; return; }
      genB.disabled = true;
      status.textContent = "generating with " + voiceId.value + " — cloning takes real seconds…";
      try {
        const r = await fetch(COMPANION + "/api/generate/speech", {
          method: "POST",
          body: JSON.stringify({ input: text.value, voice: voiceId.value.trim() }),
        });
        const d = await r.json();
        if (!r.ok) throw Error(d.error ?? "generation failed");
        audio.src = "data:audio/wav;base64," + d.dataBase64;
        audio.style.display = "";
        audio.play().catch(() => {});
        status.textContent = d.provenance + " · " + (d.bytes / 1024).toFixed(0) + " KB · stored in Library as " + d.id;
      } catch (e) {
        status.textContent = "honest failure: " + e.message;
      }
      genB.disabled = false;
    };
  },

  // ---------- FABRICATE ----------
  fabricate(host) {
    const p = el("div", { class: "panel" });
    p.append(el("h3", { html: "Vinyl-cut SVG preparation" + badge("local", "local · real SVG") + badge("scaffold", "relief/STL: planned") }));
    p.append(el("div", { class: "honest-note" },
      "Drop in an image, or send one from the Library. Single-colour mode gives a thresholded cut file; layer mode separates the image into colour layers — one SVG per vinyl colour, registered to the same millimetre frame. This is genuine output you can cut. What it is not (yet): the full stencil-studio pipeline with relief layers and STL export — planned, not claimed."));
    const file = el("input", { type: "file", accept: "image/*", style: "display:none" });
    const pickB = el("button", { class: "ghost" }, "Choose image");
    const mode = el("select", { style: "width:auto" },
      el("option", { value: "mono" }, "single-colour"),
      el("option", { value: "layers" }, "colour layers"));
    const thr = el("input", { type: "number", value: "128", min: "0", max: "255", style: "width:70px", title: "threshold" });
    const nLayers = el("input", { type: "number", value: "3", min: "2", max: "6", style: "width:60px", title: "layers" });
    const widthMm = el("input", { type: "number", value: "100", style: "width:80px", title: "width mm" });
    const meta = el("div", { class: "result-meta" });
    const canvas = el("canvas", { class: "artboard", width: 480, height: 360 });
    const outs = el("div", { style: "margin-top:10px" });
    p.append(el("div", { class: "row" }, pickB, file, mode, el("span", {}, "thr"), thr, el("span", {}, "layers"), nLayers, el("span", {}, "mm"), widthMm), canvas, meta, outs);
    host.append(p);
    pickB.onclick = () => file.click();
    file.onchange = () => file.files[0] && processImg(URL.createObjectURL(file.files[0]));
    if (state.fabricateSrc) { processImg(state.fabricateSrc); state.fabricateSrc = null; meta.textContent = "loaded from Library"; }

    function processImg(src) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        outs.innerHTML = "";
        if (mode.value === "mono") {
          const r = thresholdSvg(data, Number(thr.value), Number(widthMm.value));
          ctx.putImageData(r.preview, 0, 0);
          const dl = el("button", { class: "ghost" }, "Download mono SVG");
          dl.onclick = () => downloadBlob(new Blob([r.svg], { type: "image/svg+xml" }), "vinyl-mono.svg");
          const store = state.companion ? storeBtn("image", "svg", r.svg, "fabricate/threshold") : "";
          outs.append(dl, document.createTextNode(" "), store, el("div", { class: "result-meta" }, "single colour · " + widthMm.value + "mm wide · mirror for HTV in your cutter software"));
        } else {
          const r = layerSvg(data, Number(nLayers.value), Number(widthMm.value));
          ctx.putImageData(r.preview, 0, 0);
          r.layers.forEach((lay, i) => {
            const dl = el("button", { class: "ghost", style: "border-color:" + lay.css }, "layer " + (i + 1) + " SVG — " + lay.css);
            dl.onclick = () => downloadBlob(new Blob([lay.svg], { type: "image/svg+xml" }), "vinyl-layer-" + (i + 1) + ".svg");
            outs.append(dl, document.createTextNode(" "));
          });
          outs.append(el("div", { class: "result-meta" }, r.layers.length + " layers separated by median-cut palette · each SVG registered to the same " + widthMm.value + "mm frame · cut each in its vinyl colour and layer in order"));
        }
      };
      img.src = src;
    }
    function storeBtn(kind, ext, text, prov) {
      const b = el("button", { class: "ghost" }, "Store in Library");
      b.onclick = async () => {
        const b64 = btoa(unescape(encodeURIComponent(text)));
        const r = await fetch(COMPANION + "/api/media", { method: "POST", body: JSON.stringify({ kind, surface: "fabricate", ext, dataBase64: b64, provenance: prov }) });
        const d = await r.json();
        meta.textContent = "stored in Library as " + d.id;
      };
      return b;
    }
  },

  // ---------- LIBRARY ----------
  library(host) {
    const p = el("div", { class: "panel", style: "max-width:1100px" });
    p.append(el("h3", { html: "Media library" + (state.companion ? badge("companion", "persisted on disk") : badge("unavailable", "needs companion")) }));
    if (!state.companion) {
      p.append(el("div", { class: "honest-note" }, "The library persists through the companion. Start it with node server.mjs and open http://127.0.0.1:5179/ — artifacts then survive restarts with their provenance."));
      host.append(p);
      return;
    }
    const grid = el("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin-top:14px" });
    p.append(el("div", { class: "honest-note" }, "Every artifact the studio makes lands here with its provenance — what made it, from what prompt or seed, when. Nothing enters this library without being real."));
    host.append(p);
    host.append(grid);
    (async () => {
      const items = await (await fetch(COMPANION + "/api/media")).json();
      if (!items.length) {
        grid.append(el("div", { class: "honest-note" }, "Empty so far. Generate an image, compose music, cut a vinyl SVG — artifacts appear here automatically."));
        return;
      }
      for (const it of items) {
        const card = el("div", { style: "background:var(--ink3);border:1px solid var(--line);border-radius:4px;padding:10px;overflow:hidden" });
        const url = COMPANION + "/api/media/" + it.id;
        if (it.ext === "png") card.append(el("img", { src: url, style: "width:100%;border-radius:2px;display:block" }));
        else if (it.ext === "svg") card.append(el("img", { src: url, style: "width:100%;background:#fff;border-radius:2px;display:block" }));
        else if (it.ext === "wav") {
          const audio = el("audio", { controls: "", src: url, style: "width:100%;margin:18px 0" });
          card.append(el("div", { style: "font-size:24px;text-align:center;padding:8px 0 0" }, "🎼"), audio);
          card.append(el("a", { href: COMPANION + "/cypher/#speech=" + encodeURIComponent(it.id), target: "_blank", rel: "noopener", style: "font-size:12px;color:var(--bone)" }, "Animate this voice ↗"));
        } else if (it.ext === "glb") {
          // software-rendered preview — the server rasterizes the mesh, no GPU anywhere (chandra mesh3d adoption)
          const holder = el("div", { style: "text-align:center;padding:6px 0" });
          holder.append(el("div", { style: "font-size:11px;color:var(--bone-dim);padding:14px" }, "rendering preview…"));
          card.append(holder);
          fetch(COMPANION + "/api/preview/glb", { method: "POST", body: JSON.stringify({ id: it.id }) })
            .then(r => r.json()).then(d => {
              holder.innerHTML = "";
              if (d.pngBase64) {
                holder.append(el("img", { src: "data:image/png;base64," + d.pngBase64, style: "width:100%;border-radius:2px;display:block" }));
                holder.append(el("div", { style: "font-size:9px;color:var(--bone-dim);margin-top:4px" }, "software render · " + d.triangles.toLocaleString() + " triangles · coverage " + d.coverage));
              } else holder.append(el("div", { style: "font-size:10px;color:var(--bone-dim);padding:10px" }, "preview refused: " + (d.error ?? "unknown") + " — honestly reported, not hidden"));
            }).catch(() => { holder.innerHTML = ""; holder.append(el("div", { style: "font-size:10px;color:var(--bone-dim);padding:10px" }, "preview unavailable — companion offline")); });
        } else if (it.ext === "mp4" || it.ext === "webm") {
          const vid = el("video", { controls: "", src: url, style: "width:100%;border-radius:2px;display:block;background:#000", muted: "" });
          if (it.surface === "cypher") vid.removeAttribute("muted");
          card.append(vid);
        } else if (it.kind === "recap" && it.recap) {
          // the episode narrates itself on its own card — title, then the narration
          const box = el("div", { style: "padding:8px 4px" });
          box.append(el("div", { style: "font-size:12px;color:#8af;font-weight:bold" }, (it.scope === "season" ? "◉ " : "") + (it.title ?? "episode")));
          box.append(el("div", { style: "font-size:11px;color:#dde;margin-top:5px;line-height:1.55;font-style:italic" }, it.recap));
          card.append(box);
        } else card.append(el("div", { style: "font-size:28px;text-align:center;padding:16px" }, "📄"));
        card.append(el("div", { style: "font-size:10px;color:var(--bone-dim);margin-top:8px;line-height:1.6;white-space:pre-wrap" },
          [it.kind, it.provenance, it.seed != null ? "seed " + it.seed : null, it.prompt ? "“" + it.prompt.slice(0, 90) + "”" : null, new Date(it.at).toLocaleString() + " · " + (it.bytes / 1024).toFixed(0) + " KB"].filter(Boolean).join("\n")));
        const row = el("div", { class: "row", style: "margin-top:8px" });
        const dl = el("button", { class: "ghost", style: "padding:4px 10px;font-size:11px" }, "download");
        dl.onclick = () => { const a = el("a", { href: url, download: it.id + "." + it.ext }); a.click(); };
        row.append(dl);
        if (it.ext === "png") {
          const fab = el("button", { class: "ghost", style: "padding:4px 10px;font-size:11px" }, "send to Fabricate");
          fab.onclick = () => { state.fabricateSrc = url; show("fabricate"); };
          row.append(fab);
        }
        card.append(row);
        grid.append(card);
      }
    })();
  },

  // ---------- ARENA ----------
  arena(host) { buildArena(host); },

  // ---------- DIRECT — the fluent script-to-floor flow ----------
  direct(host) {
    if (!state.project.script) state.project.script = "SCENE 1 — THE FACTORY FLOOR\n\nHOST\nWelcome back to the factory report.\n\nCOHOST\nToday the factory builds its first real thing.\n\nCAMERA dolly-in slow\n\nHOST\nAnd every bolt of it is verified.";
    const ollama = state.companion && state.caps?.providers?.ollama?.reachable;
    const vs = state.companion && state.caps?.providers?.voicestudio?.reachable;

    const wrap = el("div", { style: "display:grid;grid-template-columns:1fr 340px;gap:14px;max-width:1200px" });
    host.append(wrap);
    const left = el("div"), right = el("div");
    wrap.append(left, right);

    left.append(el("h3", { html: "Direct" + (ollama ? badge("provider", "ai-assisted · ollama") : badge("local", "no ai — connect ollama")) + (vs ? badge("provider", "voicestudio live") : "") }));
    left.append(el("div", { class: "honest-note" },
      "One continuous flow, no pages: write the script, the floor plan derives itself live below — scenes, speakers, beats, estimated timings at a measured speaking pace. CAMERA lines use real cinematography vocabulary. Tab accepts the AI's completion of the line you are writing. Voices generate per line into the Library when VoiceStudio runs."));

    // script editor with ai assist
    const editorWrap = el("div", { style: "position:relative" });
    const editor = el("textarea", {
      style: "width:100%;min-height:300px;font-family:'Consolas',monospace;font-size:13px;line-height:1.7;background:var(--ink3);border:1px solid var(--line);color:var(--bone);padding:14px;border-radius:4px;resize:vertical",
      spellcheck: "true",
    }, state.project.script);
    const ghost = el("div", { style: "position:absolute;pointer-events:none;color:var(--bone-dim);opacity:.55;font-family:'Consolas',monospace;font-size:13px;line-height:1.7;padding:14px;white-space:pre-wrap;top:0;left:0;right:0" });
    editorWrap.append(editor, ghost);
    left.append(editorWrap);

    // ai completion: debounced, completes the current line
    let completion = "", compTimer = null;
    editor.addEventListener("input", () => {
      state.project.script = editor.value;
      ghost.textContent = "";
      completion = "";
      derive();
      if (!ollama) return;
      clearTimeout(compTimer);
      compTimer = setTimeout(fetchCompletion, 900);
    });
    editor.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && completion) { e.preventDefault(); insertCompletion(); }
      if (e.key === "Escape") { completion = ""; ghost.textContent = ""; }
    });
    async function fetchCompletion() {
      const pos = editor.selectionStart;
      const before = editor.value.slice(0, pos);
      const line = before.split("\n").pop();
      if (line.trim().length < 4) return;
      const ctx = before.slice(-1200);
      try {
        const r = await fetch(COMPANION + "/v1/chat/completions", {
          method: "POST",
          body: JSON.stringify({
            model: state.arenaModel ?? state.caps.providers.ollama.defaultModel,
            messages: [
              { role: "system", content: "You complete one line of a film script. Return ONLY the completion text continuing the final partial line — never repeat what is written, never add speaker labels unless the line is empty. Under 15 words. No quotes." },
              { role: "user", content: ctx },
            ],
            stream: false, max_tokens: 40,
          }),
        });
        const d = await r.json();
        const txt = (d.choices?.[0]?.message?.content ?? "").trim().split("\n")[0];
        if (txt && editor.value.slice(0, pos) === before) {
          completion = txt;
          ghost.textContent = editor.value.slice(0, pos).split("\n").slice(0, -1).join("\n") + (pos > 0 && !editor.value.slice(0, pos).endsWith("\n") ? "" : "") + "\n" + line + txt + "  ⇥";
          // simpler: show completion inline after caret line
          ghost.textContent = "";
          const linesUpToCaret = before.split("\n");
          ghost.style.whiteSpace = "pre-wrap";
          ghost.textContent = linesUpToCaret.slice(0, -1).join("\n") + (linesUpToCaret.length > 1 ? "\n" : "") + line + txt + "  ⇥tab";
        }
      } catch { completion = ""; ghost.textContent = ""; }
    }
    function insertCompletion() {
      const pos = editor.selectionStart;
      editor.value = editor.value.slice(0, pos) + completion + editor.value.slice(pos);
      editor.selectionStart = editor.selectionEnd = pos + completion.length;
      state.project.script = editor.value;
      completion = ""; ghost.textContent = "";
      derive();
    }

    // voice continuity law (chandra): a production that started in a voice never finishes in another.
    // The FIRST voice artifact a speaker produces locks their voice for the whole script.
    window.apexVoiceLaw = { continuityReport, voiceFor, lockVoice, voiceLock };   // test hook, like chandra's pages expose theirs
    function voiceLock() {
      if (!state.project.voiceLock) state.project.voiceLock = {};
      return state.project.voiceLock;
    }
    function voiceFor(speaker) {
      const lock = voiceLock();
      return lock[speaker] ?? (speaker === "HOST" ? "vaughn-voice-1" : "vaughn-voice-2");
    }
    function lockVoice(speaker, voice) {
      const lock = voiceLock();
      if (!lock[speaker]) lock[speaker] = voice;
      return lock[speaker];
    }
    function continuityReport(scenes) {
      const seen = {};
      const violations = [];
      for (const sc of scenes) for (const b of sc.beats) {
        const v = b.voice ?? voiceFor(b.speaker);
        if (seen[b.speaker] && seen[b.speaker] !== v) violations.push(`${b.speaker}: started in ${seen[b.speaker]}, then ${v}`);
        seen[b.speaker] = seen[b.speaker] ?? v;
      }
      return violations;
    }

    // live derivation: parse script into scenes/beats
    const derived = el("div", { style: "margin-top:16px" });
    left.append(derived);
    const MOVES = ["dolly-in", "dolly-out", "truck-left", "truck-right", "orbit", "crane-up", "crane-down", "whip-pan", "tilt-up", "tilt-down", "push-in", "pull-back", "arc-left", "arc-right", "handheld-follow", "locked-off"];
    const WPS = 2.4; // measured-ish speaking pace, words per second
    function parse() {
      const scenes = [];
      let cur = null;
      for (const raw of editor.value.split("\n")) {
        const line = raw.trim();
        if (!line) continue;
        if (/^SCENE/i.test(line)) { cur = { title: line, beats: [], moves: [] }; scenes.push(cur); continue; }
        if (!cur) { cur = { title: "SCENE 1", beats: [], moves: [] }; scenes.push(cur); }
        if (/^CAMERA\b/i.test(line)) { cur.moves.push(line.replace(/^CAMERA\s*/i, "")); continue; }
        if (/^(HOST|COHOST|NARRATOR|[A-Z][A-Z -]{1,24})$/.test(line)) { cur.beats.push({ speaker: line, text: "" }); continue; }
        if (cur.beats.length) cur.beats[cur.beats.length - 1].text += (cur.beats[cur.beats.length - 1].text ? " " : "") + line;
        else cur.beats.push({ speaker: "STAGE", text: line });
      }
      return scenes;
    }
    function derive() {
      const scenes = parse();
      derived.innerHTML = "";
      let totalSec = 0, totalLines = 0;
      scenes.forEach((sc, si) => {
        const card = el("div", { class: "panel", style: "margin-bottom:10px;padding:12px" });
        card.append(el("div", { style: "color:var(--gold);font-size:12px;letter-spacing:.1em" }, sc.title));
        const sec = sc.beats.reduce((a, b) => a + (b.text.split(/\s+/).filter(Boolean).length / WPS), 0);
        totalSec += sec; totalLines += sc.beats.length;
        for (const b of sc.beats) {
          const row = el("div", { class: "row", style: "align-items:baseline;margin-top:6px;font-size:13px" });
          const colr = b.speaker === "HOST" ? "var(--gold)" : b.speaker === "COHOST" ? "#2a9d8f" : "var(--bone-dim)";
          row.append(el("span", { style: "color:" + colr + ";min-width:74px;font-size:11px;letter-spacing:.06em" }, b.speaker),
            el("span", { class: "grow" }, b.text || "…"),
            el("span", { style: "color:var(--bone-dim);font-size:10px" }, (b.text.split(/\s+/).filter(Boolean).length / WPS).toFixed(1) + "s"));
          if ((b.speaker === "HOST" || b.speaker === "COHOST") && state.companion) {
            const gb = el("button", { class: "ghost", style: "font-size:10px;padding:2px 8px", disabled: vs ? null : "" }, vs ? "voice" : "vs offline");
            if (!vs) gb.disabled = true;
            gb.onclick = async () => {
              gb.disabled = true; gb.textContent = "…";
              const voice = voiceFor(b.speaker);
              try {
                const r = await fetch(COMPANION + "/api/generate/speech", { method: "POST", body: JSON.stringify({ input: b.text, voice }) });
                const d = await r.json();
                if (!r.ok) throw Error(d.error);
                b.voiceArtifact = d.id;
                b.voice = lockVoice(b.speaker, voice);
                gb.textContent = "✓ " + d.id.slice(4, 10);
              } catch (e) { gb.textContent = "failed"; gb.disabled = false; }
            };
            row.append(gb);
          }
          card.append(row);
        }
        if (sc.moves.length) card.append(el("div", { style: "font-size:11px;color:var(--bone-dim);margin-top:8px" }, "camera: " + sc.moves.join(" · ")));
        card.append(el("div", { style: "font-size:10px;color:var(--bone-dim);margin-top:6px" }, "scene " + (si + 1) + " · " + sc.beats.length + " beats · approx " + sec.toFixed(0) + "s"));
        derived.append(card);
      });
      const sum = el("div", { style: "color:var(--bone-dim);font-size:12px;margin:8px 0" },
        scenes.length + " scenes · " + totalLines + " lines · est " + Math.floor(totalSec / 60) + ":" + String(Math.round(totalSec % 60)).padStart(2, "0"));
      derived.prepend(sum);
      return scenes;
    }

    right.append(el("div", { class: "panel" },
      el("div", { style: "color:var(--gold);font-size:12px;letter-spacing:.1em;margin-bottom:8px" }, "CAMERA VOCABULARY"),
      el("div", { style: "font-size:11px;color:var(--bone-dim);line-height:1.9" }, MOVES.join(" · ")),
      el("div", { style: "font-size:11px;color:var(--bone-dim);margin-top:8px" }, "type CAMERA <move> on its own line — one move per shot, cinema discipline.")));
    const expB = el("button", { class: "act", style: "margin-top:12px" }, "Export production JSON");
    expB.onclick = () => {
      const scenes = parse();
      const violations = continuityReport(scenes);
      if (violations.length) {
        alert("voice continuity law violation — the export was refused: " + violations.join("; "));
        return;
      }
      const doc = { kind: "apex-production", version: 2, exported: new Date().toISOString(), format: "script-derivation", scenes: scenes.map((sc) => ({ title: sc.title, camera: sc.moves, beats: sc.beats.map((b) => ({ speaker: b.speaker, text: b.text, seconds: +(b.text.split(/\s+/).filter(Boolean).length / WPS).toFixed(1), voiceArtifact: b.voiceArtifact ?? null, voice: b.voice ?? null })) })), voiceLaw: { rule: "a production that started in a voice never finishes in another", lock: voiceLock() } };
      downloadBlob(new Blob([JSON.stringify(doc, null, 1)], { type: "application/json" }), "production-script.json");
    };
    right.append(expB);
    const stageB = el("button", { class: "ghost", style: "margin-top:8px" }, "Block it on the Stage");
    stageB.onclick = () => show("stage");
    right.append(stageB);

    derive();
  },
  async styles(host) {
    const mod = await import("/styles-view.js");
    const p = el("div", { class: "panel", style: "max-width:none" });
    p.append(el("h3", { html: "Styles — the look, locked in writing" + badge("local", "reverse-engineered templates") }));
    p.append(el("div", { class: "honest-note" },
      "The viral-shorts method: reverse-engineer a reference ONCE into written traits, lock them by name, and every generation and plan obeys. Traits, never names — a franchise becomes its palette and lighting, and the artist names never reach a model."));
    host.append(p);
    const sHost = el("div");
    host.append(sHost);
    state.stylesView = mod.mountStyles(sHost, {
      fetchStyles: async () => {
        if (!state.companion) return { styles: {}, active: null };
        try { return await (await fetch(COMPANION + "/api/styles")).json(); } catch { return { styles: {}, active: null }; }
      },
      reverse: async (payload) => {
        try {
          const r = await fetch(COMPANION + "/api/styles/reverse", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
          return await r.json();
        } catch (e) { return { error: e.message }; }
      },
      setActive: async (name) => {
        try { await fetch(COMPANION + "/api/styles/active", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name }) }); } catch {}
      },
      forget: async (name) => {
        try { await fetch(COMPANION + "/api/styles/" + encodeURIComponent(name), { method: "DELETE" }); } catch {}
      },
    });
  },

  // ---------- PRODUCTION ----------
  production(host) {
    if (!state.project.production) state.project.production = [];
    const scenes = state.project.production;
    const vs = state.companion && state.caps?.providers?.voicestudio?.reachable;
    const p = el("div", { class: "panel", style: "max-width:900px" });
    p.append(el("h3", { html: "Production — plan the real thing" + (vs ? badge("provider", "voicestudio · live") : badge("local", "planning · local")) }));
    p.append(el("div", { class: "honest-note" },
      "The shot list for real content: podcasts, footage, generated shots. Each scene knows its type, duration and script. Voice lines generate through VoiceStudio when it is running and land in the Library. Export is the full production JSON — shot list, script, timings — the document a real shoot or render run executes. What it is not: a timeline video editor. Honest scope."));
    host.append(p);

    const list = el("div", { style: "margin-top:14px" });
    host.append(list);

    const SHOT_TYPES = ["voice-only", "forge3d-scene", "comfyui-still", "live-footage", "title-card"];

    function totalRuntime() {
      return scenes.reduce((a, s) => a + (Number(s.duration) || 0), 0);
    }

    function rebuild() {
      list.innerHTML = "";
      const rt = totalRuntime();
      scenes.forEach((sc, i) => {
        const card = el("div", { class: "panel", style: "margin-bottom:10px;padding:12px" });
        const head = el("div", { class: "row", style: "align-items:center" });
        head.append(el("span", { style: "color:var(--gold);font-size:12px;min-width:52px" }, "SC " + (i + 1)));
        const typeSel = el("select", { style: "width:auto" }, ...SHOT_TYPES.map((t) => el("option", { value: t }, t)));
        typeSel.value = sc.type;
        typeSel.onchange = () => { sc.type = typeSel.value; };
        const dur = el("input", { type: "number", value: sc.duration, min: 1, max: 600, style: "width:64px", title: "seconds" });
        dur.onchange = () => { sc.duration = Number(dur.value); rebuild(); };
        const up = el("button", { class: "ghost", style: "padding:2px 8px" }, "↑");
        const dn = el("button", { class: "ghost", style: "padding:2px 8px" }, "↓");
        const del = el("button", { class: "ghost", style: "padding:2px 8px" }, "✕");
        up.onclick = () => { if (i > 0) { scenes.splice(i, 1); scenes.splice(i - 1, 0, sc); rebuild(); } };
        dn.onclick = () => { if (i < scenes.length - 1) { scenes.splice(i, 1); scenes.splice(i + 1, 0, sc); rebuild(); } };
        del.onclick = () => { scenes.splice(i, 1); rebuild(); };
        head.append(typeSel, el("span", { style: "font-size:11px;color:var(--bone-dim)" }, "sec"), dur, el("span", { class: "grow" }), up, dn, del);
        const script = el("textarea", { style: "margin-top:8px;min-height:54px", placeholder: "script / shot description" }, sc.script ?? "");
        script.oninput = () => { sc.script = script.value; };
        const footRow = el("div", { class: "row", style: "margin-top:6px" });
        if ((sc.type === "voice-only" || sc.type === "forge3d-scene") && state.companion) {
          const vIn = el("input", { type: "text", value: sc.voice ?? "vaughn-voice-1", style: "width:150px;font-size:11px", title: "voice profile" });
          vIn.onchange = () => { sc.voice = vIn.value; };
          const genB = el("button", { class: "ghost", style: "font-size:11px;padding:3px 10px", disabled: vs ? null : "" }, vs ? "generate voice line" : "voicestudio offline");
          if (!vs) genB.disabled = true;
          genB.onclick = async () => {
            if (!script.value.trim()) return;
            genB.disabled = true;
            genB.textContent = "generating…";
            try {
              const r = await fetch(COMPANION + "/api/generate/speech", { method: "POST", body: JSON.stringify({ input: script.value, voice: vIn.value.trim() }) });
              const d = await r.json();
              if (!r.ok) throw Error(d.error ?? "failed");
              sc.voiceArtifact = d.id;
              genB.textContent = "✓ " + d.id;
            } catch (e) { genB.textContent = "failed: " + e.message.slice(0, 40); }
          };
          footRow.append(el("span", { style: "font-size:11px;color:var(--bone-dim)" }, "voice"), vIn, genB);
          if (sc.voiceArtifact) footRow.append(el("span", { style: "font-size:11px;color:var(--teal,#2a9d8f)" }, "✓ " + sc.voiceArtifact + " in Library"));
        }
        card.append(head, script, footRow);
        list.append(card);
      });
      const total = el("div", { style: "margin:10px 0;color:var(--bone-dim);font-size:12px" },
        scenes.length + " scenes · total runtime " + Math.floor(rt / 60) + ":" + String(rt % 60).padStart(2, "0"));
      list.append(total);
    }

    const addB = el("button", { class: "act" }, "Add scene");
    addB.onclick = () => { scenes.push({ type: "voice-only", duration: 15, script: "", voice: "vaughn-voice-1" }); rebuild(); };
    const expB = el("button", { class: "ghost" }, "Export production JSON");
    expB.onclick = () => {
      const doc = { kind: "apex-production", version: 1, exported: new Date().toISOString(), runtime: totalRuntime(), scenes };
      downloadBlob(new Blob([JSON.stringify(doc, null, 1)], { type: "application/json" }), "production.json");
    };
    host.append(el("div", { class: "row", style: "margin-top:12px" }, addB, expB));
    rebuild();
  },

  // ---------- PROJECTS ----------
  projects(host) {
    const p = el("div", { class: "panel" });
    p.append(el("h3", { html: "Projects" + capBadges("ollama", "file download/upload") }));
    p.append(el("div", { class: "honest-note" }, state.companion
      ? "Projects persist in the companion's data directory — plain JSON, yours to back up."
      : "No companion. Save downloads a JSON file; Open reads one back. Same format either way."));
    const name = el("input", { type: "text", placeholder: "project name", value: "untitled" });
    const saveB = el("button", { class: "act" }, "Save project");
    const openB = el("button", { class: "ghost" }, state.companion ? "Open…" : "Open file…");
    const fileIn = el("input", { type: "file", accept: ".json", style: "display:none" });
    const list = el("div", { style: "margin-top:14px" });
    p.append(el("div", { class: "row" }, el("div", { class: "grow" }, name), saveB, openB, fileIn), list);
    host.append(p);
    async function refreshList() {
      list.innerHTML = "";
      if (!state.companion) return;
      const names = await (await fetch(COMPANION + "/api/projects")).json();
      for (const n of names) {
        const row = el("div", { class: "proj-row" }, el("span", { class: "name" }, n));
        const open = el("button", { class: "ghost" }, "open");
        open.onclick = async () => {
          state.project = await (await fetch(COMPANION + "/api/projects/" + encodeURIComponent(n))).json();
          name.value = n;
          alert("opened " + n);
        };
        row.append(open);
        list.append(row);
      }
    }
    refreshList();
    saveB.onclick = async () => {
      const doc = { ...state.project, name: name.value };
      if (state.companion) {
        await fetch(COMPANION + "/api/projects/" + encodeURIComponent(name.value), { method: "PUT", body: JSON.stringify(doc) });
        refreshList();
      } else {
        downloadBlob(new Blob([JSON.stringify(doc, null, 1)], { type: "application/json" }), name.value + ".apex.json");
      }
    };
    openB.onclick = () => { if (!state.companion) fileIn.click(); };
    fileIn.onchange = () => {
      const f = fileIn.files[0];
      if (!f) return;
      f.text().then((t) => { state.project = JSON.parse(t); alert("opened " + f.name); });
    };
  },

  // ---------- CONNECTIONS ----------
  connections(host) {
    const p = el("div", { class: "panel" });
    p.append(el("h3", {}, "Measured capability"));
    const pre = el("pre", { style: "font-size:11px;line-height:1.7;color:var(--bone-dim);white-space:pre-wrap" });
    pre.textContent = state.companion
      ? JSON.stringify(state.caps, null, 1)
      : "companion absent — start it with:  node server.mjs\nthen open http://127.0.0.1:5179/";
    p.append(pre);
    p.append(el("div", { class: "honest-note" },
      "Capability is measured by probing, never assumed. A provider marked unreachable is unreachable — the studio will not pretend otherwise, and generation surfaces fall back to honestly labeled local modes."));
    host.append(p);
    if (state.companion) {
      const kp = el("div", { class: "panel" });
      kp.append(el("h3", {}, "Owner keys"));
      kp.append(el("div", { class: "honest-note" },
        "Keys paste here live in .apex-data/keys.json on this machine only — gitignored, never committed, never in the repo. ElevenLabs free tier: elevenlabs.io → your API key."));
      const kIn = el("input", { type: "password", placeholder: "elevenlabs api key — paste here, stays local", style: "width:100%" });
      const kBtn = el("button", { class: "act" }, "Store locally");
      const kStatus = el("div", { class: "result-meta" });
      const kRow = el("div", { class: "row", style: "margin-top:8px;gap:8px" }, kIn, kBtn);
      kp.append(kRow, kStatus);
      host.append(kp);
      kBtn.onclick = async () => {
        if (!kIn.value.trim()) { kStatus.textContent = "paste a key first"; return; }
        try {
          const r = await fetch(COMPANION + "/api/keys", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "elevenlabs", value: kIn.value.trim() }) });
          const d = await r.json();
          kStatus.textContent = d.stored ? "stored — the speak chain now prefers ElevenLabs after your clone" : (d.error ?? "failed");
          if (d.stored) kIn.value = "";
        } catch (e) { kStatus.textContent = "companion unreachable"; }
      };
      fetch(COMPANION + "/api/voices").then(r => r.json()).then(v => {
        const cat = el("div", { style: "margin-top:10px;font-size:11.5px;line-height:1.8;color:var(--bone-dim)" });
        cat.textContent = "voice chain, honestly: " + v.sources.map(x => x.id + (x.live ? " ✓" : " ✗")).join("  ");
        kp.append(cat);
      }).catch(() => {});
      const ap = el("div", { class: "panel" });
      ap.append(el("h3", {}, "Approval queue"));
      const list = el("div", {});
      ap.append(list);
      host.append(ap);
      renderApprovalList(list);
    }
  },
};

// ---------- arena ----------
const DEFAULT_AGENTS = [
  { id: "nova", name: "Nova", color: "#c9a227", persona: "bold cinematic vision, big images, few words" },
  { id: "mender", name: "Mender", color: "#2a9d8f", persona: "craft and structure, physical truth, what it costs" },
  { id: "echo", name: "Echo", color: "#c95d27", persona: "voice and rhythm, the human ear, emotional truth" },
  { id: "critic", name: "Critic", color: "#8a8a9a", persona: "the honest adversary — finds the flaw before the audience does" },
];

function buildArena(host) {
  if (!state.project.agents) state.project.agents = DEFAULT_AGENTS.map((a) => ({ ...a, on: true }));
  const agents = state.project.agents;
  const ollama = state.companion && state.caps?.providers?.ollama?.reachable;

  const p = el("div", { class: "panel" });
  p.append(el("h3", { html: "The Arena" + (ollama ? badge("provider", "ollama · live pitches") : badge("local", "structured pitch frames · no model") ) }));
  p.append(el("div", { class: "honest-note" }, ollama
    ? "Pitches are generated by your local Ollama models through the companion. Each agent's persona shapes its prompt. You pick the winner — selection is the direction."
    : "No model is reachable, so agents pitch with structured frames — their persona's shape filled with your brief's facts, honestly mechanical. Connect Ollama for generative pitches. Either way: you don't create, you direct."));
  const chips = el("div", { style: "margin-bottom:12px" });
  for (const a of agents) {
    const c = el("span", { class: "agent-chip" + (a.on ? " on" : ""), onclick: () => { a.on = !a.on; show("arena"); } },
      el("span", { class: "swatch", style: "background:" + a.color }), a.name);
    chips.append(c);
  }
  const brief = el("textarea", { placeholder: "the brief — what are we making? e.g. a 20-second opening shot for a film about a factory that builds factories" });
  const runB = el("button", { class: "act" }, "Compete");
  const results = el("div", { style: "margin-top:18px" });
  const controls = el("div", { class: "row", style: "margin-top:10px" }, runB);
  if (ollama) {
    const models = state.caps.providers.ollama.models ?? [];
    const sel = el("select", { style: "width:auto" }, ...models.map((m) => el("option", { value: m }, m)));
    sel.value = state.arenaModel ?? state.caps.providers.ollama.defaultModel;
    sel.onchange = () => { state.arenaModel = sel.value; };
    controls.append(el("span", {}, "model"), sel);
  }
  p.append(chips, brief, controls, results);
  host.append(p);

  runB.onclick = async () => {
    const text = brief.value.trim();
    if (!text) return;
    results.innerHTML = "";
    const active = agents.filter((a) => a.on);
    for (const a of active) {
      const card = el("div", { class: "pitch-card" });
      card.append(el("div", { class: "who", style: "color:" + a.color }, a.name));
      const body = el("div", { class: "body" }, "…");
      card.append(body);
      results.append(card);
      let pitch;
      if (ollama) {
        try {
          const r = await fetch(COMPANION + "/api/provider/ollama", {
            method: "POST",
            body: JSON.stringify({ provider: "ollama", path: "/api/generate", payload: {
              model: state.arenaModel ?? state.caps.providers.ollama.defaultModel,
              prompt: `You are ${a.name}, a creative specialist with this character: ${a.persona}.\nThe director's brief: ${text}\nPitch your approach in under 90 words. Speak as yourself.`,
              stream: false,
            }}),
          });
          const d = await r.json();
          pitch = (d.response ?? "").trim() || "(empty reply from model)";
        } catch (e) {
          pitch = "(pitch failed: " + e.message + ")";
        }
      } else {
        pitch = framedPitch(a, text);
      }
      body.textContent = pitch;
      const pick = el("button", { class: "ghost pick" }, "choose " + a.name);
      pick.onclick = () => {
        results.querySelectorAll(".pitch-card").forEach((x) => x.classList.remove("winner"));
        card.classList.add("winner");
        state.project.arena.push({ at: Date.now(), brief: text, winner: a.id, pitch });
        pick.textContent = "★ directed";
      };
      card.append(pick);
    }
  };
}

function framedPitch(agent, brief) {
  const frames = {
    nova: `Open on scale. "${brief}" — I see it as one continuous move: wide, then wider, then the detail that makes it human. Minimal dialogue, maximum image. The last frame should make the audience lean forward.`,
    mender: `Before beauty: structure. For "${brief}", I'd build the physical logic first — what is this world made of, what does it cost to exist? Then the shot that proves it. If the physics don't hold, the audience feels it even when they can't name it.`,
    echo: `Close your eyes. What does "${brief}" sound like before it looks like anything? I'd start with the rhythm — a pulse, a voice, a silence placed exactly. The picture serves the ear on this one.`,
    critic: `The risk in "${brief}" is that it explains itself. Audiences leave when they understand too early. My pitch: withhold. Show the consequence before the cause, and let them assemble it. Whatever the others pitch — test it against boredom at second 12.`,
  };
  return frames[agent.id] ?? frames.nova;
}

// ---------- procedural landscape (deterministic, honest) ----------
function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function proceduralLandscape(canvas, key) {
  const ctx = canvas.getContext("2d");
  const rand = rng(hashSeed(key));
  const w = canvas.width, h = canvas.height;
  const hueBase = rand() * 360;
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
  sky.addColorStop(0, `hsl(${hueBase},40%,${12 + rand() * 10}%)`);
  sky.addColorStop(1, `hsl(${(hueBase + 40) % 360},50%,${28 + rand() * 14}%)`);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  // sun/moon
  const sx = w * (0.2 + rand() * 0.6), sy = h * (0.15 + rand() * 0.25), sr = 18 + rand() * 30;
  const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 3);
  glow.addColorStop(0, `hsla(${(hueBase + 60) % 360},80%,70%,.9)`);
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  // mountain ridges, back to front
  for (let layer = 0; layer < 4; layer++) {
    const base = h * (0.45 + layer * 0.13);
    const amp = (30 + rand() * 50) * (1 - layer * 0.15);
    const light = 18 + layer * 9;
    ctx.fillStyle = `hsl(${hueBase},${30 - layer * 4}%,${light}%)`;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, base);
    let x = 0, y = base;
    while (x < w) {
      x += 20 + rand() * 60;
      y = base - rand() * amp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
  }
}

// ---------- seeded synth: real PCM composition ----------
function synthSeed(seed) {
  const rate = 22050, seconds = 16, n = rate * seconds;
  const pcm = new Float32Array(n);
  const rand = rng(seed >>> 0);
  const scales = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10], [0, 2, 3, 7, 8]];
  const scale = scales[Math.floor(rand() * scales.length)];
  const root = 110 * Math.pow(2, Math.floor(rand() * 3) / 12);
  const bpm = 72 + Math.floor(rand() * 40);
  const beat = 60 / bpm;
  const noteAt = (step) => root * Math.pow(2, scale[step % scale.length] / 12 + Math.floor(step / scale.length));
  // melody: random walk on the scale
  let pos = 7;
  const melody = [];
  for (let i = 0; i < seconds / beat / 2; i++) {
    pos = Math.max(0, Math.min(13, pos + Math.floor(rand() * 5) - 2));
    melody.push(pos);
  }
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const slot = Math.floor(t / (beat * 2));
    const inSlot = (t % (beat * 2)) / (beat * 2);
    const note = noteAt(melody[slot % melody.length]);
    const env = Math.min(1, inSlot * 14) * Math.exp(-inSlot * 2.2);
    let s = Math.sin(2 * Math.PI * note * t) * 0.5 + Math.sin(2 * Math.PI * note * 2 * t) * 0.18 + Math.sin(2 * Math.PI * note * 0.5 * t) * 0.3;
    // bass pulse on the beat
    const beatPhase = (t % beat) / beat;
    s += Math.sin(2 * Math.PI * (root / 2) * t) * Math.exp(-beatPhase * 6) * 0.5;
    pcm[i] = s * env * 0.5;
  }
  // normalize + encode WAV
  let peak = 0;
  for (const v of pcm) peak = Math.max(peak, Math.abs(v));
  const gain = peak > 0 ? 0.86 / peak : 1;
  const buf = new ArrayBuffer(44 + n * 2);
  const dv = new DataView(buf);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, "RIFF"); dv.setUint32(4, 36 + n * 2, true); ws(8, "WAVEfmt ");
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  ws(36, "data"); dv.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, pcm[i] * gain * 32767, true);
  return { pcm, rate, seconds, blob: new Blob([buf], { type: "audio/wav" }) };
}
function playPcm(pcm, rate) {
  const ac = playPcm.ctx ?? (playPcm.ctx = new AudioContext());
  const buf = ac.createBuffer(1, pcm.length, rate);
  buf.copyToChannel(pcm, 0);
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.connect(ac.destination);
  src.start();
}

// ---------- fabricate: threshold to single-colour mm SVG ----------
function thresholdSvg(imgData, thr, widthMm) {
  const { width, height, data } = imgData;
  const aspect = height / width;
  const heightMm = Math.round(widthMm * aspect * 10) / 10;
  let rects = "";
  for (let y = 0; y < height; y++) {
    let run = -1;
    for (let x = 0; x <= width; x++) {
      const i = (y * width + x) * 4;
      const lum = x < width ? data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114 : 999;
      const dark = lum < thr;
      if (dark && run < 0) run = x;
      if (!dark && run >= 0) {
        rects += `<rect x="${run}" y="${y}" width="${x - run}" height="1"/>`;
        run = -1;
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${widthMm}mm" height="${heightMm}mm" viewBox="0 0 ${width} ${height}"><g fill="black">${rects}</g></svg>`;
  // preview: blacken thresholded pixels
  const preview = new ImageData(new Uint8ClampedArray(data), width, height);
  for (let i = 0; i < preview.data.length; i += 4) {
    const lum = preview.data[i] * 0.299 + preview.data[i + 1] * 0.587 + preview.data[i + 2] * 0.114;
    const v = lum < thr ? 0 : 255;
    preview.data[i] = preview.data[i + 1] = preview.data[i + 2] = v;
  }
  return { svg, preview };
}

// ---------- fabricate: median-cut colour layer separation ----------
function layerSvg(imgData, nLayers, widthMm) {
  const { width, height, data } = imgData;
  const aspect = height / width;
  const heightMm = Math.round(widthMm * aspect * 10) / 10;
  // gather pixels (skip near-white background)
  const px = [];
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r + g + b < 720) px.push([r, g, b]);
  }
  // median-cut palette
  function medianCut(pixels, depth) {
    if (depth === 0 || pixels.length === 0) {
      if (!pixels.length) return [];
      const avg = [0, 0, 0];
      for (const p of pixels) { avg[0] += p[0]; avg[1] += p[1]; avg[2] += p[2]; }
      return [avg.map((v) => Math.round(v / pixels.length))];
    }
    let minC = [255, 255, 255], maxC = [0, 0, 0];
    for (const p of pixels) for (let c = 0; c < 3; c++) { minC[c] = Math.min(minC[c], p[c]); maxC[c] = Math.max(maxC[c], p[c]); }
    const ranges = maxC.map((v, c) => v - minC[c]);
    const ch = ranges.indexOf(Math.max(...ranges));
    const sorted = pixels.slice().sort((a, b) => a[ch] - b[ch]);
    const mid = sorted.length >> 1;
    return [...medianCut(sorted.slice(0, mid), depth - 1), ...medianCut(sorted.slice(mid), depth - 1)];
  }
  const depth = Math.ceil(Math.log2(Math.max(2, nLayers)));
  const palette = medianCut(px, depth).slice(0, nLayers);
  while (palette.length < nLayers) palette.push([0, 0, 0]);
  // assign each pixel to nearest palette colour, build per-layer run rects
  const layers = palette.map((rgb) => {
    const css = "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
    return { rgb, css, rects: "" };
  });
  const assign = new Int8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (r + g + b >= 720) { assign[y * width + x] = -1; continue; }
      let best = 0, bestD = 1e9;
      for (let li = 0; li < layers.length; li++) {
        const L = layers[li].rgb;
        const d = (r - L[0]) ** 2 + (g - L[1]) ** 2 + (b - L[2]) ** 2;
        if (d < bestD) { bestD = d; best = li; }
      }
      assign[y * width + x] = best;
    }
  }
  for (let li = 0; li < layers.length; li++) {
    for (let y = 0; y < height; y++) {
      let run = -1;
      for (let x = 0; x <= width; x++) {
        const on = x < width && assign[y * width + x] === li;
        if (on && run < 0) run = x;
        if (!on && run >= 0) {
          layers[li].rects += `<rect x="${run}" y="${y}" width="${x - run}" height="1"/>`;
          run = -1;
        }
      }
    }
  }
  const out = layers
    .filter((l) => l.rects.length)
    .map((l) => ({ css: l.css, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${widthMm}mm" height="${heightMm}mm" viewBox="0 0 ${width} ${height}"><g fill="${l.css}">${l.rects}</g></svg>` }));
  // preview: quantize image to palette
  const preview = new ImageData(new Uint8ClampedArray(data), width, height);
  for (let i = 0; i < preview.data.length; i += 4) {
    const idx = assign[(i / 4) | 0];
    if (idx < 0) { preview.data[i] = preview.data[i + 1] = preview.data[i + 2] = 255; }
    else { const L = layers[idx].rgb; preview.data[i] = L[0]; preview.data[i + 1] = L[1]; preview.data[i + 2] = L[2]; }
  }
  return { layers: out, preview };
}

// ---------- approvals ----------
async function checkApprovals() {
  if (!state.companion) return;
  try {
    const list = await (await fetch(COMPANION + "/api/approvals")).json();
    const pending = list.filter((a) => a.state === "pending");
    const bell = $("#approvals-bell");
    bell.style.display = "";
    bell.textContent = pending.length ? `approvals · ${pending.length} waiting` : "approvals";
    bell.className = pending.length ? "pending" : "";
    bell.id = "approvals-bell";
    bell.onclick = () => pending.length ? openApproval(pending[0]) : show("connections");
    if (pending.length) openApproval(pending[0]);
  } catch { /* companion may have gone away */ }
}
setInterval(checkApprovals, 5000);

function openApproval(a) {
  const modal = $("#approval-modal");
  const card = $("#approval-card");
  card.innerHTML = "";
  card.append(
    el("div", { class: "kind" }, a.kind),
    el("h3", {}, "Your decision is required"),
    el("div", { class: "what" }, a.summary),
    el("div", { class: "immutable-note" }, "Decisions are immutable once made. There is no always-allow — each action asks again. This card cannot approve itself."),
  );
  const row = el("div", { class: "actions" });
  const allow = el("button", { class: "act allow" }, "Allow once");
  const deny = el("button", { class: "act deny-b" }, "Deny");
  allow.onclick = () => answerApproval(a.id, "allow-once", modal);
  deny.onclick = () => answerApproval(a.id, "deny", modal);
  row.append(allow, deny);
  card.append(row);
  modal.classList.add("open");
}
async function answerApproval(id, decision, modal) {
  await fetch(COMPANION + "/api/approvals/" + id, { method: "POST", body: JSON.stringify({ decision }) });
  modal.classList.remove("open");
  checkApprovals();
}
async function renderApprovalList(list) {
  const all = await (await fetch(COMPANION + "/api/approvals")).json();
  list.innerHTML = all.length ? "" : "No approval requests yet. Actions that spend, transmit or publish will appear here — and wait.";
  for (const a of all.slice().reverse().slice(0, 20)) {
    list.append(el("div", { class: "proj-row" },
      el("span", { class: "name" }, `${a.kind} — ${a.summary}`),
      el("span", { class: "badge " + (a.state === "pending" ? "companion" : a.state === "deny" ? "unavailable" : "local") }, a.state)));
  }
}

// ---------- utils ----------
function downloadBlob(blob, name) {
  const a = el("a", { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ---------- boot ----------
buildNav();
// deep links: ?surface=stage opens a surface directly — shareable, screenshot-able,
// the honest way to point at exactly what you mean
const deepLink = new URLSearchParams(location.search).get("surface");
show(deepLink && SURFACES.some((s) => s.id === deepLink) ? deepLink : "film");
detectCompanion();

// the agency is always present — you direct, it executes
import("/recorder.js").then(m => {
  window.apexRecorder = m.mountRecorder(COMPANION);
}).catch(e => console.warn("recorder failed to mount:", e));
import("/agency-bar.js").then(m => {
  window.apexAgency = m.mountAgencyBar({ state, show, COMPANION });
}).catch(e => console.warn("agency bar failed to mount:", e));
import("/avatar-face.js").then(m => {
  window.apexAvatar = m.mountAvatarFace();
}).catch(e => console.warn("avatar face failed to mount:", e));
