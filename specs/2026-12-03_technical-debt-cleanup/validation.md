# Phase 26 validation

## V1 Existing checks pass unchanged (TD-R2, TD-C3)

Status: Passed on 2026-12-06

Method: automated. After Steps 2 and 3, run `npm run format:check`, `npm run typecheck`, `npm run test:unit`, `npm run package`, `npm run test:smoke`, `python data_contracts/verify_contracts.py`, `python -m mypy --strict --no-namespace-packages data_contracts/verification data_contracts/verify_contracts.py` and `git diff --check`.

Expected: every command passes. Unit and smoke test assertions are unchanged; any test edit only follows a moved import or renamed internal symbol.

Evidence, after Steps 2 and 3 and the documentation updates, on Windows with `.venv-contracts` for Python:

- `npm run format:check`: all files use Prettier style.
- `npm run typecheck`: no errors.
- `npm run test:unit`: 26 files, 506 tests passed.
- `npm run package`: packaging and the post-package hook succeeded.
- `npm run test:smoke`: 58 passed and 18 skipped. The skipped tests are development-project entries for scenarios that run only in the packaged project, where all 38 passed.
- `python data_contracts/verify_contracts.py`: 13 tests, OK.
- `python -m mypy --strict --no-namespace-packages data_contracts/verification data_contracts/verify_contracts.py`: no issues in 10 source files.
- `git diff --check HEAD`: clean.

Existing test assertions are unchanged. The only edit to an existing test is the moved import in `effect-operations.test.ts`. The phase added two TypeScript tests: [check-instance-template.test.ts](../../tests/unit/domain/check-instance-template.test.ts) and the example-citation case in [documents.test.ts](../../tests/unit/domain/documents.test.ts), both listed in V2.

## V2 Removal mapping (TD-R5, TD-R6, TD-C4)

Status: Passed on 2026-12-03

Method: inspection. Table each removed Python check against the TypeScript test file and case that covers the same rule.

Expected: every removed check has a TypeScript counterpart. No check is removed without one.

Before removal, each old Python rejection was replayed against schema validation alone to find the cases that depended on Python semantic code. The table maps every removed rule. One rule had no TypeScript test: a saved sheet whose editable or derived field set differs from its exact template. Step 2 added [check-instance-template.test.ts](../../tests/unit/domain/check-instance-template.test.ts) before removing it.

| Removed Python check                                                             | TypeScript coverage                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template: unique field IDs across inputs and derived fields                      | [validate-template](../../tests/unit/domain/validate-template.test.ts) "rejects duplicate field IDs across arrays, duplicate sections and invalid membership"                                                       |
| Template: unique section IDs; every field in exactly one section                 | Same test, and "preserves section duplicate and missing-field diagnostic locations"                                                                                                                                 |
| Template: safe-integer bounds and default within bounds                          | [validate-template](../../tests/unit/domain/validate-template.test.ts) "bounds are inclusive and must contain the default"                                                                                          |
| Template: modifier targets name declared derived fields                          | [validate-template](../../tests/unit/domain/validate-template.test.ts) "rejects input/unknown/repeated modifier target %s"                                                                                          |
| Template: expression result and operand types                                    | [calculation-engine](../../tests/unit/domain/calculation-engine.test.ts) "checks all expression nodes" (`TYPE_MISMATCH` rows); [definition-loader](../../tests/unit/main/definition-loader.test.ts) `TYPE_MISMATCH` |
| Template: unknown field references, including the unselected branch              | [plan-calculations](../../tests/unit/domain/plan-calculations.test.ts) "checks references in the unselected branch"; calculation-engine `MISSING_REFERENCE` row                                                     |
| Template: dependency cycles, including the unselected branch                     | [plan-calculations](../../tests/unit/domain/plan-calculations.test.ts) cycle cases; calculation-engine `DEPENDENCY_CYCLE` rows                                                                                      |
| Manifest: repeated exact template pair                                           | [validate-manifest](../../tests/unit/domain/validate-manifest.test.ts) "allows distinct versions but rejects duplicate pairs with related locations"                                                                |
| Sheet: version 1 recovery guidance and unsupported versions                      | [validate-instance-snapshot](../../tests/unit/domain/validate-instance-snapshot.test.ts) "rejects source-only v1 with recovery guidance" and the `schemaVersion: 3` case. The schema still rejects both.            |
| Sheet: calendar-valid UTC timestamps                                             | validate-instance-snapshot "impossible calendar date"; [create-instance](../../tests/unit/domain/create-instance.test.ts) timestamp cases                                                                           |
| Sheet: modification not before creation at full fractional precision             | validate-instance-snapshot "modification earlier by a sub-millisecond fraction"                                                                                                                                     |
| Sheet: finite, safe and integer stored numbers                                   | validate-instance-snapshot "non-integer editable value", "nonfinite derived value", "unsafe integer"                                                                                                                |
| Sheet: editable and derived maps disjoint                                        | validate-instance-snapshot "field in both value maps"                                                                                                                                                               |
| Sheet: presentation labels exactly the stored fields; no unit on editable fields | validate-instance-snapshot "missing field label", "label for an unknown field", "unit on an editable field"                                                                                                         |
| Sheet: unique presentation section IDs and single membership                     | validate-instance-snapshot "duplicate section ID", "duplicate section membership", "stored field missing from the sections"                                                                                         |
| Sheet: unique entry IDs                                                          | validate-instance-snapshot "duplicate entry ID"; [validate-entry-effects](../../tests/unit/domain/validate-entry-effects.test.ts) "rejects duplicate IDs even without effects"                                      |
| Sheet: effects target stored derived fields, one effect per target               | validate-instance-snapshot "effect on an editable field", "reports both conflicting effect locations within the saved sheet"; validate-entry-effects target and conflict cases                                      |
| Exact template: editable and derived field sets match                            | [check-instance-template](../../tests/unit/domain/check-instance-template.test.ts) "rejects $name" (four cases, added in this phase)                                                                                |
| Exact template: input bounds, entity type, presentation, effect targets          | [instance-loader](../../tests/unit/main/instance-loader.test.ts) "rejects incompatibilities in an independently valid snapshot"                                                                                     |
| Example citations name the rulebook and never a development phase                | [documents](../../tests/unit/domain/documents.test.ts) "example citations name the rulebook and never a development phase" (added in this phase)                                                                    |

