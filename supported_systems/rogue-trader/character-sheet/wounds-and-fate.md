# Wounds and Fate Points

Register rows 57–60 and 80–81 in the [field register](README.md#wounds). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                                    |
| --- | ---------------- | ---------------------------------------------------------------------------------------------------------- |
| W1  | p. 17 (PDF 21)   | Home World options; Death World starting Wounds and starting Fate Points                                   |
| W2  | p. 233 (PDF 237) | The Role of Fate: using, restoring, burning and gaining Fate Points                                        |
| W3  | p. 250 (PDF 254) | Injury: Wounds as a threshold, Damage, Toughness Bonus and Armour Points, Critical Damage; Titus example   |
| W4  | p. 251 (PDF 255) | Critical Damage examples; Fatigue levels, unconsciousness and recovery; Characteristic Damage (Table 9-10) |

## Fields

| #   | Printed label           | Field               | Kind   | Source |
| --- | ----------------------- | ------------------- | ------ | ------ |
| 57  | Wounds: Total           | `totalWounds`       | number | W1, W3 |
| 58  | Wounds: Current         | `currentWounds`     | number | W3     |
| 59  | Wounds: Critical Damage | `criticalDamage`    | number | W3, W4 |
| 60  | Wounds: Fatigue         | `fatigue`           | count  | W4     |
| 80  | Fate Points: Total      | `totalFatePoints`   | number | W1, W2 |
| 81  | Fate Points: Current    | `currentFatePoints` | number | W2     |

None of these fields is calculated from other fields. Each is entered or changed by the user; the decisions below only keep pairs of fields consistent within one edit.

## Wounds rules

- **Rule (W1).** Starting Wounds are rolled at character creation using a formula given by the Home World. For example, a Death World character has twice the starting Toughness Bonus plus 1d5 + 2. Because the result includes a dice roll, Total Wounds is an input, not a derived value.
- **Rule (W3).** Wounds can be increased later by spending experience points.
- **Rule (W3).** Wounds are a threshold, not a pool. Injury is recorded as Damage, which accumulates. Each hit's Damage is reduced by the Toughness Bonus and by the Armour Points on the struck location.
- **Rule (W3, W4).** Once total Damage exceeds Wounds, the excess is Critical Damage. Critical Damage also accumulates; its effects depend on the hit location and damage type, read from the Critical Effects tables.
- **Rule (W2).** Spending a Fate Point can remove 1d5 Damage but not Critical Damage.

The sheet prints Current, not Damage. **Decision ([OQ-12](open-questions.md#oq-12-current-wounds-and-damage), 2026-12-09):**

- Current is the Wounds remaining, Total minus Damage, and the user edits it. A new character starts with Current equal to Total.
- Current normally stays between 0 and Total; a value outside that range is saved with a notice.
- Once Current reaches 0, further Damage is entered as Critical Damage.
- Changing Total changes Current by the same amount in the same edit, so the Damage taken is kept.

## Fatigue rules

- **Rule (W4).** Fatigue is counted in levels. A character can carry up to their Toughness Bonus in levels and still act. Any Fatigue gives −10 to all tests.
- **Rule (W4).** A level beyond the Toughness Bonus knocks the character unconscious for 10 minus Toughness Bonus minutes. On waking, Fatigue falls back to the Toughness Bonus.
- **Rule (W4).** Rest removes one level per hour; eight hours removes all.

**Decision ([OQ-13](open-questions.md#oq-13-fatigue-notices), 2026-12-09):** Fatigue is a whole number the user edits. At 1 or more the sheet reminds the user of −10 to all tests, without applying it to any value; above the Toughness Bonus it shows that the character is unconscious. Whether the reminder is a marker with a hover explanation or a visible notice is decided in the interface phase.

## Fate Points rules

- **Rule (W1).** Starting Fate Points are rolled at creation by the Home World. A Death World character rolls 1d10: 1–5 gives 2 and 6–10 gives 3.
- **Rule (W2).** Spending a Fate Point reduces the available pool by one. Spent points return at the start of the next session, or sooner if the GM allows.
- **Rule (W2).** Burning a Fate Point permanently reduces the character's Fate Points by one, in exchange for surviving. A point already spent this session can still be burnt.
- **Rule (W2).** The GM may award additional Fate Points or replace burnt ones.

The sheet's Total is the permanent count; Current is the count still unspent this session. **Decision ([OQ-14](open-questions.md#oq-14-current-and-total-fate-points), 2026-12-09):** both are whole numbers the user edits, and a new character starts with Current equal to Total. Lowering Total below Current lowers Current to match in the same edit; raising Total leaves Current unchanged. Restoring spent points at the start of a session is a manual edit.

## Calculation and effect needs

- Phase 31: none for these fields beyond comparisons for notices (Fatigue against Toughness Bonus; Current against Total).
- Phase 33: entries that change Total Wounds, such as talents that add Wounds. As with characteristics, Phase 33 decides whether such an effect edits the stored Total or applies on top of it.
- Phase 44 stores the fields; Phase 53 edits them.

## Worked examples

Titus and Grak are the book's examples on W3 and W4. Examples marked with an OQ follow that ruling.

| #   | Source          | Inputs                                                                                  | Result                                                                                      |
| --- | --------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| WE1 | W3              | Titus: 8 Wounds, TB 3, 5 AP on the body. A hit for 11 strikes the body                  | 11 − 3 − 5 = 3 Damage. Current 8 → 5 (OQ-12)                                                |
| WE2 | W3              | Then a hit for 7 strikes his unarmoured head                                            | 7 − 3 = 4 Damage, 7 in total. Current 5 → 1                                                 |
| WE3 | W4, OQ-12       | 10 Damage in total against 8 Wounds, then 3 more Damage                                 | Current 0 and Critical Damage 2; then Critical Damage 5                                     |
| WE4 | W4              | Grak: TB 4. Fatigue rises to 4, then to 5                                               | At 1–4 he acts with −10 to all tests. At 5 he is unconscious for 6 minutes and wakes at 4   |
| WE5 | W4              | Fatigue 5 and 8 hours of rest                                                           | Fatigue 0                                                                                   |
| WE6 | W1, constructed | Death World character, TB 3, rolls 3 on 1d5                                             | Total Wounds 2 × 3 + 3 + 2 = 11 (possible range 9–13). Current 11                           |
| WE7 | W1, constructed | Death World character rolls 7 on 1d10                                                   | Total Fate Points 3, Current 3                                                              |
| FE1 | W2, OQ-14       | Total 3, Current 3. The character spends one, then burns an unspent one                 | Spend: Current 2. Burning uses an unspent point too, so the user sets Total 2 and Current 1 |
| FE2 | W2, OQ-14       | Total 3, Current 1. The character burns a point already spent                           | Total 2, Current 1                                                                          |
| FE3 | W2, OQ-14       | Total 3, Current 3. The character burns an unspent point, so the user lowers Total to 2 | Current is lowered to 2 in the same edit                                                    |
| FE4 | W2, OQ-14       | Total 2, Current 0 at the start of the next session                                     | The user sets Current back to 2                                                             |
