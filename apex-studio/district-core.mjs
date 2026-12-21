// district-core.mjs — vendored from fraymus-realistic-agent-studio/world-core.cjs
// (Vaughn's own repo — the reference implementation, 6/6 tests passing there).
// Logic is byte-faithful with exactly ONE documented deviation:
//
//   DEVIATION: structure type validation is extended. The original refuses types
//   outside the harbor six. The LIVING civilization outgrew that list — citizens
//   built seawall-shelf, fish-tank, toolshed. A compiler that rejects the grown
//   city is useless to it. Unknown lowercase-hyphen types now compile, annotated
//   with knownType:false — the renderer decides their honest fallback shape.
//
// Converted to ES module; otherwise the algorithms are untouched:
// compile (road graph with elevation keys, spatial atlas), route (BFS),
// population (TrafficDirector — deterministic spacing), walk (ping-pong,
// deterministic in time — scrubbable), plan (edit contract, validates result).

const kinds = ['homestead', 'hearth-hut', 'lighthouse', 'warehouse', 'market', 'garden'];
const id = /^[a-zA-Z0-9_-]{1,64}$/;
const good = (v, reason) => { if (!v) throw Error(reason); };
const num = (x, lo = -1e4, hi = 1e4) => Number.isInteger(x) && x >= lo && x <= hi;
const pos = (a) => a && num(a.x) && num(a.z);
const key = (p) => [p.x, p.y, p.z].join(',');
const typeId = /^[a-z0-9][a-z0-9-]{0,39}$/;

function validate(d) {
  good(d?.format === 'fraymus-district-v1' && typeof d.name === 'string' && d.name.length <= 70, 'Expected a named fraymus-district-v1 file');
  good(JSON.stringify(d).length < 260000, 'District is too large');
  const ids = new Set(), zones = new Set();
  for (const [field, max] of [['zones', 40], ['structures', 96], ['plots', 100], ['roads', 128]]) {
    good(Array.isArray(d[field]) && d[field].length <= max, 'Check ' + field + ' count');
    for (const o of d[field]) {
      good(typeof o?.id === 'string' && id.test(o.id) && !ids.has(o.id), 'Duplicate or invalid ID');
      ids.add(o.id);
      if (field === 'zones') {
        zones.add(o.id);
        for (const axis of ['x', 'z']) {
          const b = o.footprint?.[axis];
          good(Array.isArray(b) && b.length === 2 && b.every((v) => num(v)) && b[0] <= b[1] && b[1] - b[0] <= 400, 'Invalid zone bounds');
        }
        good(o.elevation === undefined || num(o.elevation), 'Invalid elevation');
      } else if (field === 'roads') {
        good(pos(o.from) && pos(o.to) && num(o.width, 1, 6) && num(o.y), 'Invalid road dimensions');
        const dx = o.to.x - o.from.x, dz = o.to.z - o.from.z;
        good((dx === 0 || dz === 0) && Math.abs(dx + dz) <= 160, 'Use orthogonal roads up to 160 units');
      } else {
        good(pos(o.anchor) && num(o.anchor.y) && (!o.zone || zones.has(o.zone)), 'Check a structure or plot anchor and zone');
        if (field === 'structures') {
          // the documented deviation: known types pass as before; unknown but
          // well-formed type ids compile with knownType false instead of dying
          good(typeId.test(o.type) && num(o.turn ?? 0, -360, 360), 'Unknown type or rotation');
          o.knownType = kinds.includes(o.type);
        } else {
          good(o.size?.length === 2 && Array.isArray(o.size) && o.size.every((v) => num(v, 1, 32)), 'Check plot size');
        }
      }
    }
  }
  return d;
}

function compile(data) {
  const d = validate(data), nodes = new Map(), points = [], edges = new Map();
  let budget = 0;
  for (const r of d.roads) {
    const dx = Math.sign(r.to.x - r.from.x), dz = Math.sign(r.to.z - r.from.z);
    const n = Math.abs(r.from.x - r.to.x) + Math.abs(r.from.z - r.to.z);
    budget += (n + 1) * r.width; good(budget <= 5000, 'Road budget exceeded');
    let last;
    for (let j = 0; j <= n; j++) {
      const p = { x: r.from.x + j * dx, y: r.y, z: r.from.z + j * dz }, k = key(p);
      if (!nodes.has(k)) { nodes.set(k, p); edges.set(k, new Set()); points.push(p); }
      if (last) { edges.get(k).add(last); edges.get(last).add(k); }
      last = k;
    }
  }
  const anchors = [...points, ...d.structures.map((o) => o.anchor), ...d.plots.map((o) => o.anchor)];
  good(anchors.length, 'District needs an anchor or road');
  const bounds = {};
  for (const axis of ['x', 'y', 'z']) {
    const vals = anchors.map((p) => p[axis]);
    bounds[axis] = [Math.min(...vals), Math.max(...vals)];
    good(bounds[axis][1] - bounds[axis][0] <= 400, 'District spans over 400 units');
  }
  const cx = (bounds.x[0] + bounds.x[1]) / 2, cz = (bounds.z[0] + bounds.z[1]) / 2;
  const level = points[0]?.y ?? bounds.y[0];
  const span = Math.max(10, bounds.x[1] - bounds.x[0], bounds.z[1] - bounds.z[0], bounds.y[1] - bounds.y[0]);
  const local = (p) => [p.x - cx, p.y - level, p.z - cz];
  const atlas = new Map();
  for (const n of nodes.values()) {
    const k = Math.floor(n.x / 8) + ',' + Math.floor(n.z / 8);
    if (!atlas.has(k)) atlas.set(k, []);
    atlas.get(k).push(n);
  }
  return { data: d, nodes, edges, atlas, local, cx, cz, level, span, bounds };
}

