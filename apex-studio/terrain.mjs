// terrain.mjs — the world's own surface, read from the region files the server writes.
// No client protocol, no fabrication: the anvil container is parsed off disk, columns are
// walked top-down, and the first non-air, non-decoration block is the surface truth.
// Unknown blocks are counted and confessed — never silently recolored.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { parseNbt } from "./nbt.mjs";

const WORLD_DIR = process.env.APEX_WORLD_DIR ?? "V:/apex-studio/.apex-data/mcserver/apexworld";

// ——— the curated surface palette ———
// families matched by keyword, most-specific first. unknown blocks fall through to the
// honest lavender and are counted in stats.unknown — visibly synthetic, never disguised.
const FAMILIES = [
  ["water", 0x3f76e4], ["lava", 0xd45a12],
  ["grass_block", 0x71aa52], ["mycelium", 0x6f6257], ["podzol", 0x6b4a2f],
  ["dirt_path", 0x9a7f4d], ["farmland", 0x6e4f2e], ["dirt", 0x8a6242], ["mud", 0x57503c],
  ["sandstone", 0xd8cb9b], ["sand", 0xdbd3a0], ["gravel", 0x8a8179],
  ["snow", 0xf0fafa], ["ice", 0x91b7fd],
  ["oak_planks", 0xa8854f], ["spruce_planks", 0x6b4e2e], ["birch_planks", 0xc8b77a],
  ["jungle_planks", 0xa37350], ["acacia_planks", 0xa85832], ["dark_oak_planks", 0x3e2a16],
  ["mangrove_planks", 0x754038], ["cherry_planks", 0xd8a898], ["bamboo_planks", 0xc0a852],
  ["planks", 0xa8854f],
  ["oak_log", 0x6e5535], ["spruce_log", 0x3e2812], ["birch_log", 0xd8d5c8],
  ["jungle_log", 0x554023], ["acacia_log", 0x67605a], ["dark_oak_log", 0x2e2010],
  ["mangrove_log", 0x553c38], ["cherry_log", 0x38241f], ["_log", 0x5e4630], ["stem", 0x5e4630],
  ["leaves", 0x3e7e34],
  ["deepslate_brick", 0x4a4a50], ["deepslate", 0x555558], ["cobblestone", 0x777777],
  ["stone_bricks", 0x757575], ["andesite", 0x848484],
  ["diorite", 0xc0c0c0], ["granite", 0x9a6f5a], ["tuff", 0x6a6a60], ["bedrock", 0x555555],
  ["stone", 0x7d7d7d],
  ["bricks", 0x966150], ["prismarine", 0x63a597], ["sea_lantern", 0xd8f0e0],
  ["terracotta", 0x9e6246], ["obsidian", 0x1a1023], ["netherrack", 0x612626],
  ["glowstone", 0xf5c96b], ["lantern", 0xf5c96b], ["sea_pickle", 0x7a9a50],
  ["glass", 0xc0e8f0], ["clay", 0xa0a4b0], ["moss", 0x5a7040], ["coral", 0xd06070],
  ["copper", 0xb87348], ["iron_block", 0xd8d8d8], ["gold_block", 0xf5d040],
  ["hay", 0xc8a832], ["slime", 0x78c860], ["honeycomb", 0xd89a30],
  ["red_wool", 0xa02828], ["orange_wool", 0xe07820], ["yellow_wool", 0xe8c828],
  ["lime_wool", 0x70c818], ["green_wool", 0x486818], ["cyan_wool", 0x188890],
  ["light_blue_wool", 0x58b0e0], ["blue_wool", 0x2838a8], ["purple_wool", 0x7828a8],
  ["magenta_wool", 0xb838b0], ["pink_wool", 0xe088a8], ["white_wool", 0xe8e8e8],
  ["light_gray_wool", 0x989898], ["gray_wool", 0x484848], ["black_wool", 0x181818],
  ["brown_wool", 0x684828],
  ["red_concrete", 0xa02828], ["orange_concrete", 0xe07820], ["yellow_concrete", 0xe8c828],
  ["lime_concrete", 0x70c818], ["green_concrete", 0x486818], ["cyan_concrete", 0x188890],
  ["light_blue_concrete", 0x58b0e0], ["blue_concrete", 0x2838a8], ["purple_concrete", 0x7828a8],
  ["magenta_concrete", 0xb838b0], ["pink_concrete", 0xe088a8], ["white_concrete", 0xe8e8e8],
  ["light_gray_concrete", 0x989898], ["gray_concrete", 0x484848], ["black_concrete", 0x181818],
  ["brown_concrete", 0x684828],
  ["_slab", 0x8a8a8a], ["_stairs", 0x8a8a8a], ["_fence", 0x7a6a50], ["_wall", 0x707070],
  ["red", 0xa02828], ["orange", 0xe07820], ["yellow", 0xe8c828], ["lime", 0x70c818],
  ["green", 0x486818], ["cyan", 0x188890], ["blue", 0x2838a8], ["purple", 0x7828a8],
  ["magenta", 0xb838b0], ["pink", 0xe088a8], ["white", 0xd8d8d8], ["gray", 0x686868],
  ["black", 0x181818], ["brown", 0x684828],
];
export const UNKNOWN_COLOR = 0x8a7a9a; // honest lavender — visibly synthetic, confessed in stats

