# Rogue Trader source review

The application's Rogue Trader content is based on one book. This folder records what the application takes from it. Runtime definitions live separately in [`runtime-library/RPG_systems/rogue-trader`](../../runtime-library/RPG_systems/rogue-trader/system.json).

## Source identity

- **Publication:** Rogue Trader core roleplaying rulebook, Fantasy Flight Games, © Games Workshop Limited 2009, ISBN 978-1-58994-675-0, product code RT01, Print ID 01. Identified in the [Phase 1 source review](../../specs/milestones/m1-first-functional/2026-10-28_source-review-scope/source-review.md#source-identity-and-reproduction).
- **File:** the user-supplied `Rogue Trader - Core Rulebook.pdf`, 408 pages, 245,792,104 bytes.
- **SHA-256:** `AEC28EE72BBE059AD789BF94631BB74CCD2945642620C246DD2D546FA9E52835`, rechecked on 2026-12-08.
- **Text:** the PDF is an image-only scan with no text layer. Pages are read visually.
- No errata, supplements or later printings are used.

## Conventions

- **Page numbers.** Citations give the printed page and the PDF page as `p. 38 (PDF 42)`. For numbered pages, PDF page = printed page + 4. The two character sheet pages and the Origin Path chart carry no printed number and are cited by PDF page only.
- **Our own words.** Rules are restated briefly in our own words. Rulebook prose is not copied; tables are recorded only as the numbers a calculation needs. Users consult the book for full text.
- **Rule or decision.** A statement marked **Rule** is what the book says. A statement marked **Decision** is an application choice, such as an identifier, a field kind or an approved interpretation. Proposed decisions awaiting the user are listed in [open questions](character-sheet/open-questions.md).
- **Terminology.** Labels use the book's terms. Where the printed sheet and the rules text spell a term differently, the open questions record which one the application uses.
- **Worked examples.** Each calculated value has at least one worked example with its inputs and expected result. Examples printed in the book are cited; examples we constructed say so.

## Contents

### Character sheet

The complete two-page character sheet printed after p. 396 (PDF 401–402), reviewed in Phase 28.

- [Field register](character-sheet/README.md): every printed field with its label, kind, proposed identifier and governing rules.
- Rules areas:
  - [Characteristics and advances](character-sheet/characteristics.md)
  - [Skills](character-sheet/skills.md)
  - [Movement and Lifting](character-sheet/movement-and-lifting.md)
  - [Experience and Rank](character-sheet/experience-and-rank.md)
  - [Wounds and Fate Points](character-sheet/wounds-and-fate.md)
  - [Corruption and Insanity](character-sheet/corruption-and-insanity.md)
  - [Armour](character-sheet/armour.md)
  - [Profit Factor](character-sheet/profit-factor.md)
- [Recorded but not automated](character-sheet/not-automated.md)
- [Open questions](character-sheet/open-questions.md)

### Library

The rulebook library inventory is added by Phase 29.
