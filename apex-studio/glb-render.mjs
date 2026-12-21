// glb-render.mjs — software GLB renderer, zero dependencies.
// Ported from chandra-fraymus server/media/looks/mesh3d.js (same owner's ecosystem):
// z-buffered barycentric rasterizer, key+fill+rim lighting, PNG via node's own zlib.
import zlib from "node:zlib";

const GLB_MAGIC = 0x46546c67, CHUNK_JSON = 0x4e4f534a, CHUNK_BIN = 0x004e4942;
const COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

export function parseGlb(buf) {
  if (buf.length < 20 || buf.readUInt32LE(0) !== GLB_MAGIC) throw new Error("not a .glb file");
  if (buf.readUInt32LE(4) !== 2) throw new Error("glTF version unsupported");
  let off = 12, json = null, bin = null;
  while (off + 8 <= buf.length) {
    const len = buf.readUInt32LE(off), type = buf.readUInt32LE(off + 4), body = buf.subarray(off + 8, off + 8 + len);
    if (type === CHUNK_JSON) json = JSON.parse(body.toString("utf8"));
    else if (type === CHUNK_BIN) bin = body;
    off += 8 + len;
  }
  if (!json || !bin) throw new Error("missing JSON or binary chunk");
  const read = (ai) => {
    const acc = json.accessors[ai], view = json.bufferViews[acc.bufferView], n = acc.count * COMPONENTS[acc.type];
    const start = (view.byteOffset || 0) + (acc.byteOffset || 0), stride = view.byteStride || 0;
    const T = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array, 5121: Uint8Array }[acc.componentType];
    if (!T) throw new Error("component type unsupported");
    const per = COMPONENTS[acc.type], size = T.BYTES_PER_ELEMENT;
    if (!stride || stride === per * size) return new T(bin.buffer.slice(bin.byteOffset + start, bin.byteOffset + start + n * size));
    const out = new T(n);
    for (let i = 0; i < acc.count; i++) for (let k = 0; k < per; k++) out[i * per + k] = new T(bin.buffer.slice(bin.byteOffset + start + i * stride + k * size, bin.byteOffset + start + i * stride + (k + 1) * size))[0];
    return out;
  };
  const pos = [], idx = [], cols = [];
  let base = 0, anyColor = false;
  for (const mesh of json.meshes || []) for (const prim of mesh.primitives || []) {
    if (prim.mode !== undefined && prim.mode !== 4) continue;
    const p = read(prim.attributes.POSITION), count = p.length / 3;
    pos.push(p);
    if (prim.attributes.COLOR_0 !== undefined) {
      const acc = json.accessors[prim.attributes.COLOR_0], raw = read(prim.attributes.COLOR_0), per = COMPONENTS[acc.type];
      const k = acc.componentType === 5121 ? 1 : acc.componentType === 5123 ? 1 / 257 : 255;
      const cArr = new Uint8Array(count * 3);
      for (let q = 0; q < count; q++) for (let ch = 0; ch < 3; ch++) cArr[q * 3 + ch] = Math.min(255, Math.round(raw[q * per + ch] * k));
      cols.push({ base, c: cArr }); anyColor = true;
    }
    if (prim.indices !== undefined) { const ix = read(prim.indices); const u = new Uint32Array(ix.length); for (let i = 0; i < ix.length; i++) u[i] = ix[i] + base; idx.push(u); }
    else { const u = new Uint32Array(count); for (let i = 0; i < count; i++) u[i] = i + base; idx.push(u); }
    base += count;
  }
  if (!base) throw new Error("no triangle mesh in file");
  const positions = new Float32Array(base * 3); let o = 0;
  for (const p of pos) { positions.set(p, o); o += p.length; }
  const total = idx.reduce((s2, a) => s2 + a.length, 0), indices = new Uint32Array(total); o = 0;
  for (const a of idx) { indices.set(a, o); o += a.length; }
  let colors = null;
  if (anyColor) {
    colors = new Uint8Array(base * 3).fill(196);
    for (const { base: b0, c } of cols) colors.set(c, b0 * 3);
  }
  return { positions, indices, vertices: base, triangles: total / 3, ...(colors ? { colors } : {}) };
}

export function normalize(mesh) {
  const p = mesh.positions, min = [1e9, 1e9, 1e9], max = [-1e9, -1e9, -1e9];
  for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) { if (p[i + k] < min[k]) min[k] = p[i + k]; if (p[i + k] > max[k]) max[k] = p[i + k]; }
  const c = [0, 1, 2].map(k => (min[k] + max[k]) / 2), s = 1 / Math.max(1e-9, ...[0, 1, 2].map(k => max[k] - min[k]));
  const out = new Float32Array(p.length);
  for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) out[i + k] = (p[i + k] - c[k]) * s;
  return { ...mesh, positions: out };
}

const norm3 = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

