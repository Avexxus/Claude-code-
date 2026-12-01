# How this saga is made: the process, the decisions and why (for Patrick, and for GPT to read)
🌊 Claude's account, 2026-12-01. Written so a reader who has not been in the chats can follow how the book was built, what changed, and why.

## 1. The shape of the project
- **Patrick** builds the world (the codex, the magic, the people, the tangents). His rulings are canon.
- **Claude** writes the stories inside that world, using a set of agents: planners, writers, checkers, editors, and outside-style readers.
- **Canon** lives in `codex_v5/`. The **bank** (`decisions/BANK.md`) holds Patrick's words, dated, until a pass turns them into rulings in `decisions/RULINGS.md`. Precedence: Patrick's words in the chat > RULINGS > the codex markers > older text. Archive text is not canon.
- **Story-local** invention (names, rooms, objects, minor people) stays in its story until Patrick promotes it. Every invented name is tagged LOCAL.

## 2. What the engine does for one chapter
1. **Brief.** A short file saying where, when, POV, tone, the ending's shape, the trajectory that must not break, and the length. Patrick gives trust for a chapter, or approves the brief.
2. **Cast and scene cards.** The cast-builder writes dossiers (want, wound, lie, price). The scene-carder writes cards: goal, conflict, disaster or choice, POV, stress, value shift, seeds planted and paid.
3. **Plan audit.** Checks the plan against canon, the state of the book, power ("why doesn't X just…"), cooperation, the seed cap, coincidence, and the physical cost of magic.
4. **Draft.** A story-writer agent drafts the full chapter from the cards, the state files and the voice notes.
5. **Checks, in parallel.** A sense-checker (does it make sense), a payoff-keeper (seeds, rules, the cap), a continuity-keeper (quotes both lines of any clash), and a forecaster (tension). The forecaster has to read in chunks, stopping at each scene break; a run that reads whole files is contaminated and has to be repeated.
6. **Fix pass.** The writer takes the serious flags and writes a log of every flag it took or rejected, with reasons.
7. **Polish.** A dialogue pass, a word-count script for tics and repeats, a line-editor pass, and a guard that reverts any change to events, canon or Patrick's protected lines.
8. **Outside reads.** A cold reader (a stranger, with no world knowledge, given only the story-only file) and a five-persona reader panel. Both are smoke tests, not verdicts.
9. **Digest.** A one-page note for Patrick: the status, the strongest and weakest parts, Claude's verdict, and two or three decisions with Claude's pick.

## 3. Rules the agents follow
- **Story-only copies.** Anything sent to an outside reader has no notes, ledgers or headers in it. A reader given the working draft sees the ledger, and that has happened (ch7).
- **No model names or session notes in repo artifacts.**
- **Point of view.** Eli is close POV throughout the book (R-021). A chapter that moves to another POV has to say why, and in Books 1 to 3 so far none has.
- **Magic.** Shown through the rung and the body cost, never named as an element and never with energy maths. The design lives in `world/MAGIC_DESIGN_V1.md`: the foundation skills (Sense, Touch, Read, Design, Steady, Feel, Anchor, Name), the matter ladder (Hold, Rearrange, Shatter, Change form), and the expression dials. Each rung needs the one below it to control; skipping gives wildfire. Command (soul magic) is still open.
- **Jon** is never interpreted by the narrator. He is relay-only in ch7 and ch8: he speaks on the rows' horn relay and does not return in person. Time is his given power, but it never appears on the page (time-stop was removed in the demo).
- **Dark elves** are "dark elves" or by name on the page, never "drow" (canon).
- **No deaths on the page** unless Patrick has approved one. Ondry (ch8) stays alive behind the door.
- **Profanity** in dialogue only. Narration stays clean.
- **The seed cap**: about 5 new Book 1 seeds and 3 future-book seeds per chapter.
- **Tics.** Caps are set in the word-watch: "didn't" 25, "nothing" and "nobody" 12 each, "then" 20, "the way" 8, and no sentence opening more than six times from one word.

