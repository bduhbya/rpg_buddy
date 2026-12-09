# Phase 28 validation

## V1 Cited pages inspected (CS-T1, CS-C3)

Status: Passed for Steps 1–3 on 2026-12-09

Method: inspection. Preconditions: the local PDF with the SHA-256 recorded in the [source index](../../supported_systems/rogue-trader/README.md#source-identity). Steps: for each page pair cited in the rules documents, open the PDF page, confirm the printed footer number equals PDF − 4 and that the cited heading, table or example is on that page. Expected: every citation matches.

Evidence (Steps 1–2): each cited page was viewed from the scan and its footer read. PDF 17, 18, 34, 35, 41, 42, 78, 79, 80, 82, 83, 85, 87, 88, 90, 91, 92, 268, 269, 270, 271, 272, 295, 372 and 399 show printed numbers 13, 14, 30, 31, 37, 38, 74, 75, 76, 78, 79, 81, 83, 84, 86, 87, 88, 264, 265, 266, 267, 268, 291, 368 and 395, all PDF − 4. PDF 33 carries printed 29 and holds the Motivation heading. PDF 20 (Origin Path chart) and PDF 401–402 (sheet) are unnumbered. Tables 2-2, 3-1 and 9-33 were enlarged and transcribed digit by digit. Citations to library content point at Phase 29 rather than pages not inspected.

Evidence (Step 3, 2026-12-09): PDF 21, 37, 141, 142, 237, 248, 254, 255, 274, 275, 287, 299, 300, 302, 303 and 304 show printed numbers 17, 33, 137, 138, 233, 244, 250, 251, 270, 271, 283, 295, 296, 298, 299 and 300, all PDF − 4. Each cited heading, table or example is on its page. Tables 1-5, 5-12, 9-6, 10-5 and 10-7 were transcribed from the page images. Table 10-7's last row is printed as 0 points; the documents read it as 100 and record this in OQ-16.

Evidence (OQ-18 review, 2026-12-09): PDF 143 shows printed 139 (PDF − 4) and holds the Power Armour paragraph cited as A5.

## V2 Worked examples recomputed (CS-T4, CS-C3)

Status: Passed for Steps 2 and 3 on 2026-12-09

Method: inspection and hand arithmetic. Steps: recompute each worked example from its stated inputs using the recorded formula or table. Include the boundary rows of each range table. Expected: every recorded result matches.

Evidence (Step 2): examples CE1–CE8, KE1–KE9, ME1–ME5, LE1–LE4 and XE1–XE6 were recomputed with a throwaway script of the recorded formulas and lookups, kept outside the repository; all matched. Table 2-2 was checked for gaps and overlaps (5,000 to 34,999, contiguous). The Table 9-33 rows used (0, 7, 11, 20) were compared against the enlarged scan. Book examples CE1–CE4, XE1–XE3 reproduce the book's stated results.

Evidence (Step 3, 2026-12-09): 29 examples (WE1–WE4, WE6, WE7, FE1–FE3, IE1–IE4, CRE1, CRE2, AE1–AE7, HE1, PE1–PE6) were recomputed by a throwaway script outside the repository, including every boundary of Tables 10-5 and 10-7 and the end rows of Table 1-5; all matched. The other 3 (WE5, FE4, CRE3) involve no arithmetic beyond the stated rule and were checked by reading. Book examples WE1–WE4, IE2, IE3, CRE2, AE3 and PE4 reproduce the book's stated results. Examples marked with an OQ proposal must be rechecked if the ruling changes the proposal.

Evidence (after the OQ-12 to OQ-19 rulings, 2026-12-09): OQ-18 changed Armour Weight to leave out power armour. AE5 was recomputed as 0 kg and the new AE8 (Burnscour Beast Hide over a Flak Coat) as body 6 and 25 kg, with situational values 3 against non-Primitive weapons (half of 6, rounded up) and 5 against Blast; both match. The other rulings accepted their proposals, so the other examples are unchanged. Step 3 now has 33 worked examples.

## V3 Field register complete (CS-R2, CS-C2)

Status: Passed by agent inspection on 2026-12-08; the human recheck is part of V5

Method: inspection. Steps: walk PDF pages 401 and 402 section by section, top left to bottom right, and tick each printed field against the register. Count fields per section on the page and in the register. Expected: each printed field appears exactly once; no register row lacks a printed field except rows marked as application metadata.

Evidence (Step 1): PDF 401 and 402 were viewed whole, and the characteristics row, both skill columns and the bottom strip of page 1 were enlarged to count lines and columns. Page 1: 7 header fields, 9 characteristics with 7 circles and 9 Adv. Taken rows, 49 skill lines (26 left, 23 right) with write-in lines under 7 skills, 3 centre lists, 6 Psychic Technique lines with Power, Sustain and Range, 2 Experience Points boxes, and Profit Factor with 3 labelled and 2 blank lines. Page 2: 6 Movement boxes, the repeated Characteristics block, 5 Weapon blocks of 10 fields, 3 lists, Corruption 3, Wounds 4, Insanity 3, 6 armour locations with points and TYPE plus Armour Weight, Lifting 3 and Fate Points 2. Each matches the [field count](../../supported_systems/rogue-trader/character-sheet/README.md#field-count) table; register rows 1–81 cover them, with the repeated Characteristics block mapped to rows 8–32. No register row lacks a printed field.

## V4 Links, format and repository hygiene (CS-T6, CS-C5)

Status: Passed for Steps 1–3 on 2026-12-09

Method: automated. Commands: `npm run check:links`, `npm run format:check`, `git diff --check`, and `git status --short` to confirm no PDF, image or text extract is added. Expected: all pass; only Markdown files change.

Evidence (Step 1): `npm run check:links` reported all relative links resolve; `npm run format:check` reported all files use Prettier style; `git diff --check` was clean. `git status --short` listed only Markdown files: the three phase documents, 13 files under `supported_systems/`, and edits to `README.md` and `specs/tech-stack.md`. Page images and notes stayed in the session scratch folder.

Evidence (Step 2, 2026-12-09): `npm run check:links`, `npm run format:check` and `git diff --check` pass. Only Markdown files changed, under `supported_systems/` and this phase folder.

Evidence (Step 3, 2026-12-09): `npm run check:links`, `npm run format:check` and `git diff --check` pass. Only Markdown files changed, under `supported_systems/` and this phase folder.

## V5 Human review and rulings (CS-C4, CS-C6)

Status: Passed on 2026-12-09

Method: manual walkthrough by the user. Preconditions: Steps 1–3 complete; local PDF available. Steps:

1. Open the [source index](../../supported_systems/rogue-trader/README.md) and follow each link.
2. Compare the field register against PDF pages 401–402.
3. For each rules document, spot-check its citations and one worked example against the book.
4. Rule on each item in the ambiguity list and confirm the not-automated list.

Expected: the user's ruling on every ambiguity and approval of the review are recorded here with the date. The roadmap checkbox is ticked only after this.

Evidence (2026-12-09): the user ruled on every open question, OQ-1 to OQ-19, one at a time; each ruling is recorded with its date in the [open questions](../../supported_systems/rogue-trader/character-sheet/open-questions.md). The user then approved the three remaining register decisions (field kinds, identifier style, and the repeated Characteristics block on page 2 sharing the fields of rows 8–32) and the review as a whole: the field register, terminology, formulas, worked examples and the not-automated list.
