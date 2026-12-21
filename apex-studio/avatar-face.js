// avatar-face.js — the embodied presence surface: one face, driven by operational truth.
// The soul-stack contract (FRAYMUS-Works/avatar/expressions.mjs) rendered in this
// studio's medium: expressions bind to OPERATION, never to performance. When the
// parallel soul-driver is live the face follows its state file; otherwise the
// studio derives expression from its own measured work — a request in flight is
// thinking, a fresh artifact is earned satisfaction, the critic measuring is
// verifying. Nothing here acts: the face is a meter, not a puppet.
//
// Rendering is parametric line-work in the studio palette — the nano-pet homage:
// a small honest geometric companion whose continuity comes from what it measures.

const EXPR_TARGETS = {
  idle:       { eyeOpen: 1.0, eyeNarrow: 0.0, browLift: 0.0, browTilt: 0.0, mouthCurve: 0.06, mouthOpen: 0.0, gazeX: 0.0, gazeY: 0.0, lean: 0.0, nodAmp: 0.0, sway: 1.0, speak: 0.0, asym: 0.0 },
  observing:  { eyeOpen: 0.78, eyeNarrow: 0.5, browLift: -0.2, browTilt: 0.0, mouthCurve: 0.0, mouthOpen: 0.0, gazeX: 0.25, gazeY: 0.1, lean: 0.5, nodAmp: 0.0, sway: 0.4, speak: 0.0, asym: 0.0 },
  thinking:   { eyeOpen: 0.85, eyeNarrow: 0.0, browLift: 0.25, browTilt: 0.0, mouthCurve: -0.02, mouthOpen: 0.0, gazeX: 0.15, gazeY: -1.0, lean: -0.3, nodAmp: 0.0, sway: 0.7, speak: 0.0, asym: 0.0 },
  verifying:  { eyeOpen: 0.68, eyeNarrow: 0.6, browLift: -0.1, browTilt: 0.0, mouthCurve: 0.02, mouthOpen: 0.0, gazeX: 0.0, gazeY: 0.2, lean: 0.6, nodAmp: 1.0, sway: 0.2, speak: 0.0, asym: 0.0 },
  satisfied:  { eyeOpen: 0.8, eyeNarrow: 0.2, browLift: 0.1, browTilt: 0.0, mouthCurve: 0.4, mouthOpen: 0.0, gazeX: 0.0, gazeY: 0.05, lean: -0.4, nodAmp: 0.0, sway: 0.6, speak: 0.0, asym: 0.0 },
  concerned:  { eyeOpen: 0.95, eyeNarrow: 0.0, browLift: 0.45, browTilt: 1.0, mouthCurve: -0.2, mouthOpen: 0.0, gazeX: 0.0, gazeY: 0.0, lean: 0.1, nodAmp: 0.0, sway: 0.0, speak: 0.0, asym: 0.0 },
  announcing: { eyeOpen: 1.0, eyeNarrow: 0.0, browLift: 0.15, browTilt: 0.0, mouthCurve: 0.1, mouthOpen: 0.4, gazeX: 0.0, gazeY: 0.0, lean: 0.3, nodAmp: 0.0, sway: 0.0, speak: 1.0, asym: 0.0 },
  corrected:  { eyeOpen: 0.9, eyeNarrow: 0.0, browLift: 0.2, browTilt: 0.0, mouthCurve: 0.12, mouthOpen: 0.0, gazeX: -0.3, gazeY: 0.0, lean: -0.2, nodAmp: 0.0, sway: 0.8, speak: 0.0, asym: 1.0 },
};

// breath rates mirror the soul schema — the medium differs, the truth is shared
const BREATH_RATES = { idle: 0.4, observing: 0.3, thinking: 0.5, verifying: 0.45, satisfied: 0.35, concerned: 0.55, announcing: 0.5, corrected: 0.6 };

