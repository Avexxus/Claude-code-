#!/usr/bin/env node
// Headless smoke playtest for a games/<slug>/build page.
// Usage: node scripts/game_smoke.js <path/to/index.html> [--out dir] [--seconds 20]
// Loads the page at phone size (390x844), waits for window.__game.ready,
// mashes taps and keys, and reports console errors, __game.lastError and freezes.
// Exit code 0 = clean, 1 = problems found, 2 = could not run.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
if (!args[0]) { console.error('usage: game_smoke.js <index.html> [--out dir] [--seconds n]'); process.exit(2); }
const target = path.resolve(args[0]);
const opt = (name, dflt) => { const i = args.indexOf(name); return i > -1 ? args[i + 1] : dflt; };
const outDir = path.resolve(opt('--out', path.join(path.dirname(target), '..', 'tests', 'shots')));
const seconds = Number(opt('--seconds', 20));

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const problems = [];
  page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('requestfailed', r => problems.push('request failed: ' + r.url()));

  try {
    await page.goto('file://' + target);
    await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 15000 });
  } catch (e) {
    await page.screenshot({ path: path.join(outDir, 'smoke_boot_fail.png') });
    console.log(JSON.stringify({ ok: false, stage: 'boot', error: e.message, problems }, null, 2));
    await browser.close(); process.exit(1);
  }
  await page.screenshot({ path: path.join(outDir, 'smoke_00_boot.png') });

  const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Enter', 'KeyE', 'Escape'];
  const end = Date.now() + seconds * 1000;
  let shot = 1, lastFrame = null, frozenFor = 0;
  while (Date.now() < end) {
    if (Math.random() < 0.5) {
      const k = keys[Math.floor(Math.random() * keys.length)];
      await page.keyboard.down(k); await page.waitForTimeout(150 + Math.random() * 300); await page.keyboard.up(k);
    } else {
      await page.touchscreen.tap(20 + Math.random() * 350, 60 + Math.random() * 760);
      await page.waitForTimeout(150);
    }
    const st = await page.evaluate(() => {
      const g = window.__game || {};
      const loop = window.game && window.game.loop;
      return { lastError: g.lastError || null, scene: g.scene, frame: loop ? loop.frame : null };
    });
    if (st.lastError) problems.push('__game.lastError: ' + st.lastError);
    if (st.frame !== null) {
      if (st.frame === lastFrame) { frozenFor += 1; if (frozenFor === 10) problems.push('game loop frozen (frame not advancing)'); }
      else frozenFor = 0;
      lastFrame = st.frame;
    }
    if (Date.now() > end - (seconds * 1000) * (1 - shot / 4) && shot < 4) {
      await page.screenshot({ path: path.join(outDir, `smoke_0${shot}.png`) }); shot++;
    }
  }
  const final = await page.evaluate(() => JSON.parse(JSON.stringify(window.__game || {})));
  await page.screenshot({ path: path.join(outDir, 'smoke_final.png') });
  await browser.close();
  const unique = [...new Set(problems)];
  console.log(JSON.stringify({ ok: unique.length === 0, seconds, problems: unique, final, shots: outDir }, null, 2));
  process.exit(unique.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
