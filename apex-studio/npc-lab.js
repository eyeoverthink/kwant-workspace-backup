// Apex NPC Lab — parametric articulated humanoids.
// Honest label: stylized parametric figures with real skeletal articulation,
// physics-ready joint metadata. Not scanned humans, not GTA renders — the
// foundation that augmentation builds on.
import * as THREE from "/vendor/three.module.min.js";
import { loadActor, KNOWN_ACTORS } from "/actors.js";
import { validateCue, tracksFor, poseAt } from "/cue.mjs";
import { PROP_KINDS } from "/props.js";

const DEG = Math.PI / 180;

// ---------- parametric humanoid ----------
// params: height(m), build, shoulderW, skin, shirt, pants, hair
export function buildHumanoid(params = {}) {
  const P = {
    height: params.height ?? 1.75,
    build: params.build ?? 1.0,
    shoulderW: params.shoulderW ?? 1.0,
    skin: params.skin ?? "#c9a189",
    shirt: params.shirt ?? "#3a5a8c",
    pants: params.pants ?? "#2a2f3a",
    hair: params.hair ?? "#1d1712",
  };
  const H = P.height;
  const B = P.build;
  const matSkin = new THREE.MeshStandardMaterial({ color: P.skin, roughness: 0.75 });
  const matShirt = new THREE.MeshStandardMaterial({ color: P.shirt, roughness: 0.85 });
  const matPants = new THREE.MeshStandardMaterial({ color: P.pants, roughness: 0.9 });
  const matHair = new THREE.MeshStandardMaterial({ color: P.hair, roughness: 0.95 });

  const root = new THREE.Group();
  root.name = "npc-root";
  const joints = {};

  function joint(name, parent, x, y, z, mass, limits) {
    const j = new THREE.Group();
    j.name = name;
    j.position.set(x, y, z);
    j.userData = { mass, limits, jointName: name }; // physics-ready metadata
    parent.add(j);
    joints[name] = j;
    return j;
  }
  function limb(parent, len, r, mat, dy = -1) {
    const geo = new THREE.CapsuleGeometry(r, len, 6, 12);
    const m = new THREE.Mesh(geo, mat);
    m.position.y = (dy * len) / 2;
    m.castShadow = true;
    parent.add(m);
    return m;
  }

  // proportions (fractions of height, anatomically plausible)
  const legLen = H * 0.48, torsoLen = H * 0.30, armLen = H * 0.38, headR = H * 0.075;
  const hipY = legLen;
  const shoulderHalf = (H * 0.13 * P.shoulderW * B) / 2 + H * 0.02;
  const torsoR = H * 0.075 * B;

  const hips = joint("hips", root, 0, hipY, 0, 12, { x: [-30, 30], y: [-45, 45], z: [-20, 20] });
  // pelvis block
  const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(torsoR * 0.9, H * 0.04, 6, 12), matPants);
  pelvis.scale.z = 0.7;
  pelvis.castShadow = true;
  hips.add(pelvis);

  const spine = joint("spine", hips, 0, torsoLen * 0.35, 0, 8, { x: [-25, 25], y: [-30, 30], z: [-15, 15] });
  const torsoMesh = new THREE.Mesh(new THREE.CapsuleGeometry(torsoR, torsoLen * 0.55, 8, 14), matShirt);
  torsoMesh.position.y = torsoLen * 0.28;
  torsoMesh.scale.z = 0.72;
  torsoMesh.castShadow = true;
  spine.add(torsoMesh);

  const neck = joint("neck", spine, 0, torsoLen * 0.62, 0, 1.2, { x: [-20, 20], y: [-35, 35], z: [-20, 20] });
  const head = joint("head", neck, 0, headR * 1.5, 0, 4.5, { x: [-25, 25], y: [-70, 70], z: [-25, 25] });
  const skull = new THREE.Mesh(new THREE.SphereGeometry(headR, 20, 16), matSkin);
  skull.scale.y = 1.25;
  skull.castShadow = true;
  head.add(skull);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.04, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), matHair);
  hair.scale.y = 1.28;
  hair.position.y = headR * 0.12;
  head.add(hair);
  // simple face: eyes
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(headR * 0.14, 8, 8), new THREE.MeshStandardMaterial({ color: "#101418", roughness: 0.3 }));
    eye.position.set(sx * headR * 0.38, headR * 0.1, headR * 0.82);
    head.add(eye);
  }

  // arms
  const upperArmLen = armLen * 0.47, forearmLen = armLen * 0.43;
  const armR = H * 0.028 * B;
  for (const side of ["L", "R"]) {
    const sx = side === "L" ? 1 : -1;
    const sh = joint("shoulder" + side, spine, sx * shoulderHalf, torsoLen * 0.52, 0, 2.5, { x: [-170, 170], y: [-90, 90], z: [-170, 170] });
    limb(sh, upperArmLen, armR, matShirt);
    const el = joint("elbow" + side, sh, 0, -upperArmLen, 0, 1.4, { x: [0, 150], y: [0, 0], z: [0, 0] });
    limb(el, forearmLen, armR * 0.85, matSkin);
    const wr = joint("wrist" + side, el, 0, -forearmLen, 0, 0.5, { x: [-60, 60], y: [-20, 20], z: [-30, 30] });
    const hand = new THREE.Mesh(new THREE.SphereGeometry(armR * 1.3, 10, 8), matSkin);
    hand.position.y = -armR * 1.4;
    hand.scale.y = 1.5;
    wr.add(hand);
  }

  // legs
  const thighLen = legLen * 0.5, shinLen = legLen * 0.46;
  const legR = H * 0.042 * B;
  for (const side of ["L", "R"]) {
    const sx = side === "L" ? 1 : -1;
    const hip = joint("hip" + side, hips, sx * torsoR * 0.55, -H * 0.02, 0, 6, { x: [-120, 90], y: [-30, 30], z: [-45, 45] });
    limb(hip, thighLen, legR, matPants);
    const knee = joint("knee" + side, hip, 0, -thighLen, 0, 3.5, { x: [-140, 0], y: [0, 0], z: [0, 0] });
    limb(knee, shinLen, legR * 0.8, matPants);
    const ank = joint("ankle" + side, knee, 0, -shinLen, 0, 1.2, { x: [-40, 40], y: [0, 0], z: [-20, 20] });
    const foot = new THREE.Mesh(new THREE.BoxGeometry(legR * 1.6, legR * 0.9, legR * 3.2), matHair);
    foot.position.set(0, -legR * 0.7, legR * 0.9);
    foot.castShadow = true;
    ank.add(foot);
  }

  return { root, joints, params: P };
}