function route(g, a, b) {
  const start = key(a), goal = key(b);
  if (!g.nodes.has(start) || !g.nodes.has(goal)) return [];
  const q = [start], prev = new Map([[start, null]]);
  for (let i = 0; i < q.length; i++) {
    const u = q[i];
    if (u === goal) { let path = []; for (let k = u; k !== null; k = prev.get(k)) path.push({ ...g.nodes.get(k) }); return path.reverse(); }
    for (const w of g.edges.get(u)) if (!prev.has(w)) { q.push(w); prev.set(w, u); }
  }
  return [];
}

function population(g, focus, limit, radius = 30) {
  good(num(limit, 0, 32) && Number.isFinite(radius) && radius > 0 && radius <= 128, 'Check population budget');
  const result = [];
  if (!limit) return result;
  const X = g.cx + focus[0], Z = g.cz + focus[1];
  for (let x = Math.floor((X - radius) / 8); x <= Math.floor((X + radius) / 8); x++) {
    for (let z = Math.floor((Z - radius) / 8); z <= Math.floor((Z + radius) / 8); z++) {
      for (const p of g.atlas.get(x + ',' + z) || []) {
        const d = Math.hypot(p.x - X, p.z - Z);
        if (d <= radius && g.edges.get(key(p)).size) result.push({ p, d });
      }
    }
  }
  result.sort((a, b) => a.d - b.d || a.p.x - b.p.x || a.p.z - b.p.z);
  const selected = [];
  for (const { p } of result) {
    if (selected.some((v) => Math.hypot(v.x - p.x, v.z - p.z) < 2.6)) continue;
    selected.push(p); if (selected.length === limit) break;
  }
  return selected.map((p, index) => {
    let cursor = key(p), prev = null, path = [p];
    for (let n = 0; n < 4; n++) {
      const next = [...g.edges.get(cursor)].filter((v) => v !== prev);
      if (!next.length) break;
      prev = cursor; cursor = next[(index + n) % next.length]; path.push(g.nodes.get(cursor));
    }
    return path.map(g.local);
  });
}

function walk(path, t) {
  const end = path.length - 1;
  if (end < 1) return path[0];
  const u = ((t % (2 * end)) + 2 * end) % (2 * end), v = end - Math.abs(u - end), i = Math.min(end - 1, Math.floor(v));
  return path[i].map((x, j) => x + (path[i + 1][j] - x) * (v - i));
}

function plan(d, ops) {
  good(Array.isArray(ops) && ops.length > 0 && ops.length <= 64, 'Use 1–64 operations');
  const copy = structuredClone(d);
  for (const op of ops) {
    good(op && typeof op.id === 'string' && id.test(op.id), 'Invalid target ID');
    const actor = copy.structures.find((o) => o.id === op.id);
    if (op.action === 'build') {
      const plot = copy.plots.find((o) => o.id === op.plot);
      good(plot && !['occupied', 'reserved-communal'].includes(plot.status) && !copy.structures.some((o) => key(o.anchor) === key(plot.anchor)), 'Plot unavailable');
      copy.structures.push({ id: op.id, type: op.type, zone: plot.zone, anchor: { ...plot.anchor }, turn: op.turn ?? 0, plot: plot.id });
      plot.status = 'occupied';
    } else if (op.action === 'road') {
      copy.roads.push({ id: op.id, kind: 'plank-dock', from: { x: op.from?.x, z: op.from?.z }, to: { x: op.to?.x, z: op.to?.z }, width: op.width, y: op.y, status: 'planned' });
    } else if (op.action === 'remodel') {
      good(actor, 'No such building'); actor.type = op.type; actor.turn = op.turn ?? actor.turn ?? 0;
    } else throw Error('Unsupported world action');
  }
  compile(copy);
  return copy;
}

export { kinds, compile, plan, population, route, walk, validate };
