// world-view.js — the live mirror (minecraft-arena adoption).
// Not a construction — a mirror. Figures stand where the agents REALLY stand in the real
// persistent world, move only because they really moved, and the sky is the world's own time.
// When the world is unreachable the mirror is honestly dark: no world behind it, no pretending.
import * as THREE from "./vendor/three.module.min.js";

const AGENT_COLORS = {};
const PALETTE = [0xff5544, 0x4488ff, 0x44cc88, 0xffcc44, 0xcc66ff, 0x66ddff, 0xff8844, 0x88ff66, 0xff66aa, 0xaaaaaa, 0xffff88, 0x9988ff];

export function mountWorld(host, { fetchState, fetchCivilization }) {
  host.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;height:calc(100vh - 130px);min-height:480px;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#060709";
  host.append(wrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  wrap.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x060709, 45, 160);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);

  scene.add(new THREE.AmbientLight(0x9aa0a8, 0.85)); // neutral — block colors must stay the world's own
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(30, 60, 10);
  scene.add(sun);

  // ——— the terrain of truth ———
  // the surface of the real world, read off disk: heights are real block heights,
  // colors are real block colors. heightfield honest — overhangs and caves are
  // confessed absent, never faked. refetch follows the players across the world.
  const terrain = { mesh: null, cx: null, cz: null, stats: null, ms: 0, error: null };
  async function fetchTerrain(cx, cz) {
    try {
      const t0 = performance.now();
      const res = await fetch(`/api/world/terrain?cx=${Math.round(cx)}&cz=${Math.round(cz)}&r=56`);
      const d = await res.json();
      if (!d || d.present === false || !d.heights) { terrain.error = d?.reason ?? "terrain absent"; return; }
      terrain.ms = Math.round(performance.now() - t0);
      terrain.cx = d.cx; terrain.cz = d.cz; terrain.stats = d.stats;

      const size = d.size;
      const pos = new Float32Array(size * size * 3);
      const col = new Float32Array(size * size * 3);
      const c = new THREE.Color();
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const gi = j * size + i;
        pos[gi * 3] = (d.cx - d.r) + i;
        pos[gi * 3 + 1] = d.heights[gi];
        pos[gi * 3 + 2] = (d.cz - d.r) + j;
        c.setHex(d.palette[d.colors[gi]] ?? 0x8a7a9a);
        col[gi * 3] = c.r; col[gi * 3 + 1] = c.g; col[gi * 3 + 2] = c.b;
      }
      const idx = [];
      for (let j = 0; j < size - 1; j++) for (let i = 0; i < size - 1; i++) {
        const a = j * size + i, b = a + 1, q = a + size, w = q + 1;
        idx.push(a, q, b, b, q, w);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
      const mesh = new THREE.Mesh(geo, mat);
      if (terrain.mesh) {
        scene.remove(terrain.mesh);
        terrain.mesh.geometry.dispose();
        terrain.mesh.material.dispose();
      }
      terrain.mesh = mesh;
      scene.add(mesh);
      terrain.error = null;
    } catch (e) {
      terrain.error = "fetch failed: " + e.message;
    }
  }

  const figures = new Map();   // name → group
  let colorIdx = 0;
  function figureFor(name) {
    if (figures.has(name)) return figures.get(name);
    if (!(name in AGENT_COLORS)) AGENT_COLORS[name] = PALETTE[colorIdx++ % PALETTE.length];
    const col = AGENT_COLORS[name];
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.1, 0.35), new THREE.MeshLambertMaterial({ color: col }));
    body.position.y = 0.55;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), new THREE.MeshLambertMaterial({ color: 0xd8b89a }));
    head.position.y = 1.31;
    g.add(body, head);
    // the name floats over the head — a mirror names what it shows
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 64;
    const cx = cv.getContext("2d");
    cx.fillStyle = "#00000088"; cx.fillRect(0, 0, 256, 64);
    cx.fillStyle = "#fff"; cx.font = "bold 30px monospace"; cx.textAlign = "center";
    cx.fillText(name, 128, 42);
    const tex = new THREE.CanvasTexture(cv);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(3.2, 0.8, 1);
    spr.position.y = 2.1;
    g.add(spr);
    scene.add(g);
    figures.set(name, g);
    return g;
  }

  // camera orbit
  const rig = { theta: 0.6, phi: 1.0, dist: 40, cx: 0, cz: 0 };
  function placeCamera() {
    camera.position.set(rig.cx + Math.sin(rig.theta) * Math.sin(rig.phi) * rig.dist, Math.cos(rig.phi) * rig.dist + (rig.cy ?? 66) + 6, rig.cz + Math.cos(rig.theta) * Math.sin(rig.phi) * rig.dist);
    camera.lookAt(rig.cx, (rig.cy ?? 66) + 1, rig.cz);
  }
  let drag = null;
  renderer.domElement.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; });
  addEventListener("pointerup", () => drag = null);
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    rig.theta -= (e.clientX - drag.x) * 0.005;
    rig.phi = Math.max(0.15, Math.min(1.5, rig.phi + (e.clientY - drag.y) * 0.004));
    drag = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener("wheel", (e) => rig.dist = Math.max(10, Math.min(100, rig.dist + e.deltaY * 0.03)));

  // truth state
  const state = { online: false, players: [], time: null, reason: null, lastUpdate: 0 };
  const overlay = document.createElement("div");
  overlay.style.cssText = "position:absolute;top:10px;left:10px;font:12px monospace;color:#9ab;background:#000a;padding:8px 10px;border-radius:4px;pointer-events:none;white-space:pre";
  wrap.append(overlay);

  // ——— the city desk: the civilization's sim truth as a living HUD ———
  // the reference interface (needs, crowns, day) rendered over REAL files the sim
  // writes — never theater. staleness is measured and confessed; absence is dark.
  const desk = document.createElement("div");
  desk.style.cssText = "position:absolute;top:10px;right:10px;width:250px;font:12px monospace;color:#c8d0e0;background:#000b;padding:10px 12px;border-radius:6px;border:1px solid #2a3048;pointer-events:none";
  desk.innerHTML = '<div style="color:#667;font-size:11px">city desk — listening…</div>';
  wrap.append(desk);

  const NEED_ORDER = ["hunger", "rest", "social", "purpose"];
  const NEED_COLORS = { hunger: "#e0a040", rest: "#6090e0", social: "#e06090", purpose: "#70c060" };
  function needBar(label, v) {
    const pct = Math.round(Math.max(0, Math.min(1, v ?? 0)) * 100);
    const col = NEED_COLORS[label] ?? "#888";
    const dim = pct < 25 ? ";box-shadow:0 0 4px #e04040" : "";
    return `<div style="display:flex;align-items:center;gap:4px;margin:1px 0">
      <span style="width:52px;color:#789;font-size:10px">${label}</span>
      <div style="flex:1;height:5px;background:#222838;border-radius:2px"><div style="width:${pct}%;height:100%;background:${col};border-radius:2px${dim}"></div></div>
    </div>`;
  }
  function renderDesk(d) {
    if (!d || !d.present) {
      desk.innerHTML = '<div style="color:#e06060;font-size:11px">city desk dark</div><div style="color:#667;font-size:10px;margin-top:4px">'
        + (d?.reason ?? "civilization unreachable") + '</div><div style="color:#556;font-size:10px;margin-top:4px">no sim behind it, no pretending</div>';
      return;
    }
    const stale = d.staleness > 3600
      ? `<div style="color:#e0a040;font-size:10px">sim file ${Math.round(d.staleness / 3600)}h old — the city sleeps or the day ended</div>`
      : `<div style="color:#5a6;font-size:10px">sim live — file ${d.staleness}s old</div>`;
    const citizens = (d.citizens ?? []).map((c) => {
      const bars = NEED_ORDER.map((n) => needBar(n, c.needs?.[n])).join("");
      const crisis = NEED_ORDER.some((n) => (c.needs?.[n] ?? 1) < 0.25);
      return `<div style="margin:7px 0;padding:5px 6px;background:#ffffff08;border-radius:4px;${crisis ? "border-left:2px solid #e04040" : ""}">
        <div style="display:flex;justify-content:space-between"><span style="color:#dde">${c.name}</span><span style="color:#e0c060">⛁ ${c.crowns}</span></div>
        <div style="color:#667;font-size:10px">${c.job}</div>${bars}
      </div>`;
    }).join("");
    const props = (d.district?.proposals ?? []).filter((p) => !/built|complete|rejected/.test(p.status ?? ""));
    desk.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline">
        <span style="color:#aac;font-weight:bold">DAY ${d.day}</span>
        <span style="color:#667;font-size:10px">${(d.citizens ?? []).length} citizens · ${d.district?.structures ?? 0} structures</span>
      </div>
      ${stale}${citizens}
      ${props.length ? `<div style="margin-top:6px;color:#89a;font-size:10px">proposals open: ${props.map((p) => p.id).join(", ")}</div>` : ""}`;
  }
  async function pollCiv() {
    if (!fetchCivilization) { desk.style.display = "none"; return; }
    try {
      renderDesk(await fetchCivilization());
    } catch {
      renderDesk({ present: false, reason: "companion unreachable" });
    }
  }

  // minecraft time → sky: daytime ticks 0-12000, night after. The world's own light.
  function applyTime(ticks) {
    if (ticks == null) return;
    const dayFrac = (ticks % 24000) / 24000;
    const sunUp = Math.max(0, Math.sin(dayFrac * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5);
    const sky = new THREE.Color().setHSL(0.62, 0.5, 0.05 + sunUp * 0.35);
    scene.background = sky;
    scene.fog.color = sky;
    // night keeps moonlight — the mirror's job is showing truth, and pure black hides it.
    // minecraft's own night is never pitch dark; the floor here is honestly that.
    sun.intensity = 0.55 + sunUp * 1.4;
    sun.color.setHSL(0.6, sunUp > 0.5 ? 0.05 : 0.25, sunUp > 0.5 ? 1 : 0.75);
    // the light source never dips below the horizon — after dark it is the moon, and the moon is up
    sun.position.set(Math.cos(dayFrac * Math.PI * 2) * 60, Math.max(18, Math.sin(dayFrac * Math.PI * 2) * 60 + 5), 20);
  }

  async function poll() {
    const d = await fetchState();
    state.online = d.online; state.reason = d.reason ?? null;
    state.time = d.time ?? null;
    state.lastUpdate = Date.now();
    if (d.online && d.players) {
      const seen = new Set();
      for (const p of d.players) {
        seen.add(p.name);
        const f = figureFor(p.name);
        // positions are the truth: x east, y up, z south — minecraft coords map directly,
        // and the terrain under them is the real surface now, so no grounding correction at all
        f.position.set(p.x, p.y, p.z);
        if (!f.userData.trail) f.userData.trail = [];
      }
      for (const [name, f] of figures) if (!seen.has(name)) f.visible = false; else f.visible = true;
      applyTime(d.time);
      if (d.players.length) {
        const cx = d.players.reduce((a, p) => a + p.x, 0) / d.players.length;
        const cz = d.players.reduce((a, p) => a + p.z, 0) / d.players.length;
        // a pinned camera (the documentary crew aiming at an event site) is not
        // overridden by player drift — the pin is released, never broken
        if (!rig.pin) {
          rig.cx = cx; rig.cz = cz;
          rig.cy = d.players.reduce((a, p) => a + p.y, 0) / d.players.length;
        }
        // the terrain follows the lens: refetch when the effective center wanders past the margin
        const ex = rig.pin ? rig.pin.x : cx, ez = rig.pin ? rig.pin.z : cz;
        if (terrain.cx == null || Math.hypot(ex - terrain.cx, ez - terrain.cz) > 12) fetchTerrain(ex, ez);
      } else if (terrain.cx == null) {
        fetchTerrain(rig.cx, rig.cz);
      }
    }
    const tLine = terrain.stats
      ? "\nterrain " + terrain.stats.columns + " columns · " + (terrain.stats.unknownColumns || 0) + " unknown · heightfield — no overhangs"
      : "\nterrain " + (terrain.error ?? "reading…");
    overlay.textContent = d.online
      ? "WORLD LIVE — mirror of truth\n"
        + (d.names?.length ? d.names.join(" · ") : "no agents in world")
        + "\ntime " + (d.time ?? "?") + " · positions real, not simulated"
        + tLine
      : "mirror dark — " + (state.reason ?? "world unreachable")
        + "\nno world behind it, no pretending";
  }

  let running = true;
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    placeCamera();
    renderer.render(scene, camera);
  }
  function resize() {
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    camera.aspect = wrap.clientWidth / wrap.clientHeight;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(wrap);
  resize(); tick();
  poll();
  pollCiv();
  const iv = setInterval(() => { if (running) { poll(); pollCiv(); } }, 3000);

  const api = {
    scene, camera, renderer, figures, state, rig,
    poll,
    placeCamera,
    renderDesk,
    stop() { running = false; clearInterval(iv); },
  };
  return api;
}