## 4. Key decisions, and why
- **The time power is not a fighting tool.** Patrick corrected a time-stop in the Jon-vs-Derrek demo. Canon says time is Jon's given power and that jumps are never shown, so a fight uses only regular magic.
- **The magic ladder is an expression ladder, not separate powers.** Patrick's correction: Hold is the floor, Rearrange is Hold with a second demand, Shatter and Change form follow. Skill decays with disuse; Remnant does not (canon).
- **Eli's softness is the point.** Gemini's "bored" reading of him was declined; Patrick's calibration stands: loving, absent-minded, narrating his own plans, the softness is the point. The reader panel is told to treat it as design.
- **Ch7's three decisions** (Patrick): keep "the thing in him" vague; the moth scene must hurt someone; grow the chapter toward 6k. The moth's cost was made to fall on the moth's death and the body (dust on the palm, a stiff hand), after a draft in which the reach locked another person's hand; Patrick cut that.
- **Ch8's three decisions** (Claude's picks, applied because Patrick said "trust your judgement"): Ondry is the one who stays (the price); Kell (the tall boy) keeps his name; the chapter is trimmed toward 6k. Whether Patrick agrees with these is still open.
- **Ch8's point of view** is Eli's close view throughout (R-021), after two drafts broke it. Ysvet's grief is seen through Eli, who misreads it.

## 5. What went wrong, and what changed because of it
- **The forecaster read whole files at once** (ch7 and ch8), so its predictions weren't blind. The fix: stop at each scene break, or the result is discarded.
- **Agents cannot commit.** Several subagents had no shell. Claude commits after every stage.
- **Outside reads were run on the wrong file once**, showing the ledger. The fix: the story-only copy is produced before any outside read.
- **Repetition creeps back.** "Nobody answered", "did not", "then", "palm flat". Every chapter now gets the word-watch and a second pass on the same phrases.
- **Chapters run short or long.** Ch7 came in around 5,200 words against a 6,500 target; ch8 ran to 7,800 before trimming to about 6,350. The writers' own estimates were too high; the script count is the one to trust.
- **Rules that need to be clear to a stranger** (the count's read, blank and gift in ch8) got lost until the readers flagged them. Rule: define a rule once, concretely, at its first use.
- **Plans contradicted the state** at least once a chapter (the sock, the coat, the tall boy's arm). Rule: the plan is checked against the state files before drafting.

## 6. The files, and where to find things
- `world/KERNEL.md` (the hard rules), `world/ref/` (the reference tier), `world/GAP_QUEUE.md` (open questions, with Patrick's leans from his chats), `world/MAGIC_DESIGN_V1.md`.
- `foundry/PATRICK_TASTE.md` (Patrick's loves and corrections, the scoring rubric), `foundry/PATRICK_VOICE.md`, `foundry/DECLINED.md` (notes already settled), `foundry/IDEA_POOL.md`, `foundry/DIRECTION.md`.
- `stories/book1-emperors-son/v3/` (the book): `story_state.md` (the continuity state through the last locked chapter), `chapter_summaries.md`, `voice_notes.md`, `ledger_seeds.md`, `ledger_rules.md`, and one folder per chapter.
- Chapter folders hold: brief, cast, cards, plan audit, drafts, review files, fix logs, the story-only copy (`FINAL.md`), and `DIGEST.md`.
- `work/ENGINE_V3.md` and `work/ENGINE_V4_SPEC.md`: the engine design. `work/RESEARCH_AI_FICTION_SYSTEMS.md`: the research on how AI fiction systems are built.

## 7. Status at the time of writing
- **Locked:** chapters 1 to 6 (about 46,000 words).
- **Ready for Patrick's read:** chapter 7 (story-only copy in `ch07/FINAL.md`, draft_v5, not approved) and chapter 8 (`ch08/FINAL.md`, about 6,350 words, not approved).
- **Parked:** chapter 9, "the ship". The brief is written. Work waits until chapter 8 is approved.
- **Open decisions for Patrick:** approve or change chapter 7 and chapter 8; keep or change Ondry as the one who stays; the name Kell; whether to keep the process at this depth or make it lighter for the next chapter.

## 8. Known limits
- The reader panel and cold reader are smoke tests. They don't predict sales or real readers.
- Ratings from the rubric (the 10-question score) were not completed for chapters 7 and 8; the panel was limited to the story-only file.
- The research on AI fiction is mostly from preprints and vendor reports, and none of it has been replicated.
- Nothing has been validated against a gold set yet. The gold set (Book 1 chapters 1 to 6, with Patrick's labels of real breaks) is the way to measure whether the checkers catch what they should.
