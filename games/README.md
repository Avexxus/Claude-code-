# The Game Pipeline
> ⏸ **DRAFT, ON HOLD (2026-12-01).** Patrick asked to agree on what we are building before anything else is built. Don't use this pipeline until he answers the scoping questions (type of game, purpose, platform, the shape of game 1, how often he plays builds).

🌊 Claude design, 2026-12-01. Built on Patrick's direction (BANK 12-01): a series of games in chronological order, starting in the medieval era with ordinary people, not Jon and Derrek. Each sequel moves forward in time, and the series doubles as a continuity test for the world.

## What the solo AI game builders found (the research this is built on)
1. **Lock the scope before any code.** "Scope lock beats model choice for first ship." Write a **vertical-slice contract** first: one main verb, one obstacle, one reward, one fail state, and an explicit **out-of-scope list**.
2. **Rectangles first, art last.** Build the loop with colored boxes and play it until it's fun. Change one variable at a time. Art and sound come only after the loop works.
3. **Most of the time goes into planning and playing,** not generating code. Start new features in fresh sessions, and keep one long session for bugs.
4. **Build the tools that build the game.** The biggest multiplier was asking Claude to build editors and debug views, not only game code.
5. **Give the AI eyes on the running game.** Context mismatch, where the AI guesses at a game it can't see, was the worst pain point. Here, Playwright plays the real build and screenshots it.
6. **Persistent project context.** A short `CLAUDE.md` per game, with the engine version pinned so the API doesn't drift between sessions.
7. **Keep design separate from engine code.** Design and data are engine-agnostic, and the engine just reads them. For us, that means the codex becomes data files.
8. **Don't over-build the studio.** The 49-agent templates are "fatiguing" and heavy for small games, and our own story engine hit rate limits with 24 agents. This pipeline uses **5 new agents** plus `canon-checker`.
9. **Humans gate on play, not on documents.** Patrick plays the build on his phone and reacts. He doesn't read design docs.

Sources: [Claude Code Game Studios architecture analysis](https://martianlee.github.io/posts/2026-04-18-claude-code-game-studios-architecture) · [Sorceress indie-stack guide](https://sorceress.games/blog/guide-ai-for-game-development-indie-stack) (vendor post: its method is used, its tools aren't) · [Void Balls solo-dev workflow](https://www.loopedin.games/blog/how-i-built-void-balls-using-ai/) · [Dual-model honest log](https://gamineai.com/blog/i-built-a-game-with-chatgpt-and-claude-heres-what-happened-2026) · [Vibejam winner write-up](https://leocoout.medium.com/how-i-made-25k-in-15-days-with-a-game-built-entirely-by-claude-code-94b3b817f0ce) (summary only; the page blocked fetching) · [GD-KS spec-driven agent framework](https://sol.sbc.org.br/index.php/sbgames/article/download/45422/45183/)

## Who does what
- **Patrick: shape and play.** What the game is about and how the world should feel. Who the people are. Then he plays each build and says what's fun, what's boring and what feels wrong.
- **Claude: everything else.** Design, numbers, data, code, tests, art sourcing.

## The engine
**Phaser 3.80.1 (pinned), plain HTML and JavaScript, runs in a browser.** Patrick plays from a link on his phone, and Claude can build, test and publish it alone. It's top-down, tile-based and RPG-Maker-like. Touch controls are required.

## The stages (full detail in `.claude/skills/game/SKILL.md`)
| # | Stage | Patrick's part |
|---|---|---|
| 1 | **Pitch**: era, place, who you play, the feel | ✅ GATE 1: shapes it |
| 2 | **Slice contract** + design + world data | none |
| 3 | **Greybox**: rectangles, playable | ✅ GATE 2: plays it on his phone |
| 4 | **Grow**: one feature per loop, playtested | optional plays |
| 5 | **Dress**: art, sound, writing pass | ✅ GATE 3: plays the dressed slice |
| 6 | **Era audit**: what this game says about how the world got to the next era | answers the gap questions it finds |

## The agents
| Agent | Job |
|---|---|
| `game-designer` | Pitch options, the slice contract, the one-page design, the numbers |
| `lore-to-data` | Turns codex and BANK canon into game data files, each tagged CANON or LOCAL |
| `game-builder` | Writes the Phaser code and the dev tools (debug overlay, data checks) |
| `playtester` | Plays the real build headless with Playwright: crashes, softlocks, screenshots, the contract checklist |
| `era-auditor` | The continuity test: does this era's world lead to what canon says comes later? Sends gaps to `world/GAP_QUEUE.md` |
| `canon-checker` (existing) | Vets the data files and any story beats against canon |

## Layout
```
games/
  README.md              this file
  CLAUDE.md              rules for any agent working in games/
  _templates/            pitch, slice contract, design, data schema
  <NN-slug>/             one folder per game, numbered in era order (01-…, 02-…)
    CLAUDE.md            this game's context (engine pin, slice, rules)
    00_pitch.md          GATE 1
    01_slice_contract.md
    02_design.md         one page
    data/                world as data (JSON): people, places, abilities, items, dialogue, quests
    build/               index.html + src/ (the game itself)
    tests/               playtest reports + screenshots
    04_era_audit.md
    LOCAL.md             every invented name and thing, local to this game
scripts/game_smoke.js    the headless playtest harness
```

## The series
Game 01 is set in the medieval era (the late Darkest Age, Book 3's era): dragons rule, humans are spreading, the Tower city is the dragons' capital. Its people are ordinary. Each later game jumps forward and must inherit the earlier games' data. A gap the jump can't explain is a world gap, and it goes to Patrick.
