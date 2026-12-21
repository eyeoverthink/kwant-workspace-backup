// apex-mcp.mjs — the studio's MCP surface: real work through the protocol.
// The avatar-integration pillar: one agent interface, all the work. Any MCP client
// (Claude Desktop, the Orbit lab, a future converger) drives the studio's real
// operations — planning, generation, the living world, the documentary crew,
// the cast bible — through the same loopback API the surfaces use. Nothing here
// simulates: every tool is a thin honest bridge to a real route, and failures
// come back as honest protocol errors, never as theater.
//
// Zero-dependency by house law. newline-delimited JSON-RPC 2.0 over stdio,
// protocol version 2025-03-26 — the same shape the Orbit verify harness exercises.
//
// usage: node apex-mcp.mjs   (the studio server must be running on 5179)

const STUDIO = process.env.APEX_STUDIO ?? "http://127.0.0.1:5179";

// ——— the tool catalog: names, honest descriptions, input schemas ———
const TOOLS = [
  {
    name: "render_voice_cypher",
    description: "Render a talking avatar with sound to the local Apex Library. Supply exactly one of text for system speech, prompt for local Ollama dialogue or media for an existing Library WAV. Returns the MP4 URL, timings and cypher. Requires the optional Fraymus renderer.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string", maxLength: 650 },
        prompt: { type: "string", maxLength: 500 },
        profile: { type: "string", maxLength: 400 },
        media: { type: "string", pattern: "^art-[a-z0-9]+$" },
        voice: { type: "string", maxLength: 120 },
        preset: { enum: ["mira","pi","nova","sol","art","studio","original"] },
        view: { enum: ["face","body","room","flipbook"] },
        action: { enum: ["Talk","Welcome","Smile","Walk","Dance","Wink","Sad","Surprise","Idle"] },
      },
      oneOf: [{ required: ["text"] }, { required: ["prompt"] }, { required: ["media"] }],
    },
    run: async (a) => {
      const module = await import("./fraymus/perform.mjs").catch(() => {
        throw Error("Install the optional renderer with npm ci --prefix fraymus and npx playwright install chromium from fraymus.");
      });
      return module.renderVoice(a, STUDIO);
    },
  },
  {
    name: "studio_status",
    description: "The studio's measured capabilities — which providers are reachable right now (ollama, comfyui, minecraft), not what is promised.",
    inputSchema: { type: "object", properties: {} },
    run: () => api("GET", "/api/capabilities"),
  },
  {
    name: "cast_list",
    description: "List the character bible — locked identities with their career files and canon. The avatar's cast-mates.",
    inputSchema: { type: "object", properties: {} },
    run: () => api("GET", "/api/cast"),
  },
  {
    name: "cast_canon",
    description: "Write a defining truth about a cast member — canon the planner can never contradict. args: tag (character), fact (the truth).",
    inputSchema: {
      type: "object",
      properties: { tag: { type: "string" }, fact: { type: "string" } },
      required: ["tag", "fact"],
    },
    run: (a) => api("POST", "/api/cast/canon", { tag: a.tag, fact: a.fact }),
  },
  {
    name: "interpret",
    description: "Parse a natural-language studio command into registry operations — deterministic first, small-model fallback. Returns the parsed ops. args: text.",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string" } },
      required: ["text"],
    },
    run: (a) => api("POST", "/api/agency/command", { text: a.text }, 120000),
  },
  {
    name: "generate_image",
    description: "Generate a real image through ComfyUI with the cast bible compiled in — minutes honestly, the GPU is a 1660 Ti. args: prompt, optional steps (10-30), optional seed.",
    inputSchema: {
      type: "object",
      properties: { prompt: { type: "string" }, steps: { type: "number" }, seed: { type: "number" } },
      required: ["prompt"],
    },
    run: (a) => api("POST", "/api/generate/image", { prompt: a.prompt, steps: a.steps, seed: a.seed }, 480000),
  },
  {
    name: "production_plan",
    description: "Plan a production as scenes — the neural planner reads canon, career history and critic verdicts. args: topic.",
    inputSchema: {
      type: "object",
      properties: { topic: { type: "string" } },
      required: ["topic"],
    },
    run: (a) => api("POST", "/api/production/plan", { topic: a.topic }, 240000),
  },
  {
    name: "world_state",
    description: "The living world's truth right now — citizens present, positions, the minecraft clock. Measured, live.",
    inputSchema: { type: "object", properties: {} },
    run: () => api("GET", "/api/world/state"),
  },
  {
    name: "documentary_recap",
    description: "Write the episode recap of a capture — witness passes over real frames, narration of only what was seen. Slow honestly. args: artifact (video artifact id).",
    inputSchema: {
      type: "object",
      properties: { artifact: { type: "string" } },
      required: ["artifact"],
    },
    run: (a) => api("POST", "/api/documentary/recap", { artifact: a.artifact }, 480000),
  },
  {
    name: "season_recap",
    description: "Narrate the arc of the day from the episodes themselves — cheap, no new vision passes, sources cited.",
    inputSchema: { type: "object", properties: {} },
    run: () => api("POST", "/api/documentary/season", {}, 240000),
  },
  {
    name: "library_list",
    description: "Every artifact the studio has made — provenance-labeled, newest first. args: optional kind filter.",
    inputSchema: {
      type: "object",
      properties: { kind: { type: "string" } },
    },
    run: async (a) => {
      const items = await api("GET", "/api/media");
      const filtered = a.kind ? items.filter((i) => i.kind === a.kind) : items;
      // bounded honest listing — full metas would flood the context
      return filtered.slice(0, 30).map((i) => ({ id: i.id, kind: i.kind, title: i.title ?? undefined, at: i.at, bytes: i.bytes, prompt: i.prompt ? String(i.prompt).slice(0, 90) : undefined }));
    },
  },
  {
    name: "critique_video",
    description: "The pre-export review — vision passes over frames, verdict ship/fix/reshoot. Very slow honestly (tens of seconds per frame). args: artifact, optional frames (2-4).",
    inputSchema: {
      type: "object",
      properties: { artifact: { type: "string" }, frames: { type: "number" } },
      required: ["artifact"],
    },
    run: (a) => api("POST", "/api/critique", { artifact: a.artifact, frames: a.frames }, 480000),
  },
];

