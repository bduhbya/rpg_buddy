# Phase 27 validation

## V1 Links resolve (AR-R5, AR-R6, AR-C1, AR-C5)

Status: Passed on 2026-12-06

Method: automated.

Steps:

1. Run `npm run check:links`.
2. Negative case: add a link to a missing file and a link to a missing heading in a scratch copy of a Markdown file in the repository, run the checker, then remove them.

Expected: step 1 exits 0. Step 2 exits non-zero and reports both links with file, line and target.

Evidence, Step 1 on 2026-12-06 (Windows, Node 26.13.0):

- Baseline on the starting tree: 10 broken links, all in completed records pointing at files later deleted or renamed. They are pinned to commit permalinks; see the [plan](plan.md#step-1-link-checker-and-archive-move).
- After the move: `npm run -s check:links` printed `All relative Markdown links resolve.` and exited 0.
- After Step 2: `npm run -s check:links` exited 0 with the same message.
- Negative case: a scratch `specs/zz-link-scratch.md` with a missing file, a missing heading and a link inside a code span. The checker exited 1 and reported `specs/zz-link-scratch.md:3 no-such-file.md (target not found)` and `specs/zz-link-scratch.md:3 roadmap.md#no-such-heading (anchor #no-such-heading not found)`. The code-span link was ignored. After removing the file the checker exited 0.

## V2 Archived documents changed only in links (AR-R1, AR-R2, AR-C3)

Status: Passed on 2026-12-06

Method: inspection with a script.

Steps: for each of the 94 original files, compare `git show main:<old path>` with the moved copy after replacing every link target `](...)` with a placeholder and collapsing table padding. List renames with `git diff -M --name-status main -- specs`.

Expected: 31 folders are renamed with identical file sets. No changed line alters text outside a link target, apart from Prettier's table padding.

Evidence, 2026-12-06: the 94 files of the 31 folders exist under `specs/milestones/m1-first-functional/` with the same names, and no dated folder before 2026-12 remains at `specs/` root. Git detects 92 as renames. Two link-dense plans (`2026-11-07_self-contained-instance-sheets/plan.md`, `2026-11-25_sheet-saving-interface/plan.md`) fall below the default 50% similarity and show as add and delete. A Node comparison read each original from `HEAD` and its moved copy from the index, replaced every `](target)` with a placeholder and collapsed table padding: 54 files changed, 0 differ outside link targets.

## V3 Roadmap split (AR-R3, AR-R4, AR-C2)

Status: Passed on 2026-12-06

Method: manual reading.

Steps: open `specs/roadmap.md` and `specs/milestones/m1-first-functional/roadmap.md`.

Expected: the active roadmap shows the working method, a Milestone 1 summary linking to the archive, then Milestone 2. The archive roadmap holds the Milestone 1 table and notes listed in the [product decisions](requirements.md#3-product-decisions).

Evidence: the active roadmap opens with `# Roadmap`, `## Working method`, `## First functional milestone` (a one-paragraph summary linking to the archive), `## Feature-library follow-on commitment`, then `## Second milestone: complete Rogue Trader character sheet`. It has no Milestone 1 table. The archive roadmap holds the First functional milestone table, the 2026-10-29 revision note, the Diagnostic logging insertion, Phase 16, 19 and 20 sections, the Phase 6–12 notes under the added Phase completion notes heading, the four replan sections and the Phase 22–25 notes. The user reviewed Step 1 and continued to Step 2 without roadmap changes.

## V4 Existing checks pass (AR-R7, AR-R8, AR-C4, AR-C6)

Status: Passed on 2026-12-06

Method: automated and inspection.

Steps: run `npm run format:check`, `npm run typecheck`, `npm run test:unit`, `python data_contracts/verify_contracts.py`, `python -m mypy --strict --no-namespace-packages data_contracts/verification data_contracts/verify_contracts.py` and `git diff --check`. Search tracked files for old `specs/2026-1[01]-` paths outside the archive. Read the location rule in the three documents.

Expected: every command passes. Remaining old-path mentions are only in completed records' plain text or the changelog. The location rule appears in all three documents.

Evidence, 2026-12-06 on Windows with `.venv-contracts` for Python:

- `npm run format:check`: all files use Prettier style, after Prettier wrapped one `requirementRefs` array in `ork-freebooter.instance.json`.
- `npm run typecheck`: no errors.
- `npm run test:unit`: 26 files, 506 tests passed.
- `python data_contracts/verify_contracts.py`: 13 tests, OK.
- `python -m mypy --strict --no-namespace-packages data_contracts/verification data_contracts/verify_contracts.py`: no issues in 10 source files.
- `git diff --cached --check HEAD`: clean.
- `git grep -n "specs/2026-1[01]-"` outside `specs/milestones` and `CHANGELOG.md`: one match, the plain-text scope list in this phase's requirements. The JSON examples name `specs/milestones/m1-first-functional/2026-10-28_source-review-scope/source-review.md` and `.../2026-10-28_data-contracts/requirements.md`, and both files exist.
- The location rule appears in the roadmap working method, `tech-stack.md` and `mission.md`.

Packaging and the Electron smoke tests are not required: no application code changes. CI runs them on the pull request.