// software rasterizer: z-buffer, barycentric fill, two-sided lighting with rim — no GPU anywhere
export function renderMesh(mesh, { w = 512, h = 512, yaw = 0.6, pitch = -0.18, zoom = 1, background = [24, 26, 32] } = {}) {
  const out = new Uint8Array(w * h * 3), depth = new Float32Array(w * h).fill(Infinity);
  for (let i = 0; i < w * h; i++) {
    const t = Math.floor(i / w) / h;
    out[i * 3] = background[0] * (1 - 0.35 * t); out[i * 3 + 1] = background[1] * (1 - 0.35 * t); out[i * 3 + 2] = background[2] * (1 - 0.25 * t);
  }
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const scale = Math.min(w, h) * 0.82 * zoom, camZ = 2.6;
  const p = mesh.positions, ix = mesh.indices;
  const tr = new Float32Array(p.length);
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i] * cy + p[i + 2] * sy, z0 = -p[i] * sy + p[i + 2] * cy, y = p[i + 1];
    tr[i] = x; tr[i + 1] = y * cp - z0 * sp; tr[i + 2] = y * sp + z0 * cp;
  }
  const key = norm3([-0.45, 0.65, 0.6]), fill = norm3([0.6, 0.15, 0.4]);
  const CLAY = [196, 182, 164];
  const proj = (i) => { const z = camZ - tr[i + 2], f = camZ / z; return [w / 2 + tr[i] * scale * f, h / 2 - tr[i + 1] * scale * f, z]; };
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, cc = ix[t + 2] * 3;
    const A = [tr[a], tr[a + 1], tr[a + 2]], B = [tr[b], tr[b + 1], tr[b + 2]], C = [tr[cc], tr[cc + 1], tr[cc + 2]];
    let n = norm3([(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]), (B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]), (B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])]);
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]];
    const lam = Math.max(0, n[0]*key[0] + n[1]*key[1] + n[2]*key[2]), lf = Math.max(0, n[0]*fill[0] + n[1]*fill[1] + n[2]*fill[2]);
    const rim = Math.pow(1 - Math.abs(n[2]), 3) * 0.35;
    const light = 0.32 + 0.62 * lam + 0.22 * lf;
    let baseCol = CLAY;
    if (mesh.colors) {
      const C = mesh.colors;
      baseCol = [0, 1, 2].map(k => (C[ix[t] * 3 + k] + C[ix[t + 1] * 3 + k] + C[ix[t + 2] * 3 + k]) / 3);
    }
    const col = [0, 1, 2].map(k => Math.min(255, baseCol[k] * light + 255 * rim));
    const P = [proj(a), proj(b), proj(cc)];
    const minX = Math.max(0, Math.floor(Math.min(P[0][0], P[1][0], P[2][0]))), maxX = Math.min(w - 1, Math.ceil(Math.max(P[0][0], P[1][0], P[2][0])));
    const minY = Math.max(0, Math.floor(Math.min(P[0][1], P[1][1], P[2][1]))), maxY = Math.min(h - 1, Math.ceil(Math.max(P[0][1], P[1][1], P[2][1])));
    const area = (P[1][0]-P[0][0])*(P[2][1]-P[0][1]) - (P[2][0]-P[0][0])*(P[1][1]-P[0][1]);
    if (Math.abs(area) < 1e-9) continue;
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px2 = x + 0.5, py = y + 0.5;
      const w0 = ((P[1][0]-px2)*(P[2][1]-py) - (P[2][0]-px2)*(P[1][1]-py)) / area;
      const w1 = ((P[2][0]-px2)*(P[0][1]-py) - (P[0][0]-px2)*(P[2][1]-py)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const z = w0*P[0][2] + w1*P[1][2] + w2*P[2][2], o2 = y*w + x;
      if (z >= depth[o2]) continue;
      depth[o2] = z; out[o2*3] = col[0]; out[o2*3+1] = col[1]; out[o2*3+2] = col[2];
    }
  }
  return { data: out, w, h };
}

// coverage: a render that shows nothing is a failure, not a picture (chandra's own measure)
export function coverage(img, background = [24, 26, 32]) {
  let n = 0; const total = img.w * img.h;
  for (let i = 0; i < total; i++) {
    const t = Math.floor(i / img.w) / img.h;
    if (Math.abs(img.data[i*3] - background[0]*(1-0.35*t)) > 2 || Math.abs(img.data[i*3+2] - background[2]*(1-0.25*t)) > 2) n++;
  }
  return n / total;
}

// minimal true PNG encoder — zlib is node's own
export function encodePng(img) {
  const { data, w, h } = img;
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w * 3; x++) raw[y * (w * 3 + 1) + 1 + x] = data[y * w * 3 + x];
  }
  const chunk = (type, body) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(body.length);
    const tb = Buffer.concat([Buffer.from(type), body]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(tb) >>> 0);
    return Buffer.concat([len, tb, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
let CRC_TABLE = null;
function crc32(buf) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC_TABLE[n] = c >>> 0; }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// one call: glb buffer → png buffer, with honest coverage measurement
export function renderGlbToPng(buf, opts = {}) {
  const mesh = normalize(parseGlb(buf));
  const img = renderMesh(mesh, opts);
  const cov = coverage(img);
  return { png: encodePng(img), coverage: cov, vertices: mesh.vertices, triangles: mesh.triangles };
}