// decorations the surface scan walks through: they sit ON the ground, they are not it.
const DECORATION = /tall_grass|short_grass|dry_grass|cactus|:grass$|fern|flower|sapling|torch|vine|lily_pad|seagrass|kelp|mushroom|wheat|carrots|potatoes|beetroots|rail|carpet|snow_layer|azalea|roots|sprouts|sugar_cane|dead_bush|ladder|sign|banner|button|lever|tripwire|pressure_plate|hanging_roots|small_dripleaf|pink_petals|wildflowers|leaf_litter|candle|amethyst_cluster/;

function colorFor(name) {
  const bare = name.replace(/^minecraft:/, "");
  for (const [key, hex] of FAMILIES) if (bare.includes(key)) return hex;
  return UNKNOWN_COLOR;
}

// ——— anvil container reading ———
const regionCache = new Map(); // "rx,rz" -> {mtime, buf}
function regionBuf(rx, rz) {
  const file = path.join(WORLD_DIR, "region", `r.${rx}.${rz}.mca`);
  let st;
  try { st = fs.statSync(file); } catch { return null; }
  const key = `${rx},${rz}`;
  const hit = regionCache.get(key);
  if (hit && hit.mtime === st.mtimeMs) return hit.buf;
  const buf = fs.readFileSync(file);
  regionCache.set(key, { mtime: st.mtimeMs, buf });
  return buf;
}

function chunkCompressed(buf, cx, cz) {
  const idx = (cx & 31) + (cz & 31) * 32;
  const entry = buf.readUInt32BE(idx * 4);
  const off = entry >> 8;
  if (!off) return null; // chunk never generated — honest absence
  const start = off * 4096;
  if (start + 5 > buf.length) return null;
  const len = buf.readUInt32BE(start);
  const comp = buf.readUInt8(start + 4);
  const raw = buf.subarray(start + 5, start + 4 + len);
  if (comp === 2) return zlib.inflateSync(raw);
  if (comp === 1) return zlib.gunzipSync(raw);
  if (comp === 3) return raw; // uncompressed
  throw new Error(`unknown compression ${comp}`);
}

// ——— chunk parsing ———
const chunkCache = new Map(); // "cx,cz" -> {mtime, result}

