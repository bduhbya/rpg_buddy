# Character sheet field register

Every field printed on the two-page Rogue Trader character sheet (PDF 401–402, unnumbered, after p. 396), in page order from top left. The [source index](../README.md) records the publication and citation conventions.

Labels are copied exactly as printed. The application corrects the printed Midicae to Medicae and keeps the printed Will Power ([OQ-1](open-questions.md#oq-1-printed-spellings)). The governing pages and rules are recorded in each area document; this register links to it.

## Field kinds

**Decision (approved 2026-12-09).** Each field has one of these kinds. Phase 30 specifies the data types behind them.

| Kind    | Meaning                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------ |
| text    | Free text entered by the user.                                                                         |
| number  | A whole number entered by the user.                                                                    |
| choice  | One value from a fixed list the book defines.                                                          |
| count   | A number of printed marks the user fills, such as the four Adv. Taken circles.                         |
| derived | Calculated from other fields and stored with the sheet. Read-only; editing an input recalculates it.   |
| rows    | A repeatable list of entries, each with its own fields (Phase 35). Printed as a fixed number of lines. |

**Decision (approved 2026-12-09).** Identifiers use lower camel case, matching the existing `creature-core` template (`weaponSkill`, `strengthBonus`, `halfMove`). Rows use a plural collection name.

## Page 1 (PDF 401)

### Header

| #   | Printed label  | Kind         | Proposed identifier | Governed by                                                                                                                                                                                                                                                             |
| --- | -------------- | ------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Character name | text         | `characterName`     | Name, p. 31 (PDF 35). Required. Replaces `displayName` for characters and monsters ([OQ-2](open-questions.md#oq-2-character-name-and-player-name)).                                                                                                                     |
| 2   | Player name    | text         | `playerName`        | No rule. Optional; the player's own name ([OQ-2](open-questions.md#oq-2-character-name-and-player-name)).                                                                                                                                                               |
| 3   | Career Path    | choice       | `careerPath`        | Career, p. 30 (PDF 34): eight Career Paths, detailed in Chapter II. [OQ-3](open-questions.md#oq-3-origin-path-and-career-path-fields)                                                                                                                                   |
| 4   | Rank           | derived      | `rank`              | [Experience and Rank](experience-and-rank.md)                                                                                                                                                                                                                           |
| 5   | Home World     | choice       | `homeWorld`         | The Origin Path chart (PDF 20): six Home Worlds. [OQ-3](open-questions.md#oq-3-origin-path-and-career-path-fields)                                                                                                                                                      |
| 6   | Motivation     | choice       | `motivation`        | Motivation, p. 29 (PDF 33) and Origin Path chart (PDF 20): six Motivations. [OQ-3](open-questions.md#oq-3-origin-path-and-career-path-fields)                                                                                                                           |
| 7   | Description    | choice, text | `description`       | Stage 4: Giving Characters Life, p. 30 (PDF 34); Origin Path chart (PDF 20). Shown as one field; stored as choices `birthright`, `lureOfTheVoid`, `trialsAndTravails` then free text `description` ([OQ-3](open-questions.md#oq-3-origin-path-and-career-path-fields)). |

### Characteristics

Nine characteristics, each printed as a box above four Adv. Taken circles. Strength through Fellowship also have a large unlabelled circle in the left of the box; Weapon Skill and Ballistic Skill have none. The circle is a visual artifact that frames the tens digit of the stored value; the bonus is shown as a label above the box ([OQ-4](open-questions.md#oq-4-the-unlabelled-characteristic-circle)).

| #     | Printed label                                                               | Kind    | Proposed identifier                 | Governed by                                                                                                |
| ----- | --------------------------------------------------------------------------- | ------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 8–16  | Weapon Skill (WS) … Fellowship (Fel)                                        | number  | `weaponSkill` … `fellowship`        | [Characteristics](characteristics.md)                                                                      |
| 17–23 | Bonus, S to Fel (shown as a label above the box; the circle is visual only) | derived | `strengthBonus` … `fellowshipBonus` | [Characteristics](characteristics.md), [OQ-4](open-questions.md#oq-4-the-unlabelled-characteristic-circle) |
| 24–32 | Adv. Taken (four circles each)                                              | count   | `weaponSkillAdvances` …             | [Characteristics](characteristics.md)                                                                      |

The nine characteristics in printed order: Weapon Skill (WS), Ballistic Skill (BS), Strength (S), Toughness (T), Agility (Ag), Intelligence (Int), Perception (Per), Will Power (WP), Fellowship (Fel). The existing identifiers are kept. Will Power is the label and `willpower` the identifier ([OQ-1](open-questions.md#oq-1-printed-spellings)).

Each characteristic box shows the stored, user-editable score. Changing Adv. Taken adds or subtracts 5 from it in the same edit ([OQ-5](open-questions.md#oq-5-how-advances-change-the-stored-characteristic), [Characteristics](characteristics.md#calculation)).

### Skills and Skills (Cont.)

Each skill line has five columns: **Basic**, **Trained**, **+10%**, **+20%** (check boxes) and **Bonus** (a box). The meaning of the Basic column and of Bonus is settled in [Skills](skills.md).

| #   | Printed content                                                                | Kind      | Proposed identifier | Governed by         |
| --- | ------------------------------------------------------------------------------ | --------- | ------------------- | ------------------- |
| 33  | 49 printed skill names, each with Basic, Trained, +10%, +20% and Bonus         | see below | `skills.<skill>`    | [Skills](skills.md) |
| 34  | Write-in specialisation lines under 7 skills (see the table of write-in lines) | rows      | `specialistSkills`  | [Skills](skills.md) |

Per skill line ([OQ-6](open-questions.md#oq-6-the-skill-basic-column-and-bonus)): Basic is a yes/no mark, `skills.<skill>.basic`; Trained, +10% and +20% together are one level, kind choice, `skills.<skill>.level`; Bonus is derived, `skills.<skill>.bonus`. See [Skills](skills.md#sheet-columns).

Printed skills, with the characteristic printed beside each, left column then right:

| Column | Skills as printed                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Left   | Acrobatics (Ag), Awareness (Per), Barter (Fel), Blather (Fel), Carouse (T), Charm (Fel), Chem-Use (Int), Ciphers (Int), Climb (S), Command (Fel), Commerce (Fel), Common Lore (Int), Concealment (Ag), Contortionist (Ag), Deceive (Fel), Demolition (Int), Disguise (Fel), Dodge (Ag), Drive (Ag), Evaluate (Int), Forbidden Lore (Int), Gamble (Int), Inquiry (Fel), Interrogation (WP), Intimidate (S), Invocation (WP) |
| Right  | Lip Reading (Per), Literacy (Int), Logic (Int), Midicae (Int), Navigation (Int), Performer (Fel), Pilot (Ag), Psyniscience (Per), Scholastic Lore (Int), Scrutiny (Per), Search (Per), Secret Tongue (Int), Security (Ag), Shadowing (Ag), Silent Move (Ag), Sleight of Hand (Ag), Speak Language (Int), Survival (Int), Swim (S), Tech-Use (Int), Tracking (Int), Trade (Int), Wrangling (Int)                            |

That is 26 left and 23 right. Seven skills have printed write-in lines for specialisations:

| Skill                 | Printed lines                                                    |
| --------------------- | ---------------------------------------------------------------- |
| Common Lore (Int)     | 4 blank lines below the name; the name line has no boxes         |
| Drive (Ag)            | The name line with boxes, then 1 blank line                      |
| Forbidden Lore (Int)  | 4 blank lines below the name; the name line has no boxes         |
| Performer (Fel)       | 2 blank lines below the name; the name line has no boxes         |
| Pilot (Ag)            | The name line with a write-in rule and boxes, then 2 blank lines |
| Scholastic Lore (Int) | 4 blank lines below the name; the name line has no boxes         |
| Speak Language (Int)  | 4 blank lines below the name; the name line has no boxes         |

Secret Tongue and Trade are printed as single lines ([Skills](skills.md) records whether they are specialist).

### Centre column

| #   | Printed label                                               | Kind | Proposed identifier  | Governed by                                                 |
| --- | ----------------------------------------------------------- | ---- | -------------------- | ----------------------------------------------------------- |
| 35  | Talents & Traits                                            | rows | `talentsAndTraits`   | Library inventory (Phase 29): Talents and Traits            |
| 36  | Special Abilities                                           | rows | `specialAbilities`   | Library inventory (Phase 29): Career Path Special Abilities |
| 37  | Psychic Disciplines                                         | rows | `psychicDisciplines` | Library inventory (Phase 29): psychic disciplines           |
| 38  | Psychic Techniques: Power, Sustain, Range (6 printed lines) | rows | `psychicTechniques`  | Library inventory (Phase 29): psychic techniques            |

### Experience Points

| #   | Printed label  | Kind   | Proposed identifier | Governed by                                   |
| --- | -------------- | ------ | ------------------- | --------------------------------------------- |
| 39  | XP to Spend    | number | `xpToSpend`         | [Experience and Rank](experience-and-rank.md) |
| 40  | Total XP Spent | number | `totalXpSpent`      | [Experience and Rank](experience-and-rank.md) |

### Profit Factor

| #   | Printed label                            | Kind   | Proposed identifier    | Governed by                       |
| --- | ---------------------------------------- | ------ | ---------------------- | --------------------------------- |
| 41  | Starting                                 | number | `startingProfitFactor` | [Profit Factor](profit-factor.md) |
| 42  | Current                                  | number | `currentProfitFactor`  | [Profit Factor](profit-factor.md) |
| 43  | Misfortunes (with 2 further blank lines) | rows   | `misfortunes`          | [Profit Factor](profit-factor.md) |

## Page 2 (PDF 402)

### Movement

Each box prints its formula in small type, reproduced here.

| #   | Printed label | Printed hint | Kind    | Proposed identifier | Governed by                                     |
| --- | ------------- | ------------ | ------- | ------------------- | ----------------------------------------------- |
| 44  | Half Move     | AB x1        | derived | `halfMove`          | [Movement and Lifting](movement-and-lifting.md) |
| 45  | Full Move     | AB x2        | derived | `fullMove`          | [Movement and Lifting](movement-and-lifting.md) |
| 46  | Charge        | AB x3        | derived | `chargeMove`        | [Movement and Lifting](movement-and-lifting.md) |
| 47  | Run           | AB x6        | derived | `runMove`           | [Movement and Lifting](movement-and-lifting.md) |
| 48  | Base Leap     | SB x1m       | derived | `baseLeap`          | [Movement and Lifting](movement-and-lifting.md) |
| 49  | Base Jump     | SB x20 cm    | derived | `baseJump`          | [Movement and Lifting](movement-and-lifting.md) |

### Characteristics (repeated)

Page 2 repeats the Characteristics block of page 1 exactly: nine boxes, seven circles and nine Adv. Taken rows. **Decision (approved 2026-12-09):** these are the same fields as #8–32, shown twice, not separate values.

### Weapon (five printed blocks)

| #   | Printed label                                                                         | Kind | Proposed identifier                       | Governed by                           |
| --- | ------------------------------------------------------------------------------------- | ---- | ----------------------------------------- | ------------------------------------- |
| 50  | Weapon block: Name, Class, Damage, Type, Pen, Range, ROF, Clip, Reload, Special Rules | rows | `weapons` (one row per block, ten fields) | Library inventory (Phase 29): weapons |

### Right column

| #   | Printed label | Kind | Proposed identifier | Governed by                             |
| --- | ------------- | ---- | ------------------- | --------------------------------------- |
| 51  | Gear          | rows | `gear`              | Library inventory (Phase 29): gear      |
| 52  | Acquisitions  | rows | `acquisitions`      | [Profit Factor](profit-factor.md)       |
| 53  | Mutations     | rows | `mutations`         | Library inventory (Phase 29): mutations |

### Corruption

| #   | Printed label  | Kind    | Proposed identifier | Governed by                                           |
| --- | -------------- | ------- | ------------------- | ----------------------------------------------------- |
| 54  | Current Points | number  | `corruptionPoints`  | [Corruption and Insanity](corruption-and-insanity.md) |
| 55  | Degree         | derived | `corruptionDegree`  | [Corruption and Insanity](corruption-and-insanity.md) |
| 56  | Malignancies   | rows    | `malignancies`      | [Corruption and Insanity](corruption-and-insanity.md) |

### Wounds

| #   | Printed label   | Kind   | Proposed identifier | Governed by                                  |
| --- | --------------- | ------ | ------------------- | -------------------------------------------- |
| 57  | Total           | number | `totalWounds`       | [Wounds and Fate Points](wounds-and-fate.md) |
| 58  | Current         | number | `currentWounds`     | [Wounds and Fate Points](wounds-and-fate.md) |
| 59  | Critical Damage | number | `criticalDamage`    | [Wounds and Fate Points](wounds-and-fate.md) |
| 60  | Fatigue         | number | `fatigue`           | [Wounds and Fate Points](wounds-and-fate.md) |

### Insanity

| #   | Printed label  | Kind    | Proposed identifier | Governed by                                           |
| --- | -------------- | ------- | ------------------- | ----------------------------------------------------- |
| 61  | Current Points | number  | `insanityPoints`    | [Corruption and Insanity](corruption-and-insanity.md) |
| 62  | Degree         | derived | `insanityDegree`    | [Corruption and Insanity](corruption-and-insanity.md) |
| 63  | Disorders      | rows    | `disorders`         | [Corruption and Insanity](corruption-and-insanity.md) |

### Armour

Six locations on a figure, each with its hit-location roll range printed under the name, an armour points box and a TYPE line.

| #     | Printed label   | Kind          | Proposed identifier                      | Governed by         |
| ----- | --------------- | ------------- | ---------------------------------------- | ------------------- |
| 64–65 | Head 1–10       | derived, text | `armour.head.points`, `armour.head.type` | [Armour](armour.md) |
| 66–67 | Right Arm 11–20 | derived, text | `armour.rightArm.points`, `.type`        | [Armour](armour.md) |
| 68–69 | Left Arm 21–30  | derived, text | `armour.leftArm.points`, `.type`         | [Armour](armour.md) |
| 70–71 | Body 31–70      | derived, text | `armour.body.points`, `.type`            | [Armour](armour.md) |
| 72–73 | Right Leg 71–85 | derived, text | `armour.rightLeg.points`, `.type`        | [Armour](armour.md) |
| 74–75 | Left Leg 86–100 | derived, text | `armour.leftLeg.points`, `.type`         | [Armour](armour.md) |
| 76    | Armour Weight   | derived       | `armourWeight`                           | [Armour](armour.md) |

Points, Type and Armour Weight are derived from equipped armour rows ([OQ-18](open-questions.md#oq-18-deriving-armour-by-location), 2026-12-09); see [Armour](armour.md#derivation).

### Lifting

| #   | Printed label | Kind    | Proposed identifier | Governed by                                     |
| --- | ------------- | ------- | ------------------- | ----------------------------------------------- |
| 77  | Lift          | derived | `lift`              | [Movement and Lifting](movement-and-lifting.md) |
| 78  | Carry         | derived | `carry`             | [Movement and Lifting](movement-and-lifting.md) |
| 79  | Push          | derived | `push`              | [Movement and Lifting](movement-and-lifting.md) |

### Fate Points

| #   | Printed label | Kind   | Proposed identifier | Governed by                                  |
| --- | ------------- | ------ | ------------------- | -------------------------------------------- |
| 80  | Total         | number | `totalFatePoints`   | [Wounds and Fate Points](wounds-and-fate.md) |
| 81  | Current       | number | `currentFatePoints` | [Wounds and Fate Points](wounds-and-fate.md) |

## Field count

Counted against the printed pages for [V3](../../../specs/2026-12-08_character-sheet-source-review/validation.md#v3-field-register-complete-cs-r2-cs-c2).

| Section                       | Printed fields                                                               | Register rows |
| ----------------------------- | ---------------------------------------------------------------------------- | ------------- |
| Header                        | 7                                                                            | 1–7           |
| Characteristics               | 9 boxes, 7 circles (visual only; bonuses shown as labels), 9 Adv. Taken rows | 8–32          |
| Skills                        | 49 skill lines; write-in lines under 7 skills                                | 33–34         |
| Centre column                 | 3 lists and 6 Psychic Technique lines                                        | 35–38         |
| Experience Points             | 2                                                                            | 39–40         |
| Profit Factor                 | 3 labelled lines and 2 blank lines                                           | 41–43         |
| Movement                      | 6                                                                            | 44–49         |
| Characteristics (repeated)    | the same 25 fields                                                           | 8–32          |
| Weapon                        | 5 blocks of 10 fields                                                        | 50            |
| Gear, Acquisitions, Mutations | 3 lists                                                                      | 51–53         |
| Corruption                    | 3                                                                            | 54–56         |
| Wounds                        | 4                                                                            | 57–60         |
| Insanity                      | 3                                                                            | 61–63         |
| Armour                        | 6 locations × (points, TYPE) and Armour Weight                               | 64–76         |
| Lifting                       | 3                                                                            | 77–79         |
| Fate Points                   | 2                                                                            | 80–81         |
