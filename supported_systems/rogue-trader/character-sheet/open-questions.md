# Open questions

Places where the book is ambiguous or silent, or where the application must choose. Each has a proposal; none is applied until the user rules on it. Rulings are recorded here with their date and move into the area documents as **Decision** statements.

Status: OQ-1 to OQ-11 ruled (Steps 1 and 2). OQ-1 to OQ-19 ruled. Step 3's questions, OQ-12 to OQ-19, were ruled on 2026-12-09.

## OQ-1 Printed spellings

The character sheet (PDF 401) prints two names differently from the rules text:

- **Midicae (Int)** on the sheet; the index lists the skill as Medicae (p. 395, PDF 399).
- **Will Power (WP)** on the sheet; the rules text and the existing template label use Willpower.

**Proposal:** treat Midicae as a printing error and label the skill Medicae. Keep the existing label Willpower and identifier `willpower`, with the abbreviation WP.

**Ruling (2026-12-09):**

- **Decision:** the skill is labelled Medicae. Midicae is a printing error on the sheet.
- **Decision:** the characteristic is labelled Will Power, as printed on the sheet, because it matches the abbreviation WP. The identifier stays `willpower`. The template label changes from Willpower to Will Power when the characteristics template phase next edits it.

## OQ-2 Character name and player name

The sheet has Character name and Player name. The existing `creature-core` template has one required `displayName` shared by characters and monsters. The book has no rule for player name.

**Proposal:** keep `displayName` as the sheet's identity and label it Character name on character sheets. Add Player name as optional text.

**Ruling (2026-12-09):**

- **Decision:** rename `displayName` to `characterName`, labelled Character name. It stays the one required name field for characters and monsters alike.
- **Decision:** add `playerName`, labelled Player name: optional text where the player enters their own name.
- The rename touches the instance contract, schemas, examples, the template, application code and tests (31 files use `displayName` today). It is a contract change, so it belongs to the sheet format phase (Phase 37) or an earlier contract phase, not to this documentation phase.

## OQ-3 Origin Path and Career Path fields

The sheet prints Career Path, Home World and Motivation. The Origin Path chart (PDF 20) has six steps: Home World, Birthright, Lure of the Void, Trials and Travails, Motivation and Career. Birthright, Lure of the Void and Trials and Travails have no field on the sheet.

**Proposal:** Career Path, Home World and Motivation are choices from the book's lists (eight Career Paths, six Home Worlds, six Motivations). The other three Origin Path steps are not recorded on the sheet in this milestone; their effects appear through the entries they grant, which Phase 29 inventories. Choosing an option records it only; applying its effects is Phase 29's question.

**Ruling (2026-12-09):** the proposal is accepted with one change to the Description field.

- **Decision:** Career Path, Home World and Motivation are choices from the book's lists. Choosing one records it; whether its effects apply automatically is decided in Phase 29.
- **Decision:** Birthright, Lure of the Void and Trials and Travails are recorded as part of Description, for the player's reference. Each is a choice from its row of the Origin Path chart (PDF 20):
  - Birthright: Scavenger, Scapegrace, Stubjack, Child of the Creed, Savant, Vaunted.
  - Lure of the Void: Tainted, Criminal, Renegade, Duty Bound, Zealot, Chosen by Destiny.
  - Trials and Travails: The Hand of War, Press-ganged, Calamity, Ship-lorn, Dark Voyage, High Vendetta.
- **Decision:** Description is stored as four separate fields (`birthright`, `lureOfTheVoid`, `trialsAndTravails` and the free text `description`) but presented on the sheet as one Description field. The three Origin Path entries come first, followed by the player's free text for flavour.

## OQ-4 The unlabelled characteristic circle

On both pages, Strength through Fellowship have a large unlabelled circle inside the box; Weapon Skill and Ballistic Skill have none. The book does not label it on the sheet. The characteristic bonus (tens digit, p. 14) is the value the sheet would need there, and Weapon Skill and Ballistic Skill bonuses are rarely used.

