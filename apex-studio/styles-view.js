// styles-view.js — the style bible surface. The viral-shorts method made visible:
// a reference gets reverse-engineered ONCE into written traits, locked by name,
// and every generation + plan must obey it. Style is traits, never names —
// the same law as the cast: the model is never asked to guess.

export function mountStyles(host, { fetchStyles, reverse, setActive, forget }) {
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const kid of kids) n.append(kid);
    return n;
  };

  const wrap = el("div", { style: "display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start" });
  host.append(wrap);
  const left = el("div");
  const right = el("div");
  wrap.append(left, right);

  const TRAIT_ORDER = ["medium", "palette", "lighting", "composition", "camera", "texture", "mood"];

  async function render() {
    const reg = await fetchStyles();
    left.innerHTML = "";
    right.innerHTML = "";

    const bible = el("div", { class: "panel" });
    const names = Object.keys(reg.styles ?? {});
    bible.append(el("h3", { html: "The style bible — " + names.length + " template" + (names.length === 1 ? "" : "s") }));
    if (!names.length) {
      bible.append(el("div", { class: "honest-note" },
        "Empty. No look is locked — generations freestyle until you reverse-engineer a reference. Describe one on the right, or drop an image of it."));
    }
    for (const name of names) {
      const t = reg.styles[name];
      const isActive = reg.active === name;
      const card = el("div", { style: "border:1px solid " + (isActive ? "var(--gold)" : "var(--bone-dim)") + ";border-radius:6px;padding:10px;margin:8px 0;background:rgba(255,255,255,0.02)" });
      const traitRows = TRAIT_ORDER.filter(k => t.traits[k]).map(k =>
        '<div style="font-size:11px;opacity:0.9"><span style="opacity:0.55;display:inline-block;min-width:74px">' + k + "</span>" + t.traits[k] + "</div>"
      ).join("");
      card.append(el("div", { html:
        "<strong>@" + t.name + "</strong>" + (isActive ? ' <span style="color:var(--gold);font-size:11px">— LOCKED, obeyed everywhere</span>' : "") +
        '<div style="margin-top:5px">' + traitRows + "</div>" +
        (t.negative ? '<div style="font-size:11px;opacity:0.85;margin-top:3px">never: ' + t.negative + "</div>" : "") +
        '<div style="font-size:10px;opacity:0.5;margin-top:5px">' + (t.source ?? "") + "</div>"
      }));
      const row = el("div", { style: "display:flex;gap:6px;margin-top:7px" });
      if (!isActive) {
        row.append(el("button", { style: "font-size:10px", onclick: async () => { await setActive(t.name); render(); } }, "lock this style"));
      } else {
        row.append(el("button", { style: "font-size:10px", onclick: async () => { await setActive(""); render(); } }, "release the lock"));
      }
      row.append(el("button", { style: "font-size:10px;opacity:0.7", onclick: async () => { await forget(t.name); render(); } }, "forget"));
      card.append(row);
      bible.append(card);
    }
    left.append(bible);

    // ——— reverse-engineering, two honest paths ———
    const rev = el("div", { class: "panel" });
    rev.append(el("h3", { html: "Reverse-engineer a reference" }));
    rev.append(el("div", { class: "honest-note" },
      "The method from the shorts pipeline: study the reference once, write its traits down, obey them forever. Two honest paths — describe it in words (gemma3 structures them), or give it the image itself (llava looks at it first). Names never survive the process: say a franchise and you get its traits."));

    const nameIn = el("input", { placeholder: "template name — e.g. pastel-morning", style: "width:100%;margin:8px 0;padding:8px;background:rgba(0,0,0,0.3);border:1px solid var(--bone-dim);border-radius:4px;color:inherit" });
    const descIn = el("textarea", { placeholder: "describe the reference in words — its medium, palette, lighting, composition, camera language, texture, mood…", rows: 5, style: "width:100%;margin-bottom:8px;padding:8px;background:rgba(0,0,0,0.3);border:1px solid var(--bone-dim);border-radius:4px;color:inherit;resize:vertical" });
    const status = el("div", { style: "font-size:11px;opacity:0.8;margin-top:6px;white-space:pre-wrap" });
    const descBtn = el("button", { onclick: async () => {
      const name = nameIn.value.trim().toLowerCase();
      const description = descIn.value.trim();
      if (!name) { status.textContent = "name it first — lowercase, hyphens"; return; }
      if (!description) { status.textContent = "describe the reference — the traits cannot come from nothing"; return; }
      status.textContent = "structuring traits — gemma3 thinks in real seconds on this GPU…";
      const out = await reverse({ name, description });
      status.textContent = out.error ? "honestly refused: " + out.error : "@" + name + " written — " + Object.keys(out.template?.traits ?? {}).length + " traits. " + (out.template?.negative ? "never: " + out.template.negative : "");
      if (!out.error) render();
    } }, "reverse from the description");

    // the vision path — llava looks at the reference itself
    const fileIn = el("input", { type: "file", accept: "image/*", style: "margin:10px 0 6px;font-size:11px" });
    const imgBtn = el("button", { onclick: async () => {
      const name = nameIn.value.trim().toLowerCase();
      const f = fileIn.files?.[0];
      if (!name) { status.textContent = "name it first — lowercase, hyphens"; return; }
      if (!f) { status.textContent = "choose the reference image first"; return; }
      status.textContent = "llava is looking at the reference — vision on this GPU takes honest tens of seconds…";
      const dataUrl = await new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(f); });
      const out = await reverse({ name, image: dataUrl });
      status.textContent = out.error ? "honestly refused: " + out.error : "@" + name + " written from the image itself — " + Object.keys(out.template?.traits ?? {}).length + " traits.";
      if (!out.error) render();
    } }, "reverse from the image — llava sees it");

    rev.append(nameIn, descIn, descBtn, el("div", { style: "font-size:10px;opacity:0.55;margin-top:10px" }, "— or the deeper path —"), fileIn, imgBtn, status);
    right.append(rev);

    // what the lock means, honestly
    const law = el("div", { class: "panel", style: "margin-top:12px" });
    law.append(el("h3", { html: "What locking means" }));
    law.append(el("div", { class: "honest-note", html:
      "A locked style compiles into every image prompt as a visible <em>[STYLE — locked, do not deviate]</em> block — you can read exactly what the model was told. The neural planner receives the same block and must write scenes the style can actually render. Nothing hidden, nothing implied." }));
    right.append(law);
  }

  render();
  return { refresh: render };
}
