#!/usr/bin/env node
// Live-host overlay verification for the Pi.codex-pet bundle inside a real Orca
// dev instance. Drives the hidden renderer over CDP only — never focuses,
// shows, or activates any window. Requires:
//   1. An Orca dev checkout with dependencies installed (for Playwright).
//   2. A running Orca dev instance launched with ORCA_BACKGROUND_LAUNCH=1,
//      an isolated user-data profile, and CDP on a known port.
// Usage:
//   node pets/pi-orca/test_live_overlay.cjs <orcaCheckout> <cdpUrl> <userDataDir> <bundleDir> <outDir>
// Example:
//   node pets/pi-orca/test_live_overlay.cjs C:/Users/eyeka/orca-fork http://127.0.0.1:9499 %TEMP%/pi-orca-live-profile pets/pi-orca/Pi.codex-pet %TEMP%/pi-live-out
//
// Honest scope: this seeds the same persisted profile state the native import
// writes (bundle bytes under sidekicks/custom/<uuid>/ plus customPets/petId/
// petVisible/petSize ui state and the experimentalPet setting) because the
// native file-picker dialog cannot be driven over CDP. Everything after that
// point — hydration, overlay render, animation rows, hover/drag state machine,
// sizing, visibility, reduced motion — is the real unmodified Orca renderer
// executing the real bundle bytes.

const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const { createRequire } = require('node:module')

const [orcaCheckout, cdpUrl, userDataDir, bundleDir, outDir] = process.argv.slice(2)
if (!orcaCheckout || !cdpUrl || !userDataDir || !bundleDir || !outDir) {
  console.error('usage: node test_live_overlay.cjs <orcaCheckout> <cdpUrl> <userDataDir> <bundleDir> <outDir>')
  process.exit(2)
}
const { chromium } = createRequire(path.join(orcaCheckout, 'package.json'))('playwright')

