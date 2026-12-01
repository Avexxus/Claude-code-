---
name: game
description: The game pipeline. Builds a small browser RPG (Phaser, phone-playable) set in Patrick's world, one era per game in chronological order, through pitch (gate 1) → slice contract + data → greybox (gate 2, Patrick plays it) → grow loops → dress (gate 3) → era audit. Use when Patrick asks for a game, a demo, a build, a playtest, or "the next game".
---

# The game pipeline
Read `games/README.md` (why it's built this way) and `games/CLAUDE.md` (the rules) first. Each game lives in `games/<NN-slug>/`, numbered in era order. Commit and push after every stage. Keep Patrick's messages phone-short and start them with ◆.

## Stage 1: Pitch (GATE 1)
- Read `world/KERNEL.md`, `world/atlas/races/*`, `decisions/BANK.md`, and every earlier game's `04_era_audit.md` and `data/`.
- `game-designer` writes 3 short pitches using `games/_templates/pitch.md`: era and place, who you play (ordinary, never Jon or Derrek), the main verb, the feel, a 20-minute arc.
- Send Patrick the three pitches, a few lines each. He shapes one (in his own words, not a menu pick). Write the result to `00_pitch.md`.

## Stage 2: Contract, design and data (no gate)
1. `game-designer` → `01_slice_contract.md` (template: one verb, one obstacle, one reward, one fail state, the out-of-scope list, and the done checklist) and `02_design.md` (one page: loop, controls, systems, numbers).
2. `lore-to-data` → `data/*.json` from canon, following `games/_templates/data_schema.md`. Every entry gets `src`. New names go in `LOCAL.md`.
3. `canon-checker` vets `data/` and `00_pitch.md`. Fix everything it raises before moving on.
4. Write the game's own `CLAUDE.md`: the engine pin, the contract summary, its data files.

## Stage 3: Greybox (GATE 2)
1. `game-builder` builds `build/` with rectangles only, the debug overlay and touch controls. The contract's verb, obstacle, reward and fail state must all work.
2. `playtester` runs `node scripts/game_smoke.js games/<slug>/build/index.html` plus its own scripted run. It reports crashes, softlocks, console errors and the checklist, with screenshots at 390×844.
3. Fix and rerun until the report is clean.
4. Publish the build as an Artifact (one self-contained HTML file; Phaser from cdnjs). Send Patrick the link with "play it, tell me what's fun, what's boring, what feels wrong." Bank what he says.

## Stage 4: Grow loops
For each feature Patrick asked for, or that the contract's done list still needs:
- One feature per loop, and only if it's in scope. Update the contract first if Patrick widened it.
- game-builder → playtester → fix. Log feel changes in `tests/tuning.md`.
- Republish to the same Artifact. Send Patrick a link only when there's something worth playing.

## Stage 5: Dress (GATE 3)
- Art: a free, licensed tile and sprite pack (log the license in `build/CREDITS.md`) or generated art, applied through data, not code rewrites. Sound comes last.
- Words: dialogue and item text get a pass from `dialogue-editor` and `originality-check`. Game text is story prose, so the story engine's voice rules apply.
- playtester → republish → Patrick plays.

## Stage 6: Era audit
- `era-auditor` writes `04_era_audit.md`: what this game shows about the world in its era, what must be true for the next era to follow, and the gaps.
- World-level gaps → `world/GAP_QUEUE.md` as short questions with Claude's lean. LOCAL inventions worth keeping → offered to Patrick for promotion.
- The next game's pitch must read this audit.

## Speed
Default to a demo: one map, about 20 minutes, one contract. Only scale up when Patrick asks.