**Proposal:** the circle shows the characteristic bonus. Calculate and store bonuses for the seven characteristics with a circle. Weapon Skill and Ballistic Skill bonuses are not stored unless a later rule needs them. [Characteristics](characteristics.md) confirms the bonus rule in Step 2.

**Ruling (2026-12-09):**

- **Decision:** the circle is a visual artifact only, with no field behind it. The characteristic is one stored number. For Strength through Fellowship, the tens digit of that number is drawn inside the circle and the units digit beside it, as on the paper sheet. Weapon Skill and Ballistic Skill are drawn as plain numbers. Scores below 10 show 0 in the circle; scores of 100 or more show 10.
- **Decision:** the characteristic bonus is a derived, stored value, always shown as a small label above the box with its final calculated value, for example `TB 8`. Bonuses are stored for the seven characteristics with a circle unless a rule found later needs Weapon Skill or Ballistic Skill Bonus.
- **Decision:** when anything modifies the bonus beyond the tens digit, the label carries a small marker such as `TB 8*`. Hovering over the label, or giving it keyboard focus, opens a short list of every modifier and its effect, for example the Unnatural Toughness ×2 multiplier. An unmodified bonus has no marker.
- **Decision:** screen readers read the value and the bonus as separate labelled items, for example "Toughness 42, Toughness Bonus 8"; the circle is hidden from them.
- **Fallback:** if drawing the digit in the circle proves messy in the interface phase, keep the current layout of a plain value with the bonus labelled above it. The data is the same either way.

## OQ-5 How advances change the stored characteristic

Mission G2 says taking an advance raises the stored characteristic by 5. The book (p. 37, PDF 41) adds 5 per advance, up to four. If the sheet only stored the final score, removing a mistaken advance would need the user to subtract 5 by hand. The book describes a 0–100 scale (p. 14, PDF 18) but sets no limit on advanced scores.

**Proposal:** store each characteristic's starting score (generated, after Origin Path changes) and its Adv. Taken count (0–4). The characteristic is derived as starting score + 5 × advances, plus flat effects, so adding or removing an advance always moves it by exactly 5. Scores are not capped at 100.

**Ruling (2026-12-09):** the proposal is replaced.

- **Decision:** each characteristic is stored as its current, final value, which the user can always edit. This lets a player record GM-approved custom changes that are not in the rulebook.
- **Decision:** Adv. Taken is stored separately (0–4). Adding or removing an advance during editing adds or subtracts 5 from the stored characteristic immediately, as one atomic edit. Usually advances are only added; removal covers a GM taking one away.
- **Decision:** no starting score is stored, and nothing is recalculated on load.
- **Decision:** scores are not capped at 100. The electronic sheet behaves like a written one: calculations happen only during an edit, and the results are stored in a static sheet.

## OQ-6 The skill Basic column and Bonus

The sheet's skill columns are Basic, Trained, +10%, +20% and Bonus. The book does not explain them. Bonus could mean the full test value or only the mastery bonus (+10, +20). Mission G3 says the Bonus is calculated from the level and the characteristic, which fits the full test value.

