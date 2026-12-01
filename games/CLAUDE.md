# Rules for game work (all agents in games/)
The root `CLAUDE.md` still applies: only Patrick makes canon, inventions are LOCAL, names are race-flavored and logged, and no real-world racial or ethnic analogies.

1. **Engine is pinned:** Phaser **3.80.1** from `https://cdnjs.cloudflare.com/ajax/libs/phaser/3.80.1/phaser.min.js`. Never upgrade mid-game.
2. **Data-driven.** World content lives in `data/*.json`, never hard-coded in scenes. Code reads data. Every data entry carries `"src"` (a canon cite like `"10 dwarves"` or `"R093"`, or `"LOCAL"`).
3. **The slice contract is law.** Anything on its out-of-scope list doesn't get built. To add something, update the contract first, and only between gates.
4. **Rectangles first.** No art or sound until GATE 2 is passed and the loop is fun.
5. **One change per loop.** Change one feel variable at a time (speeds, costs, damage), and log it in `tests/tuning.md`.
6. **Phone first.** Every build works with touch: an on-screen stick or tap-to-move, and big buttons. It fits a portrait phone screen. Test at 390×844.
7. **Debug overlay.** Every build exposes `window.__game` (scene, player position, flags, last error) and has a hidden debug toggle. The playtester relies on it.
8. **Numbers are scaffolding, not canon.** HP, damage and Remnant numbers exist only in the game. Never write them back into the codex.
9. **Magic follows the Kernel.** Read `world/KERNEL.md` §2 and §6 (tripwires). No mana pools, no recharging, and Remnant is never spent. No character classes: people have a repertoire and a specialty. The mechanic is in `_templates/data_schema.md`. Name abilities by feel, never by force.
10. **No Jon, no Derrek on screen** in the early games (BANK 12-01). They can exist as rumor and distant power only.
11. **Commit and push** after every stage, to the session's branch.
