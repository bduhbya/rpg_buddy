# Phase 27 Milestone 1 archive

- Branch `phase/2026-12-06-milestone-1-archive`
- Starting base `8a81f6df24773ec52873512c9a1b68f88470f4a7` on `main`
- Pause for review after each step.

Phase 26 was already marked complete in the roadmap on `main` (PR #27), so no correction was needed.

## Step 1 Link checker and archive move

The folder move, the roadmap split and the link rewrite land together. Archived phase documents link to roadmap headings, and those links can only be rewritten once each heading's final roadmap is known. Splitting the move from the roadmap would rewrite the same links twice.

- [x] Add `scripts/check-markdown-links.mjs` and the `check:links` npm script. Run it on the starting tree and record the baseline (AR-R6).
- [x] Move the 31 Milestone 1 folders with `git mv` (AR-R1).
- [x] Create the archive roadmap from the Milestone 1 sections and replace them in the active roadmap with a summary and link (AR-R3, AR-R4).
- [x] Rewrite relative links in moved files, the archive roadmap and referring documents with a one-off script that maps each old target to its new location (AR-R2, AR-R5).
- [x] Run the link checker and the rename-aware diff check. Pause for review (AR-C1, AR-C2, AR-C3).

The baseline run found 10 links already broken in completed records, pointing at files later deleted or renamed. On 2026-12-06 the user chose to pin each to a GitHub permalink at the last commit where its target existed: `data_contracts/v1/` and its instance schema, the four Phase 9–10 domain files moved in Phase 13, `src/renderer/sheet-preview.tsx`, the README diagnostic-finding heading, and Phase 26's link to `structural-validation.ts`.

The [link checker](../../scripts/check-markdown-links.mjs) runs as `npm run check:links`. The one-off move script was not kept: it moved the folders with `git mv`, built both roadmaps from fixed line ranges of the old roadmap, and rewrote each relative link by resolving it from the file's old location and mapping the target to its new one. A plain `../roadmap.md` link in an archived phase now resolves to the [archive roadmap](../milestones/m1-first-functional/roadmap.md). The archive roadmap adds one heading, Phase completion notes, for the Phase 6–12 notes that followed Later milestones. Prettier re-padded three tables whose link cells grew. Two link-dense plans fall below Git's default rename similarity, so a plain diff shows them as an add and a delete; V2 compares all 94 files by path. Paused for review.

## Step 2 Documentation, provenance and validation

- [x] Document the location rule in the roadmap working method, `tech-stack.md` and `mission.md` (AR-R8).
- [x] Update the provenance paths in the two v2 JSON examples (AR-R7).
- [x] Add the link check to the CI workflow (AR-R6).
- [x] Run V1–V4 and record evidence. Mark Phase 27 complete in the roadmap.

The location rule is in the roadmap [working method](../roadmap.md#working-method), [tech-stack.md](../tech-stack.md) and [mission.md](../mission.md). The [CI workflow](../../.github/workflows/validation.yml) runs `npm run check:links` after the formatting check. Prettier wrapped one `requirementRefs` array in the instance example because the longer path exceeds the line width. V1–V4 passed; see the [validation record](validation.md). Phase 27 is complete.