async function api(method, path, body, timeoutMs = 30000) {
  const r = await fetch(STUDIO + path, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await r.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text.slice(0, 500) }; }
  if (!r.ok) throw new Error(data.error ?? ("studio answered " + r.status));
  if (data?.error) throw new Error(data.error);
  return data;
}

// ——— the protocol machinery: newline JSON-RPC 2.0 over stdio ———
const PROTOCOL_VERSION = "2025-03-26";
let buffered = "";

process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buffered += chunk;
  let nl;
  while ((nl = buffered.indexOf("\n")) !== -1) {
    const line = buffered.slice(0, nl).trim();
    buffered = buffered.slice(nl + 1);
    if (line) handleLine(line);
  }
});

function send(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

async function handleLine(line) {
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  if (!msg || msg.jsonrpc !== "2.0") return;
  // notifications carry no id and expect no answer
  if (msg.id === undefined || msg.id === null) return;
  try {
    const result = await dispatch(msg.method, msg.params ?? {});
    send({ jsonrpc: "2.0", id: msg.id, result });
  } catch (e) {
    send({ jsonrpc: "2.0", id: msg.id, error: { code: -32000, message: String(e.message ?? e).slice(0, 300) } });
  }
}

async function dispatch(method, params) {
  if (method === "initialize") {
    return {
      protocolVersion: PROTOCOL_VERSION,
      capabilities: { tools: {} },
      serverInfo: { name: "apex-studio", version: "1.0.0" },
    };
  }
  if (method === "tools/list") {
    return { tools: TOOLS.map(({ run, ...spec }) => spec) };
  }
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params.name);
    if (!tool) throw new Error("no such tool: " + params.name);
    try {
      const out = await tool.run(params.arguments ?? {});
      return { content: [{ type: "text", text: JSON.stringify(out) }] };
    } catch (e) {
      return { content: [{ type: "text", text: String(e.message ?? e) }], isError: true };
    }
  }
  if (method === "ping") return {};
  throw new Error("unsupported method: " + method);
}

// honest stderr heartbeat — stdout is protocol-only
process.stderr.write("apex-mcp ready — bridging " + STUDIO + " — " + TOOLS.length + " tools\n");
