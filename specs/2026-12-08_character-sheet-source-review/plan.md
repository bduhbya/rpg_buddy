# Phase 28 character sheet source review plan

- Branch `phase/2026-12-08-character-sheet-source-review`
- Starting base `cd131fc` on `main`
- Documentation only. Pause for review after each step.
- Deliverables live in [`supported_systems/rogue-trader/`](../../supported_systems/rogue-trader/README.md); this folder holds only the phase records.

## Step 1 Documentation tree and field register

- [x] Create the `supported_systems/rogue-trader/` index with source identity, page-number convention, citation and prose policy, and links to every document (CS-R1, CS-C1).
- [x] Register every field on PDF pages 401–402: printed label, section, kind, proposed identifier and governing document (CS-R2, CS-C2). Areas covered in later steps link to their documents, which Step 1 creates as stubs.
- [x] Point `specs/tech-stack.md` at the new tree as the home of rules source reviews.
- [x] Run V3 (field count) and V4 (links, format). Pause for review.

Step 1 result (2026-12-08): the [system index](../../supported_systems/README.md), [Rogue Trader index](../../supported_systems/rogue-trader/README.md), [field register](../../supported_systems/rogue-trader/character-sheet/README.md) with 81 numbered rows, stubs for every rules area, and [open questions](../../supported_systems/rogue-trader/character-sheet/open-questions.md) OQ-1 to OQ-4. The repository [README](../../README.md) and [tech-stack](../tech-stack.md#system-definitions-and-templates) point at the new tree. Library-backed rows (talents, weapons, gear and so on) point at Phase 29 instead of citing pages not yet inspected. Paused for review.

## Step 2 Characteristics, skills, movement, lifting, XP and Rank

- [x] Characteristics and advances: Adv. Taken, advance size, characteristic bonus (CS-R3).
- [x] Skills: Basic, Trained, +10, +20 levels, untrained Basic and Advanced use, Bonus, specialist skills and the specialisations the book lists.
- [x] Movement: Half Move, Full Move, Charge, Run, Base Leap, Base Jump.
- [x] Lifting: Lift, Carry and Push from Table 9-33.
- [x] Experience and Rank: XP to Spend, Total XP Spent, Rank from Table 2-2.
- [x] Record worked examples and calculation needs; add flagged ambiguities to the ambiguity list. Run V1, V2 and V4 for this step. Pause for review.

Step 2 result (2026-12-09): [Characteristics](../../supported_systems/rogue-trader/character-sheet/characteristics.md), [Skills](../../supported_systems/rogue-trader/character-sheet/skills.md), [Movement and Lifting](../../supported_systems/rogue-trader/character-sheet/movement-and-lifting.md) and [Experience and Rank](../../supported_systems/rogue-trader/character-sheet/experience-and-rank.md) record sources, rules, formulas, Tables 2-2, 9-30 and 9-33, calculation and effect needs, and 32 worked examples. [Open questions](../../supported_systems/rogue-trader/character-sheet/open-questions.md) OQ-5 to OQ-11 were ruled by the user on 2026-12-09; the [not-automated list](../../supported_systems/rogue-trader/character-sheet/not-automated.md) collects Step 2 items. Paused for review.

## Step 3 Wounds, Fate, Corruption, Insanity, armour, Profit Factor and closure

- [x] Wounds (Total, Current, Critical Damage, Fatigue) and Fate Points (Total, Current).
- [x] Corruption and Insanity points, degrees, Malignancies and Disorders.
- [x] Armour by location (Head 1–10 to Left Leg 86–100), Type and Armour Weight.
- [x] Profit Factor (Starting, Current, Misfortunes).
- [x] Complete the not-automated list (CS-R4) and the ambiguity list (CS-R5).
- [x] Run V1–V4, then the human review V5. Record the user's ruling on each ambiguity and approval; tick the roadmap box only after approval (CS-C4, CS-C6).

Result (2026-12-09): the four Step 3 rules documents record their sources, rules, proposed derivations, calculation and effect needs, and 33 worked examples. The not-automated list is complete. The user ruled on OQ-12 to OQ-19 on 2026-12-09. V1, V2 and V4 pass for Step 3; V5 is not yet run.

Closure (2026-12-09): V1–V5 passed. The user approved the review, and the Phase 28 roadmap box is ticked.