Retained in Python as data integrity: schema validity, schema conformance of every data file, strict JSON parsing, and the cross-file checks that sheet, template and manifest references agree. Added: runtime-library files are now schema-validated; folder names must match IDs and versions; the active manifest must equal its archive; listed templates must exist; sheet IDs are unique per role; unrecognized JSON files under the data roots fail.

## V3 Narrowed verifier still fails on broken files (TD-R5, TD-C5)

Status: Passed on 2026-12-03

Method: negative runs on temporary edits that are reverted afterwards.

1. Break a schema file, for example by giving a property an invalid `type` value. Run the verifier. Expected: it fails and names the schema.
2. Break a data file, for example by removing a required property from an example instance or giving a runtime-library definition a wrong type. Run the verifier. Expected: it fails and names the file.
3. Break a retained cross-file check, for example an exact-reference mismatch. Expected: it fails.
4. Restore the files and confirm the verifier passes.

Evidence, using `.venv-contracts` and restoring each file with `git checkout` afterwards:

1. Setting `properties.id.type` to 42 in `data_contracts/v2/template.schema.json` failed with "data_contracts/v2/template.schema.json: invalid JSON Schema at $.properties.id.type".
2. Removing `displayName` from `explorator.instance.json` failed with "data_contracts/examples/v2/explorator.instance.json: instance schema violation at $: 'displayName' is a required property". Setting the runtime template's first input default to `"40"` failed with the runtime template path and `$.inputs[0].default`.
3. Changing the runtime active manifest's label failed with "runtime-library/RPG_systems/rogue-trader/system.json: the active manifest must equal its archived copy".
4. After restoring, the verifier passed and `git status` showed no data or schema changes.

The verifier's own tests repeat these failure modes without touching repository files:

- `test_invalid_schema` builds a temporary schema folder for `ContractVerifier`. A broken schema must fail with that schema's path, and a missing schema must also fail.
- `test_invalid_json_file_is_named` covers temporary files that are malformed, repeat a key or have a non-object root. Each must fail with the file's path.
- The two schema rejection tests and the seven integrity tests.

A follow-up negative run confirmed that parse failures name the file. A temporary `data_contracts/examples/v2/zz-probe.instance.json` with a repeated key failed with "data_contracts/examples/v2/zz-probe.instance.json: invalid JSON: Duplicate JSON key: a". After the file was removed, the verifier passed.

## V4 Behavior-preserving fixes and documentation (TD-R2, TD-R4, TD-R7, TD-C2, TD-C6)

Status: Passed on 2026-12-06

Method: inspection by the reviewer. Read the Step 3 diff per finding and confirm each change preserves behavior. Confirm the architecture guide, `tech-stack.md`, `data_contracts/README.md` and the roadmap match the code, and that every deferred or large finding has a recorded follow-up.

Evidence:

- **Behavior preservation.** An independent reviewer with no implementation context compared the Step 3 diff per finding against the removed code. For TD-1 it confirmed the property lists and their order, operand checking order, the unsupported-operation message, result types, which results get the finite-number check, lazy conditional evaluation and the division-by-zero pointer. For TD-3 it confirmed that reported diagnostics and their order are unchanged. For TD-4 it confirmed, for all eight handlers, what each `try` covers, creation's `message` field, the logged step names, promise replies and reading the owner on every request. For TD-6 to TD-12 it confirmed messages, argument and key order, and hook initial state. It found no code defects. Its one documentation finding was fixed: the architecture guide now names the diagnostic log channel as the one channel that does not use `createTrustedHandler`. The TD-6 parser deviation is recorded in the [plan](plan.md#step-3-fix-accepted-small-findings).
- **Documentation.** The [architecture guide](../../src/domain/architecture.md) describes the new `validation/` folder, the formula checks, the expression registry, the IPC helper and its log-channel exception, the shared guards, the preload reply policy and the renderer hooks. [tech-stack.md](../tech-stack.md), [data_contracts/README.md](../../data_contracts/README.md), [contracts.md](../../data_contracts/contracts.md), the root [README](../../README.md) and the `verify_contracts.py` docstring describe the verifier as a data-integrity check and point to the TypeScript validators for contract rules. Outside completed phase records, no file refers to the removed Python modules or selectors. The documented selectors and the unittest discovery command were run and pass.
- **Follow-ups.** The roadmap section [Pending replan before Phase 30](../roadmap.md#pending-replan-before-phase-30) lists TD-2 and TD-5 and blocks Phase 30 until a replan resolves them. TD-14 needs no action, because planned phases replace each limit.
- **Noted, not in scope.** The reviewer found that the Python verifier accepts an ID or version ending in a newline, because the schema patterns end in `$`, which Python matches before a final newline. The TypeScript validators reject such values, and the verifier before this phase accepted them too. Fixing it means changing the schemas, which is outside this phase.
