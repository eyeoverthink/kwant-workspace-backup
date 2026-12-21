// rcon.mjs — dependency-free Minecraft RCON client (Source RCON protocol).
// The world's console, over TCP: authenticate once, then command.
// Packet: int32 length, int32 id, int32 type, payload bytes, two null terminators.
import net from "node:net";

const TYPE_AUTH = 3, TYPE_AUTH_RESPONSE = 2, TYPE_COMMAND = 2, TYPE_RESPONSE = 0;

export function rconConnect(host, port, password) {
  return new Promise((resolve, reject) => {
    const sock = net.createConnection({ host, port });
    let authed = false, nextId = 1;
    const pending = new Map();
    let buf = Buffer.alloc(0);
    const timeout = setTimeout(() => { sock.destroy(); reject(new Error("rcon connect timeout")); }, 8000);

    function send(type, payload) {
      const id = nextId++;
      const body = Buffer.concat([Buffer.from(payload, "utf8"), Buffer.from([0, 0])]);
      const head = Buffer.alloc(12);
      head.writeInt32LE(8 + body.length, 0);
      head.writeInt32LE(id, 4);
      head.writeInt32LE(type, 8);
      sock.write(Buffer.concat([head, body]));
      return id;
    }
    sock.on("data", (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      while (buf.length >= 14) {
        const len = buf.readInt32LE(0);
        if (buf.length < 4 + len) break;
        const id = buf.readInt32LE(4), type = buf.readInt32LE(8);
        const payload = buf.subarray(12, 4 + len - 2).toString("utf8");
        buf = buf.subarray(4 + len);
        if (!authed) {
          if (id === -1) { clearTimeout(timeout); sock.destroy(); reject(new Error("rcon auth refused — wrong password")); return; }
          authed = true; clearTimeout(timeout);
          resolve(api);
          continue;
        }
        if (pending.has(id)) { pending.get(id)(payload); pending.delete(id); }
      }
    });
    sock.on("error", (e) => { clearTimeout(timeout); reject(e); });
    const api = {
      command(cmd, timeoutMs = 6000) {
        return new Promise((res, rej) => {
          if (!authed) return rej(new Error("not authed"));
          const id = send(TYPE_COMMAND, cmd);
          const to = setTimeout(() => { pending.delete(id); rej(new Error("command timeout: " + cmd)); }, timeoutMs);
          pending.set(id, (payload) => { clearTimeout(to); res(payload); });
        });
      },
      close() { try { sock.destroy(); } catch {} },
      get authed() { return authed; },
    };
    send(TYPE_AUTH, password);
  });
}

// the world's live state, read through the console — positions, names, dimension, time.
// Data commands parse the entity NBT the server itself reports.
export async function worldState(conn) {
  const out = { players: [], time: null };
  const list = await conn.command("list");
  const m = list.match(/There are (\d+) of a max of \d+ players online:?\s*(.*)/i) || list.match(/(\d+) players online/);
  out.playerCount = m ? Number(m[1]) : 0;
  out.names = m && m[2] ? m[2].split(/,\s*/).filter(Boolean) : [];
  const time = await conn.command("time query daytime");
  const tm = time.match(/(\d+)/);
  out.time = tm ? Number(tm[1]) : null;
  for (const name of out.names) {
    try {
      const posRaw = await conn.command("data get entity " + name + " Pos");
      const pv = posRaw.match(/\[(-?[\d.]+)d?,\s*(-?[\d.]+)d?,\s*(-?[\d.]+)d?\]/);
      if (pv) out.players.push({ name, x: +pv[1], y: +pv[2], z: +pv[3] });
    } catch { /* a player that vanishes mid-query is honest reality */ }
  }
  return out;
}
