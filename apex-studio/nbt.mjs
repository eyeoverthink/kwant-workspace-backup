// nbt.mjs — minimal correct NBT parser, zero dependencies.
// Reads the minecraft Named Binary Tag format into plain objects.
// Long arrays become [hi, lo] int32 pairs — the caller decides how to bit-twiddle.
// Parses exactly what the format says, fails closed on corruption, invents nothing.

const TAG = {
  END: 0, BYTE: 1, SHORT: 2, INT: 3, LONG: 4, FLOAT: 5, DOUBLE: 6,
  BYTE_ARRAY: 7, STRING: 8, LIST: 9, COMPOUND: 10, INT_ARRAY: 11, LONG_ARRAY: 12,
};

export function parseNbt(buf) {
  if (!(buf instanceof Buffer) && !(buf instanceof Uint8Array)) throw new Error("nbt: buffer required");
  let pos = 0;
  const u8 = buf instanceof Uint8Array && !(buf instanceof Buffer) ? buf : new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);

  function need(n) {
    if (pos + n > u8.length) throw new Error("nbt: truncated");
  }
  function readByte() { need(1); return dv.getInt8(pos++); }
  function readU8() { need(1); return dv.getUint8(pos++); }
  function readShort() { need(2); const v = dv.getInt16(pos); pos += 2; return v; }
  function readInt() { need(4); const v = dv.getInt32(pos); pos += 4; return v; }
  function readLongPair() { need(8); const hi = dv.getInt32(pos); const lo = dv.getInt32(pos + 4); pos += 8; return [hi, lo]; }
  function readFloat() { need(4); const v = dv.getFloat32(pos); pos += 4; return v; }
  function readDouble() { need(8); const v = dv.getFloat64(pos); pos += 8; return v; }
  const utf8 = new TextDecoder("utf-8");
  function readString() {
    const len = dv.getUint16(pos); pos += 2;
    need(len);
    const s = utf8.decode(u8.subarray(pos, pos + len));
    pos += len;
    return s;
  }

  function payload(type) {
    switch (type) {
      case TAG.BYTE: return readByte();
      case TAG.SHORT: return readShort();
      case TAG.INT: return readInt();
      case TAG.LONG: return readLongPair();
      case TAG.FLOAT: return readFloat();
      case TAG.DOUBLE: return readDouble();
      case TAG.BYTE_ARRAY: {
        const len = readInt();
        need(len);
        const out = new Int8Array(len);
        for (let i = 0; i < len; i++) out[i] = readByte();
        return out;
      }
      case TAG.STRING: return readString();
      case TAG.LIST: {
        const itemType = readU8();
        const len = readInt();
        const out = new Array(len);
        for (let i = 0; i < len; i++) out[i] = payload(itemType);
        return out;
      }
      case TAG.COMPOUND: {
        const out = {};
        for (;;) {
          const t = readU8();
          if (t === TAG.END) break;
          const name = readString();
          out[name] = payload(t);
        }
        return out;
      }
      case TAG.INT_ARRAY: {
        const len = readInt();
        const out = new Int32Array(len);
        for (let i = 0; i < len; i++) out[i] = readInt();
        return out;
      }
      case TAG.LONG_ARRAY: {
        const len = readInt();
        const out = new Array(len);
        for (let i = 0; i < len; i++) out[i] = readLongPair();
        return out;
      }
      default:
        throw new Error(`nbt: unknown tag ${type}`);
    }
  }

  const rootType = readU8();
  if (rootType !== TAG.COMPOUND) throw new Error(`nbt: root must be compound, got ${rootType}`);
  readString(); // root name, conventionally empty
  return payload(TAG.COMPOUND);
}
