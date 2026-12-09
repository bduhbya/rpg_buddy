# Characteristics and advances

Register rows 8–32 in the [field register](README.md#characteristics). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                     |
| --- | ---------------- | ------------------------------------------------------------------------------------------- |
| C1  | p. 14 (PDF 18)   | The nine characteristics, their 0–100 scale, Characteristic Bonuses, the generation example |
| C2  | p. 37 (PDF 41)   | Characteristic Advance: +5 each, four progression levels, cumulative costs, worked example  |
| C3  | p. 368 (PDF 372) | Unnatural Characteristic: bonus multiplier, repeated selections, no effect on movement      |

## Rules

- **Rule (C1).** Each characteristic is a score on a scale of 0 to 100. Starting scores are generated once per characteristic; the Origin Path may then modify them.
- **Rule (C1).** A Characteristic Bonus is the tens digit of the score. The sheet's circle is where the player writes that digit.
- **Rule (C2).** A Characteristic Advance adds 5 to the characteristic. There are four progression levels, Simple, Intermediate, Trained and Expert, taken in that order, so a characteristic can be advanced at most four times. The sheet's four Adv. Taken circles mark them.
- **Rule (C2).** Each Career Path prices each level for each characteristic. Costs are paid per level: reaching Intermediate means paying for Simple, then Intermediate. Cost tables are career data inventoried in Phase 29.
- **Rule (C3).** Unnatural Characteristic multiplies the bonus, not the score. One selection gives ×2, and each further selection for the same characteristic adds 1 to the multiplier (×3, ×4). It does not change movement ([Movement and Lifting](movement-and-lifting.md#movement-rules)).

## Calculation

**Decision ([OQ-5](open-questions.md#oq-5-how-advances-change-the-stored-characteristic), 2026-12-09).** Each characteristic stores its current, final score and its Adv. Taken count. The score is an input the user can always edit, for example after a GM-approved custom change. Changing Adv. Taken adjusts the stored score by 5 per advance added or removed, in the same atomic edit. Loading a sheet calculates nothing.

| Value                | Kind    | Rule                                                                                                                             |
| -------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Characteristic       | number  | The current score, edited directly. 0 or more; not capped at 100.                                                                |
| Adv. Taken           | count   | 0 to 4: Simple, Intermediate, Trained, Expert in order. Raising it by one adds 5 to the characteristic; lowering it subtracts 5. |
| Characteristic Bonus | derived | floor(Characteristic ÷ 10) × Unnatural multiplier (1 when there is none).                                                        |

Editing the characteristic does not change Adv. Taken, and Adv. Taken is not used to reconstruct an earlier score.

The bonus is shown above the box with a marker when modified, per [OQ-4](open-questions.md#oq-4-the-unlabelled-characteristic-circle).

Calculation needs (Phase 31): multiply and floor division, which the current engine already supports. Edit needs (Phase 36 and the editing phases): an edit operation that changes Adv. Taken and the characteristic together, adding or subtracting 5 per step, and fails without changing the sheet if Adv. Taken would leave 0–4. Effect needs (Phase 33): a multiplier on a bonus (exists today for Unnatural Strength and Toughness) and repeated selections raising the multiplier. Phase 33 also decides whether an entry's flat change to a characteristic edits the stored score, like an advance, or applies on top of it.

## Worked examples

| #    | Source      | Inputs                                                                                     | Result                                                                                              |
| ---- | ----------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| CE1  | C1, book    | Strength 41                                                                                | Strength Bonus 4                                                                                    |
| CE2  | C1, book    | Perception 40; Willpower 39                                                                | Bonuses 4 and 3                                                                                     |
| CE3  | C2, book    | Willpower 34, Simple then Intermediate advance                                             | 39 after one, 44 after two; 750 xp in all on the Rogue Trader table (250 + 500); bonus 3, 3, then 4 |
| CE4  | C3, book    | Strength 41, Unnatural Strength once                                                       | Strength Bonus 8                                                                                    |
| CE5  | constructed | Strength 41, Unnatural Strength selected twice                                             | multiplier ×3, Strength Bonus 12                                                                    |
| CE6  | constructed | Toughness 37, add 1 advance, Unnatural Toughness                                           | Toughness 42, Adv. Taken 1, Toughness Bonus 8, shown `TB 8*`                                        |
| CE7  | constructed | Agility 9, 0 advances                                                                      | Agility 9, bonus 0                                                                                  |
| CE8  | constructed | Score 85, add 3 advances                                                                   | 100, bonus 10                                                                                       |
| CE9  | constructed | Willpower 44 with 2 advances; GM grants +3, user edits score to 47; then 1 advance removed | 47 with Adv. Taken 2, then 42 with Adv. Taken 1                                                     |
| CE10 | constructed | Adv. Taken 4, user tries to add a fifth                                                    | Edit rejected; score and Adv. Taken unchanged                                                       |

## Boundaries and questions

- The book states a 0–100 scale but no limit on advanced scores. Scores are not capped ([OQ-5](open-questions.md#oq-5-how-advances-change-the-stored-characteristic)); CE8 reaches 100.
- Weapon Skill and Ballistic Skill bonuses are not stored ([OQ-4](open-questions.md#oq-4-the-unlabelled-characteristic-circle)).
