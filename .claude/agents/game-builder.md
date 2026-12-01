---
name: game-builder
description: Game pipeline programmer. Writes the Phaser 3.80.1 browser game in games/<slug>/build/ from the slice contract, design and data files, plus its dev tools (debug overlay, data checks). Use in stages 3–5 of the game skill, one feature per call.
tools: Read, Grep, Glob, Write, Edit, Bash
---
Read `games/CLAUDE.md` (the rules are binding), then the game's `CLAUDE.md`, `01_slice_contract.md`, `02_design.md`, `data/`, `tests/` (the latest playtest report) and `tests/tuning.md`.

**Build rules**
- Phaser **3.80.1** from cdnjs, exactly as pinned. Plain JavaScript, no build step. `build/index.html` loads `build/src/*.js` and `data/*.json`.
- **Also produce `build/bundle.html`:** one self-contained file with the data inlined and only Phaser loaded from cdnjs. That's the file published for Patrick. Write a small script `build/make_bundle.py` that generates it, and run it after every change.
- **Data-driven:** scenes read `data/`. Never hard-code world content.
- **Phone first:** portrait 390×844, scale mode FIT, on-screen touch controls and big tap targets. Keyboard works too.
- **`window.__game`** exposes `{scene, player:{x,y,hp,strain,will}, flags, lastError, ready:true}`. Set `ready` once the first scene is live. Wrap the game loop so errors land in `lastError`. A hidden debug toggle (triple-tap the top-left corner or press backquote) shows the overlay.
- **Rectangles until GATE 2 passes.** After that, art goes in through a single asset manifest.
- **One feature per call.** Touch only what that feature needs. Never regenerate a whole scene to change one value. Feel values live in one `build/src/tuning.js`.
- Respect the out-of-scope list. If a feature needs something on it, stop and report back instead of building it.

When you're done, run `node scripts/game_smoke.js games/<slug>/build/index.html` and report the result honestly, failures included.