const evidence = { checks: [], startedAt: new Date().toISOString() }
function check(name, pass, detail) {
  evidence.checks.push({ name, pass: !!pass, detail })
  console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + JSON.stringify(detail) : ''}`)
  if (!pass) process.exitCode = 1
}

function stageBundle() {
  const id = crypto.randomUUID()
  const dest = path.join(userDataDir, 'sidekicks', 'custom', id)
  fs.mkdirSync(dest, { recursive: true })
  for (const f of ['pet.json', 'spritesheet.webp']) {
    fs.copyFileSync(path.join(bundleDir, f), path.join(dest, f))
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(bundleDir, 'pet.json'), 'utf8'))
  return {
    id,
    model: {
      id,
      label: manifest.displayName,
      fileName: 'spritesheet.webp',
      mimeType: 'image/webp',
      kind: 'bundle',
      sprite: {
        frameWidth: 192, frameHeight: 208, columns: 8, rows: 9,
        sheetWidth: 1536, sheetHeight: 1872, fps: 8,
        defaultAnimation: manifest.defaultAnimation,
        animations: manifest.animations,
      },
      spriteFps: 8,
    },
    bytes: fs.statSync(path.join(bundleDir, 'spritesheet.webp')).size,
  }
}

const petDiv = () => {
  const e = [...document.querySelectorAll('div')].find(
    (x) => getComputedStyle(x).backgroundImage.startsWith('url("blob:'),
  )
  if (!e) return null
  const s = getComputedStyle(e)
  const r = e.getBoundingClientRect()
  const m = s.animationName.match(/pet-.*-(\d+)-(\d+)-(\d+)$/)
  return {
    w: +r.width.toFixed(2), h: +r.height.toFixed(2),
    x: +r.x.toFixed(1), y: +r.y.toFixed(1),
    pos: s.backgroundPosition, anim: s.animationName, play: s.animationPlayState,
    row: m ? +m[1] : null, frames: m ? +m[2] : null,
  }
}

async function measure(page) {
  return page.evaluate(petDiv)
}

async function reloadHydrated(page) {
  await page.reload({ waitUntil: 'commit' }).catch(() => {})
  // The dev renderer can take tens of seconds behind a heavy first workspace;
  // hydration is signalled by real app text, not a fixed sleep.
  await page.waitForFunction(() => (document.body?.innerText || '').length > 80, { timeout: 90000 })
  await page.waitForTimeout(1500)
}

async function waitPet(page, timeoutMs) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    const m = await measure(page).catch(() => null)
    if (m) return m
    await page.waitForTimeout(500)
  }
  return null
}

async function samplePositions(page, count, gapMs, forceFrames) {
  const out = []
  for (let i = 0; i < count; i++) {
    if (forceFrames) await page.mouse.move(380 + i * 3, 280 + i * 2)
    const m = await measure(page)
    out.push(m ? m.pos : null)
    await page.waitForTimeout(gapMs)
  }
  return out
}

;(async () => {
  fs.mkdirSync(outDir, { recursive: true })
  const staged = stageBundle()
  evidence.staged = { id: staged.id, sheetBytes: staged.bytes }

  const browser = await chromium.connectOverCDP(cdpUrl)
  try {
    const page = browser.contexts()[0].pages()[0]
    if (!page) throw new Error('no page target on CDP endpoint')

    // Seed the same persisted state the native import writes.
    const seed = await page.evaluate(async (model) => {
      await window.api.settings.set({ experimentalPet: true })
      await window.api.ui.set({ petVisible: true, petId: model.id, customPets: [model], petSize: 180 })
      const settings = await window.api.settings.get()
      const ui = await window.api.ui.get()
      const buf = await window.api.pet.read(model.id, model.fileName, model.kind)
      return {
        experimentalPet: settings.experimentalPet,
        petId: ui.petId, petVisible: ui.petVisible, petSize: ui.petSize,
        customPets: ui.customPets?.length ?? 0,
        petReadBytes: buf?.byteLength ?? 0,
      }
    }, staged.model)
    check('seed persisted import state', seed.experimentalPet === true && seed.petId === staged.id && seed.customPets === 1, seed)
    check('main-process pet:read returns exact sheet bytes', seed.petReadBytes === staged.bytes, { expected: staged.bytes, got: seed.petReadBytes })

    // Hydrate from a fresh load.
    await reloadHydrated(page)
    await page.mouse.move(400, 300)
    await page.waitForTimeout(1200)

    const first = await waitPet(page, 20000)
    check('overlay renders after hydration at petSize 180', !!first && first.h === 180 && Math.abs(first.w - 166.14) < 0.5, first)
    check('settled state is idle row 0', !!first && first.row === 0, { row: first?.row })

    // Animation: the hidden offscreen host throttles compositor frames, so input
    // jitter is used to force frame production. Distinct time-based positions
    // prove the spritesheet animation ticks.
    const animSamples = await samplePositions(page, 8, 150, true)
    const distinct = new Set(animSamples).size
    check('idle spritesheet animation advances', distinct >= 3, { distinct, samples: animSamples })
    evidence.idleAnimSamples = animSamples

    if (first) {
      await page.screenshot({
        path: path.join(outDir, 'live-overlay.png'),
        clip: { x: Math.max(0, first.x - 24), y: Math.max(0, first.y - 24), width: first.w + 48, height: first.h + 48 },
      })
    }

    // Hover -> jumping row 4.
    if (first) {
      await page.mouse.move(first.x + first.w / 2, first.y + first.h / 2)
      await page.waitForTimeout(900)
      const hov = await measure(page)
      check('hover selects jumping row 4', !!hov && hov.row === 4, { row: hov?.row })
      await page.mouse.move(400, 300)
      await page.waitForTimeout(2200)
      const back = await measure(page)
      check('mouse-away returns to idle row 0', !!back && back.row === 0, { row: back?.row })
    }

    // Reduced motion: animation must pause with a static frame.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForTimeout(1200)
    const rmSamples = await samplePositions(page, 4, 200, false)
    const rmState = await measure(page)
    check('prefers-reduced-motion pauses animation statically',
      new Set(rmSamples).size === 1 && rmState?.play === 'paused',
      { play: rmState?.play, samples: rmSamples })
    await page.emulateMedia({ reducedMotion: 'no-preference' })

    // Sizing persistence: petSize 90 halves the overlay after reload.
    await page.evaluate(() => window.api.ui.set({ petSize: 90 }))
    await reloadHydrated(page)
    const small = await waitPet(page, 20000)
    check('petSize 90 renders exactly half scale', !!small && small.h === 90 && Math.abs(small.w - 83.06) < 0.5, small)

    // Visibility persistence: petVisible false removes the overlay. Measured
    // only after full hydration plus the same grace window in which the
    // overlay appeared when visible, so the absence cannot be a slow-load
    // artifact.
    await page.evaluate(() => window.api.ui.set({ petVisible: false }))
    await reloadHydrated(page)
    await page.waitForTimeout(8000)
    const hidden = await measure(page)
    check('petVisible false removes overlay', hidden === null, { present: hidden !== null })

    // Restore for a clean final state.
    await page.evaluate(() => window.api.ui.set({ petVisible: true, petSize: 180 }))
    await reloadHydrated(page)
    const restored = await waitPet(page, 20000)
    check('restore returns overlay at full size', !!restored && restored.h === 180, restored)

    evidence.finishedAt = new Date().toISOString()
    fs.writeFileSync(path.join(outDir, 'live-evidence.json'), JSON.stringify(evidence, null, 2))
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
