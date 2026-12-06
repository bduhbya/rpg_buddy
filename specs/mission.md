# Mission

## Purpose

Build an approachable RPG companion for players and game masters that provides editable electronic character sheets, reliable rule calculations, and portable local data. The architecture must support multiple RPG systems through data-defined templates without requiring a separate application for each system.

This constitution consists of `mission.md`, `tech-stack.md`, and `roadmap.md`. These documents guide phase specifications and implementation. Changes to these decisions must be explicit and reflected in the affected specifications.

## First functional milestone

Support the base game of **Warhammer 40,000: Rogue Trader**. The user will provide the source rulebook PDF after this constitution is complete. Confirm the edition and relevant rules from that source before specifying system content; do not invent or assume mechanics.

The milestone is complete when a user can:

- Load a Rogue Trader creature template for character or monster instances.
- Create distinct character and monster instances from those templates.
- Edit template-defined core values through a usable interface.
- See supported derived values update according to template-defined relationships.
- Save instances to the configured local library and reopen them with their identity, editable values, selected effects, and recorded final statistics intact. Opening the sheet displays those statistics without recalculating them. A valid saved sheet remains viewable in read-only mode when its exact definitions are unavailable.
- Receive clear feedback for invalid input, unsupported template versions, missing dependencies, or calculation failures.

The milestone proves a representative, explicitly specified subset of the base game's sheet data and calculations. It does not promise complete character-generation automation or every rule in the book. The source-review phase defines the exact supported fields, calculations, and examples for human approval.

The first functional milestone was completed on 2026-11-26.

## Second milestone: complete Rogue Trader character sheet

Extend the creature sheet to the complete two-page character sheet printed after page 396 of the 2009 core rulebook (PDF pages 401–402), and add a categorised rulebook library the sheet editor can draw from. The rulebook is the authority on terminology: fields, sections and buttons use its words, such as XP, Adv. Taken, Wounds, Fate Points and Profit Factor. The sheet calculates the mechanics of its editable values and the effects of chosen entries. It does not enforce legal careers, prerequisites or character archetypes; the player and GM agree on those.

The milestone is complete when a user can:

- **G1 Identity.** Edit Character Name, Player Name, Career Path, Rank, Home World, Motivation and Description, and record the Origin Path choices (Home World, Birthright, Lure of the Void, Trials and Travails, Motivation, Career).
- **G2 Characteristics.** Track the four characteristic advances (Simple, Intermediate, Trained, Expert) per characteristic as Adv. Taken. Taking an advance raises the stored characteristic by 5 and its bonus accordingly.
- **G3 Skills.** Choose a level for every skill and specialisation on the sheet. The application calculates each skill's Bonus from that level and its characteristic.
- **G4 Abilities.** Record Talents & Traits, Special Abilities, Psychic Disciplines, Psychic Techniques (Power, Sustain, Range) and Navigator Powers. Apply each entry's mechanical effects, where it has them, to the sheet's calculated values. Entries without one stay on the sheet for reference.
- **G5 Experience.** Edit XP to Spend directly. Purchasing a library item or advance that costs XP updates XP to Spend and Total XP Spent, using the cost for the character's Career Path where the rulebook varies it. XP to Spend may go negative with a notice rather than a block. Rank is derived from Total XP Spent.
- **G6 Profit Factor.** Track Starting, Current and Misfortunes.
- **G7 Movement and Lifting.** Calculate Half Move, Full Move, Charge, Run, Base Leap and Base Jump, and Lift, Carry and Push.
- **G8 Condition.** Track Wounds (Total, Current, Critical Damage, Fatigue), Fate Points (Total, Current), Corruption (Current Points, Degree, Malignancies) and Insanity (Current Points, Degree, Disorders).
- **G9 Equipment.** Track Weapons with every printed field (Name, Class, Damage, Type, Pen, Range, ROF, Clip, Reload, Special Rules), Gear, Acquisitions and Mutations. Mark gear, weapons and armour as equipped. Armour points and Type by location (Head, Right Arm, Left Arm, Body, Right Leg, Left Leg) and Armour Weight derive from equipped armour and are not edited directly. Drugs and other consumables carry a quantity the user decrements when one is used.
- **G10 Self-contained sheets.** Store final calculated values in the sheet. They change only when the user edits values or adds, removes or equips an entry that affects them. Opening a sheet does not recalculate.
- **G11 Rulebook library.** Browse and select the rulebook's skills, talents, traits, career advances and Special Abilities, Origin Path options, psychic disciplines and techniques, Navigator Powers and mutations, weapons, weapon upgrades and ammunition, armour, gear, drugs and consumables, cybernetics, mutations, Malignancies, mental disorders and adversary profiles. Each category is stored separately on disk. An entry carries its own mechanical effects in a form the sheet can apply, with a short description in our own words and a page citation. Entries do not copy the rulebook's prose.
- **G12 Bestiary.** Adversary profiles use the creature sheet schema unless a documented hard conflict prevents it. In this milestone the bestiary is loaded and viewed to confirm its entries work as sheets. Rulebook entries are read-only: the sheet marks each document as a read-only catalog entry or an editable user sheet, and the two live in separate folders on disk. A characteristic printed as a dash is recorded as 0. Weapons and gear the profile lists are pre-populated; open choices such as "any one" stay as text for the GM to resolve. Custom monsters, beasts and characters continue to start from a blank sheet and are saved as editable sheets.
- **G13 Editing.** Edit every manual field on the sheet, select skill levels and characteristic advances, and add items from a searchable picker in the section where they belong.
- **G14 Presentation.** A presentable main page with diagnostic controls available only in a test mode. New and existing sheets open directly into the sheet. The sheet follows the printed two-page layout as closely as practical, with collapsible long lists.

