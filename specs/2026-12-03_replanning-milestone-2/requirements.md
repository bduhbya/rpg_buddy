# Milestone 2 replan requirements

## Baseline

The [roadmap](../roadmap.md) at the starting commit completes Phases 1–25 and the first functional milestone. The creature-core 1.0.1 template has nine characteristic inputs, three bonuses and four movement values. Effects are limited to one multiplier per derived target (Unnatural Strength and Unnatural Toughness from a fixed list). Expressions support constant, field, divide, multiply, floor, equal and if. Inputs are integers only. The roadmap's later-milestone list mentions broader sheet coverage and equipment without phases.

## Agreed revision

- **R1.** Define the second milestone in the [mission](../mission.md#second-milestone-complete-rogue-trader-character-sheet) as goals G1–G14 with explicit exclusions. The goals restate the user's request of 2026-12-03 in rulebook terminology.
- **R2.** Add Phases 26–83 to the roadmap, continuing Milestone 1's numbering. Group them as foundation (starting with technical debt cleanup), contracts and engine, full sheet template, interface without the library, library, library content and completion. Each row names its goals, deliverable and human check.
- **R3.** Order phases so every phase depends only on earlier ones. Source reviews precede contracts. Contracts precede their engine work. The engine precedes template areas. Template areas precede their interface. The library contract, loader, purchase workflow and picker precede content phases, so each content phase can be checked in the app.
- **R4.** Keep phases small. Split library content by category and large categories by rulebook section, such as talents A–L and M–Z, two careers per rank-advance phase, and three weapon phases.
- **R5.** Preserve completed-phase history and the first milestone record. Keep the mission, roadmap and technology plan in agreement.
- **R6.** Make Phase 26 a technical debt review and cleanup of the existing code before the expansion. It ranks findings, fixes the agreed small ones without behavior changes, and turns larger ones into phases through a replan before Phase 30.

## User decisions (2026-12-03)

- **Archive.** Archive Milestone 1 as Phase 27: move its phase folders and replanning records to `specs/milestones/m1-first-functional/` and move its roadmap table and notes into an archive roadmap there. The live roadmap keeps a summary and link. Rewrite and check relative links.
- **Numbering.** Continue with Phase 26 onward.
- **Technical debt first.** Phase 26 reviews and cleans up the existing code before the milestone's larger changes (user request, 2026-12-03 follow-up).
- **Additions.** Include Corruption and Insanity tracking, Origin Path choices with their effects, Navigator Powers and Navigator mutations, and Rank derived from Total XP Spent. These were found in the rulebook and sheet but were missing from the original request.
- **Library text.** Mechanical data and a short rewritten description only. See below.
- **Drugs and consumables.** List them with their mechanical effects described. The user decrements the quantity when one is used; effects are not applied to the sheet in this milestone.
- **Dashed characteristics.** A characteristic printed as a dash is recorded as 0.
- **Monster equipment.** Pre-populate the weapons, armour and gear a profile lists. Open choices such as "any one" stay as text for the GM.
- **Bestiary scope.** This milestone loads the rulebook bestiary read-only to confirm the entries work as sheets. Rulebook catalog entries are never edited. Documents record whether they are read-only catalog entries or editable user sheets, and catalog and custom sheets have separate paths. Custom monsters, beasts and characters start from a blank sheet as today. Copying a catalog entry into an editable custom entry, a personal catalog and populating campaign encounters from the catalogs are later milestones.
- **Python verifier.** Keep it only where it adds value beyond TypeScript. Phase 26 narrows it to JSON Schema conformance and cross-file data integrity and removes checks that duplicate the TypeScript validators. Library phases extend its data checks.
- **Pre-release versioning.** Until the first release, keep `schemaVersion` 2, the manifest and template `creature-core` 1.0.1 fluid and edit them in place. Milestone 1 sheets are not carried forward: the Milestone 1 sheet upgrade phase and the compatibility rule are dropped, and verification becomes Phase 83.
- **Acquisition Tests.** Not tracked. They are made at the table from Profit Factor and situational modifiers, which the sheet already holds.

## Library text

Library entries are committed to the GitHub repository, so they hold no copied rulebook prose. Each entry carries its complete mechanical data (statistics, costs, effects and prerequisites as short text), its printed and PDF page citations, and a short description written in our own words. Users consult the rulebook for the full text. The user confirmed this on 2026-12-03 after checking the copyright position.

## Items found in the rulebook

These were not in the original request and are now part of the plan:

- Corruption (Current Points, Degree, Malignancies) and Insanity (Current Points, Degree, Disorders) on sheet page 2.
- Origin Path steps (pp. 15–29) beyond Home World and Motivation: Birthright, Lure of the Void, Trials and Travails and Career.
- Navigator Powers and mutations (Chapter VII), shown under Special Abilities.
- Rank from Total XP Spent (Table 2-2, p. 38).
- Basic and Advanced skills (p. 74): an untrained Basic skill tests at half its characteristic; an untrained Advanced skill cannot be used.
- Advance multipliers (x2, x3) and Elite Advances (p. 39), handled by user-entered cost.
- Psy Rating, a talent with a number, used by psychic techniques.
- Lift, Carry and Push come from a lookup on Strength Bonus plus Toughness Bonus (Table 9-33, p. 267), which needs a table operator.
- Adversary profiles can have dashed characteristics, printed movement, listed weapons, Psy Rating as a talent and unresolved choices such as "any one" (p. 374).

Left out on purpose: starships and Ship Points, Endeavours and Influence, Acquisition Tests, combat, dice, temporary effects and equipping from view mode.

## Decided now versus deferred

Decided now: goals, exclusions, phase order and scope, archive location, numbering, library text, consumable quantities, dashed characteristics and monster equipment.

Deferred to phase specifications: exact field IDs, operator and effect syntax, stacking rules, schema versions, library file layout, picker design, test-mode switch, and the rules interpretations in Phases 28 and 29. Phases 28 and 29 may add, split or merge later phases through a replan.

## Completion criteria

- The mission states G1–G14 and the exclusions.
- The roadmap lists Phases 26–83 in dependency order. Every goal is served by at least one phase, and every phase cites a goal or is housekeeping.
- Phases 1–25 and their notes are unchanged.
- Links resolve and formatting checks pass.
