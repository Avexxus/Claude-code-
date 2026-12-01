# Game data schema
Codex → game language. Every file is JSON in `games/<slug>/data/`. Every entry has `id`, `name` and `src` (a canon cite, or `"LOCAL"`). Later games copy and extend earlier games' files, so the world carries forward.

| File | Holds | Key fields |
|---|---|---|
| `races.json` | the races present in this era | `body`, `remnant` (low/mid/high/peak), `skill`, `lifespan`, `ladder` (rungs), `attitudes` {race: one line}, `look` (for art) |
| `people.json` | named NPCs and the player | `race`, `rung`, `wants`, `fears`, `voice` (one line), `knows` [facts], `stats` |
| `places.json` | maps and areas | `era`, `mood`, `who_holds`, `tiles` hint, `exits`, `dangers` |
| `abilities.json` | magic and skills | `feel` (how it feels, per Kernel), `strain_cost`, `remnant_needed`, `burnout_risk`, `who_can` |
| `items.json` | things | `value` {currency: n}, `made_by`, `use` |
| `dialogue.json` | talk trees | `speaker`, `lines` [{text, choices: [{text, next, sets_flag}]}] |
| `quests.json` | goals | `giver`, `steps`, `flags`, `reward` |
| `factions.json` | powers in play | `goal`, `reach`, `attitude_to_player` |
| `rules.json` | world rules the code enforces | e.g. "soul theft is invisible to bystanders" (07 pre-write check), "dragons tire in long fights" (07) |

**The magic mechanic (from KERNEL §2):**
- **Remnant** is a fixed cap on how big an effect you can make. It's innate and never spent. Training doesn't raise it; devices and amplifiers can push past it.
- **Will** is conviction. It scales the strength and reliability of what you do. Fear, doubt and soul pressure from a great being shake it, and resolve restores it. It's a morale stat, not a tank.
- **Skill** is training. It cuts the strain each ability costs and widens your repertoire. No classes: a repertoire plus a specialty.
- **Strain** is the tiring resource: body stamina. Every working costs strain, and rest recovers it. This is why dragons hit hard in bursts and tire in long fights (07).
- **Burnout:** working past your Remnant cap (an amplifier, a chip, desperation) is possible, but each push risks lasting damage to the body for the run. "Dont use more than you can control." (R075)
- 🚫 No mana pool, no recharging Remnant, Remnant never "used up" (R112, R131).
