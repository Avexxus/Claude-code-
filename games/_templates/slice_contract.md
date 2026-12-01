# Slice contract: <game>
The law for this build (games/CLAUDE.md rule 3). Change it only between gates.

## The slice
- **Verb:** the one action
- **Obstacle:** what pushes back
- **Reward:** what the player gets for doing it well
- **Fail state:** how you lose, and how fast you're back (restart under 3 seconds)
- **The fantasy it proves:** one line

## Out of scope (don't build)
- e.g. inventory beyond N slots, crafting, party members, save files, multiple maps, voice, cutscenes

## Done checklist (the playtester checks every row)
| Row | Pass when |
|---|---|
| Move | touch and keys both move the player on a 390×844 screen |
| Verb | the verb works and gives feedback |
| Obstacle | the obstacle can beat you |
| Reward | the reward appears and is shown |
| Fail + restart | you can lose, and you're back in under 3 seconds |
| End | the slice can be finished, with an end screen |
| No errors | zero console errors across a scripted run |
| Reopen | a fresh load runs with no setup |