Excluded from the second milestone: starships and Ship Points, Endeavours and Influence, dice rolling, combat and initiative tracking, temporary or timed effects (drug and consumable effects are described but not applied), Acquisition Tests (made at the table from Profit Factor and situational modifiers, so the sheet needs nothing beyond Profit Factor and the Acquisitions list), enforcement of prerequisites or career legality, manual overrides of derived values including armour, and equipping items from view mode (a planned usability follow-up). The roadmap phases record source-review decisions for rules the sheet does not automate.

## Product principles

- Keep player and game master functionality built on shared domain logic and reusable interface components.
- Keep rules and saved data understandable, versioned, and portable.
- Make calculated values traceable to their inputs and rule definitions.
- Preserve user data when validation, calculation, or saving fails.
- Keep system-specific mechanics out of generic application code wherever the declarative model can reasonably express them.
- Prefer a small, verifiable working slice over broad unfinished functionality.

Career/class and selected skills, talents, and traits are user-directed using the rulebook and GM judgment. The first milestone sheet editor offers the reviewed rulebook entries implemented by the application. The application validates data and explicitly supported calculations without enforcing complete character legality. Characters and monsters share creature sheet structure; their roles and chosen features belong to instances.

## Future scope

A separate authoring workflow may let users create traits and effects, publish them to a local feature library, and select those library entries while editing a sheet.

Later milestones may add NPC libraries, campaigns, encounter participants, initiative tracking, virtual dice, consumable and temporary effects, equipping from view mode, starships, copying a read-only catalog entry into an editable custom entry, visual sheet customization, and sharing/import conflict handling. These remain part of the product vision but are outside the first two milestones. The second milestone adds the rulebook library, equipped items and their persistent effects.

## Spec-driven development

Before implementing each phase, create a phase specification under `specs/<date_phase_name>/`. Each specification defines scope, expected behavior, data contracts, acceptance criteria, verification steps, and exclusions. Resolve material uncertainties with the user before implementing dependent behavior.

Keep phases small enough for a human to inspect and verify. Record verification results and any accepted deviations with the phase specification. When a milestone is verified, archive its phase specifications under `specs/milestones/<milestone-id>/`. Update the constitution when a phase would change a constitutional decision; do not silently diverge from it.
