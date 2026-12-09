# Technology and Architecture

## Baseline

- Electron for the desktop application.
- React for the interface.
- TypeScript for application code and the rules engine.
- Vitest for unit testing.
- Playwright for end-to-end testing.
- JSON flat files for system definitions, templates, and saved entities.
- A restricted declarative expression format for calculations; no executable JavaScript in data files.

Build tooling, UI libraries, and schema-validation tooling will be chosen in their phase specifications. A database is not required for the first milestone.

## Boundaries

The React renderer presents sheets and validation feedback. It does not access the filesystem directly. Electron's main process owns filesystem operations, exposed through a narrow, typed preload/IPC API. Enable context isolation, disable renderer Node integration, and validate requests at the process boundary.

The domain model, validation, and calculation engine are independent of React, Electron, and filesystem APIs. The persistence layer converts validated domain data to and from files. Both player and game master workflows will use these shared layers.

## Diagnostic logging

Use one shared, typed logging API across the application. The main process owns serialized file writes and rotation; renderer logging crosses a narrow runtime-validated IPC endpoint. Domain modules depend only on an injectable, framework-independent logging interface, with a no-op/test implementation available. Do not import Electron, filesystem APIs or the concrete logging backend into the domain. Process-local facades share one logging service rather than constructing unrelated logger instances.

Instrument new application workflows at the boundary that owns the operation. Use the existing logger to record meaningful checkpoints and useful success outcomes at info level. Reserve debug for detailed diagnostic traces. Record expected failures and degraded outcomes at warn and unexpected failures at error, with stable reason codes. Keep pure validation and calculation helpers quiet when the caller can report their outcome. Correlate events for the same operation, and prefer direct calls or existing helpers.

Persist structured UTF-8 JSON Lines under the application user-data logs directory; render readable text in the development console using the same sanitized events. Default to info severity with explicit opt-in debug. Initialize from RPG_BUDDY_LOG_LEVEL=debug; the native Diagnostics menu can enable/disable debug immediately for the current launch without persisting a preference or changing other concurrent launches. Include UTC timestamps, stable searchable event names, caller-owned reason codes for known failures, a build-input identifier, application/runtime versions, process identity, session/operation correlation and sanitized errors/stacks. Retain generated JavaScript stack positions as labeled fallback evidence; source-map translation is deferred. No automatic telemetry or uploads. Users manually collect local files using documented support instructions.

New workflow records use one stable event name, such as `instance.create`. A `step` label identifies the action and an `outcome` identifies what happened. Supply both fields together. Event names and step labels are stable dotted strings defined in application code. Use at least two segments, each starting with a lowercase ASCII letter and followed by lowercase letters or digits, with a 128-character limit. Optional failure reasons are stable codes chosen by the caller, such as `LIBRARY_FOLDER_UNAVAILABLE`. Use uppercase ASCII letters and digits separated by single underscores, start with a letter, and stay within 128 characters. Keep user data out of names and reason codes. Workflows choose stable outcome labels suited to their behavior. Outcomes use the same segment syntax, allow a single segment, and stay within 128 characters. Keep user data out of step and outcome labels. The development console prints the event, step, and outcome directly in a common format. Producers supply structured fields only. The renderer IPC endpoint authorizes the exact fields and values accepted for each renderer event. During migration, records with neither field retain their existing format.

Rotate before exceeding 5 MiB per file: one active file plus four archives, with at most 25 MiB of log content in total across concurrent application launches. Bound records and queues, coordinate writers, preserve valid records on restart, and prevent logging failures from breaking ordinary application operations. Best-effort fatal error recording must preserve appropriate process termination; abrupt crashes cannot guarantee final-record delivery. Exclude character/campaign contents, credentials and personal paths by default.

## System definitions and templates

A system manifest identifies the RPG system, edition/source metadata, and available templates and shared rules. Stable identifiers connect these documents; filenames and display names are not entity identity.

Templates define an entity type, fields, types, initialization defaults, constraints, grouping, allowed modifier targets, and derived-statistic relationships. Characters and monsters share a creature template; their library/workflow roles belong to instances. Descriptive stable template IDs distinguish structures, while every definition file is named template.json. Keep formulas close to the fields they derive so a sheet's statistical model is readable in its template.

The first milestone uses a fixed list of reviewed Rogue Trader traits. The second milestone replaces it with the file-based rulebook library (roadmap Phases 54–57). The sheet sends a selection ID and the main process resolves it to an independent entry snapshot with explicit effects. A future system-specific feature library will support selections authored in a separate editor. Templates expose generic calculation/effect targets. The instance retains the chosen snapshot even if the library changes or is unavailable. Keep the feature's exact library identity/version as provenance separate from the instance-local entry ID and optional development metadata. Upgrades are explicit user actions validated before replacement. Specify the library document, path, provenance, and selection contracts before implementation. Current instance snapshots require no feature catalog at load or calculation time.

Separate rules documents are reserved for reusable mechanics shared across templates, such as common lookup tables or named calculations. Templates may reference those definitions through explicit, versioned dependencies. Do not duplicate a formula in both places or introduce a shared-rules abstraction before a concrete need is identified.

Source reviews live outside `specs/` in [`supported_systems/`](../supported_systems/README.md), one folder per system. They record the publication, sheet fields, rules, formulas, worked examples and approved interpretations that contracts, templates and library content cite. They are maintained as rules are implemented or corrected.

Rulebook citations are independent of development provenance. Phase/review/requirement references may appear only in optional documentary metadata and must not become runtime dependencies.