function parseChunk(cx, cz) {
  const rx = cx >> 5, rz = cz >> 5;
  const file = path.join(WORLD_DIR, "region", `r.${rx}.${rz}.mca`);
  let mtime;
  try { mtime = fs.statSync(file).mtimeMs; } catch { return null; }
  const key = `${cx},${cz}`;
  const hit = chunkCache.get(key);
  if (hit && hit.mtime === mtime) return hit.result;

  const buf = regionBuf(rx, rz);
  if (!buf) return null;
  let raw;
  try { raw = chunkCompressed(buf, cx, cz); } catch { return null; }
  if (!raw) return null;

  let root;
  try { root = parseNbt(raw); } catch { return null; }
  const sections = root.sections ?? [];

  // per-section decode tables
  const decoded = new Map(); // sectionY -> prepared | null
  function sectionAt(sy) {
    if (decoded.has(sy)) return decoded.get(sy);
    const s = sections.find(sec => sec.Y === sy);
    let prepared = null;
    const bs = s?.block_states;
    const pal = bs?.palette;
    if (pal && pal.length) {
      const names = pal.map(p => p?.Name ?? "minecraft:air");
      const bits = Math.max(4, Math.ceil(Math.log2(pal.length)));
      const perLong = Math.floor(64 / bits);
      prepared = { names, bits, perLong, big: null, mask: (1n << BigInt(bits)) - 1n };
      const longs = bs.data;
      if (longs && longs.length) {
        const big = new BigUint64Array(longs.length);
        for (let i = 0; i < longs.length; i++) {
          big[i] = (BigInt(longs[i][0] >>> 0) << 32n) | BigInt(longs[i][1] >>> 0);
        }
        prepared.big = big;
      }
    }
    decoded.set(sy, prepared);
    return prepared;
  }

  function blockAt(lx, y, lz) {
    const sy = y >> 4;
    const sec = sectionAt(sy);
    if (!sec || !sec.big) return "minecraft:air";
    const ly = y & 15;
    const idx = (ly * 16 + lz) * 16 + lx;
    const longIdx = Math.floor(idx / sec.perLong);
    if (longIdx >= sec.big.length) return "minecraft:air";
    const bitOff = (idx % sec.perLong) * sec.bits;
    const v = Number((sec.big[longIdx] >> BigInt(bitOff)) & sec.mask);
    return sec.names[v] ?? "minecraft:air";
  }

  // the server's own WORLD_SURFACE heightmap, verified exact on live data:
  // stored value = absolute y + 65 (minY -64 offset, plus the one-above convention).
  // it turns the column walk from 384 guesses into a single confirmed lookup.
  let hm = null;
  const ws = root.Heightmaps?.WORLD_SURFACE;
  if (ws && ws.length) {
    const big = new BigUint64Array(ws.length);
    for (let i = 0; i < ws.length; i++) big[i] = (BigInt(ws[i][0] >>> 0) << 32n) | BigInt(ws[i][1] >>> 0);
    const perLong = Math.floor(64 / 9), mask = 511n;
    hm = (col) => Number((big[Math.floor(col / perLong)] >> BigInt((col % perLong) * 9)) & mask) - 65;
  }

  // column walk: the heightmap names the first non-air block; walk down only past decorations
  const heights = new Int16Array(256);
  const colors = new Uint32Array(256);
  const names = new Array(256);
  const Y_TOP = 319, Y_BOTTOM = -64;
  for (let lx = 0; lx < 16; lx++) for (let lz = 0; lz < 16; lz++) {
    const ci = lz * 16 + lx;
    let found = null, fy = Y_BOTTOM;
    const startY = hm ? Math.min(hm(ci), Y_TOP) : Y_TOP;
    for (let y = startY; y >= Y_BOTTOM; y--) {
      const name = blockAt(lx, y, lz);
      if (name === "minecraft:air" || name === "minecraft:cave_air" || name === "minecraft:void_air") {
        if (!hm) continue;   // brute mode keeps hunting
        if (found) break;    // heightmap mode: air below the surface means we're inside a cave mouth — stop
        continue;
      }
      if (DECORATION.test(name)) continue;
      found = name; fy = y;
      break;
    }
    heights[ci] = fy;
    names[ci] = found ?? "minecraft:air";
    colors[ci] = found ? colorFor(found) : 0x0a0e14;
  }

  const result = { heights, colors, names };
  chunkCache.set(key, { mtime, result });
  return result;
}

// ——— the public surface: a heightfield grid centered on (cx,cz) ———
export function extractHeightfield(cx, cz, r = 48) {
  const size = r * 2 + 1;
  const heights = new Int16Array(size * size).fill(-64);
  const colorIdx = new Uint8Array(size * size);
  const paletteMap = new Map();
  const palette = [];
  const nameHist = {};
  let unknown = 0, columns = 0, missing = 0;

  function idxFor(hex) {
    if (!paletteMap.has(hex)) {
      paletteMap.set(hex, palette.length);
      palette.push(hex);
    }
    return paletteMap.get(hex);
  }

  const chunkMinX = Math.floor((cx - r) / 16), chunkMaxX = Math.floor((cx + r) / 16);
  const chunkMinZ = Math.floor((cz - r) / 16), chunkMaxZ = Math.floor((cz + r) / 16);
  for (let ccx = chunkMinX; ccx <= chunkMaxX; ccx++) {
    for (let ccz = chunkMinZ; ccz <= chunkMaxZ; ccz++) {
      const data = parseChunk(ccx, ccz);
      if (!data) { missing++; continue; }
      for (let lx = 0; lx < 16; lx++) for (let lz = 0; lz < 16; lz++) {
        const wx = ccx * 16 + lx, wz = ccz * 16 + lz;
        const gx = wx - (cx - r), gz = wz - (cz - r);
        if (gx < 0 || gz < 0 || gx >= size || gz >= size) continue;
        const gi = gz * size + gx;
        const ci = lz * 16 + lx;
        heights[gi] = data.heights[ci];
        const hex = data.colors[ci];
        if (hex === UNKNOWN_COLOR) unknown++;
        colorIdx[gi] = idxFor(hex);
        const nm = data.names[ci];
        nameHist[nm] = (nameHist[nm] ?? 0) + 1;
        columns++;
      }
    }
  }

  const topBlocks = Object.entries(nameHist)
    .sort((a, b) => b[1] - a[1]).slice(0, 12)
    .map(([n, c]) => `${n.replace(/^minecraft:/, "")}×${c}`);

  return {
    cx, cz, r, size,
    heights: Array.from(heights),
    colors: Array.from(colorIdx),
    palette,
    stats: { columns, missingChunks: missing, unknownColumns: unknown, topBlocks },
  };
}