// ---------- pose system ----------
// a pose: { jointName: [rx, ry, rz] } in degrees, missing joints go to 0
export const POSES = {
  stand: {},
  wave: { shoulderR: [0, 0, -150], elbowR: [30, 0, 0], wristR: [0, 0, 20], head: [0, 10, 8], spine: [0, -5, 0] },
  point: { shoulderR: [80, 0, -20], elbowR: [0, 0, 0], head: [5, 15, 0] },
  sit: { hipL: [-90, 0, 0], hipR: [-90, 0, 0], kneeL: [-85, 0, 0], kneeR: [-85, 0, 0], spine: [8, 0, 0], shoulderL: [15, 0, 20], shoulderR: [15, 0, -20] },
  crouch: { hipL: [-70, 0, 0], hipR: [-70, 0, 0], kneeL: [-100, 0, 0], kneeR: [-100, 0, 0], spine: [25, 0, 0], ankleL: [25, 0, 0], ankleR: [25, 0, 0] },
  cheer: { shoulderL: [0, 0, 160], shoulderR: [0, 0, -160], elbowL: [15, 0, 0], elbowR: [15, 0, 0], spine: [-8, 0, 0], head: [-10, 0, 0] },
};

export function applyPose(npc, pose, blend = 1) {
  for (const [name, j] of Object.entries(npc.joints)) {
    const target = pose[name] ?? [0, 0, 0];
    const cur = j.rotation;
    cur.x += (target[0] * DEG - cur.x) * blend;
    cur.y += (target[1] * DEG - cur.y) * blend;
    cur.z += (target[2] * DEG - cur.z) * blend;
  }
}

// procedural walk cycle — time t in seconds, speed multiplier
export function walkPose(t, speed = 1) {
  const w = t * 4.4 * speed;
  const sw = Math.sin(w), cw = Math.cos(w);
  return {
    hipL: [sw * 32, 0, 0], hipR: [-sw * 32, 0, 0],
    kneeL: [Math.max(0, -cw) * -55, 0, 0], kneeR: [Math.max(0, cw) * -55, 0, 0],
    shoulderL: [-sw * 22, 0, 8], shoulderR: [sw * 22, 0, -8],
    elbowL: [12, 0, 0], elbowR: [12, 0, 0],
    spine: [4, sw * 5, 0], head: [0, -sw * 4, 0],
    ankleL: [sw * 10, 0, 0], ankleR: [-sw * 10, 0, 0],
  };
}
export function idlePose(t) {
  const b = Math.sin(t * 1.9) * 1.6;
  return { spine: [b * 0.6, 0, 0], shoulderL: [b, 0, 6], shoulderR: [b, 0, -6], head: [Math.sin(t * 0.7) * 4, Math.sin(t * 0.43) * 8, 0] };
}


