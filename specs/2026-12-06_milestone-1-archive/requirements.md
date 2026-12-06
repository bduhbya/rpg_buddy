# Phase 27 requirements

## 1. Context

Milestone 1 is complete (Phase 25), and Milestone 2 starts with Phase 26. The `specs/` folder holds 33 dated phase folders, 31 of them from Milestone 1, and the [roadmap](../roadmap.md) still opens with the Milestone 1 table and a long run of Milestone 1 phase notes. Milestone 2 adds about 58 phases. Without an archive, the active roadmap and the `specs/` listing become hard to read.

The roadmap row for Phase 27 defines the deliverable: move the Milestone 1 phase folders and replanning records to `specs/milestones/m1-first-functional/`, move the Milestone 1 table and per-phase notes to an archive roadmap there with a summary and link in the active roadmap, rewrite relative links in moved and referring documents, and document where active and archived phase specifications live. Its completion check: all local Markdown links resolve, the roadmap opens on Milestone 2, and archived documents are unchanged apart from their links.

Phase 26 is already marked complete in the roadmap table and its notes on `main` (PR #27, commit `8a81f6d`). This phase needs no change there.

Authoritative sources: the [roadmap](../roadmap.md), [mission](../mission.md), [tech stack](../tech-stack.md) and [AGENTS.md](../../AGENTS.md).

## 2. Scope

Included:

- Move the 31 dated folders from `specs/2026-10-28_data-contracts/` through `specs/2026-11-26_milestone-verification/` (Phases 1–25 and their replanning records) to `specs/milestones/m1-first-functional/`, with `git mv` so history follows. Folder names and contents are kept, including the extra `source-review.md` in the source-review folder.
- Create the archive roadmap `specs/milestones/m1-first-functional/roadmap.md` from the Milestone 1 table and the Milestone 1 sections and notes of the active roadmap.
- Replace those sections in the active roadmap with a short Milestone 1 summary that links to the archive.
- Rewrite relative Markdown links in moved documents, in the archive roadmap, and in documents that refer to moved files.
- Update the development provenance paths (`metadata.sourceReview`, `metadata.requirementRefs`) in the two v2 JSON examples that name moved files.
- Document the location of active and archived phase specifications in the roadmap's working method, `tech-stack.md` and `mission.md`.
- Add a maintained Markdown link checker, an npm script for it, and a step in the CI workflow.

Excluded:

- Any change to archived document text other than links.
- Moving the Milestone 2 replanning record (`2026-12-03_replanning-milestone-2`) or Phase 26 (`2026-12-03_technical-debt-cleanup`). They belong to Milestone 2 and stay in `specs/`.
- Application, domain, schema or test behavior changes.
- The pending replan before Phase 30 (TD-2, TD-5).

Interfaces: Phases 28 onward create their folders in `specs/` as before. At Milestone 2 verification (Phase 83) its folders move to `specs/milestones/m2-…/` by the same rule.

## 3. Product decisions

Settled with the user on 2026-12-06:

- **Archive set.** The 31 dated folders through 2026-11-26 are Milestone 1. The two 2026-12-03 folders stay.
- **Location rule.** Active phase specifications live in `specs/YYYY-MM-DD_phase-name/`. When a milestone is verified, its phase folders, replanning records and roadmap sections move to `specs/milestones/<milestone-id>/`, with an archive roadmap there.
- **Roadmap split.** The archive roadmap receives the Milestone 1 table and these sections: Diagnostic logging insertion, Phase 16 loading scope requirement, Phase 19 safe instance saving, Phase 20 instance ID preference, the Phase 6–14 completion notes, the domain readability, self-contained instances, diagnostic logging consistency and shared sheet presentation replans, and the Phase 22–25 notes. The working-method sentence about the 2026-10-29 revision also moves. The feature-library follow-on commitment, Milestone 2, Later milestones and the Phase 26 note stay in the active roadmap.
- **Links in archived documents.** A plain link to the roadmap (`../roadmap.md`) in an archived phase document now resolves to the archive roadmap, because that is the plan it referred to. An anchored link resolves to whichever roadmap now holds that heading.
- **JSON provenance.** The `specs/...` paths in the example template and instance are updated to the archive path.
- **Link checker.** A maintained script, run by an npm script and in CI.

No open questions.

## 4. Technical requirements

- **AR-R1 Move.** The 31 folders exist under `specs/milestones/m1-first-functional/` with identical names and file sets, and none remain at `specs/` root. Git detects each file as a rename.
- **AR-R2 Archived content.** Apart from link targets, and the table padding Prettier adjusts when a link cell grows, the moved files are byte-identical to their originals. Link text is unchanged. A link to a file that no longer exists is pinned to a GitHub permalink at the last commit where it existed.
- **AR-R3 Archive roadmap.** `specs/milestones/m1-first-functional/roadmap.md` holds a short introduction, then the moved sections verbatim apart from link targets.
- **AR-R4 Active roadmap.** `specs/roadmap.md` holds the working method, a Milestone 1 summary with a link to the archive, then Milestone 2. No Milestone 1 phase table or per-phase notes remain.
- **AR-R5 Links.** Every relative Markdown link in tracked Markdown files resolves to an existing file or folder. A link with a heading anchor to a Markdown file resolves to a heading or explicit anchor in that file. External URLs are not checked.
- **AR-R6 Link checker.** `scripts/check-markdown-links.mjs` checks AR-R5 over tracked and untracked, non-ignored Markdown files, ignores fenced code blocks and inline code, and exits non-zero with the file, line and target of each broken link. `npm run check:links` runs it, and the CI workflow runs it. It follows the repository's JSDoc and named-regular-expression conventions. It is a development tool, not an application workflow, so it writes to the console and does not use the application logger.
- **AR-R7 Provenance paths.** No tracked file outside the archive references a moved path by its old location, except completed records that quote it as plain text and the changelog.
- **AR-R8 Documentation.** The roadmap working method, `tech-stack.md` and `mission.md` state where active and archived phase specifications live and when folders move.

## 5. Accessibility requirements

No interface changes. Interface accessibility is not applicable. Link text in documents is unchanged, so descriptive link text stays as written.

## 6. Completion requirements

- **AR-C1** `npm run check:links` passes over the whole repository.
- **AR-C2** The active roadmap opens on the working method, a Milestone 1 summary and Milestone 2. The archive roadmap holds the Milestone 1 table and notes.
- **AR-C3** A rename-aware diff of every moved file shows changes only in link targets.
- **AR-C4** `npm run format:check`, `npm run typecheck`, `npm run test:unit`, the Python verifier and its `mypy --strict` check pass.
- **AR-C5** A deliberately broken link makes the checker fail with its location.
- **AR-C6** The working method, `tech-stack.md` and `mission.md` document the location rule.
