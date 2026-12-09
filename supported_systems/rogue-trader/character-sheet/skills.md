# Skills

Register rows 33–34 in the [field register](README.md#skills-and-skills-cont). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages                            | Content                                                                                           |
| --- | -------------------------------- | ------------------------------------------------------------------------------------------------- |
| K1  | p. 74 (PDF 78)                   | Gaining skills, Training and Skill Mastery, Basic and Advanced skills, treating Advanced as Basic |
| K2  | p. 75 (PDF 79)                   | Table 3-1: Skills, with type, characteristic, descriptor and skill-group marks                    |
| K3  | p. 76 (PDF 80)                   | Skill descriptors; Skill Groups                                                                   |
| K4  | pp. 78–88, cited per entry below | Individual skill entries, including each skill group's specialisations; Medicae on p. 83 (PDF 87) |

## Rules

- **Rule (K1).** The first time a skill is acquired it is trained. Acquiring it a second time gives Skill Mastery, +10 to its tests; a third time raises that to +20. A skill cannot be acquired more than three times.
- **Rule (K1).** Basic skills can be used untrained at half the governing characteristic, rounded down. Trained, they use the full characteristic.
- **Rule (K1).** Advanced skills cannot be used untrained. Some sources, usually Origin Path traits, let a character treat an Advanced skill as Basic: it can then be tested untrained at half, rounded down. That is not the same as being trained in it.
- **Rule (K2).** Table 3-1 gives each skill's type and governing characteristic. 20 are Basic: Awareness, Barter, Carouse, Charm, Climb, Command, Concealment, Contortionist, Deceive, Disguise, Dodge, Evaluate, Gamble, Inquiry, Intimidate, Logic, Scrutiny, Search, Silent Move and Swim. The other 28 are Advanced.
- **Rule (K3).** A skill group lists related skills under one entry. Each member is a separate skill, acquired and used on its own; training in Pilot (Flyers) gives nothing in Pilot (Space Craft).

## Sheet columns

**Decision ([OQ-6](open-questions.md#oq-6-the-skill-basic-column-and-bonus), 2026-12-09).**

| Column              | Meaning                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Basic               | The skill can be used untrained. Set from Table 3-1 for Basic skills; the user may also set it for an Advanced skill treated as Basic. |
| Trained, +10%, +20% | One level per skill: untrained, Trained, +10 or +20. The level is a choice; the sheet shows it as the marked boxes up to that level.   |
| Bonus               | The skill's test value: the number the player rolls under.                                                                             |

| Level     | Basic marked              | Basic not marked            |
| --------- | ------------------------- | --------------------------- |
| Untrained | floor(characteristic ÷ 2) | not usable, shown as a dash |
| Trained   | characteristic            | characteristic              |
| +10       | characteristic + 10       | characteristic + 10         |
| +20       | characteristic + 20       | characteristic + 20         |

**Decision ([OQ-7](open-questions.md#oq-7-lip-reading), 2026-12-09).** The level of any skill or specialisation can be raised or lowered directly while editing, with plus and minus buttons, without an XP purchase, for training the GM grants outside the normal route. The edit recalculates the Bonus in the same update and does not change XP.

The characteristic is the stored value from [Characteristics](characteristics.md#calculation). Flat skill bonuses from talents and equipment are effects defined in Phase 33; they add to the Bonus of a usable skill and are marked like modified characteristic bonuses.

Calculation needs (Phase 31): add, floor division, a choice-to-number lookup for the level, and a way to mark a value as not usable rather than 0. Phase 30 needs a choice type for the level and a yes/no type for Basic.

## Printed skills against Table 3-1

The sheet prints 49 skills; Table 3-1 has 48. Characteristics match the table except where noted.

| Difference        | Detail                                                                                                                                                                                              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lip Reading (Per) | Printed on the sheet; not in Table 3-1, the skill entries or the index. Kept as an Advanced Perception skill with a note that it has no rulebook entry ([OQ-7](open-questions.md#oq-7-lip-reading)) |
| Midicae (Int)     | Printed spelling; the skill is Medicae (PDF 87). Ruled in [OQ-1](open-questions.md#oq-1-printed-spellings).                                                                                         |
| Trade (Int)       | Table 3-1 says Intelligence, but the entry (PDF 92) gives each specialisation its own characteristic. [OQ-8](open-questions.md#oq-8-skill-group-details)                                            |

## Skill groups and specialisations

Table 3-1 marks 12 skill groups. The specialisations are listed in each skill's entry. The sheet prints write-in lines for 7 of them.

| Skill group     | Type, characteristic | Entry          | Specialisations listed                                                                                                                                                                                                                   | Sheet lines |
| --------------- | -------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| Ciphers         | Advanced, Int        | p. 78 (PDF 82) | Rogue Trader, Mercenary Cant, Nobilite Family, Astropath Sign, Underworld                                                                                                                                                                | 1           |
| Common Lore     | Advanced, Int        | p. 79 (PDF 83) | Adeptus Arbites, Adeptus Astra Telepathica, Adeptus Mechanicus, Administratum, Ecclesiarchy, Imperial Creed, Imperial Guard, Imperial Navy, Imperium, Koronus Expanse, Navis Nobilite, Rogue Traders, Tech, War                          | 4           |
| Drive           | Advanced, Ag         | p. 81 (PDF 85) | Ground Vehicle, Skimmer/Hover, Walker                                                                                                                                                                                                    | 2           |
| Forbidden Lore  | Advanced, Int        | p. 81 (PDF 85) | Adeptus Mechanicus, Archeotech, Daemonology, Heresy, the Inquisition, Mutants, Navigators, Pirates, Psykers, the Warp, Xenos                                                                                                             | 4           |
| Navigation      | Advanced, Int        | p. 83 (PDF 87) | Surface, Stellar, Warp                                                                                                                                                                                                                   | 1           |
| Performer       | Advanced, Fel        | p. 84 (PDF 88) | Dancer, Musician, Singer, Storyteller                                                                                                                                                                                                    | 2           |
| Pilot           | Advanced, Ag         | p. 84 (PDF 88) | Personal, Flyers, Space Craft                                                                                                                                                                                                            | 3           |
| Scholastic Lore | Advanced, Int        | p. 84 (PDF 88) | Archaic, Astromancy, Beasts, Bureaucracy, Chymistry, Cryptology, Heraldry, Imperial Warrants, Imperial Creed, Judgement, Legend, Navis Nobilite, Numerology, Occult, Philosophy, Tactica Imperialis                                      | 4           |
| Secret Tongue   | Advanced, Int        | p. 86 (PDF 90) | Administratum, Ecclesiarchy, Military, Navigator, Rogue Trader, Tech, Underdeck                                                                                                                                                          | 1           |
| Speak Language  | Advanced, Int        | p. 87 (PDF 91) | Eldar, Explorator Binary, High Gothic, Low Gothic, Ork, Techna-Lingua, Trader's Cant                                                                                                                                                     | 4           |
| Tech-Use        | Advanced, Int        | p. 87 (PDF 91) | None listed, although Table 3-1 marks it as a group                                                                                                                                                                                      | 1           |
| Trade           | Advanced, varies     | p. 88 (PDF 92) | Archaeologist (Int), Armourer (Ag), Astrographer (Ag), Chymist (Int), Cryptographer (Int), Explorator (Int), Linguist (Int), Remembrancer (Ag or Int), Shipwright (Int), Soothsayer (Fel), Technomat (Int), Trader (Fel), Voidfarer (Ag) | 1           |

Names are as printed in each entry's list, with Koronous corrected to Koronus. [OQ-8](open-questions.md#oq-8-skill-group-details) records the naming differences inside entries and the questions about Tech-Use and Trade.

**Decision ([OQ-8](open-questions.md#oq-8-skill-group-details), 2026-12-09).** Tech-Use is a single ordinary skill. Each Trade row uses its specialisation's characteristic; Remembrancer lets the user choose Agility or Intelligence, and a free-text Trade specialisation uses Intelligence. Every skill group is a repeatable set of rows. Each row records the specialisation (chosen from the list, or free text for one the GM allows), its level, its Basic mark and its Bonus. The sheet shows at least as many lines as it prints.

## Worked examples

Constructed from the book's generated character on p. 14 (PDF 18): WS 36, BS 33, S 41, T 35, Ag 34, Int 37, Per 40, WP 39, Fel 33.

| #   | Skill                                                | Basic             | Level           | Bonus                  |
| --- | ---------------------------------------------------- | ----------------- | --------------- | ---------------------- |
| KE1 | Awareness (Per 40)                                   | yes               | untrained       | 20                     |
| KE2 | Awareness (Per 40)                                   | yes               | Trained         | 40                     |
| KE3 | Awareness (Per 40)                                   | yes               | +10             | 50                     |
| KE4 | Awareness (Per 40)                                   | yes               | +20             | 60                     |
| KE5 | Intimidate (S 41)                                    | yes               | untrained       | 20 (20.5 rounded down) |
| KE6 | Ciphers (Int 37)                                     | no                | untrained       | not usable             |
| KE7 | Acrobatics (Ag 34), treated as Basic                 | yes (set by user) | untrained       | 17                     |
| KE8 | Pilot (Flyers) and Pilot (Space Craft), Ag 34        | no                | +10 and Trained | 44 and 34              |
| KE9 | Trade (Armourer, Ag 34) and Trade (Linguist, Int 37) | no                | Trained         | 34 and 37              |
