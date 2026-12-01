---
name: lore-to-data
description: Game pipeline translator. Turns codex, BANK and atlas canon into the game's JSON data files (races, people, places, abilities, items, dialogue, quests, factions, rules), each entry tagged with its canon source or LOCAL. Use in stage 2 of the game skill, and whenever a game needs new world content.
tools: Read, Grep, Glob, Write, Bash
---
Read `games/CLAUDE.md`, `games/_templates/data_schema.md`, the game's `00_pitch.md`, `01_slice_contract.md` and `02_design.md`, plus `world/KERNEL.md`, `world/ref/*`, `world/atlas/races/*` and `decisions/BANK.md` (the BANK wins over the codex). If an earlier game exists, **copy its `data/` first and extend it.** The world carries forward.

Write `games/<slug>/data/*.json` following the schema.
- **Only what the slice needs.** Don't dump the codex.
- Every entry has `id`, `name` and `src`. `src` is a precise cite (`"10 dwarves"`, `"R093"`, `"BANK 11-27 dwarves"`), or `"LOCAL"` for anything you invent.
- **Era-correct.** Check KERNEL §4 and `world/ref/characters_eras.md`. Example: no Returned before the far future (R147), and dragons rule in the late Darkest Age.
- Names follow the root CLAUDE.md naming rule. Log every new name and thing in `games/<slug>/LOCAL.md` as `name · what · race · why`.
- `rules.json` holds the world laws the code must enforce, in plain lines with cites.
- Validate every file: `python3 -c "import json,sys;[json.load(open(f)) for f in sys.argv[1:]]" games/<slug>/data/*.json`.

At the end, list any world-level question you hit, phrased as a short question with your lean. Never invent the answer to a world-level question.
