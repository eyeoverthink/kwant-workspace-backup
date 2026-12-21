// harbor-view.js — the living city, rendered.
// Clean three.js port of the harbor visual language from fraymus-realistic-agent-studio
// (Vaughn's own reference implementation). The geometry logic is faithful — batched
// vertex-colored structures, animated water, deterministic walkers, measured counters.
// The deviations are honest and documented:
//   1. unknown structure types (the living city outgrew the harbor six) render as
//      dark framed skeletons with floating id labels — visibly honest, never disguised
//   2. the composite-pass Dimension stage integration is not ported — out of scope here
//   3. constructors are real three.js, not the pinned build's mangled names
import * as THREE from "./vendor/three.module.min.js";
import { population, walk } from "./district-core.mjs";

const rad = Math.PI / 180;

// ——— the batching discipline: static geometry becomes vertex-colored arrays ———
// two materials total; a whole district in a handful of draw calls
function makeBatch() {
  const v = [], rgb = [];
  const color = (h) => [16, 8, 0].map((k) => Math.pow(((h >> k) & 255) / 255, 2.2));
  function face(h, a, b, c, d) {
    const col = color(h);
    for (const p of (d ? [a, b, c, a, c, d] : [a, b, c])) { v.push(...p); rgb.push(...col); }
  }
  function block(h, x, y, z, w, height, depth, turn = 0, top = 1, lean = 0) {
    const verts = [];
    for (const j of [-1, 1]) for (const [u, r] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const f = j < 0 ? 1 : top, a = u * w * f / 2 + (j > 0 ? lean : 0), b = r * depth * f / 2;
      verts.push([x + a * Math.cos(turn) - b * Math.sin(turn), y + j * height / 2, z + b * Math.cos(turn) + a * Math.sin(turn)]);
    }
    for (let i = 0; i < 4; i++) { const k = (i + 1) % 4; face(h, verts[i], verts[i + 4], verts[k + 4], verts[k]); }
    face(h, verts[4], verts[7], verts[6], verts[5]); face(h, verts[0], verts[1], verts[2], verts[3]);
  }
  function round(h, x, y, z, r, s, height, n = 8) {
    const p = (i, rad2, dy) => [x + Math.cos(i * Math.PI * 2 / n) * rad2, y + dy, z + Math.sin(i * Math.PI * 2 / n) * rad2];
    for (let i = 0; i < n; i++) {
      face(h, p(i, r, 0), p(i, s, height), p(i + 1, s, height), p(i + 1, r, 0));
      face(h, p(i, s, height), [x, y + height, z], p(i + 1, s, height));
    }
  }
  function mesh(material) {
    if (!v.length) return new THREE.Group();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(rgb, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return new THREE.Mesh(g, material);
  }
  return { block, round, face, mesh };
}

const plank = 0xbe865a, rail = 0x734633, cream = 0xffedbd, ink = 0x263747, glass = 0x25647a;
const paint = [0xe16c4b, 0x55b8ae, 0xedad48, 0xe8ddba, 0x5495af, 0xefa08a];

function tree(b, x, y, z, h) {
  b.round(rail, x, y, z, 0.11, 0.07, h * 0.53);
  b.round(0x176657, x, y + h * 0.26, z, h * 0.28, 0.014, h * 0.62, 7);
  b.round(0x45956c, x, y + h * 0.51, z, h * 0.22, 0.01, h * 0.49, 7);
}

// the six known kinds, faithfully ported — plus the honest fallback
function house(kind, index, detail, base) {
  const b = makeBatch(), B = b.block, R = b.round;
  const wall = paint[index % paint.length], roof = [0x264859, 0xb94836, 0x38575b][index % 3];
  B(kind === "garden" ? 0x85ab6a : plank, 0, -0.12, 0, 3.15, 0.26, 3.15);
  for (const i of [-1, 1]) for (const j of [-1, 1]) B(rail, i * 1.25, -base / 2 - 0.15, j * 1.25, 0.22, base + 0.15, 0.22);
  if (kind === "garden") {
    tree(b, -0.7, 0, -0.45, 3.4); tree(b, 0.65, 0, 0.2, 2.2);
    if (detail) { tree(b, 0.4, 0, -0.95, 1.6); B(cream, -0.6, 0.34, 1, 0.98, 0.15, 0.38); B(rail, -0.6, 0.18, 1, 0.8, 0.3, 0.18); }
  } else if (kind === "lighthouse") {
    R(ink, 0, 0, 0, 1.33, 1.12, 0.52, 12);
    for (let i = 0; i < 5; i++) R(i % 2 ? 0xd95236 : cream, 0, 0.52 + i, 0, 1.08 - i * 0.084, 1.08 - (i + 1) * 0.084, 1, 12);
    R(ink, 0, 5.52, 0, 1, 1, 0.22, 12); R(0xffcd53, 0, 5.74, 0, 0.58, 0.58, 0.97, 12);
    R(0xb93830, 0, 6.71, 0, 0.93, 0.08, 0.84, 12);
    if (detail) {
      for (let i = 0; i < 8; i++) B(ink, Math.cos(i * 0.785) * 0.61, 6.24, Math.sin(i * 0.785) * 0.61, 0.07, 1, 0.07);
      B(ink, 0, 0.9, 1.04, 0.52, 1.3, 0.1); B(ink, 0, 7.79, 0, 0.065, 1, 0.065); B(0xff583b, 0.39, 8.04, 0, 0.75, 0.38, 0.06);
    }
  } else {
    const h = kind === "warehouse" ? 3.2 : kind === "hearth-hut" ? 1.45 : 2.2;
    B(wall, 0, h / 2, 0, 2.74, h, 2.35);
    b.face(wall, [-1.37, h, 1.17], [1.37, h, 1.17], [0, h + 1, 1.17]);
    b.face(wall, [1.37, h, -1.17], [-1.37, h, -1.17], [0, h + 1, -1.17]);
    for (const j of [-1, 1]) {
      b.face(roof, [j * 1.56, h - 0.09, 1.41], [j * 1.56, h - 0.09, -1.41], [0, h + 1.1, -1.41], [0, h + 1.1, 1.41]);
      B(roof, j * 1.51, h - 0.1, 0, 0.12, 0.13, 2.82);
    }
    for (const sign of [-1, 1]) {
      B(cream, sign * 0.71, 0.97, -1.195, 0.66, 0.71, 0.07); B(glass, sign * 0.71, 0.97, -1.24, 0.52, 0.55, 0.05);
      if (h > 2) B(cream, sign * 0.71, 0.62, -1.28, 0.85, 0.1, 0.18);
    }
    if (detail) {
      B(rail, 0, 0.69, 1.18, 0.57, 1.37, 0.09); B(cream, 0.16, 0.67, 1.25, 0.075, 0.075, 0.08);
      B(ink, 0.83, h + 0.42, -0.51, 0.36, 1.43, 0.36);
      for (const sign of [-1, 1]) {
        B(cream, sign * 0.87, 0.93, 1.2, 0.68, 0.74, 0.07); B(glass, sign * 0.87, 0.93, 1.25, 0.5, 0.59, 0.05);
      }
      if (kind === "market") for (let j = -3; j <= 3; j++) B(j % 2 ? cream : 0xdf452a, j * 0.38, 1.59, 1.54, 0.385, 0.13, 0.77);
    }
  }
  return b.mesh;
}

// the honest fallback: the city built something the renderer never knew.
// it stands visibly as a framed skeleton, labeled — never disguised as a known type.
function unknownStructure(index) {
  const b = makeBatch(), B = b.block;
  const frame = 0x4a4356, panel = paint[index % paint.length];
  // corner posts + a flat roof — an honest "under construction / unknown" silhouette
  for (const i of [-1, 1]) for (const j of [-1, 1]) B(frame, i * 1.2, 0.9, j * 1.05, 0.16, 1.8, 0.16);
  B(frame, 0, 1.9, 0, 2.8, 0.14, 2.4);
  B(panel, 0, 0.5, 0, 1.7, 0.75, 1.4); // the citizens' work, present but unlabeled-by-type
  B(plank, 0, -0.12, 0, 3.15, 0.26, 3.15);
  return b.mesh;
}

function labelSprite(text) {
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 48;
  const cx = cv.getContext("2d");
  cx.fillStyle = "#000000aa"; cx.fillRect(0, 0, 256, 48);
  cx.fillStyle = "#d8c8ff"; cx.font = "bold 21px monospace"; cx.textAlign = "center";
  cx.fillText(text.slice(0, 22), 128, 31);
  const tex = new THREE.CanvasTexture(cv);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  spr.scale.set(3.4, 0.64, 1);
  return spr;
}

export function mountHarbor(host, opts = {}) {
  host.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;height:calc(100vh - 130px);min-height:480px;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#0a1418";
  host.append(wrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  wrap.append(renderer.domElement);

  const world = new THREE.Scene();
  const lens = new THREE.PerspectiveCamera(42, 1, 0.25, 1450);

  // sky gradient texture — redrawn as daylight shifts
  const skyCanvas = document.createElement("canvas"); skyCanvas.width = 512; skyCanvas.height = 768;
  const skyMap = new THREE.CanvasTexture(skyCanvas);
  skyMap.colorSpace = THREE.SRGBColorSpace;
  world.background = skyMap;

  const sun = new THREE.DirectionalLight(0xffe8c9, 2);
  const ambient = new THREE.HemisphereLight(0xfff5e6, 0x7896bb, 1.7);
  sun.position.set(-18, 26, 14);
  const surfaces = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide, flatShading: true });
  world.fog = new THREE.FogExp2(0xc3dbe1, 0.009);

  // water shader — two time-varying waves + glint, faithfully ported
  const waterMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.74 });
  const clockUniform = { value: 0 };
  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.districtTime = clockUniform;
    shader.vertexShader = "varying vec3 localPos;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n localPos = position;");
    shader.fragmentShader = "varying vec3 localPos; uniform float districtTime;\n" + shader.fragmentShader.replace("#include <color_fragment>", `
      vec2 p=localPos.xz;
      float w=sin(p.y*4.7+p.x*.64+districtTime+1.4*sin(p.x*1.3+districtTime*.4));
      float r=sin(p.x*2.1-p.y*7.8-districtTime*1.25+.78*sin(p.y*6.0));
      float glint=smoothstep(1.79,1.99,w+r);
      float a=smoothstep(5.,54.,length(p)+w*.4);
      diffuseColor.rgb=mix(vec3(.018,.37,.38),vec3(.008,.092,.193),a);
      diffuseColor.rgb+=vec3(.13,.24,.22)*glint+vec3(.005,.024,.023)*w;
    `);
  };

  let map = null, tiles = [], walkers = [], paths = [], boats = [], waterLines = null, seed = 41, visitSig = "";
  let sea = 0;
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);

  function put(m, p = [0, 0, 0]) {
    m.position.set(...p); m.castShadow = true; m.receiveShadow = true; world.add(m); return m;
  }

  function build(g) {
    // teardown honesty: dispose every geometry before rebuilding
    world.traverse((o) => o.geometry?.dispose());
    world.clear();
    tiles = []; boats = []; walkers = []; paths = []; visitSig = "";
    map = g; seed = 190;
    world.add(sun, ambient);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.04;
    const spread = g.span * 0.9 + 6;
    Object.assign(sun.shadow.camera, { top: spread, bottom: -spread, left: -spread, right: spread, far: g.span * 4 + 100 });
    sun.shadow.camera.updateProjectionMatrix();
    world.fog.density = 0.35 / (g.span + 6);

    sea = Math.min(-0.82, g.bounds.y[0] - g.level - 0.86);
    const pier = makeBatch();
    // zones — elevated earth with grass tops
    for (const zone of g.data.zones) {
      if (zone.elevation === undefined) continue;
      const { x, z } = zone.footprint, H = zone.elevation - g.level - sea;
      if (H > 0) {
        const a = (x[0] + x[1]) / 2 - g.cx, c = (z[0] + z[1]) / 2 - g.cz;
        pier.block(0x977a61, a, sea + H / 2, c, x[1] - x[0] + 1, H, z[1] - z[0] + 1);
        pier.block(0x7da563, a, sea + H, c, x[1] - x[0] + 1.12, 0.2, z[1] - z[0] + 1.12);
      }
    }
    // roads — planks with posts down to the sea
    const occupied = new Set();
    for (const r of g.data.roads) {
      const along = r.from.x !== r.to.x, dx = Math.sign(r.to.x - r.from.x), dz = Math.sign(r.to.z - r.from.z);
      const n = Math.abs(r.to.x - r.from.x) + Math.abs(r.to.z - r.from.z);
      for (let i = 0; i <= n; i++) for (let j = 0; j < r.width; j++) {
        const [x, y, z] = g.local({ x: r.from.x + i * dx + (along ? 0 : j), z: r.from.z + i * dz + (along ? j : 0), y: r.y });
        const k = [x, y, z].join(); if (occupied.has(k)) continue; occupied.add(k);
        pier.block(i % 2 ? 0xe3b778 : 0xd5a56f, x, y - 0.106, z, along ? 0.97 : 1, 0.21, along ? 1 : 0.97);
        if (i % 4 === 0 && (j === 0 || j === r.width - 1)) {
          const sy = y - sea;
          pier.block(rail, x, y - sy / 2, z, 0.23, sy, 0.23);
        }
      }
    }
    // open plots — teal platforms with amber corner markers
    for (const plot of g.data.plots) if (plot.status !== "occupied") {
      const [x, y, z] = g.local(plot.anchor);
      pier.block(0x618b85, x, y - 0.12, z, plot.size[0] - 0.1, 0.17, plot.size[1] - 0.1);
      for (const i of [-1, 1]) for (const j of [-1, 1]) pier.block(0xffd05a, x + i * (plot.size[0] / 2 - 0.15), y + 0.14, z + j * (plot.size[1] / 2 - 0.15), 0.1, 0.43, 0.1);
    }
    put(pier.mesh(surfaces));

    // structures — known kinds in pairs (low/high detail), unknown honestly framed
    g.data.structures.forEach((o, i) => {
      const pos = g.local(o.anchor);
      const base = pos[1] - sea;
      const pair = [false, true].map((detail) => {
        const geomFn = o.knownType === false ? unknownStructure(i) : house(o.type, i, detail, base);
        const m = put(geomFn(surfaces), pos);
        if (!detail && o.knownType === false) {
          const label = labelSprite(o.id + " — unverified type");
          label.position.y = 3.2;
          m.add(label);
        }
        m.rotation.y = (o.turn || 0) * rad;
        return m;
      });
      tiles.push(pair);
    });

    // water + foam + coast + boats
    const waterBatch = makeBatch(), foam = makeBatch(), coast = makeBatch();
    waterBatch.block(0x1b8498, 0, sea - 0.12, 0, 1400, 0.2, 1400);
    const waterMesh = put(waterBatch.mesh(surfaces));
    waterMesh.material = waterMat; waterMesh.castShadow = false;
    for (let i = 0; i < 1600; i++) {
      const x = (rand() - 0.5) * 115, z = (rand() - 0.5) * 115;
      foam.block(i % 6 ? 0x339fae : 0x8cd6d2, x, sea + 0.018, z, 0.25 + rand() * 1.8, 0.02, 0.036 + rand() * 0.074);
    }
    waterLines = put(foam.mesh(surfaces)); waterLines.castShadow = false;
    for (let i = 0; i < 54; i++) {
      const a = i * 2.4, r = Math.max(65, g.span * 1.5) + rand() * 69;
      coast.round(i % 2 ? 0x568797 : 0x7599a0, Math.sin(a) * r, sea - 2, Math.cos(a) * r, 15 + rand() * 19, 1, 6 + rand() * 24, 6);
    }
    put(coast.mesh(surfaces));
    for (let i = 0; i < 7; i++) {
      const b = makeBatch();
      b.block(i % 2 ? 0xf4dfb0 : 0xc45033, 0, 0, 0, 1.14, 0.54, 2.43, 0, 1.25);
      b.block(cream, 0, 0.31, 0, 1.28, 0.11, 2.86);
      b.block(ink, 0, 1.6, 0, 0.055, 3.15, 0.055);
      b.face(cream, [0, 0.48, -1.3], [0, 0.48, 0], [0, 3.05, 0]);
      b.face(i % 2 ? 0xef7846 : 0xffbd54, [0, 0.48, 0.08], [0, 0.48, 1.28], [0, 2.65, 0.08]);
      const a = i * 2.396, dist = g.span * 0.61 + rand() * 6;
      const hull = put(b.mesh(surfaces), [Math.cos(a) * dist, sea, Math.sin(a) * dist]);
      hull.rotation.y = a;
      boats.push({ hull, sea });
    }
  }

  // daylight — the sky is a gradient canvas honestly redrawn when the mix changes
  let lastDay = "";
  function climate(t) {
    const a = t / 100, k = Math.round(t);
    if (lastDay === k) return; lastDay = k;
    const c = skyCanvas.getContext("2d"), g = c.createLinearGradient(0, 0, 0, 768);
    const mix = (lo, hi) => "rgb(" + lo.map((n, i) => Math.round(n + (hi[i] - n) * a)).join(",") + ")";
    g.addColorStop(0, mix([31, 36, 82], [75, 154, 204]));
    g.addColorStop(0.52, mix([255, 145, 97], [227, 247, 248]));
    g.addColorStop(1, "#fee6ba");
    c.fillStyle = g; c.fillRect(0, 0, 512, 768);
    skyMap.needsUpdate = true;
    ambient.intensity = 0.92 + 0.86 * a; sun.intensity = 2.1 + 0.55 * a;
    sun.position.set(-18, 6 + 20 * a, 14);
    sun.color.setRGB(1, 0.4 + 0.55 * a, 0.21 + 0.63 * a);
    world.fog.color.setRGB(0.94, 0.42 + 0.36 * a, 0.34 + 0.5 * a);
    if (map) sun.position.multiplyScalar((map.span + 12) / sun.position.length());
  }

  // camera + controls
  const view = { orbit: 0.6, pitch: 24, distance: 100, focus: [0, 0], arc: 0, light: 82, people: 6, radius: 30 };
  let drag = null, panning = false;
  renderer.domElement.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; panning = e.shiftKey; renderer.domElement.setPointerCapture(e.pointerId); });
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (panning) {
      view.focus[0] -= (e.clientX - drag.x) * 0.05;
      view.focus[1] -= (e.clientY - drag.y) * 0.05;
    } else {
      view.orbit -= (e.clientX - drag.x) * 0.4;
      view.pitch = Math.max(4, Math.min(80, view.pitch + (e.clientY - drag.y) * 0.2));
    }
    drag = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener("pointerup", () => { drag = null; });
  renderer.domElement.addEventListener("wheel", (e) => { e.preventDefault(); view.distance = Math.max(30, Math.min(300, view.distance + e.deltaY * 0.08)); }, { passive: false });

  let counts = {};
  function frame(t) {
    if (!map) return;
    climate(view.light);
    const a = (view.orbit + view.arc * t) * rad, p = view.pitch * rad;
    const lift = map.bounds.y[1] - map.bounds.y[0];
    const target = 1 + ((map.bounds.y[1] + map.bounds.y[0] - 2 * map.level) / 2);
    const distance = (map.span + lift * 0.52) * view.distance / 100 * Math.max(1, 0.95 * renderer.domElement.height / Math.max(1, renderer.domElement.width));
    lens.aspect = renderer.domElement.width / Math.max(1, renderer.domElement.height);
    lens.updateProjectionMatrix();
    lens.position.set(
      view.focus[0] + Math.sin(a) * Math.cos(p) * distance,
      target + Math.sin(p) * distance,
      view.focus[1] + Math.cos(a) * Math.cos(p) * distance
    );
    lens.lookAt(view.focus[0], target, view.focus[1]);

    // detail swaps by distance — near geometry is honest close-up work
    counts = { near: 0, far: 0, culled: 0 };
    for (const [low, high] of tiles) {
      const d = low.position.distanceTo(lens.position);
      const visible = d < map.span * 3.8 + 12, near = d < map.span * 1.55 + lift * 0.5;
      low.visible = visible && !near; high.visible = visible && near;
      counts[!visible ? "culled" : near ? "near" : "far"]++;
    }

    // population — deterministic walkers, scrubbable by construction
    const sig = [...view.focus, view.people, view.radius].join(",");
    if (sig !== visitSig) {
      visitSig = sig;
      paths = population(map, view.focus, view.people, view.radius);
      while (walkers.length < paths.length) {
        const b = makeBatch();
        b.block(ink, 0, 0.26, 0, 0.21, 0.5, 0.2);
        b.block(paint[walkers.length % paint.length], 0, 0.65, 0, 0.38, 0.43, 0.28);
        b.round(0xb87351, 0, 0.88, 0, 0.17, 0.16, 0.28);
        b.round(cream, 0, 1.14, 0, 0.21, 0.14, 0.105);
        walkers.push(put(b.mesh(surfaces)));
      }
    }
    walkers.forEach((m, i) => {
      m.visible = !!paths[i];
      if (!m.visible) return;
      const [x, y, z] = walk(paths[i], t * (0.52 + i % 4 * 0.08) + i * 0.44);
      m.position.set(x, y + 0.026 * Math.abs(Math.sin(5 * t + i)), z);
    });

    if (waterLines) { waterLines.position.x = Math.sin(t * 0.51) * 0.83; waterLines.position.z = Math.sin(t * 0.43) * 0.39; }
    boats.forEach(({ hull, sea: s2 }, i) => { hull.position.y = s2 + 0.073 * Math.sin(t * 1.5 + i); hull.rotation.z = 0.064 * Math.sin(t * 1.72 + i); });
    clockUniform.value = t;
    renderer.render(world, lens);
  }

  let running = true;
  const clock = new THREE.Clock();
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    frame(clock.getElapsedTime());
  }
  function resize() {
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  }
  new ResizeObserver(resize).observe(wrap);
  resize(); tick();

  const hud = document.createElement("div");
  hud.style.cssText = "position:absolute;bottom:10px;left:10px;font:11px monospace;color:#9ab;background:#000a;padding:6px 9px;border-radius:4px;pointer-events:none;white-space:pre";
  wrap.append(hud);
  setInterval(() => {
    if (!map) { hud.textContent = "no district compiled"; return; }
    hud.textContent = `structures near ${counts.near ?? 0} · far ${counts.far ?? 0} · culled ${counts.culled ?? 0}\nwalkers ${paths.length} · road nodes ${map.nodes.size} — measured, not decorative`;
  }, 900);

  return {
    build,
    view,
    renderer,
    get counts() { return { ...counts, people: paths.length, links: map?.nodes.size ?? 0 }; },
    snapshot() { return renderer.domElement.toDataURL("image/png"); },
    stop() { running = false; },
  };
}
