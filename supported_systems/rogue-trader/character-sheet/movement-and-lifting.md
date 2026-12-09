# Movement and Lifting

Register rows 44–49 and 77–79 in the [field register](README.md#movement). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                                   |
| --- | ---------------- | --------------------------------------------------------------------------------------------------------- |
| M1  | p. 264 (PDF 268) | Movement: four speeds per round, set by Agility Bonus                                                     |
| M2  | p. 265 (PDF 269) | Table 9-30: Structured Time Movement; traits can modify speeds                                            |
| M3  | p. 266 (PDF 270) | Jumping and Leaping; Standing and Running Vertical Jumps                                                  |
| M4  | p. 267 (PDF 271) | Standing and Running Horizontal Leaps; Carrying, Lifting and Pushing Objects; Carrying and Lifting Weight |
| M5  | p. 268 (PDF 272) | Table 9-33: Carrying, Lifting and Pushing Weights; Pushing Weight; Encumbered Characters                  |
| M6  | p. 368 (PDF 372) | Unnatural Characteristic does not change movement; Unnatural Speed doubles Agility Bonus for movement     |

## Movement rules

- **Rule (M1, M2).** Half Move, Full Move, Charge and Run are metres per round, read from Table 9-30 by Agility Bonus. For Agility Bonus 1 to 10 the table equals AB × 1, × 2, × 3 and × 6, matching the sheet's printed hints. At Agility Bonus 0 the table gives ½, 1, 2 and 3.
- **Rule (M6).** Movement uses the Agility Bonus without Unnatural Agility. Unnatural Speed doubles the Agility Bonus for movement, after other modifiers such as size.
- **Rule (M5).** An Encumbered character reduces Agility Bonus by 1 for movement. Encumbrance is not tracked ([not automated](not-automated.md)).

| Field     | Formula (movement Agility Bonus = MAB) | MAB 0 |
| --------- | -------------------------------------- | ----- |
| Half Move | MAB                                    | 0.5   |
| Full Move | MAB × 2                                | 1     |
| Charge    | MAB × 3                                | 2     |
| Run       | MAB × 6                                | 3     |

The existing `creature-core` template already implements this for Agility Bonus 0 and above. Table 9-30 stops at 10; **Decision ([OQ-9](open-questions.md#oq-9-movement-beyond-the-tables-and-base-jump), 2026-12-09):** the multipliers continue above 10.

## Base Leap and Base Jump

- **Rule (M4).** A Standing Horizontal Leap that succeeds covers metres equal to Strength Bonus, plus half a metre per degree of success. The sheet's hint for Base Leap, SB × 1 m, is this base distance.
- **Rule (M3).** A standing vertical jump reaches about half a metre for an average character. A running vertical jump adds half the Strength Bonus, rounded up, in metres. The book gives no Strength Bonus × 20 cm rule; that hint appears only on the sheet.

| Field     | Proposed formula                             | Status                                                                                                     |
| --------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Base Leap | Strength Bonus metres                        | Rule (M4) and sheet hint agree                                                                             |
| Base Jump | Strength Bonus × 20 cm, shown in centimetres | Decision: sheet hint, not a rule ([OQ-9](open-questions.md#oq-9-movement-beyond-the-tables-and-base-jump)) |

**Decision ([OQ-10](open-questions.md#oq-10-unnatural-bonuses-in-leap-jump-and-lifting), 2026-12-09):** Base Leap, Base Jump and Lifting use the final Strength and Toughness Bonuses, including Unnatural Strength and Unnatural Toughness.

## Lifting rules

- **Rule (M4).** What a character can move depends on Strength Bonus + Toughness Bonus, looked up in Table 9-33. Certain traits may increase these values. Carrying Weight is the most carried without penalty; Lifting Weight the most picked up; Pushing Weight (M5) the most shoved across a smooth surface.
- **Rule (M4, M5).** A Strength Test can raise the sum temporarily by 1 per degree of success. This is a test result, not a sheet value.

The sheet labels Lift, Carry and Push correspond to Maximum Lifting, Carrying and Pushing Weight.

Table 9-33, by the sum of Strength Bonus and Toughness Bonus, in kilograms:

| SB + TB | Carry | Lift  | Push  |
| ------- | ----- | ----- | ----- |
| 0       | 0.9   | 2.25  | 4.5   |
| 1       | 2.25  | 4.5   | 9     |
| 2       | 4.5   | 9     | 18    |
| 3       | 9     | 18    | 36    |
| 4       | 18    | 36    | 72    |
| 5       | 27    | 54    | 108   |
| 6       | 36    | 72    | 144   |
| 7       | 45    | 90    | 180   |
| 8       | 56    | 112   | 225   |
| 9       | 67    | 135   | 270   |
| 10      | 78    | 157   | 315   |
| 11      | 90    | 180   | 360   |
| 12      | 112   | 225   | 450   |
| 13      | 225   | 450   | 900   |
| 14      | 337   | 675   | 1,350 |
| 15      | 450   | 900   | 1,800 |
| 16      | 675   | 1,350 | 2,700 |
| 17      | 900   | 1,800 | 3,600 |
| 18      | 1,350 | 2,700 | 5,400 |
| 19      | 1,800 | 3,600 | 7,200 |
| 20      | 2,250 | 4,500 | 9,000 |

The values do not follow one formula (for example 12 to 13 doubles), so they are a lookup table, not a calculation. **Decision ([OQ-9](open-questions.md#oq-9-movement-beyond-the-tables-and-base-jump)):** sums above 20 use the row for 20 with a notice that the table ends there. Units stay metric.

Calculation needs (Phase 31): add, multiply, a condition for Agility Bonus 0 (exists today), and a range lookup from an integer key to three decimal values. Phase 30 needs decimal numbers with a unit (kg, metres, centimetres). Effect needs (Phase 33): Unnatural Speed doubling the movement Agility Bonus; Unnatural Agility not reaching movement.

## Worked examples

Character examples use the book's generated character on p. 14 (PDF 18): S 41, T 35, Ag 34.

| #   | Source          | Inputs                                       | Result                                                     |
| --- | --------------- | -------------------------------------------- | ---------------------------------------------------------- |
| ME1 | M2, table       | Agility 34, AB 3                             | Half 3, Full 6, Charge 9, Run 18                           |
| ME2 | M2, table       | Agility 7, AB 0                              | Half 0.5, Full 1, Charge 2, Run 3                          |
| ME3 | M6, constructed | Agility 34 with Unnatural Agility (AB 6)     | Movement still uses AB 3: Half 3, Full 6, Charge 9, Run 18 |
| ME4 | M6, constructed | Agility 34 with Unnatural Speed              | MAB 6: Half 6, Full 12, Charge 18, Run 36                  |
| ME5 | M4, constructed | Strength 41, SB 4                            | Base Leap 4 m; Base Jump 80 cm                             |
| LE1 | M5, table       | SB 4 + TB 3 = 7                              | Carry 45 kg, Lift 90 kg, Push 180 kg                       |
| LE2 | M5, constructed | SB 4 with Unnatural Strength (8) + TB 3 = 11 | Carry 90 kg, Lift 180 kg, Push 360 kg                      |
| LE3 | M5, boundary    | Sum 0                                        | Carry 0.9 kg, Lift 2.25 kg, Push 4.5 kg                    |
| LE4 | M5, boundary    | Sum 20                                       | Carry 2,250 kg, Lift 4,500 kg, Push 9,000 kg               |
