# Phase 26 technical debt review and cleanup

- Branch `phase/2026-12-03-technical-debt-cleanup`
- Starting base `66dc53caba9317508951059a52566c9cbdba4072` on `main`
- Pause for review after each step. The user's accept or defer decisions on the findings gate Step 3.

## Step 1 Review and findings register

- [x] Review `src/domain`, `src/main`, `src/preload`, `src/renderer` and `src/shared` against the Milestone 2 patterns (TD-R1).
- [x] Record ranked findings with proposed size and remedy in the [findings register](requirements.md#findings-register). Pause for the user's accept or defer decision on each (TD-C1).

The register lists TD-1 to TD-14. On 2026-12-03 the user accepted every proposed decision: Step 3 fixes TD-1, TD-3, TD-4 and TD-6 to TD-13. TD-2 and TD-5 are deferred to the replan before Phase 30, and TD-14 needs no action.

## Step 2 Narrow the Python verifier

- [x] Inventory each Python check and classify it as data integrity (keep) or duplicated contract rule (remove). Map each removed check to the TypeScript test that covers it, adding TypeScript coverage first where none exists (TD-R5, TD-R6).
- [x] Remove the semantic and expression modules and tests, keep schema and cross-file checks, and keep `mypy --strict` passing.
- [x] Prove a broken schema file and a broken data file still fail (V3). Pause for review.

The [verifier](../../data_contracts/verification/validation.py) now finds every JSON file under `data_contracts/examples/v2` and `runtime-library/RPG_systems`, classifies it by path, validates it against its schema, then checks the files against one another. `expressions.py` and the semantic tests were removed; [test_schemas.py](../../data_contracts/verification/tests/test_schemas.py) and [test_integrity.py](../../data_contracts/verification/tests/test_integrity.py) replace them. One gap was closed first with [check-instance-template.test.ts](../../tests/unit/domain/check-instance-template.test.ts). See [V2](validation.md#v2-removal-mapping-td-r5-td-r6-td-c4) and [V3](validation.md#v3-narrowed-verifier-still-fails-on-broken-files-td-r5-td-c5). The documentation of the verifier's role is updated in Step 4. Paused for review before Step 3.

## Step 3 Fix accepted small findings

- [x] Apply each accepted small finding as a behavior-preserving change (TD-R2, TD-R3). Keep tests unchanged apart from moved imports.
- [x] Update the [architecture guide](../../src/domain/architecture.md) (TD-R4). Pause for review.

Changes by finding:

- **TD-1:** [expression-operations.ts](../../src/domain/calculation/expression-operations.ts) is the operator registry. The syntax checker, type checker, dependency planner and evaluator read it. The unsupported-operation message is built from the registry and is unchanged.
- **TD-3:** [check-template-formulas.ts](../../src/domain/definition-processing/check-template-formulas.ts) is used by the definition loader and the calculation engine.
- **TD-4:** `createTrustedHandler` in [trusted-frame.ts](../../src/main/trusted-frame.ts) serves eight handlers: sheet loading, the two creation handlers, editing, preview, saving, library and application information. The log handler keeps its own rate limit and event check. The saving and library factories still return a promise for every reply. `main.ts` spreads one `trustedSource` pair.
- **TD-6:** `parseUniqueKeyJson` in [strict-json.ts](../../src/domain/definitions/strict-json.ts) owns the unique-key rule for library files and entry snapshots.
- **TD-7 and TD-12:** [use-save-destinations.ts](../../src/renderer/use-save-destinations.ts) and [use-draft-preview.ts](../../src/renderer/use-draft-preview.ts) hold the extracted hooks. `diagnosticMessages` joins diagnostic messages.
- **TD-8:** the primitives moved to [validation/definition-checks.ts](../../src/domain/validation/definition-checks.ts) and [validation/located-definition.ts](../../src/domain/validation/located-definition.ts).
- **TD-9:** `issue` takes optional related locations. There were six patch sites, not the seven the register estimated.
- **TD-10:** `isInstanceRole` replaces six role checks, and `definitionRequest` replaces three request checks. `libraryFailure` in [library-json.ts](../../src/main/library-json.ts) replaces three `failure` copies.
- **TD-11:** the guards moved to [guards.ts](../../src/shared/guards.ts), with `OPERATION_ID_PATTERN`.
- **TD-13:** documented in the architecture guide.

The only test edit is one moved import in `effect-operations.test.ts`.

Deviations:

- **TD-6:** the file parser's regular-expression duplicate-key scanner overflowed the call stack on the existing ten-million-character entry test. The shared parser therefore uses the character scanner that entry parsing already used, so entry behavior is unchanged. As a side effect, a library file containing a string long enough to overflow the old scanner is no longer misreported as invalid JSON. No existing test depended on the old failure.
- **TD-4:** a handler's declared return type is now its result or `TrustedHandlerFailure`. The values it returns are unchanged.

Paused for review before Step 4.

## Step 4 Documentation and phase validation

- [x] Update `tech-stack.md` and `data_contracts/README.md` for the verifier role (TD-R7).
- [x] Confirm every deferred finding is listed in the roadmap section [Pending replan before Phase 30](../roadmap.md#pending-replan-before-phase-30), which blocks Phase 30 until a replanning session resolves and removes it (TD-C2). TD-2 and TD-5 were added on 2026-12-03.
- [x] Run the full validation set (V1–V4), mark Phase 26 complete in the roadmap and record evidence.

The verifier role is updated in `tech-stack.md`, `data_contracts/README.md`, `contracts.md`, the root README and the `verify_contracts.py` docstring. The roadmap's pending-replan section lists TD-2 and TD-5. V1 to V4 passed; see the [validation record](validation.md). Phase 26 is complete.
