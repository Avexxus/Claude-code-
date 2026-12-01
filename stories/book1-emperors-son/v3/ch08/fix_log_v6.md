# ch08 fix_log_v6 (trim and reader notes, 2026-12-01)

🌊 Story-local. Source: Patrick's binding decisions (Ondry stays; trim to about 6,000; Kell named once), the reader notes in `DIGEST.md` (Weakest 1–4), and the open points in `fix_log_v5.md`. Frame: `audit_decisions.md`, `cards.md`. Backup of the v5 text: `CH08_STORY_ONLY_v5.md`.

## Patrick's decisions

| # | Decision | Status | What changed |
|---|---|---|---|
| D1 | Ondry is the one who stays | KEPT | Scene 7 unchanged in outcome. He stays on the warm side of the seam; the count keeps him. |
| D2 | Trim to about 6,000 by machine count (cut about 1,800) | TAKEN, estimate only | Hand count of v6 is about 6,000. The v5 file was about 7,800. `wordcheck.py` was not run (no shell in this session). Run it before the report goes to Patrick. |
| D3 | Kell is the tall boy's name, named once | KEPT | Named once in scene 1 ("The tall boy, Kell, had come after them"). Everywhere else, "the tall boy" or "the boy." |

## Cuts (where the 1,800 words came from)

- **Pillar and corridor loop.** Cut from about 9 paragraphs to about 5. Gone: the joint-talk repeats ("not since the cranes" kept once), Eli's sling talk trimmed to one line, the arm-and-sling repeat, Seffa's "Eleven" repeat, the "Walk again" repeat (already gone in v5), the dust-watching repeats. Kept: "Nine. Ten," the pillar, "Eleven," "back at ten," Seffa's run, "It takes back what it sees," Doc's "You'll read yourself," "Look at the floor," and the protected line "He had not known how much of his walking was looking."
- **Relay and ladder.** The ninth paragraph lost its second sentence. The chain paragraph is one paragraph. Teo's "Teo was on the third rung" line and the "iron said nothing about him" line are gone.
- **Count-house.** The wall-of-names paragraph is about a third shorter. The pencil argument is trimmed by one exchange. "Seffa could carry this whole Cut on her hip" is cut.
- **Cell.** "Eli tried to count them and lost the number" cut (the tapping is enough). "He's been down here years, Teo..." cut. "She seemed to know the names" cut.
- **Counter.** "Taller in the cell than the cell's door would have let it be" kept once. "Eli felt ... the way it had..." trimmed. The doubled "the one who crossed first" line kept once.
- **Seam.** "It had been a good reach. He had given it the whole of himself..." cut. The "The seam took what the count had finished with" line cut.
- **Exit.** "The light over the heaps was too big, Eli thought... told himself he could not" cut. The tall boy's earlier farewell ("had been left at the yard gate once already, with his hand up") cut; the cards already say ch07 was the farewell.

## Reader notes (DIGEST Weakest)

1. **The rules are still hard to hold (read, count, blank).** TAKEN. The lintel scene now defines all three once, right after the lintel's own words: "The band is what's still to be read. A name's read only when the count has gone all the way over it and taken it through. A notch with nothing cut in it is a blank. It never gets taken through. The count stops at a blank." Ch08 scene 1 no longer uses the word "count" before the lintel; it says "kept the names." The seam line ties to this: "A name's read only when it's taken through. His never was. He's the blank." The gate and grille rules are unchanged in wording from v5 (fix 3 of v5).
2. **Repetition and length.** TAKEN. See the cut list above. "No one answered" is down to one ("Teo did not turn round"). "Did not look round/back/up" are each used once or twice in the chapter. "Nobody" appears about five times as a plain word.
3. **Convenience (the reversals arrive on cue).** PARTLY TAKEN. The gate no longer opens because Eli chooses to stop holding it. On the fourth push his hand comes open by itself and the reach goes in with nothing steering it. The gate still opens on his reach, so the lock still does what he wanted. See the ledger, point 5. Patrick may want the gate to cost more.
4. **Eli's voice ("She's got him sorted", "I'll open it. You'll see").** KEPT, with a rebuttal in `reviews/rebuttals.md` (R-v6-1).
5. **Eli close POV throughout (R-021).** KEPT. The draft is Eli's eyes from the first line to the last. Scenes 2, 4, 5, 6 and 7 are not in the cards' POV (Teo, Seffa, Ysvet). The card's POV notes are superseded by R-021.

## Protected lines (kept verbatim)

- "Only a joint, he thought. You would hardly miss a joint. He was ashamed of thinking it, and was not ashamed for long."
- "He had not known how much of his walking was looking."
- "The cold stayed on the left. The warm stayed on the right. Neither of them moved over."
- "Seven were in. Six come out. One stays."
- The ending "and it did not."

Patrick has no lines in ch08 (see `polish_log.md`, line 9). These five are Claude's protected lines from v5, kept as they were.

## Rule fixes made while cutting

- The seam line is one speech, not two: "A name's read only when it's taken through," said the woman. "His never was. He's the blank." The second "He never gave it" is gone.
- The lock's fourth push is an accident, not a release the reader sees coming.
- The landing's "Eli said she was the best of them at tying things up" is kept as the one explained reaction in that scene; it sets up Seffa's later tying, nothing more.

## Open points

- The word count is an estimate. Run `python3 scripts/wordcheck.py stories/book1-emperors-son/v3/ch08/CH08_STORY_ONLY.md` before calling it done.
- Card deviations are listed in `draft_v6.md`'s LEDGER (POV, grille rule, where the price is said, the gate's fourth push).
- Git commit and push were not done from this session (no shell). See the report.
