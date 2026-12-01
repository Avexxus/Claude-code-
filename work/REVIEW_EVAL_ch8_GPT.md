# How well the GPT review of ch8 helped (Claude's evaluation, 2026-12-01)

## What worked (keep these in the prompt)
- **Summary in three lines, then a verdict with a reason.** Patrick could act on it without reading the rest.
- **Quotes with line numbers.** Nearly every point could be checked against the page. Keep "quote exactly" and add "give the line number".
- **It separated a rule that is shown badly from a rule that contradicts itself.** Its first point was "a possible rule-presentation break, rather than proof… contradicts itself". That distinction is exactly what we need.
- **It checked for process contamination**, found the ledger was plainly fictional, and said so. Keep that check.
- **It named what was good, specifically.** The boy's finger, "Only a joint, he thought", and "Seven were in. Six come out. One stays." were each tied to a reason.
- **Decisions with a recommendation.** "Trust the reader more" on Eli's self-deception is a usable call.
- **It flagged its own uncertainty** ("I couldn't reconstruct the mechanism", "possible"). Useful when weighing it.
- **Length is judged against a number** (about 6,350 words), not as a vibe.

## What was lacking
1. **It missed the real fix.** The counter's trigger is Eli reading the lintel aloud (line 69, "Eli read them aloud, which was what he did"). The reviewer said "I never see a reading occur" but didn't connect Eli's habit to it. The page made the reader do that work, so the trigger was not clear. Fixed in ch8 now (line 145).
2. **It judged the chapter as if it had no earlier chapters, with no say in that.** Some confusions (the codex, the groove's history, Jon's status) are context, not failures of this chapter. The prompt needs to say which context the reader has.
3. **It re-litigated settled decisions.** The old man as the blank, the price, Eli's softness, Ondry staying. These were chosen on purpose. Without a "settled" list, GPT spends space on them.
4. **Sentence-opener counts were inflated by dialogue.** It admitted this, but the prompt should say which sentences to count.
5. **No confidence level per point.** Every item reads equally sure.
6. **No rubric score**, although the taste rubric exists. Adding a short score makes two chapters comparable.
7. **Quotes were not checked against the file.** The tics table cites "no one answered" as 0, which may be right for this version, but the reviewer didn't say it had searched. The prompt should ask it to say what it searched.
8. **It missed the one decision Patrick actually owns about the rule** (whether the counter's trigger should be visible) and instead proposed three generic decisions. Ask for decisions that only the author can make.
9. **It did not check the protected lines** (the author's own lines must not be edited). Add a list.

## Changes made to the prompt
- Added a **settled decisions** list (do not flag).
- Added a **context mode** line: say whether you had earlier chapters.
- Added **"What you had to guess"**: a list of anything you needed that was not on the page. This is the best signal.
- Counting rule: count narration sentences only; dialogue tags excluded.
- Each point gets **high / medium / low** confidence.
- Optional **rubric score** (10 questions, 1 to 5 each).
- Ask GPT to **say what it searched** for the tic counts, and give **line numbers**.
- Protected lines list.
- Decisions: only things the author alone can decide, max three.