export function mountAvatarFace() {
  const canvas = document.getElementById("avatar-face");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const exprEl = document.getElementById("avatar-expr");
  const srcEl = document.getElementById("avatar-src");

  const cur = { ...EXPR_TARGETS.idle };
  let target = { ...EXPR_TARGETS.idle };
  let exprName = "idle";
  let breathRate = BREATH_RATES.idle;
  let blinkAt = performance.now() + 2200;
  let blinkUntil = 0;
  let breathPhase = Math.random() * Math.PI * 2;
  let lastPoll = 0;
  let lastState = null;

  async function poll() {
    try {
      const r = await fetch("/api/avatar/state");
      if (!r.ok) return;
      const state = await r.json();
      lastState = state;
      const name = EXPR_TARGETS[state.expression] ? state.expression : "idle";
      if (name !== exprName) {
        exprName = name;
        target = { ...EXPR_TARGETS[name] };
        breathRate = BREATH_RATES[name] ?? 0.4;
      }
      if (exprEl) exprEl.textContent = state.expression ?? "idle";
      if (srcEl) srcEl.textContent = state.source === "soul-driver" ? "soul" : "studio";
    } catch { /* the face degrades to idle honestly — absence is not theater */ }
  }

  function draw(now) {
    const dt = Math.min(0.05, (now - (draw.last ?? now)) / 1000);
    draw.last = now;

    // eased convergence — expressions shift like attention, not like cuts
    const ease = 1 - Math.exp(-dt * 4.2);
    for (const k of Object.keys(target)) cur[k] += (target[k] - cur[k]) * ease;

    // breath — the continuous sign of operational life
    breathPhase += dt * breathRate * Math.PI * 2 * 0.55;
    const breath = Math.sin(breathPhase) * 0.5 + 0.5;

    // blink — reflexive, state-independent
    if (now > blinkAt) { blinkUntil = now + 130; blinkAt = now + 2400 + Math.random() * 3200; }
    const blinking = now < blinkUntil;
    const lidMul = blinking ? 0.06 : 1;

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2 + 6);

    // posture: lean forward/back, sway, nod — the body beneath the face
    const sway = Math.sin(now / 1400) * 1.1 * cur.sway;
    const nod = cur.nodAmp ? Math.sin(now / 900) * 2.2 * cur.nodAmp : 0;
    ctx.translate(sway + cur.lean * 4, breath * 1.6 + nod + cur.lean * -3);
    const sc = 1 + cur.lean * 0.04;
    ctx.scale(sc, sc * (1 + breath * 0.015));

    const bone = "rgba(232,228,216,0.92)";
    const gold = "rgba(201,162,39,0.9)";
    const dim = "rgba(168,164,152,0.5)";

    // head — the honest geometric companion shape
    ctx.strokeStyle = bone;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const hw = 34, hh = 40;
    ctx.moveTo(-hw, -hh * 0.35);
    ctx.bezierCurveTo(-hw, -hh, hw, -hh, hw, -hh * 0.35);
    ctx.bezierCurveTo(hw, hh * 0.55, hw * 0.45, hh * 0.82, 0, hh * 0.82);
    ctx.bezierCurveTo(-hw * 0.45, hh * 0.82, -hw, hh * 0.55, -hw, -hh * 0.35);
    ctx.stroke();

    // the eye that overthinks — a small gold mark at the crown, the house sigil
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -hh - 2, 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -hh - 2, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = gold;
    ctx.fill();

    // gaze — pupils drift with operational state
    const gx = cur.gazeX * 5, gy = cur.gazeY * 4;
    const eyeY = -8, eyeDX = 13;
    const openH = (7.5 * cur.eyeOpen + 1) * lidMul;
    const narrow = cur.eyeNarrow * 2.2;

    for (const side of [-1, 1]) {
      const ex = side * eyeDX;
      // lid line — narrowed when observing/verifying
      ctx.strokeStyle = bone;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(ex + gx * 0.4, eyeY + gy * 0.4, 7 - narrow * 0.4, openH, 0, 0, Math.PI * 2);
      ctx.stroke();
      // pupil — the direction of attention
      if (!blinking) {
        ctx.beginPath();
        ctx.arc(ex + gx, eyeY + gy, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = bone;
        ctx.fill();
      }
    }

    // brows — the honest tell: lift, tilt, asymmetry
    ctx.strokeStyle = bone;
    ctx.lineWidth = 1.7;
    for (const side of [-1, 1]) {
      const bx = side * eyeDX;
      const lift = cur.browLift * 4 + (cur.asym && side === 1 ? 3.5 : 0);
      const tilt = cur.browTilt * side * -2.5;
      ctx.beginPath();
      ctx.moveTo(bx - 6, eyeY - 9 - lift + tilt);
      ctx.lineTo(bx + 6, eyeY - 9.5 - lift - tilt);
      ctx.stroke();
    }

    // mouth — curve is the earned state, opening is speech
    const my = 16;
    const speakOsc = cur.speak ? Math.abs(Math.sin(now / 130)) * 5 : 0;
    const open = cur.mouthOpen * 4 + speakOsc;
    ctx.strokeStyle = bone;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const w = 10, c = cur.mouthCurve * 10;
    const asymShift = cur.asym * 3;
    ctx.moveTo(-w + asymShift, my - c * 0.3);
    ctx.quadraticCurveTo(asymShift * 0.5, my + c, w, my - c * 0.3 - cur.asym * 2);
    ctx.stroke();
    if (open > 0.8) {
      ctx.beginPath();
      ctx.ellipse(asymShift * 0.4, my + 2 + open * 0.4, 4.5, open * 0.5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = dim;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.restore();
    requestAnimationFrame(draw);
  }

  poll();
  setInterval(poll, 2500);
  requestAnimationFrame(draw);
  return { get state() { return lastState; } };
}
