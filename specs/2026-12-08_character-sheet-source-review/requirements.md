# Phase 28 character sheet source review requirements

## 1. Context

Milestone 2 extends the creature sheet to the complete two-page character sheet printed in the 2009 Rogue Trader core rulebook (PDF pages 401–402), [goals G1–G10](../mission.md#second-milestone-complete-rogue-trader-character-sheet). Phase 28 is the first [roadmap](../roadmap.md#foundation) phase that touches rules content. It records what every field on the sheet is, where the rulebook governs it and how it is calculated, so that the contract phases (30–37) and template phases (38–47) can specify data without re-reading the book.

The source is the user-supplied `C:\Users\Bduhbya\Downloads\Rogue Trader - Core Rulebook.pdf`, identified in Phase 1 as the 2009 core rulebook, RT01, Print ID 01 (SHA-256 `AEC28EE7…2835`, recorded in full in the review). The scan has no text layer, so pages are read visually. For rules pages, PDF page = printed page + 4. The [Phase 1 source review](../milestones/m1-first-functional/2026-10-28_source-review-scope/source-review.md) is the precedent for format and for the nine characteristics and bonuses already supported.

Authoritative rules for this phase: the [Milestone 2 phase rules](../roadmap.md#rules-for-every-milestone-2-phase) (source authority, library text in our own words, no legality enforcement, stored calculated values) and the [mission](../mission.md).

## 2. Scope

Included:

- **CS-R1 Location.** Create the maintained `supported_systems/rogue-trader/` documentation tree, outside `specs/`, as a set of linked documents: an index with source identity and conventions, a character sheet field register, and one document per rules area. `specs/` keeps only constitution documents and phase records. Phase 29 adds its library inventory to the same tree.
- **CS-R2 Field register.** Register every field on both printed sheet pages with its printed label, section, kind (input, derived, repeatable row, reference text), proposed stable identifier, and the rules document and pages that govern it.
- **CS-R3 Rules areas.** For each area named by the roadmap, record the governing rule pages, the rule in our own words, any formula or lookup table structure, and worked examples: characteristic advances; skill levels (Basic, Trained, +10, +20), Basic/Advanced untrained use and specialist skills; Movement including Base Leap and Base Jump; Lift, Carry and Push (Table 9-33); XP and Rank (Table 2-2); Wounds; Fate Points; Corruption and Insanity points and degrees; armour by location and Armour Weight; Profit Factor.
- **CS-R4 Not automated.** List the sheet fields and rules recorded for reference but not calculated by the application, with the reason.
- **CS-R5 Ambiguities.** List every place where the book is ambiguous or silent, with a proposed interpretation, for the user to rule on.

Excluded: application code, JSON schemas, runtime definitions, templates and fixtures; library entry inventories (Phase 29); operator and effect syntax (Phases 31 and 33). The PDF, page images and extracted text are never committed. Rulebook prose is not copied: rules are stated in our own words, and tables are recorded only as the numeric structure a calculation needs.

Interfaces: Phase 30 consumes the field kinds; Phase 31 the formulas and lookup tables; Phase 33 the effect needs observed here; Phases 38–47 the per-area citations and worked examples. Phase 28 findings may trigger a replan of later phases, as the [Milestone 2 replanning record](../2026-12-03_replanning-milestone-2/requirements.md) allows.

## 3. Product decisions

Settled (2026-12-08):

- Documentation lives in `supported_systems/rogue-trader/` as linked documents, not one large document; `specs/` is limited to constitution documents and phase records.
- Three review steps with a pause after each (see [plan](plan.md)).
- Validation activities (a)–(e) in [validation](validation.md).
- Ambiguities are listed with a proposal; the user decides each. No interpretation is presented as a book rule.

Open: each ambiguity raised in CS-R5, resolved with the user in Step 3.

## 4. Technical requirements

- **CS-T1 Citations.** Every rule statement cites printed and PDF pages. Every cited page is inspected in the scan.
- **CS-T2 Terminology.** Labels, section names and proposed identifiers use the book's terms (for example Adv. Taken, XP to Spend, Total XP Spent, Profit Factor, Armour Weight).
- **CS-T3 Rule versus policy.** Book facts and application decisions are marked separately. Proposed identifiers and field kinds are application decisions.
- **CS-T4 Worked examples.** Each calculated value has at least one worked example with inputs and the expected result, and boundary cases where a lookup table or rounding applies. Arithmetic is checked by hand.
- **CS-T5 Calculation needs.** Each formula notes the operators and lookups it needs (for example add, multiply, round, range lookup), as input to Phase 31, and each modifier source notes the effect it needs, as input to Phase 33.
- **CS-T6 Links.** All documents link to one another with relative links that `npm run check:links` verifies.

## 5. Accessibility requirements

No interface changes. Documents use descriptive headings, labelled tables, text formulas and units so they can be read without the page images or colour. The register records each field's printed label so later interface phases can use it as the accessible name, and marks derived fields so later phases present them as read-only.

## 6. Completion requirements

- **CS-C1** The `supported_systems/rogue-trader/` tree exists with an index linking every document, and the source identity is recorded (CS-R1).
- **CS-C2** Every field on PDF pages 401 and 402 appears exactly once in the register (CS-R2).
- **CS-C3** Each roadmap-named rules area has citations, the rule in our own words, formula or table structure, and checked worked examples (CS-R3, CS-T1–CS-T5).
- **CS-C4** The not-automated list and the ambiguity list are complete, and the user has ruled on each ambiguity (CS-R4, CS-R5).
- **CS-C5** `npm run check:links`, `npm run format:check` and `git diff --check` pass; no PDF, image or extracted text is committed.
- **CS-C6** The user reviews the register and rules documents and approves them. Until then the roadmap checkbox stays open.