The sheet snapshot preserves semantic presentation metadata. The Phase 22 Rogue Trader component uses the manual's character sheet as its visual specification for supported data and owns screen grouping, ordering, and placement. A configurable presentation specification is deferred until after the first functional milestone.

## Calculation contract

Expressions operate only on supported operators, typed literals, declared fields, and explicitly named shared definitions. No `eval`, dynamic code execution, filesystem access, network access, or arbitrary function calls are permitted.

The engine validates dependencies, detects cycles and missing references, and evaluates derived values in dependency order. Invalid inputs and calculation errors produce actionable diagnostics rather than silently becoming zero. Exact operators, numeric behavior, rounding, and lookup semantics must be specified and verified against the supplied rulebook before implementation.

Users choose career/class and supported rulebook entries using the rulebook and GM judgment. The application does not enforce complete character legality or prerequisites. Descriptions are informational. Only explicit supported effects on template-declared targets affect calculations. The initial bounded effect is a positive-integer multiplication of a derived value after its base formula; conflicting effects on one target are rejected rather than silently stacked. This supports Unnatural Strength/Toughness independently of species or instance role. The second milestone extends the expression operators (Phase 31) and the effect model (Phase 33) to cover the rulebook mechanics approved in its source reviews. Those phases set the new stacking and conflict rules.

Persist editable source values, chosen entries and their explicit effects, and all final derived statistics with applicable modifiers already applied. Calculate the initial values at creation. When an edit changes calculation inputs, evaluate from the edited source and entries and publish the source and final statistics atomically. Preserve the previous valid sheet if the edit fails. Normal loading, display, and saving reuse the stored results without evaluating formulas or reapplying effects. Direct derived-value overrides are outside the first milestone.

## Saved entity contract

Until the first release, schema and definition versions are fluid: contract changes edit `schemaVersion` 2 and the current definitions in place, and pre-release sheets may need to be recreated. The versioning and immutability rules below apply from the first release.

Each instance records a stable ID, entity type, instance role, system ID, template ID and version, file schema version, display name, editable values, final derived statistics, and creation/modification timestamps in UTC ISO 8601 format. Templates and shared rules have explicit versions separate from the storage schema version.

Characters and monsters use the same creature template and generic instance model; role distinguishes library placement and workflow without changing calculations. The instance owns optional career/class text and selected entries, including explicitly supported mechanical effects. Future ships and planetary systems can use distinct descriptive templates; their storage/workflow contracts remain deferred. Every newly created instance receives its own ID. Future encounter copies must be independent instances with provenance rather than shared mutable library records.

Loading validates the stored sheet and presents the same snapshot in both modes. Persist the presentation metadata needed to render that sheet without its definitions. Formula definitions remain in the template. Exact system and template resolution enables editing. If an exact definition is unavailable, show the validated snapshot in read-only mode, explain the missing dependency, and disable edits and saves. Invalid snapshots and unsupported instance formats produce diagnostics. Opening a sheet never rewrites the source file.

Specify the saved-sheet format and compatibility policy for source-only instances before implementation. Any supported conversion that fills missing results is explicit and separate from ordinary loading. Template upgrades require a separately specified policy.

## Local library layout

The user selects the library base directory. The initial layout is:

```text
<library>/
  RPG_systems/
    <system-id>/
      system.json
      templates/
      rules/           # Optional shared definitions
      characters/
      monsters/
```

The second milestone adds a rulebook library under each system folder, with one folder per category (skills, talents, weapons, bestiary and so on). Phase 54 specifies the exact layout and document format. Rulebook catalog entries, including the bestiary, are read-only, and documents record whether they are a read-only catalog entry or an editable user sheet. User-created monsters stay editable instances under `monsters/`, a separate path from the rulebook bestiary. Copying a catalog entry into an editable custom entry is planned for a later milestone.

Use stable IDs for entity filenames. Store exact definition versions so saved instances remain reproducible as templates evolve. Specify storage contracts before adding NPCs, equipment, or campaigns. Use `monsters` consistently instead of the brainstorming document's `beastiery` spelling.

Keep application source, specifications, and the user's runtime library separate. Active phase specifications live in `specs/<date_phase_name>`, and a verified milestone's phase specifications move to `specs/milestones/<milestone-id>/` as described in the [roadmap working method](roadmap.md#working-method). `npm run check:links` checks that relative Markdown links resolve. Runtime system definitions are JSON documents, not Markdown phase specifications.

## Persistence and verification

Validate before saving. Write through a temporary file and use a safe replacement strategy; retain the previous valid revision as a rollback backup when overwriting. Specify failure recovery and backup location before persistence implementation. Modification timestamps aid comparison but do not by themselves resolve import conflicts.

Use Vitest for focused unit tests covering rules, schema validation, dependency errors, and persistence failure handling. Use Playwright for end-to-end tests of the Electron application's complete create/edit/save/reload workflow. Complement automated coverage with manual verification against phase acceptance criteria. Rule examples must be traceable to the supplied rulebook, including page references and any explicitly accepted interpretations.

TypeScript calculation tests reuse language-neutral JSON fixtures with independently authored expected results and invalid-data cases. The Python tooling under data_contracts/verification checks data integrity only. It confirms the schemas are valid JSON Schema, that every example and runtime-library data file conforms to its schema, and that files agree with one another (folder names, exact references and unique IDs). The TypeScript validators in src/domain are the only implementation of contract rules within a document, such as expression types, dependencies and effect conflicts. No Python code evaluates derived values.
