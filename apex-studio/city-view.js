// city-view.js — the machine city (chandra adoption 7/8).
// The studio renders ITSELF as a city: each surface is a district, each artifact a real building,
// height measured from bytes, beacons driven by the approval queue. Nothing is decorative:
// every building is an artifact you can open; every light means something measured.
import * as THREE from "./vendor/three.module.min.js";

const SURFACE_DISTRICTS = {
  image: [0, 0], music: [1, 0], voice: [2, 0], stage: [0, 1], direct: [1, 1],
  fabricate: [2, 1], film: [0, 2], arena: [1, 2], library: [2, 2],
};
const SURFACE_COLORS = {
  image: 0x8a6fb8, music: 0xb8860b, voice: 0x2a9d8f, stage: 0x9d2a4e, direct: 0xb85c38,
  fabricate: 0x5c8a3a, film: 0x3a6a9d, arena: 0xa03030, library: 0x8a8a7a, studio: 0x7a7a8a,
};

export function mountCity(host, { fetchArtifacts, fetchApprovals, openArtifact }) {
  host.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;height:calc(100vh - 130px);min-height:480px;border:1px solid var(--line);border-radius:6px;overflow:hidden;background:#0a0c12";
  host.append(wrap);

  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  wrap.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0c12, 40, 140);
  scene.background = new THREE.Color(0x0a0c12);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);

  scene.add(new THREE.AmbientLight(0x334, 1.4));
  const moon = new THREE.DirectionalLight(0x8899bb, 1.2);
  moon.position.set(30, 60, 20);
  moon.castShadow = true;
  scene.add(moon);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ color: 0x11141c }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // district grid lines — the streets of the factory
  const grid = new THREE.GridHelper(120, 30, 0x2a2f3a, 0x1c2029);
  grid.position.y = 0.02;
  scene.add(grid);

  const buildings = new THREE.Group();
  scene.add(buildings);
  const beacons = [];

  // geometry-over-topology (principle 4/8): buildings are placed by spiral geometry and
  // overlap resolution, not assigned slots — districts emerge from where things cluster.
  function placeBuildings(items, approvals) {
    while (buildings.children.length) buildings.remove(buildings.children[0]);
    beacons.length = 0;
    const pendingIds = new Set((approvals ?? []).filter(a => !a.decided).map(a => a.artifactId));
    const placed = [];
    for (const it of items) {
      const dist = SURFACE_DISTRICTS[it.surface] ?? [1, 1];
      const color = SURFACE_COLORS[it.surface] ?? 0x7a7a8a;
      const h = Math.max(1.5, Math.min(22, Math.log10((it.bytes ?? 1000) / 500) * 5));
      const bw = 1.6 + Math.min(2.5, (it.bytes ?? 0) / 2e5);
      // spiral placement inside the district cell, collision resolved geometrically
      const cx = (dist[0] - 1) * 30, cz = (dist[1] - 1) * 30;
      let x = cx, z = cz, ok = false, r = 0, ang = 0;
      for (let tries = 0; tries < 90 && !ok; tries++) {
        ang += 0.7; r += 0.28;
        x = cx + Math.cos(ang) * r; z = cz + Math.sin(ang) * r * 0.8;
        ok = !placed.some(p => Math.hypot(p.x - x, p.z - z) < (p.w + bw) * 0.72);
      }
      placed.push({ x, z, w: bw });
      const geo = new THREE.BoxGeometry(bw, h, bw);
      const mat = new THREE.MeshLambertMaterial({ color });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, h / 2, z);
      m.castShadow = true; m.receiveShadow = true;
      m.userData.artifact = it;
      buildings.add(m);
      // window glow — lit density scales with how recently the artifact was made
      const ageH = (Date.now() - (it.at ?? 0)) / 36e5;
      if (ageH < 48) {
        const glow = new THREE.Mesh(new THREE.BoxGeometry(bw * 1.02, h * 0.3, bw * 1.02),
          new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: Math.max(0.05, 0.5 - ageH / 96) }));
        glow.position.set(x, h * 0.65, z);
        buildings.add(glow);
      }
      // beacon: red pulsing light for artifacts awaiting approval — state made visible
      if (pendingIds.has(it.id)) {
        const bc = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3040 }));
        bc.position.set(x, h + 0.6, z);
        bc.userData.pulse = true;
        buildings.add(bc);
        beacons.push(bc);
      }
    }
  }

  // camera: orbit default + WASD flight (F toggles walk/fly — the chandra pattern)
  const rig = { theta: 0.7, phi: 1.05, dist: 46, cx: 0, cz: 0, fly: true, eye: 10 };
  function placeCamera() {
    camera.position.set(
      rig.cx + Math.sin(rig.theta) * Math.sin(rig.phi) * rig.dist,
      rig.eye + Math.cos(rig.phi) * rig.dist,
      rig.cz + Math.cos(rig.theta) * Math.sin(rig.phi) * rig.dist);
    camera.lookAt(rig.cx, 2, rig.cz);
  }
  const keys = {};
  addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
  addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
  let drag = null;
  renderer.domElement.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; });
  addEventListener("pointerup", () => drag = null);
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    rig.theta -= (e.clientX - drag.x) * 0.005;
    rig.phi = Math.max(0.2, Math.min(1.45, rig.phi + (e.clientY - drag.y) * 0.004));
    drag = { x: e.clientX, y: e.clientY };
  });
  renderer.domElement.addEventListener("wheel", (e) => { rig.dist = Math.max(12, Math.min(90, rig.dist + e.deltaY * 0.03)); });
  // clicking a building opens its artifact — the city is not decorative
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  renderer.domElement.addEventListener("dblclick", (e) => {
    const r2 = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - r2.left) / r2.width) * 2 - 1;
    mouse.y = -((e.clientY - r2.top) / r2.height) * 2 + 1;
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(buildings.children).find(h2 => h2.object.userData.artifact);
    if (hit && openArtifact) openArtifact(hit.object.userData.artifact);
  });

  let running = true, t = 0;
  function tick() {
    if (!running) return;
    requestAnimationFrame(tick);
    t += 0.016;
    const sp = 0.35;
    if (keys.w) { rig.cx -= Math.sin(rig.theta) * sp; rig.cz -= Math.cos(rig.theta) * sp; }
    if (keys.s) { rig.cx += Math.sin(rig.theta) * sp; rig.cz += Math.cos(rig.theta) * sp; }
    if (keys.a) { rig.cx -= Math.cos(rig.theta) * sp; rig.cz += Math.sin(rig.theta) * sp; }
    if (keys.d) { rig.cx += Math.cos(rig.theta) * sp; rig.cz -= Math.sin(rig.theta) * sp; }
    for (const b of beacons) b.material.color.setHex(Math.sin(t * 4) > 0 ? 0xff3040 : 0x551016);
    placeCamera();
    renderer.render(scene, camera);
  }
  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(wrap);
  resize();

  const api = {
    scene, camera, renderer, buildings, rig,
    async refresh() {
      const [items, appr] = await Promise.all([fetchArtifacts(), fetchApprovals ? fetchApprovals() : []]);
      placeBuildings(items ?? [], appr ?? []);
      return { buildings: items?.length ?? 0, beacons: beacons.length };
    },
    stop() { running = false; },
  };
  tick();
  return api;
}
