# Corruption and Insanity

Register rows 54–56 and 61–63 in the [field register](README.md#corruption). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                                            |
| --- | ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| CI1 | p. 295 (PDF 299) | Insanity and Corruption Points: both start at 0 and rise in play; reaching 100 ends the character                  |
| CI2 | p. 296 (PDF 300) | Table 10-5: The Insanity Track; Trauma Tests; gaining Disorders at 40, 60 and 80; Rylar Mane example               |
| CI3 | p. 298 (PDF 302) | Disorder severities; removing Insanity Points with xp; Degree of Madness never falls; Table 10-7: Corruption Track |
| CI4 | p. 299 (PDF 303) | Corruption Points; the Malignancy Test; Mutation (begins)                                                          |
| CI5 | p. 300 (PDF 304) | Mutation tests (continued); Rylar Mane example; Table 10-8: Malignancies                                           |

## Fields

| #   | Printed label              | Field              | Kind    | Source           |
| --- | -------------------------- | ------------------ | ------- | ---------------- |
| 54  | Corruption: Current Points | `corruptionPoints` | number  | CI1, CI4         |
| 55  | Corruption: Degree         | `corruptionDegree` | derived | CI3 (Table 10-7) |
| 56  | Malignancies               | `malignancies`     | rows    | CI4, CI5         |
| 61  | Insanity: Current Points   | `insanityPoints`   | number  | CI1, CI2         |
| 62  | Insanity: Degree           | `insanityDegree`   | derived | CI2 (Table 10-5) |
| 63  | Disorders                  | `disorders`        | rows    | CI2, CI3         |

## Insanity rules

- **Rule (CI1).** Insanity Points start at 0 and rise during play. At 100 the character is lost to madness and leaves play, as if killed.
- **Rule (CI2).** The Degree of Madness is read from Table 10-5 by Insanity Points. It also sets the modifier to Trauma Tests, which the sheet does not print.
- **Rule (CI2).** Each 10 Insanity Points gained calls for a Trauma Test. Failure gives a short-term Mental Trauma.
- **Rule (CI2).** A character gains a Minor Disorder at 40 Insanity Points, a Severe one at 60 and an Acute one at 80, matching the Disturbed, Unhinged and Deranged degrees. A new disorder can instead be a worse version of an existing one. The GM chooses, or lets the player choose.
- **Rule (CI3).** With the GM's permission, a character may remove Insanity Points at 100 xp each. The Degree of Madness never falls and disorders are never lost.

Table 10-5, by Insanity Points:

| Insanity Points | Degree of Madness | Trauma modifier (not on the sheet) |
| --------------- | ----------------- | ---------------------------------- |
| 0–9             | Stable            | none                               |
| 10–39           | Unsettled         | +10                                |
| 40–59           | Disturbed         | +0                                 |
| 60–79           | Unhinged          | −10                                |
| 80–99           | Deranged          | −20                                |
| 100 or more     | Terminally Insane | character leaves play              |

The book prints the table in rows of 10; rows with the same degree are merged above. Its Rylar Mane example applies −10 to the test at 10 points, where the table gives +10. The modifier is not a sheet field, so the conflict is recorded but needs no ruling.

**Decision ([OQ-15](open-questions.md#oq-15-insanity-degree-never-falls), 2026-12-09):** because the degree never falls, it is stored. Editing Insanity Points recalculates it as the higher of the stored degree and the degree for the new points. The user may raise or lower it by hand with the GM's agreement, without a marker.

## Corruption rules

- **Rule (CI1, CI4).** Corruption Points start at 0, rise through exposure to the warp, dark rituals, cursed artefacts and daemons, and work almost exactly like Insanity Points. At 100 the character is lost.
- **Rule (CI3).** The Degree of Corruption is read from Table 10-7 by Corruption Points. It also sets the Malignancy Test modifier and the point at which Mutation tests are due.
- **Rule (CI4).** A failed Malignancy Test, a Willpower test, gives a Malignancy rolled on Table 10-8. A repeated result is rerolled.
- **Rule (CI3, CI4, CI5).** Malignancy and Mutation are separate tests; malignancies are the less severe. A Mutation test is due at each rise in degree from Soiled (31) onward, per Table 10-7: the character tests two characteristics of their choice and gains a random Minor Mutation on a failure. The same characteristic cannot be used twice, and the player notes on the sheet which ones have been used.
- **Rule (CI5).** Some Malignancies reduce a characteristic by 1d10, such as Palsy (Agility) and Wasted Frame (Strength). Others apply test penalties or narrative effects.

Table 10-7, by Corruption Points:

| Corruption Points | Degree of Corruption | Malignancy Test (not on the sheet) | Mutation (not on the sheet) |
| ----------------- | -------------------- | ---------------------------------- | --------------------------- |
| 1–30              | Tainted              | +0                                 | none                        |
| 31–60             | Soiled               | −10                                | first test                  |
| 61–90             | Debased              | −20                                | second test                 |
| 91–99             | Profane              | −30                                | third test                  |
| 100 or more       | Damned               | character leaves play              |                             |

The book prints the last row's points as 0, which conflicts with CI1 and with 0 being the starting value; the table above reads it as 100. The book also gives no degree for 0 points. **Decision ([OQ-16](open-questions.md#oq-16-corruption-degree-edges-and-test-timing), 2026-12-09):** 0 points shows a dash; Damned is 100 or more, with a notice that the character leaves play; the degree follows the points both ways; points are not capped.

A Malignancy Test is due for every 10 Corruption Points gained (CI4); the Rylar Mane example (CI5) instead tests at 31, 61 and 91, probably a misprint in the example; the text governs. The sheet does not prompt for any of these tests; it stores the points and the degree (OQ-16).

## Rows

- **Malignancies** are rows naming a Table 10-8 result or a GM's own, with a note of its effect. A characteristic reduction is rolled, so the user changes the stored characteristic directly ([characteristics OQ-5 ruling](characteristics.md)).
- **Disorders** are rows with a name and a severity: Minor, Severe or Acute. Some disorders exist only at some severities.
- **Mutation tests used** have no printed field. **Decision ([OQ-17](open-questions.md#oq-17-recording-mutation-tests), 2026-12-09):** they are recorded as a line in the Mutations list, such as "Mutation tests used: Strength, Fellowship".

The Table 10-8 results and the disorder list are library data for the Phase 29 inventory. Row structure is the Sheet collections contract (Phase 35).

## Calculation and effect needs

- Phase 31: a range lookup from points to a degree name for each track, and a maximum to keep the highest Insanity Degree reached ([OQ-15](open-questions.md#oq-15-insanity-degree-never-falls)).
- Phase 44 stores the fields and degrees; Phase 53 edits points and rows.

## Worked examples

| #    | Source          | Inputs                                                                              | Result                                                                                                                |
| ---- | --------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| IE1  | CI2, boundaries | Insanity Points 0, 9, 10, 39, 40, 59, 60, 79, 80, 99, 100                           | Stable, Stable, Unsettled, Unsettled, Disturbed, Disturbed, Unhinged, Unhinged, Deranged, Deranged, Terminally Insane |
| IE2  | CI2             | Rylar Mane's Insanity Points rise to 10                                             | Unsettled; a Trauma Test is due                                                                                       |
| IE3  | CI2             | His Insanity Points reach 40                                                        | Disturbed; he gains his first, Minor, Disorder                                                                        |
| IE4  | CI3, OQ-15      | Insanity Points 45 (Disturbed). With GM permission, 7 points are removed for 700 xp | Insanity Points 38; the degree stays Disturbed                                                                        |
| CRE1 | CI3, boundaries | Corruption Points 0, 1, 30, 31, 60, 61, 90, 91, 99, 100                             | none (OQ-16), Tainted, Tainted, Soiled, Soiled, Debased, Debased, Profane, Profane, Damned                            |
| CRE2 | CI5             | Rylar Mane's Corruption Points rise to 31                                           | Soiled; his first Malignancy Test and first Mutation test are due                                                     |
| CRE3 | CI5             | He fails a Malignancy Test and rolls Wasted Frame, then rolls 4 on 1d10             | A Malignancies row "Wasted Frame"; the user lowers Strength by 4                                                      |
