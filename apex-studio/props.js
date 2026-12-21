// props.js — the product factory. Props are isolated, movable, removable layers:
// the user's compositional vision — everything on stage is a component.
// The can is a faithful clean-three.js port of the Dimension reference bottle():
// lathe geometry from ring profiles, label painted on canvas — parameterized
// brand/line/tint, so it is a real tool, not a frozen demo.
import * as THREE from "./vendor/three.module.min.js";

// the label is a canvas painting — the Dimension method, parameterized
export function paintLabel(can, { brand = "ORBIT", line = "SPARKLING   /   YUZU", tint = "#ccff70" } = {}) {
  const c = can.getContext("2d"), w = can.width, h = can.height;
  c.fillStyle = "#142423"; c.fillRect(0, 0, w, h);
  c.fillStyle = tint; c.fillRect(0, 65, w, 610);
  c.strokeStyle = "#142423"; c.lineWidth = 7;
  for (let j = 0; j < 8; j++) { c.beginPath(); c.ellipse(768, 405, 108 + j * 22, 132 + j * 10, 0.62, 0, 7); c.stroke(); }
  c.textAlign = "center";
  c.fillStyle = "#142423"; c.font = "bold 20px Arial";
  c.fillText("N° 01   /   STUDIO SERIES", 768, 141);
  c.font = "900 98px Arial";
  c.fillStyle = tint; c.fillRect(430, 329, 676, 113);
  c.fillStyle = "#142423"; c.fillText(brand, 768, 420, 385);
  c.fillStyle = tint; c.font = "bold 29px Arial";
  c.fillText(line, 768, 762, 352);
  c.fillStyle = "#dee6dd"; c.font = "22px Arial";
  c.fillText("330 ml    •    11.2 fl oz", 768, 884);
  // metal caps top and bottom — the aluminum truth
  const metal = c.createLinearGradient(0, 0, w, 0);
  ["#323638", "#d1d4d4", "#727b7e", "#f4f6f8", "#a7a9aa", "#f7f9fa", "#585858", "#eeeeee", "#555"]
    .forEach((v, i) => metal.addColorStop(i / 8, v));
  c.fillStyle = metal; c.fillRect(0, 0, w, 26); c.fillRect(0, 1002, w, 22);
  // vertical shading sweep — cylinder roundness faked honestly in the texture
  const g = c.createLinearGradient(0, 0, w, 0);
  [[0, "#0008"], [0.25, "#000b"], [0.33, "#0002"], [0.4, "#fff4"], [0.48, "#fff0"], [0.55, "#0001"], [0.64, "#0007"], [0.69, "#fff3"], [0.75, "#000a"], [1, "#0006"]]
    .forEach((v) => g.addColorStop(...v));
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  return can;
}

// the lathe profile — 16 rings, radius/y pairs, the can silhouette exactly as the reference
const CAN_PROFILE = [
  [0.0001, -0.5], [0.181, -0.5], [0.184, -0.49], [0.184, -0.476], [0.177, -0.463],
  [0.212, -0.422], [0.217, -0.38], [0.217, 0.38], [0.212, 0.422], [0.177, 0.464],
  [0.18, 0.474], [0.188, 0.48], [0.188, 0.5], [0.173, 0.5], [0.17, 0.49], [0.0001, 0.49],
];

export function makeProductCan(opts = {}) {
  const can = document.createElement("canvas");
  can.width = 1536; can.height = 1024;
  paintLabel(can, opts);
  const tex = new THREE.CanvasTexture(can);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const rings = CAN_PROFILE, segs = 112;
  const vertices = [], uv = [], indices = [];
  rings.forEach(([r, y], j) => {
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs - 0.5) * Math.PI * 2;
      vertices.push(r * Math.sin(a), y, r * Math.cos(a));
      uv.push(i / segs, y + 0.5);
      const k = j * (segs + 1) + i;
      if (j && i) indices.push(k - (segs + 2), k - (segs + 1), k, k - (segs + 2), k, k - 1);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    map: tex, roughness: 0.34, metalness: 0.5, side: THREE.DoubleSide,
  }));
  mesh.castShadow = true;
  return mesh;
}

// a poster plane — the title-layer analog: any canvas-textured campaign card
export function makePoster({ brand = "ORBIT", line = "SPARKLING   /   YUZU", tint = "#ccff70" } = {}) {
  const poster = document.createElement("canvas");
  poster.width = 1400; poster.height = 410;
  const p = poster.getContext("2d");
  p.clearRect(0, 0, 1400, 410);
  p.textAlign = "center";
  p.fillStyle = "#ffffff"; p.font = "italic 900 242px Arial";
  p.fillText(brand, 695, 258, 1230);
  p.fillStyle = tint; p.font = "bold 48px Arial";
  p.fillText(line, 700, 352, 1170);
  const tex = new THREE.CanvasTexture(poster);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 0.30),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })
  );
  return mesh;
}

// registry of what the factory can build — the honest catalog
export const PROP_KINDS = {
  "orbit-can": { make: (o) => makeProductCan(o), blurb: "the parameterized product can — brand/line/tint repaintable" },
  "poster": { make: (o) => makePoster(o), blurb: "the campaign title plane" },
};