**Proposal:** Basic marks a skill usable untrained: set automatically for the 20 Basic skills in Table 3-1, and settable by the user for an Advanced skill treated as Basic. Trained, +10% and +20% together are one level choice. Bonus is the full test value (see [Skills](skills.md#sheet-columns)); an untrained skill without Basic shows a dash.

**Ruling (2026-12-09):** the proposal is accepted as written.

- **Decision:** Basic marks a skill usable untrained. It is set for the 20 Basic skills in Table 3-1, and the user may set it for an Advanced skill treated as Basic.
- **Decision:** Trained, +10% and +20% are one level choice: untrained, Trained, +10 or +20.
- **Decision:** Bonus is the full test value. Untrained with Basic: half the characteristic, rounded down. Untrained without Basic: a dash. Trained: the characteristic; +10 and +20 add to it.
- **Decision:** flat skill bonuses from entries are added to Bonus (Phase 33) and shown with the same marker and modifier list as characteristic bonuses ([OQ-4](#oq-4-the-unlabelled-characteristic-circle)).

## OQ-7 Lip Reading

The sheet prints Lip Reading (Per). Rogue Trader has no such skill: it is absent from Table 3-1, the skill entries (Invocation is followed by Literacy on p. 83, PDF 87) and the index.

**Proposal:** keep the printed line so the sheet matches the page, as an Advanced skill governed by Perception, with a note that the book has no entry for it. The alternative is to drop it.

**Ruling (2026-12-09):**

- **Decision:** keep Lip Reading as an Advanced skill governed by Perception, with a note that the core rulebook has no entry for it. Lip reading takes real training to do with any competence.
- **Decision:** the user can raise or lower any skill's level directly while editing, with plus and minus buttons, without buying it. This covers GM-granted training for a story reason or an event in a session. Like every manual edit, the change recalculates the skill's Bonus in the same update. A manual change does not touch XP; spending XP is the separate purchase workflow.

## OQ-8 Skill group details

- Table 3-1 marks 12 skill groups, but the sheet prints write-in lines for only 7. Ciphers, Navigation, Secret Tongue, Tech-Use and Trade are single lines.
- Tech-Use is marked as a group in Table 3-1 but its entry lists no specialisations.
- Trade's entry gives each specialisation its own characteristic (Remembrancer: Agility or Intelligence); the sheet prints Trade (Int).
- Names differ inside some entries: Ciphers lists Nobilite Family and Astropath Sign but describes Nobilite Encoding and Astropath; Secret Tongue lists Underdeck but describes Underdecks; Common Lore prints Koronous Expanse.

**Proposal:**

- Every skill group, including Ciphers, Navigation, Secret Tongue and Trade, is a repeatable set of rows. Each row has a specialisation chosen from the book's list or typed freely, a level, the Basic mark and the Bonus.
- Tech-Use is a single ordinary skill.
- Each Trade row uses its specialisation's characteristic; Remembrancer lets the user choose Agility or Intelligence. A free-text Trade specialisation uses Intelligence.
- Specialisation names follow each entry's own list, with Koronous corrected to Koronus.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.

## OQ-9 Movement beyond the tables and Base Jump

- Table 9-30 stops at Agility Bonus 10 and Table 9-33 at a sum of 20.
- The sheet prints Base Jump as SB × 20 cm, but the book's jump rules (p. 266, PDF 270) give an average standing jump of about half a metre and add half the Strength Bonus for a running jump. No rule supports SB × 20 cm.

**Proposal:**

- Above Agility Bonus 10, movement continues the multipliers (Half = AB, Full = 2 × AB, Charge = 3 × AB, Run = 6 × AB).
- Above a sum of 20, Lifting uses the row for 20 and shows a notice that the table ends there.
- Base Jump follows the sheet's hint, Strength Bonus × 20 cm, with a note that the hint comes from the sheet rather than the rules.

**Ruling (2026-12-09):**

- **Decision:** above Agility Bonus 10, movement continues the multipliers.
- **Decision:** above a sum of 20, Lifting uses the row for 20 and shows a notice that the table ends there and the GM decides.
- **Decision:** Base Jump is Strength Bonus × 20 cm, as the sheet prints, with a note that the hint comes from the sheet rather than the rules. It scales sensibly: about 40 cm at Strength Bonus 2 (the rules' average of about half a metre), 60–80 cm for typical starting characters, and superhuman only with Unnatural Strength.
- **Decision:** units stay metric, as in the book. No imperial conversions are shown.

## OQ-10 Unnatural bonuses in Leap, Jump and Lifting

The book excludes Unnatural Characteristic only from movement based on the Agility Bonus (p. 368, PDF 372). Lifting says certain traits may increase its values (p. 267, PDF 271). It says nothing about leaping or jumping.

**Proposal:** Base Leap, Base Jump and Lifting use the final bonuses, including Unnatural Strength and Unnatural Toughness. Half Move, Full Move, Charge and Run use the Agility Bonus without Unnatural Agility, doubled by Unnatural Speed. See examples ME3–ME5 and LE2 in [Movement and Lifting](movement-and-lifting.md#worked-examples).

**Ruling (2026-12-09):** the proposal is accepted as written. **Decision:** Base Leap, Base Jump and Lifting use the final bonuses, including Unnatural Strength and Unnatural Toughness. The four movement speeds use the Agility Bonus without Unnatural Agility, doubled by Unnatural Speed.

## OQ-11 Rank outside Table 2-2

Table 2-2 covers Total XP Spent from 5,000 to 34,999. Characters start at 4,500 counted as spent and reach 5,000 once the starting 500 xp is spent (p. 30, PDF 34). Nothing covers 35,000 or more.

**Proposal:** Total XP Spent is editable directly and defaults to 4,500 on a new character. Below 5,000, Rank shows a dash with a notice that creation is incomplete. From 35,000, Rank stays 8 with a notice that the table ends there.

**Ruling (2026-12-09):** the proposal is accepted as written. **Decision:** Total XP Spent is editable directly. A new character starts with Total XP Spent 4,500 and XP to Spend 500. Below 5,000, Rank shows a dash with a notice that the starting 500 xp is not yet spent. From 35,000, Rank stays 8 with a notice that Table 2-2 ends there and the GM decides.

## OQ-12 Current Wounds and Damage

The sheet prints Wounds Total, Current and Critical Damage. The book (p. 250, PDF 254) treats Wounds as a threshold and records injury as accumulated Damage; it never mentions current Wounds. See [Wounds and Fate Points](wounds-and-fate.md#wounds-rules).

**Proposal:**

- Current is the Wounds remaining: Total minus Damage. The user edits it as the character is hurt or heals. A new character starts with Current equal to Total.
- Current stays between 0 and Total. A value outside that range is saved with a notice, as the user may be recording a GM ruling.
- Damage beyond Total is entered as Critical Damage, a separate count the user edits.
- When the user changes Total, for example by buying Wounds with xp, Current changes by the same amount in the same edit, so the Damage taken is unchanged. This matches the atomic edit for advances ([OQ-5](#oq-5-how-advances-change-the-stored-characteristic)).

The alternative is to store Damage and derive Current as Total minus Damage, which is closer to the book but differs from the printed sheet.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.

- **Decision:** Total is the most Wounds the character can have. Current falls as the character takes Damage and rises as they heal. Once Current reaches 0, further Damage accumulates as Critical Damage.
- **Note for a later in-play milestone:** these values, and equipped gear, will be changed often during play, not only in a dedicated editing session. The ruling is compatible with that: each change is a single-field edit, or an atomic edit of a related pair, and recalculates in the same edit. Recording a hit only needs the new Current, and Critical Damage once Current is 0. An in-play helper could later take a Damage amount and split it between Current and Critical Damage without changing the stored fields. Equipping or unequipping armour is an edit that rederives the armour values ([OQ-18](#oq-18-deriving-armour-by-location)).

## OQ-13 Fatigue notices

Fatigue is counted in levels. Any Fatigue gives −10 to all tests, and levels beyond the Toughness Bonus leave the character unconscious (p. 251, PDF 255).

**Proposal:**

- Fatigue is a whole number of 0 or more that the user edits.
- At 1 or more, the sheet shows a notice that all tests take −10. The penalty is not applied to characteristic or skill values, because it is a test modifier, not a change to the sheet.
- Above the Toughness Bonus, the sheet shows a notice that the character is unconscious. Unconsciousness time and recovery are not tracked.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.

- **Under consideration for the interface phase:** how the −10 reminder is shown. One option is a small marker on the Fatigue field whose hover, or keyboard focus, explains the penalty to all tests, like the modifier marker in [OQ-4](#oq-4-the-unlabelled-characteristic-circle). The other is a visible notice on the sheet whenever Fatigue is 1 or more, if it fits the layout cleanly. Either way, the penalty is not applied to stored or displayed values.

## OQ-14 Current and Total Fate Points

Total is the permanent count; Current is what is left this session. Spent points return at the start of the next session; burning permanently lowers the count and may use a point already spent (p. 233, PDF 237). The application has no idea of a session. See [Wounds and Fate Points](wounds-and-fate.md#fate-points-rules).

**Proposal:**

- Both are whole numbers of 0 or more that the user edits. A new character starts with Current equal to Total.
- When the user lowers Total below Current, Current is lowered to match in the same edit. Raising Total does not change Current.
- Current above Total is otherwise not allowed.
- Restoring spent points at the start of a session is a manual edit; there is no session reset.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.

- **Note for a later in-play milestone:** actions such as Spend, Burn and Restore all could be added as shortcuts that write the same two fields, so this ruling does not need to change for them.

## OQ-15 Insanity Degree never falls

The Degree of Madness is read from Table 10-5 by Insanity Points, but a character who removes Insanity Points with xp never goes down a degree (p. 298, PDF 302). After points are removed, the degree no longer matches the current points.

**Proposal:**

- Insanity Degree is stored and recalculated whenever Insanity Points are edited, as the higher of the stored degree and the degree for the new points. It never falls automatically.
- The user can lower the degree by hand for a GM ruling or to correct a mistake, with the same marker and explanation as other modified values ([OQ-4](#oq-4-the-unlabelled-characteristic-circle)).
- At 100 or more, the degree is Terminally Insane and the sheet shows a notice that the character leaves play. Points are not capped.
- Removing points for 100 xp each is not automated; the user edits Insanity Points and XP to Spend.

**Ruling (2026-12-09):** the proposal is accepted with one change.

- **Decision:** when Insanity Points are edited, the degree is recalculated in the same edit as the higher of the stored degree and the degree for the new points. Adding points can raise it; removing points never lowers it.
- **Decision:** the user can raise or lower the degree by hand, with the GM's agreement. A manual change carries no marker or modifier list; it is simply the stored value.
- **Decision:** at 100 or more, the degree is Terminally Insane with a notice that the character leaves play. Points are not capped. Removing points for xp is not automated.
- **Under consideration for the interface phase:** whenever an edit changes other fields, the sheet tells the user which ones, by their display names. Examples are an advance changing the characteristic (OQ-5), Insanity Points raising the degree, Total Wounds moving Current (OQ-12), and Total Fate Points lowering Current (OQ-14). It could be a pop-up that disappears by itself, or one with a "don't show again" option. This is an idea, not a decision.

## OQ-16 Corruption Degree edges and test timing

Table 10-7 (p. 298, PDF 302) starts at 1 point and prints its last row, Damned, at 0 points. The rules say reaching 100 Corruption Points ends the character (p. 295, PDF 299), and every character starts at 0. The text asks for a Malignancy Test for every 10 points gained (p. 299, PDF 303), but the example (p. 300, PDF 304) tests at 31, 61 and 91, matching the table's bands.

**Proposal:**

- At 0 Corruption Points, Corruption Degree shows a dash.
- Damned is read as 100 or more, a printing error for 0. The sheet shows a notice that the character leaves play. Points are not capped.
- Corruption Degree follows the points both ways. The book has no way to remove Corruption Points, so the user edits them only to correct mistakes or record a GM ruling.
- The sheet does not prompt for Malignancy, Mutation or Trauma Tests, so the timing conflict needs no ruling here. It is recorded for the GM.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.

- **Reading of the test rules, for reference:** Malignancy and Mutation are separate tests. A Malignancy Test is due for every 10 Corruption Points gained, as the text says. A Mutation test is due at each rise in Corruption Degree from Soiled (31) onward, as Table 10-7 shows. Malignancies are less severe than mutations. The Rylar Mane example's Malignancy Tests at 31, 61 and 91 differ from the text and are probably a misprint in the example; the text governs.
- **Decision:** the sheet stores Corruption Points and the degree only. Following the test rules is up to the player and GM.

## OQ-17 Recording Mutation tests

The rules tell the player to note on the sheet which characteristics they have already tested against Mutation (p. 300, PDF 304). The sheet has no field for it.

**Proposal:** record it as a line in the Mutations list on page 2, for example "Mutation tests used: Strength, Fellowship". No new field is added.

The alternative is a dedicated choice field listing the characteristics already used.

**Ruling (2026-12-09):** the proposal is accepted as written. **Decision:** the characteristics already used for Mutation tests are recorded as a line in the Mutations list, for example "Mutation tests used: Strength, Fellowship". No new field is added.

## OQ-18 Deriving armour by location

Mission goal G9 derives armour points, Type and Armour Weight from equipped armour. Pieces do not stack: the highest Armour Points covering a location apply (p. 137, PDF 141). The book does not say what Type shows when several pieces cover a location, or what Armour Weight includes. See [Armour](armour.md#derivation).

**Proposal:**

- Points for a location are the highest Armour Points among equipped pieces covering it, with +1 for Best craftsmanship, or 0.
- Type is the name of the piece giving those points. On a tie, the tied names are joined by " / ". With no piece, it is blank.
- Armour Weight is the total weight of all equipped pieces, with each Best piece at half weight.
- Situational rules do not change stored values and are shown as notes: Good craftsmanship (+1 against the first attack each round), Primitive armour (half against non-Primitive weapons), Flak against Blast, −30 to Concealment and Silent Move at 7 or more points, and Poor armour's −10 to Agility tests.
- The register's armour kinds are confirmed: points derived, Type derived text, Armour Weight derived.

**Ruling (2026-12-09):** a revised proposal is accepted. While reviewing this question, p. 139 (PDF 143) was inspected: power armour's weight does not count toward carrying, and power armour adds to Strength and size while the full suit is worn. Armour does not protect differently by damage type; only the Primitive, Flak and Power groups carry rules of their own.

- **Decision:** points, Type, the tie rule, the situational notes and the confirmed field kinds are as proposed above.
- **Decision:** each armour row records its Table 5-12 group (Primitive, Flak, Mesh, Carapace, Power or Other), so the situational notes and the power armour exceptions come from the row, not from its name.
- **Decision:** Armour Weight is the total of equipped pieces, Best pieces at half weight, leaving out power armour.
- **Decision:** power armour's Strength and size bonus is an effect while the full suit is worn, recorded for Phase 33 and Phase 76.
- **Decision:** equipping or unequipping a piece rederives the armour values in the same edit, including in a later in-play milestone.

## OQ-19 Profit Factor on each sheet and Misfortunes

Profit Factor belongs to the whole group (p. 271, PDF 275), but the sheet prints it on each character. The book asks the GM to note the Profit Factor lost with each Misfortune (p. 283, PDF 287). Current Profit Factor cannot be calculated because Awards and Endeavours are not recorded.

**Proposal:**

- Each sheet stores its own Starting and Current Profit Factor, as on paper. The application has no group record; keeping the group's sheets in step is up to the players.
- Starting and Current are numbers the user edits. A new character starts with Current equal to Starting.
- Each Misfortune row has a description and an optional Profit Factor cost. Adding, changing or removing a row does not change Current Profit Factor; the user edits Current, because the GM decides how much of a loss is restored.

The alternative is for adding a Misfortune row to lower Current by its cost in the same edit.

**Ruling (2026-12-09):** the proposal is accepted as written; each point above is a **Decision**.