// ---------- GLB export (browser-side writer, chandra buildGlb pattern) ----------
// Every mesh in the rig is baked to world space with per-vertex colours from materials.
export function npcToGlb(npc) {
  npc.root.updateMatrixWorld(true);
  const positions = [], colors = [], indices = [];
  let base = 0;
  npc.root.traverse((obj) => {
    if (!obj.isMesh) return;
    const geo = obj.geometry;
    const pos = geo.attributes.position;
    const col = new THREE.Color(obj.material.color ?? 0xc4b6a4);
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
      positions.push(v.x, v.y, v.z);
      colors.push(Math.round(col.r * 255), Math.round(col.g * 255), Math.round(col.b * 255), 255);
    }
    const idx = geo.index;
    if (idx) for (let i = 0; i < idx.count; i++) indices.push(idx.getX(i) + base);
    else for (let i = 0; i < pos.count; i++) indices.push(i + base);
    base += pos.count;
  });
  // assemble GLB binary — JSON chunk + BIN chunk, alignment 4
  const posF = new Float32Array(positions), idxU = new Uint32Array(indices), colU = new Uint8Array(colors);
  const min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
  for (let i = 0; i < posF.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], posF[i + k]); max[k] = Math.max(max[k], posF[i + k]); }
  const json = {
    asset: { version: "2.0", generator: "apex-studio npc-lab" }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, COLOR_0: 2 }, indices: 1, mode: 4 }] }],
    buffers: [{ byteLength: posF.byteLength + idxU.byteLength + colU.byteLength }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: posF.byteLength },
      { buffer: 0, byteOffset: posF.byteLength, byteLength: idxU.byteLength },
      { buffer: 0, byteOffset: posF.byteLength + idxU.byteLength, byteLength: colU.byteLength }],
    accessors: [
      { bufferView: 0, componentType: 5126, count: posF.length / 3, type: "VEC3", min, max },
      { bufferView: 1, componentType: 5125, count: idxU.length, type: "SCALAR" },
      { bufferView: 2, componentType: 5121, normalized: true, count: posF.length / 3, type: "VEC4" }],
  };
  const pad4 = (arr, fill) => { const r = arr.length % 4 ? 4 - (arr.length % 4) : 0; const out = new Uint8Array(arr.length + r); out.set(arr); if (r) out.fill(fill ?? 0, arr.length); return out; };
  const jb = pad4(new TextEncoder().encode(JSON.stringify(json)), 0x20);
  const binBody = new Uint8Array(posF.byteLength + idxU.byteLength + colU.byteLength);
  binBody.set(new Uint8Array(posF.buffer), 0);
  binBody.set(new Uint8Array(idxU.buffer), posF.byteLength);
  binBody.set(colU, posF.byteLength + idxU.byteLength);
  const bb = pad4(binBody, 0);
  const total = 12 + 8 + jb.length + 8 + bb.length;
  const out = new Uint8Array(total);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, jb.length, true); dv.setUint32(16, 0x4e4f534a, true);
  out.set(jb, 20);
  const binHead = 20 + jb.length;
  dv.setUint32(binHead, bb.length, true); dv.setUint32(binHead + 4, 0x004e4942, true);
  out.set(bb, binHead + 8);
  return { bytes: out, vertices: posF.length / 3, triangles: idxU.length / 3 };
}

// ---------- picture-projection colouring (chandra mesh3d pictureSampler, adapted) ----------
// A photograph colours the figure by WHERE each part sits in the frame: head high, feet low.
// Parts the photo would never show (the back) take the regionally blurred colour — honestly labelled.
export function colorizeFromPhoto(npc, imageData, figureBox = null) {
  const { data, width: iw, height: ih } = imageData;
  // figure box: tightest bright-vs-background region — here simple column/row occupancy
  const box = figureBox ?? { x0: 0, y0: 0, x1: iw - 1, y1: ih - 1 };
  const sample = (fx, fy) => {
    const u = Math.min(iw - 1, Math.max(0, Math.round(box.x0 + fx * (box.x1 - box.x0))));
    const vv = Math.min(ih - 1, Math.max(0, Math.round(box.y0 + fy * (box.y1 - box.y0))));
    const q = (vv * iw + u) * 4;
    return [data[q], data[q + 1], data[q + 2]];
  };
  const blurSample = (fx, fy) => {
    let r = 0, g = 0, b = 0, n = 0;
    const rad = Math.max(2, Math.round((box.x1 - box.x0) * 0.07));
    for (let dy = -rad; dy <= rad; dy += 3) for (let dx = -rad; dx <= rad; dx += 3) {
      const u = Math.min(iw - 1, Math.max(0, Math.round(box.x0 + fx * (box.x1 - box.x0)) + dx));
      const vv = Math.min(ih - 1, Math.max(0, Math.round(box.y0 + fy * (box.y1 - box.y0)) + dy));
      const q = (vv * iw + u) * 4; r += data[q]; g += data[q + 1]; b += data[q + 2]; n++;
    }
    return [r / n / 255, g / n / 255, b / n / 255];
  };
  // each mesh's height fraction within the rig maps to the photo's vertical span
  const bbRoot = new THREE.Box3().setFromObject(npc.root);
  const H = bbRoot.max.y - bbRoot.min.y || 1;
  npc.root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const wc = new THREE.Box3().setFromObject(obj).getCenter(new THREE.Vector3());
    const fy = 1 - (wc.y - bbRoot.min.y) / H;            // head at photo top, feet at bottom
    const fx = Math.min(1, Math.max(0, 0.5 + wc.x / (H * 0.6)));
    const isBack = wc.z < -0.02;
    const c = isBack ? blurSample(fx, fy) : sample(fx, fy).map(v => v / 255);
    obj.material = obj.material.clone();
    obj.material.color.setRGB(c[0], c[1], c[2]);
  });
  return { partsColored: true, method: "front surfaces exact, back surfaces region-blurred — chandra pictureSampler adapted to parametric geometry" };
}


