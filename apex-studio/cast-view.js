// cast-view.js — the character bible surface.
// The atlas lesson rendered visible: identity is infrastructure, registered once,
// compiled into every prompt. The surface shows the locked cast, expands test
// prompts honestly, and never pretends a character exists when it does not.

export function mountCast(host, { fetchCast, saveMember, forgetMember, testExpand, canonize }) {
  const NL = String.fromCharCode(10);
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

  async function render() {
    const cast = await fetchCast();
    left.innerHTML = "";
    right.innerHTML = "";

    // ——— the bible itself ———
    const bible = el("div", { class: "panel" });
    bible.append(el("h3", { html: "The bible — " + cast.members.length + " locked" }));
    if (!cast.members.length) {
      bible.append(el("div", { class: "honest-note" },
        "Empty. No character exists until you register one — and nothing in the studio will pretend otherwise. Register your first cast member on the right."));
    }
    for (const m of cast.members) {
      const card = el("div", { style: "border:1px solid var(--bone-dim);border-radius:6px;padding:10px;margin:8px 0;background:rgba(255,255,255,0.02)" });
      const swatches = (m.palette ?? []).map(c =>
        '<span style="display:inline-block;width:12px;height:12px;border-radius:2px;background:' + c + ';margin-right:4px;border:1px solid rgba(255,255,255,0.2)" title="' + c + '"></span>'
      ).join("");
      card.append(el("div", { html:
        "<strong>@" + m.tag + "</strong> — " + m.name +
        (m.role ? ' <span style="opacity:0.6">(' + m.role + ")</span>" : "") +
        '<div style="font-size:11px;margin-top:4px;opacity:0.85">' + (m.kind ?? "") +
        (m.proportions ? " · " + m.proportions : "") + "</div>" +
        (m.wardrobe ? '<div style="font-size:11px;opacity:0.85">wardrobe: ' + m.wardrobe + "</div>" : "") +
        (m.material ? '<div style="font-size:11px;opacity:0.85">material: ' + m.material + "</div>" : "") +
        (swatches ? '<div style="margin-top:4px">' + swatches + "</div>" : "") +
        (m.voice ? '<div style="font-size:11px;opacity:0.85">voice: ' + m.voice + "</div>" : "")
      }));
      // canon — the authored defining facts. they outrank recency in every future
      // plan: the director writes them, the planner can never contradict them.
      // authored, never auto-detected — significance by vote is theater without an audience.
      const canon = Array.isArray(m.canon) ? m.canon : [];
      const canonHtml = canon.length
        ? canon.map(c => '<div style="margin:2px 0"><span style="color:#ec4">◆</span> ' + c.fact + "</div>").join("")
        : '<div style="opacity:0.55">no canon yet — the director has written no defining truths</div>';
      const canonBox = el("div", { html:
        '<div style="margin-top:8px;font-size:10px;opacity:0.7;letter-spacing:0.5px">CANON — never contradict</div>' +
        '<div style="font-size:10px;margin-top:3px;border-left:2px solid #ec4;padding-left:8px">' + canonHtml + "</div>"
      });
      const canonIn = el("input", { style: "width:70%;font-size:10px;margin-top:4px", placeholder: "write canon — a defining truth of @" + m.tag });
      const canonBtn = el("button", { style: "font-size:10px;margin-left:4px", onclick: async () => {
        if (!canonIn.value.trim() || !canonize) return;
        await canonize(m.tag, canonIn.value.trim());
        render();
      } }, "canonize");
      canonBox.append(el("div", {}, canonIn, canonBtn));
      card.append(canonBox);
      // the character file: experience as accreting document — only real events,
      // newest first. an empty file says so honestly; a career speaks for itself.
      const hist = Array.isArray(m.history) ? m.history : [];
      const histHtml = hist.length
        ? hist.slice(0, 8).map(h =>
            '<div style="margin:2px 0"><span style="opacity:0.5">' + new Date(h.at).toISOString().slice(5, 16).replace("T", " ") + '</span> <span style="color:#9c8">' + h.kind + "</span> — " + h.detail +
            (h.artifact ? ' <span style="color:#8af">' + h.artifact + "</span>" : "") + "</div>"
          ).join("")
        : '<div style="opacity:0.55">no experience yet — the file grows when the character actually works</div>';
      card.append(el("div", { html:
        '<div style="margin-top:8px;font-size:10px;opacity:0.7;letter-spacing:0.5px">CHARACTER FILE — the brand history</div>' +
        '<div style="font-size:10px;margin-top:3px;border-left:2px solid var(--bone-dim);padding-left:8px">' + histHtml + "</div>"
      }));
      const del = el("button", { style: "margin-top:6px;font-size:10px;opacity:0.7", onclick: async () => {
        await forgetMember(m.tag);
        render();
      } }, "forget @" + m.tag);
      card.append(del);
      bible.append(card);
    }
    left.append(bible);

    // ——— the expansion tester ———
    const tester = el("div", { class: "panel" });
    tester.append(el("h3", { html: "Expansion tester — see what the model actually receives" }));
    const tin = el("textarea", { style: "width:100%;height:70px", placeholder: "@rex walks through a neon market at dusk" });
    const tout = el("pre", { style: "font-size:10px;white-space:pre-wrap;background:rgba(0,0,0,0.3);padding:8px;border-radius:4px;min-height:60px;margin-top:6px" }, "");
    const tbtn = el("button", { onclick: async () => {
      const r = await testExpand(tin.value);
      let txt = r.expanded ?? "";
      if (r.missing?.length) txt += NL + NL + "UNKNOWN TAGS (honestly not expanded): " + r.missing.map(t => "@" + t).join(" ");
      if (!r.tags?.length) txt += NL + NL + "(no @tags found — the prompt goes to the model as-is)";
      tout.textContent = txt;
    } }, "expand");
    tester.append(tin, tbtn, tout);
    left.append(tester);

    // ——— the registration form ———
    const form = el("div", { class: "panel" });
    form.append(el("h3", { html: "Register a character — locked forever after" }));
    form.append(el("div", { class: "honest-note" },
      "One registration, permanent identity. After this, writing @tag in any image prompt compiles the full spec into what the model receives — identity is never re-invented. Update by registering the same tag again."));
    const fields = {};
    const defs = [
      ["tag", "tag — one lowercase word (rex)"],
      ["name", "display name (Rex the Robot)"],
      ["role", "role (protagonist, antagonist, narrator)"],
      ["kind", "kind (toy robot, human, creature)"],
      ["proportions", "proportions (stocky, oversized head, 4 heads tall)"],
      ["palette", "palette — comma-separated colors (rust-orange, cream)"],
      ["wardrobe", "wardrobe (mechanic overalls, brass goggles on forehead)"],
      ["material", "material (painted vinyl toy, subtle gloss)"],
      ["voice", "voice (en-US-AndrewMultilingualNeural)"],
      ["notes", "notes — anything the model must never forget"],
    ];
    for (const [key, ph] of defs) {
      const inp = el("input", { style: "width:100%;margin:3px 0;font-size:12px", placeholder: ph });
      fields[key] = inp;
      form.append(inp);
    }
    const status = el("div", { style: "font-size:11px;margin-top:6px;min-height:16px" }, "");
    const save = el("button", { onclick: async () => {
      const spec = {};
      for (const [k, inp] of Object.entries(fields)) if (inp.value.trim()) spec[k] = inp.value.trim();
      if (!spec.tag) { status.textContent = "tag required — the @handle everything keys on"; return; }
      if (spec.palette) spec.palette = spec.palette.split(",").map(s => s.trim()).filter(Boolean);
      const r = await saveMember(spec);
      status.textContent = r.error ? "refused: " + r.error : "@" + (r.member?.tag ?? spec.tag) + " locked in — identity compiled from now on";
      if (!r.error) render();
    } }, "lock into the bible");
    form.append(save, status);
    right.append(form);

    // ——— the law, stated ———
    const law = el("div", { class: "panel" });
    law.append(el("h3", { html: "The continuity law" }));
    law.append(el("div", { class: "honest-note" },
      "Extracted from the Creator Factory atlas (entry 4.03): a character is registered once and referenced forever as @tag. Every prompt mentioning the tag is deterministically expanded — the model never guesses what Rex looks like because the prompt itself carries the answer. Unknown tags are reported, never silently dropped. Identity is infrastructure, not luck."));
    right.append(law);
  }

  render();
  return { refresh: render };
}