// ---------- frame-discipline capture (chandra adoption 6/8) ----------
// on ones every frame is a new drawing; on twos each holds for two; threes for three.
// The strip export makes the discipline visible: duplicate holds are literally the same pixels.
export function captureStrip(lab, { frames = 12, discipline = 2, w = 160 } = {}) {
  return new Promise((resolve) => {
    const npc = lab.npcs[0];
    const prevAnim = npc ? npc.anim : null;
    if (npc) npc.anim = "walk";
    const renderer = lab.renderer, src = renderer.domElement;
    const cellH = Math.round(w * src.height / src.width);
    const strip = document.createElement("canvas");
    strip.width = w * frames; strip.height = cellH;
    const cx = strip.getContext("2d");
    let captured = 0, tick = 0, lastImage = null;
    function step() {
      if (captured >= frames) {
        if (npc && prevAnim) npc.anim = prevAnim;
        resolve({ dataUrl: strip.toDataURL("image/png"), frames, discipline, note: "on " + ["","ones","twos","threes"][discipline] + " — a drawing held " + discipline + " frame" + (discipline > 1 ? "s" : "") + " repeats exactly, like hand animation" });
        return;
      }
      // capture only when the discipline says a NEW drawing is due; otherwise repeat the last one
      if (tick % discipline === 0 || !lastImage) {
        const cell = document.createElement("canvas");
        cell.width = w; cell.height = cellH;
        cell.getContext("2d").drawImage(src, 0, 0, w, cellH);
        lastImage = cell;
      }
      cx.drawImage(lastImage, captured * w, 0);
      captured++; tick++;
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ---------- the lab surface ----------
export function mountLab(host, hooks = {}) {
  host.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText = "display:flex;gap:14px;height:calc(100vh - 120px);min-height:480px";
  host.append(wrap);

  const sceneWrap = document.createElement("div");
  sceneWrap.style.cssText = "flex:1;position:relative;background:radial-gradient(ellipse at 50% 30%, #1c2130 0%, #0c0e14 70%);border:1px solid var(--line);border-radius:6px;overflow:hidden";
  wrap.append(sceneWrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  sceneWrap.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0c0e14, 8, 30);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  // camera rig — custom minimal orbit, no external controls module
  const camRig = { theta: 0.5, phi: 1.15, dist: 4.2, cy: 1.0 };
  function placeCamera() {
    // lift is the crane axis: it raises the CAMERA, never the look-at target.
    // a crane that lifts its gaze with the body is not a crane — it is an elevator
    // pointed at the sky.
    camera.position.set(
      Math.sin(camRig.theta) * Math.sin(camRig.phi) * camRig.dist,
      camRig.cy + (camRig.lift ?? 0) + Math.cos(camRig.phi) * camRig.dist,
      Math.cos(camRig.theta) * Math.sin(camRig.phi) * camRig.dist
    );
    camera.lookAt(0, camRig.cy, 0);
  }
  let drag = null;
  // direct manipulation — the Dimension drag semantics, adapted for true 3D:
  // grab a prop/video layer and the drag moves IT (ground plane; shift = vertical,
  // alt = turn); grab empty stage and the drag orbits the camera as before.
  // ray-plane intersection makes motion exact in world units, camera-corrected.
  const layerRay = new THREE.Raycaster();
  let layerDrag = null;
  function rayHitLayer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    layerRay.setFromCamera(ndc, camera);
    const roots = [...stageLayers.values()].filter(l => l.visible).map(l => l.root);
    const hits = layerRay.intersectObjects(roots, true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.layerId) o = o.parent;
    return o?.userData.layerId ?? null;
  }
  function planePoint(e, plane, out) {
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    layerRay.setFromCamera(ndc, camera);
    return layerRay.ray.intersectPlane(plane, out);
  }
  renderer.domElement.addEventListener("pointerdown", (e) => {
    const hitId = e.button === 0 ? rayHitLayer(e) : null;
    if (hitId) {
      const entry = stageLayers.get(hitId);
      const p0 = entry.root.position.clone();
      const mode = e.altKey ? "turn" : e.shiftKey ? "vertical" : "ground";
      const plane = mode === "ground"
        ? new THREE.Plane(new THREE.Vector3(0, 1, 0), -p0.y)
        : new THREE.Plane().setFromNormalAndCoplanarPoint(
            camera.getWorldDirection(new THREE.Vector3()).negate().setY(0).normalize(), p0);
      const start = new THREE.Vector3();
      planePoint(e, plane, start);
      layerDrag = { id: hitId, mode, plane, start, p0, x0: e.clientX, ry0: entry.root.rotation.y };
      renderer.domElement.setPointerCapture(e.pointerId);
      drag = null;
      return;
    }
    drag = { x: e.clientX, y: e.clientY };
    renderer.domElement.setPointerCapture(e.pointerId);
  });
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (layerDrag) {
      const entry = stageLayers.get(layerDrag.id);
      if (!entry) { layerDrag = null; return; }
      if (layerDrag.mode === "turn") {
        entry.root.rotation.y = layerDrag.ry0 - (e.clientX - layerDrag.x0) * 0.012;
      } else {
        const now = new THREE.Vector3();
        if (planePoint(e, layerDrag.plane, now)) {
          const d = now.clone().sub(layerDrag.start);
          if (layerDrag.mode === "ground") {
            entry.root.position.set(layerDrag.p0.x + d.x, layerDrag.p0.y, layerDrag.p0.z + d.z);
          } else {
            entry.root.position.set(layerDrag.p0.x, Math.max(0, layerDrag.p0.y + d.y), layerDrag.p0.z);
          }
        }
      }
      hooks.onLayerMove?.(layerDrag.id, entry.root.position);
      return;
    }
    if (!drag) return;
    camRig.theta -= (e.clientX - drag.x) * 0.008;
    camRig.phi = Math.max(0.2, Math.min(2.8, camRig.phi - (e.clientY - drag.y) * 0.006));
    drag = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener("pointerup", () => { drag = null; layerDrag = null; });
  renderer.domElement.addEventListener("wheel", (e) => { e.preventDefault(); camRig.dist = Math.max(1.5, Math.min(12, camRig.dist * (1 + Math.sign(e.deltaY) * 0.08))); }, { passive: false });

  // lights
  const key = new THREE.DirectionalLight(0xfff2e0, 2.6);
  key.position.set(3, 5, 2.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  scene.add(new THREE.DirectionalLight(0x6688ff, 0.5).translateX(-4).translateY(2).translateZ(-3));
  scene.add(new THREE.AmbientLight(0x404860, 1.1));

  // floor
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 0.08, 48), new THREE.MeshStandardMaterial({ color: 0x171a24, roughness: 0.9 }));
  floor.position.y = -0.04;
  floor.receiveShadow = true;
  scene.add(floor);
  scene.add(new THREE.GridHelper(12, 24, 0x2a3048, 0x1d2232));

  // state
  const npcs = [];
  const actors = [];
  let selected = null;
  let animMode = "idle";
  let running = true;

  // ——— the layer registry: the compositional vision made explicit ———
  // everything on stage is a component: isolated, movable, removable, reusable.
  // props are factory-built products (the can); videos are library footage as
  // textured planes — old footage becomes a layer you can move, hide, or remove,
  // and the composite recomputes. actors/npcs join the same inventory for the
  // panel, but only prop/video layers are removable (bodies are cast, not props).
  const stageLayers = new Map(); // id → { id, kind:'prop'|'video', name, root, visible, meta, dispose }
  let layerSeq = 0;
  function registerLayer(kind, name, root, meta = {}, dispose = null) {
    const id = (meta.id ?? kind + "-" + (++layerSeq)).replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 48);
    // id collision is a real failure, not a silent overwrite — the registry is truth
    if (stageLayers.has(id)) throw new Error("layer id already on stage: " + id);
    const entry = { id, kind, name, root, visible: true, meta, dispose };
    root.userData.layerId = id;
    scene.add(root);
    stageLayers.set(id, entry);
    hooks.onChange?.();
    return entry;
  }
  function removeLayer(id) {
    const l = stageLayers.get(id);
    if (!l) return null;
    scene.remove(l.root);
    // disposal discipline — geometry, materials, textures, video elements all die honestly
    l.root.traverse?.((o) => {
      o.geometry?.dispose?.();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) { m.map?.dispose?.(); m.dispose?.(); }
      }
    });
    l.dispose?.();
    stageLayers.delete(id);
    hooks.onChange?.();
    return l.name;
  }
  function layerInventory() {
    // the honest inventory — everything the composite currently holds
    const out = [];
    for (const a of actors) out.push({ layer: "actor:" + a.id, kind: "actor", name: a.id, visible: a.root.visible, removable: false });
    npcs.forEach((n, i) => out.push({ layer: "npc:" + i, kind: "npc", name: n.params?.name ?? "npc " + i, visible: n.root.visible, removable: false }));
    for (const l of stageLayers.values()) out.push({ layer: l.kind + ":" + l.id, kind: l.kind, name: l.name, visible: l.visible, removable: true, blurb: l.meta.blurb });
    out.push({ layer: "camera", kind: "camera", name: "the camera", visible: true, removable: false });
    return out;
  }

  function addNPC(params) {
    const npc = buildHumanoid(params);
    // centered casting: the first actor owns center stage — ensembles spread honestly
    // around it. an off-center soloist is a framing bug masquerading as a layout.
    const idx = npcs.length;
    if (idx === 0) {
      npc.root.position.x = 0;
      npc.root.position.z = 0;
    } else {
      const row = Math.floor((idx - 1) / 3);
      const col = (idx - 1) % 3;
      npc.root.position.x = (col - 1) * 1.1 + (idx === 1 ? 0.55 : 0);
      npc.root.position.z = -1.0 * (row + 1);
    }
    npc.anim = "idle";
    npc.poseT = 0;
    scene.add(npc.root);
    npcs.push(npc);
    if (!selected) selected = npc;
    hooks.onChange?.();
    return npc;
  }
  addNPC();

  // ——— the seven rigs (atlas A.3): named, bounded, one move per shot ———
  // a rig is choreography, not a filter: it drives the camera through time
  // and then hands control back. locked means locked.
  let activeRig = null;
  function cameraRig(name, duration = 4) {
    const t0 = clock.getElapsedTime();
    const base = { theta: camRig.theta, phi: camRig.phi, dist: camRig.dist, cy: camRig.cy, lift: camRig.lift ?? 0 };
    const R = {
      locked: () => { /* the discipline of stillness — nothing moves */ },
      bullet_orbit: (p) => { camRig.theta = base.theta + p * Math.PI * 2; camRig.dist = base.dist * (1 - 0.25 * Math.sin(p * Math.PI)); },
      fpv_dive: (p) => { camRig.dist = base.dist * (1 - 0.7 * p); camRig.phi = Math.max(0.3, base.phi - p * 0.5); camRig.cy = base.cy * (1 - p * 0.6); },
      crash_dolly: (p) => { const e = p * p * p; camRig.dist = base.dist * (1 - 0.6 * e); },
      crane_reveal: (p) => { camRig.lift = (base.lift ?? 0) + p * 2.2; camRig.dist = base.dist + p * 1.2; },
      handheld_track: (p, t) => { camRig.theta = base.theta + Math.sin(t * 2.1) * 0.02 + p * 0.5; camRig.cy = base.cy + Math.sin(t * 3.7) * 0.02; camRig.dist = base.dist + Math.sin(t * 1.3) * 0.06; },
      parallax_pan: (p) => { camRig.theta = base.theta + p * 0.9; camRig.dist = base.dist + Math.sin(p * Math.PI) * 0.8; },
    };
    if (!R[name]) return null;
    activeRig = { fn: R[name], t0, duration, name, base };
    return name;
  }

  // ——— the cue player: shots as data, the document drives reality ———
  // a cue is blocking + camera in one validated artifact. while it plays it owns
  // the camera and every layer it names; the orbit rig waits its turn.
  // honesty rules: unresolved layers are reported, never invented; scale is a
  // multiplier over the object's own scale, not an absolute (actor normalization
  // is load-bearing); when the cue ends the orbit rig re-syncs to where the
  // camera actually is, and the look-at returns to stage center — documented.
  let activeCue = null;
  function resolveLayer(layer) {
    if (layer === "camera") return camera;
    const m = /^(actor|npc|prop|video):(.+)$/.exec(layer);
    if (!m) return null;
    if (m[1] === "actor") return actors.find((a) => a.id === m[2])?.root ?? null;
    if (m[1] === "npc") return npcs[+m[2]]?.root ?? null;
    // props and videos are real layers now — the registry answers, or the cue
    // honestly reports them unresolved
    if (m[1] === "prop" || m[1] === "video") return stageLayers.get(m[2])?.root ?? null;
    return null;
  }
  function playCue(rawCue) {
    const cue = validateCue(rawCue); // revalidate here — trust nothing crossing a boundary
    const t0 = clock.getElapsedTime();
    const tracks = tracksFor(cue);
    const unresolved = [];
    const bases = new Map();
    for (const [layer] of tracks) {
      const obj = resolveLayer(layer);
      if (!obj) { unresolved.push(layer); continue; }
      bases.set(layer, {
        x: obj.position.x, y: obj.position.y, z: obj.position.z,
        rx: obj.rotation.x, ry: obj.rotation.y, rz: obj.rotation.z,
        scale: 1, lx: 0, ly: 1, lz: 0,
        scale0: obj.scale.x,
      });
    }
    activeCue = { cue, t0, tracks, unresolved, bases };
    activeRig = null; // the cue outranks the one-shot rigs — one director at a time
    return { title: cue.title, duration: cue.duration, unresolved };
  }
  function stopCue() {
    if (!activeCue) return null;
    const title = activeCue.cue.title;
    activeCue = null;
    return title;
  }
  function applyCuePose(obj, pose, base, isCamera) {
    const v = (ch) => pose[ch] ?? base[ch];
    obj.position.set(v("x"), v("y"), v("z"));
    obj.rotation.set(v("rx"), v("ry"), v("rz"));
    if (pose.scale != null) obj.scale.setScalar((base.scale0 ?? 1) * pose.scale);
    if (isCamera) obj.lookAt(v("lx"), v("ly"), v("lz"));
  }
  function tickCue(t) {
    if (!activeCue) return false;
    const ct = t - activeCue.t0;
    if (ct > activeCue.cue.duration) {
      // handback: re-sync the orbit rig to where the camera truly ended,
      // so continuing to drag does not snap. look-at returns to stage center.
      const p = camera.position;
      const cy = camRig.cy;
      const dx = p.x, dy = p.y - cy, dz = p.z;
      const dist = Math.max(1.5, Math.sqrt(dx * dx + dy * dy + dz * dz));
      camRig.dist = Math.min(12, dist);
      camRig.theta = Math.atan2(dx, dz);
      const horiz = Math.sqrt(dx * dx + dz * dz);
      camRig.phi = Math.max(0.2, Math.min(2.8, Math.atan2(horiz, dy)));
      camRig.lift = 0;
      activeCue = null;
      return false;
    }
    let cameraDriven = false;
    for (const [layer, track] of activeCue.tracks) {
      const obj = resolveLayer(layer);
      if (!obj) continue;
      const pose = poseAt(track, ct);
      const base = activeCue.bases.get(layer);
      if (layer === "camera") {
        applyCuePose(obj, pose, base, true);
        cameraDriven = true;
      } else {
        applyCuePose(obj, pose, base, false);
        // a cue-driven body does not also walk itself — one driver per bone
        const npc = layer.startsWith("npc:") ? npcs[+layer.slice(4)] : null;
        if (npc) npc.cueHeld = true;
        const actor = layer.startsWith("actor:") ? actors.find((a) => a.id === layer.slice(6)) : null;
        if (actor) actor.cueHeld = true;
      }
    }
    return cameraDriven;
  }

  // animation loop
  const clock = new THREE.Clock();
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    const dt = 0.016;
    for (const npc of npcs) npc.cueHeld = false;
    for (const a of actors) a.cueHeld = false;
    const cueDrivesCamera = tickCue(t);
    for (const npc of npcs) {
      if (npc.cueHeld) { /* the document is driving this body — hands off */ }
      else if (npc.anim === "walk") {
        applyPose(npc, walkPose(t), 0.35);
        // walking displaces: a treadmill walk cycle is a lie the eye catches in one second
        if (npc.walkDir == null) npc.walkDir = 1;
        npc.root.position.z += npc.walkDir * 1.1 * dt;
        if (npc.root.position.z > 4.5) { npc.walkDir = -1; npc.root.rotation.y = Math.PI; }
        if (npc.root.position.z < -4.5) { npc.walkDir = 1; npc.root.rotation.y = 0; }
      }
      else if (npc.anim === "idle") applyPose(npc, idlePose(t), 0.12);
      else if (npc.anim === "pose") { /* hold manual pose */ }
    }
    for (const a of actors) a.update(dt);
    if (activeRig && !activeCue) {
      const p = Math.min(1, (t - activeRig.t0) / activeRig.duration);
      activeRig.fn(p, t);
      if (p >= 1) activeRig = null;
    }
    if (!cueDrivesCamera) placeCamera();
    renderer.render(scene, camera);
  }

  function resize() {
    const w = sceneWrap.clientWidth, h = sceneWrap.clientHeight;
    // delivery-honest backing resolution: composing vertical for shorts means the
    // capture must carry real pixels, not a thumbnail. when an aspect is locked we
    // supersample toward 1080+ backing height (capped for the GPU's sake) —
    // the recording inherits exactly these pixels, honestly.
    const locked = !!sceneWrap.style.aspectRatio;
    const scale = locked
      ? Math.min(3, Math.max(1, 1120 / Math.max(1, h)))
      : Math.min(devicePixelRatio, 2);
    renderer.setPixelRatio(scale);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(sceneWrap);
  resize();
  tick();

  // aspect-honest composition: you frame for the format you ship.
  // vertical is not a crop — it is the stage itself standing upright.
  function setAspect(mode) {
    // framing honesty: a portrait frame is a different instrument.
    // the landscape default dist 4.2 leaves the subject lost in a vertical frame —
    // vertical composition pulls in close and low, the language of shorts.
    if (mode === "vertical" || mode === "9:16") {
      camRig.dist = 2.9;
      camRig.cy = 0.95;
    } else if (mode === "square" || mode === "1:1") {
      camRig.dist = 3.4;
      camRig.cy = 1.0;
    } else {
      camRig.dist = 4.2;
      camRig.cy = 1.0;
    }
    if (mode === "vertical" || mode === "9:16") {
      sceneWrap.style.flex = "none";
      sceneWrap.style.aspectRatio = "9 / 16";
      sceneWrap.style.height = "calc(100vh - 130px)";
      sceneWrap.style.width = "auto";
      sceneWrap.style.maxWidth = "100%";
      sceneWrap.style.margin = "0 auto";
      wrap.style.justifyContent = "center";
    } else if (mode === "square" || mode === "1:1") {
      sceneWrap.style.flex = "none";
      sceneWrap.style.aspectRatio = "1 / 1";
      sceneWrap.style.height = "calc(100vh - 130px)";
      sceneWrap.style.width = "auto";
      sceneWrap.style.maxWidth = "100%";
      sceneWrap.style.margin = "0 auto";
      wrap.style.justifyContent = "center";
    } else {
      sceneWrap.style.flex = "1";
      sceneWrap.style.aspectRatio = "";
      sceneWrap.style.height = "";
      sceneWrap.style.width = "";
      sceneWrap.style.maxWidth = "";
      sceneWrap.style.margin = "";
    }
    requestAnimationFrame(resize);
    return mode;
  }

  window.apexStageCheck = async function stageCheck(lab) {
      // walk-check harness (chandra adoption 3/8): the scene is driven, not looked at.
      const npc = lab.npcs[0];
      const out = {};
      if (!npc) return { fail: "no npc on stage" };
      const before = npc.joints.shoulderR.rotation.z;
      lab.poseSelected("wave");
      for (let k = 0; k < 30; k++) await new Promise(r => setTimeout(r, 50));
      out.poseChangesJoint = Math.abs(npc.joints.shoulderR.rotation.z - before) > 0.3;
      npc.anim = "walk";
      npc.root.position.z = 0; npc.walkDir = 1;
      const z0 = npc.root.position.z;
      await new Promise(r => setTimeout(r, 1200));
      out.walkDisplacesRoot = Math.abs(npc.root.position.z - z0) > 0.5;
      out.walkDistance = +(npc.root.position.z - z0).toFixed(2);
      npc.anim = "idle";
      const m0 = lab.camera.matrixWorld.elements.slice();
      lab.orbitBy(0.6, 0.15);
      await new Promise(r => setTimeout(r, 120));
      const m1 = lab.camera.matrixWorld.elements;
      out.orbitChangesView = m0.some((v, k) => Math.abs(v - m1[k]) > 1e-4);
      const gl = lab.renderer.getContext();
      const px = new Uint8Array(4 * 64);
      gl.readPixels(0, 0, 8, 8, gl.RGBA, gl.UNSIGNED_BYTE, px);
      out.canvasNotBlank = px.some(v => v > 12);
      return out;
    };
    return {
    scene, npcs, actors, renderer, camera,
    addNPC,
    // ——— layer operations: the compositional vision as api ———
    addProp(kind, opts = {}) {
      const maker = PROP_KINDS[kind];
      if (!maker) {
        const known = Object.keys(PROP_KINDS).join(", ");
        throw new Error("unknown prop kind " + JSON.stringify(kind) + " — the factory builds: " + known);
      }
      const root = new THREE.Group();
      const mesh = maker.make(opts);
      root.add(mesh);
      // stage placement: center-front by default, spread when crowded — same honesty as casting
      const n = stageLayers.size;
      root.position.set(opts.x ?? ((n % 3) - 1) * 0.9, opts.y ?? 0.55, opts.z ?? 1.1 - Math.floor(n / 3) * 0.7);
      if (opts.ry != null) root.rotation.y = opts.ry;
      const entry = registerLayer("prop", opts.name ?? kind, root, { blurb: maker.blurb, id: opts.id, brand: opts.brand, line: opts.line, tint: opts.tint });
      return { id: entry.id, layer: "prop:" + entry.id };
    },
    addVideoPlane(url, opts = {}) {
      // old footage as a component: the video plays muted on a plane in the scene —
      // movable, hidable, removable like everything else. muted because the voice
      // pipeline owns audio; the layer carries picture. aspect corrects itself
      // honestly once the metadata arrives.
      const video = document.createElement("video");
      video.src = url;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      const tex = new THREE.VideoTexture(video);
      tex.colorSpace = THREE.SRGBColorSpace;
      const geo = new THREE.PlaneGeometry(1.6, 0.9);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
      const root = new THREE.Group();
      root.add(mesh);
      root.position.set(opts.x ?? 0, opts.y ?? 1.3, opts.z ?? -1.6);
      video.addEventListener("loadedmetadata", () => {
        if (video.videoWidth && video.videoHeight) {
          const aspect = video.videoWidth / video.videoHeight;
          mesh.geometry.dispose();
          mesh.geometry = new THREE.PlaneGeometry(1.6, 1.6 / aspect);
        }
      });
      video.play().catch(() => { /* muted autoplay is allowed; a refusal here means the element is truly blocked and the plane honestly stays black */ });
      const entry = registerLayer("video", opts.name ?? (url.split("/").pop() || "footage"), root,
        { blurb: "footage layer — muted picture, reusable component", id: opts.id, url },
        () => { video.pause(); video.src = ""; video.load(); tex.dispose(); });
      return { id: entry.id, layer: "video:" + entry.id };
    },
    removeLayer(layerRef) {
      // accepts "prop:can" or bare "can" — removal returns what was removed, or null honestly
      const bare = layerRef.includes(":") ? layerRef.split(":")[1] : layerRef;
      return removeLayer(bare);
    },
    setLayerVisible(layerRef, visible) {
      const bare = layerRef.includes(":") ? layerRef.split(":")[1] : layerRef;
      const l = stageLayers.get(bare);
      if (l) { l.visible = !!visible; l.root.visible = !!visible; hooks.onChange?.(); return true; }
      // actors and npcs join the visibility contract too — hiding is composition, not deletion
      const am = /^actor:(.+)$/.exec(layerRef);
      if (am) { const a = actors.find(x => x.id === am[1]); if (a) { a.root.visible = !!visible; return true; } }
      const nm = /^npc:(\d+)$/.exec(layerRef);
      if (nm && npcs[+nm[1]]) { npcs[+nm[1]].root.visible = !!visible; return true; }
      return false;
    },
    layerInventory,
    async addActor(idOrUrl) {
      const known = KNOWN_ACTORS.find(k => k.id === idOrUrl);
      const url = known ? known.url : idOrUrl;
      const actor = await loadActor(scene, url, { id: known?.id ?? idOrUrl });
      actor.root.position.x = (actors.length % 3 - 1) * 1.2 + 0.6;
      actor.root.position.z = actors.length >= 3 ? -1.2 : 0.4;
      actors.push(actor);
      if (actor.clips.length) actor.play();
      hooks.onChange?.();
      return actor;
    },
    playActorClip(id, clipName) {
      const a = actors.find(x => x.id === id) ?? actors[0];
      if (!a) return null;
      return a.play(clipName);
    },
    actorInfo(id) {
      const a = actors.find(x => x.id === id) ?? actors[0];
      if (!a) return null;
      return { id: a.id, bones: a.bones.length, clips: a.clips.map(c => ({ name: c.name, duration: c.duration })), morphs: a.getMorphs() };
    },
    orbitBy(dTheta, dPhi) { camRig.theta += dTheta; camRig.phi = Math.max(0.15, Math.min(1.5, camRig.phi + dPhi)); },
    setAspect,
    cameraRig,
    get rigActive() { return activeRig?.name ?? null; },
    playCue,
    stopCue,
    get cueActive() {
      if (!activeCue) return null;
      return {
        title: activeCue.cue.title,
        duration: activeCue.cue.duration,
        elapsed: +(clock.getElapsedTime() - activeCue.t0).toFixed(2),
        unresolved: activeCue.unresolved,
      };
    },
    exportGlb(npc) { return npcToGlb(npc ?? selected ?? npcs[0]); },
    captureStrip(opts) { return captureStrip({ npcs, renderer, camera }, opts); },
    colorize(npc, imageData) { return colorizeFromPhoto(npc ?? selected ?? npcs[0], imageData); },
    select(npc) { selected = npc; },
    get selected() { return selected; },
    setAnim(mode) { for (const n of npcs) n.anim = mode; },
    setAnimSelected(mode) { if (selected) selected.anim = mode; },
    poseSelected(name) { if (selected) { selected.anim = "pose"; applyPose(selected, POSES[name] ?? {}, 1); } },
    rotateSelected(jointName, axis, deg) {
      if (!selected) return;
      const j = selected.joints[jointName];
      if (!j) return;
      selected.anim = "pose";
      j.rotation[axis] = deg * DEG;
    },
    snapshot() { return renderer.domElement.toDataURL("image/png"); },
    dispose() { running = false; renderer.dispose(); },
  };
}
