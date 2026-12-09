# Armour

Register rows 64–76 in the [field register](README.md#armour). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                                    |
| --- | ---------------- | ---------------------------------------------------------------------------------------------------------- |
| A1  | p. 137 (PDF 141) | Armour Points by location; armour table columns; AP 7 or more; craftsmanship; mixing armour does not stack |
| A2  | p. 138 (PDF 142) | Table 5-12: Armour; Primitive armour; Flak armour against Blast                                            |
| A3  | p. 244 (PDF 248) | Table 9-6: Hit Locations; reversing the attack roll                                                        |
| A4  | p. 250 (PDF 254) | Damage is reduced by the Armour Points on the struck location                                              |
| A5  | p. 139 (PDF 143) | Carapace Armour; Power Armour's Strength and size bonus, power supply and weight                           |

## Fields

| #     | Printed label | Field                                    | Kind          | Hit location roll (A3) |
| ----- | ------------- | ---------------------------------------- | ------------- | ---------------------- |
| 64–65 | Head          | `armour.head.points`, `armour.head.type` | derived, text | 1–10                   |
| 66–67 | Right Arm     | `armour.rightArm.points`, `.type`        | derived, text | 11–20                  |
| 68–69 | Left Arm      | `armour.leftArm.points`, `.type`         | derived, text | 21–30                  |
| 70–71 | Body          | `armour.body.points`, `.type`            | derived, text | 31–70                  |
| 72–73 | Right Leg     | `armour.rightLeg.points`, `.type`        | derived, text | 71–85                  |
| 74–75 | Left Leg      | `armour.leftLeg.points`, `.type`         | derived, text | 86–100                 |
| 76    | Armour Weight | `armourWeight`                           | derived       | —                      |

The ranges printed on the sheet match Table 9-6 (A3), where a roll of 00 counts as 100. They are labels, not fields.

Mission goal G9 already decides that these values come from equipped armour and are not edited directly. This document sets how.

## Rules

- **Rule (A1).** Each piece of armour has a name (its type), the locations it covers, Armour Points, a weight in kilograms and an availability. Locations are written as Arms, Body, Legs and Head; All means every location. Arms covers both arms and Legs both legs.
- **Rule (A1).** Armour does not stack. When several worn pieces cover a struck location, only the highest Armour Points count. The book's example: heavy leathers (2) under Burnscour beast hide (6) give 6 on the body.
- **Rule (A1).** Every piece in Table 5-12 is of Common craftsmanship. Best armour weighs half as much and gains 1 Armour Point. Good armour gains 1 Armour Point against the first attack in each round. Poor armour gives −10 to all Agility tests.
- **Rule (A1).** Armour giving 7 or more Armour Points gives −30 to the wearer's Concealment and Silent Move tests.
- **Rule (A2).** Primitive armour gives full protection only against Primitive weapons; against others its Armour Points are halved, rounding up, before penetration. Flak armour counts as 5 Armour Points against Blast weapons unless the wearer is at the centre of the blast.
- **Rule (A4).** Damage to a location is reduced by its Armour Points and by the Toughness Bonus.
- **Rule (A1).** Armour weight counts toward what the character carries (see [Movement and Lifting](movement-and-lifting.md#lifting-rules)).
- **Rule (A5).** Power Armour adds 20 to Strength and makes the wearer one size larger, but only while the body, both arms and both legs are worn; the helmet is not needed. Light Power Armour adds 10 to Strength and does not change size. The weight of any power armour does not count toward what the character carries. Power armour needs a power supply.
- **Rule (A1, A2, A5).** Armour does not protect differently by damage type. Table 5-12 groups armour as Primitive, Flak, Mesh, Carapace, Other and Power; only the Primitive, Flak and Power groups carry rules of their own.

## Derivation

**Decision ([OQ-18](open-questions.md#oq-18-deriving-armour-by-location), 2026-12-09).** Each armour row records its group from Table 5-12 (Primitive, Flak, Mesh, Carapace, Power or Other) as well as its locations, Armour Points, weight and craftsmanship. For each location, from the armour rows marked as equipped:

- **Points:** the highest Armour Points among equipped pieces covering the location, with +1 for Best craftsmanship. With no piece covering it, 0.
- **Type:** the name of the piece that gives those points. On a tie, the names of the tied pieces, joined by " / ". With no piece, blank.
- **Armour Weight:** the total weight of all equipped pieces, halved for each Best piece, whether or not a piece provides the highest points anywhere. Power armour is left out, because its weight does not count toward carrying.
- **Notes:** situational rules do not change the stored values. They are shown as notes on the location or the row, found from each row's group and craftsmanship: Primitive armour halved against non-Primitive weapons; Flak armour at 5 against Blast; Good craftsmanship's +1 against the first attack each round; −30 to Concealment and Silent Move at 7 or more points; and Poor armour's −10 to Agility tests.
- Equipping or unequipping a piece is an edit that rederives these values in the same edit, during editing or, in a later milestone, during play.

Because only the highest value is stored, the best protection against a particular attack can come from a piece that is not shown. Example AE8 shows such a case; the notes make it visible.

Power armour's Strength and size bonus is an effect that applies only while the full suit is worn. It is recorded for the effect model (Phase 33) and the armour library (Phase 76).

Armour granted by traits or other effects, such as natural armour, is an effect for Phase 33; Phase 33 decides how it combines with worn armour.

## Calculation and effect needs

- Phase 31: maximum, sum, conditions for Best craftsmanship and the Power group, and selecting the name of the maximum row (an argmax). Decimal weights (Table 5-12 has 0.5 and 1.5 kg).
- Phase 33: effects that apply only while an entry is equipped, including power armour's Strength and size bonus, which needs the body, both arms and both legs; Armour Points by location from traits.
- Phase 35: armour rows with group, locations covered, Armour Points, weight, craftsmanship and an equipped state.
- Phase 46 implements the derivation; Phase 76 supplies the armour library.

## Worked examples

Armour values are from Table 5-12 (A2). Results follow the OQ-18 decision.

| #   | Source          | Equipped armour                                                                                  | Result                                                                                                                                                                    |
| --- | --------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AE1 | A2, constructed | None                                                                                             | Every location 0 with no Type; Armour Weight 0 kg                                                                                                                         |
| AE2 | A2, constructed | Flak Helmet (Head, 2, 2 kg) and Flak Coat (Arms, Body, Legs, 3, 5 kg)                            | Head 2 Flak Helmet; arms, body and legs 3 Flak Coat; Armour Weight 7 kg                                                                                                   |
| AE3 | A1              | Heavy Leathers/Furs (Arms, Body, Legs, 2, 7 kg) and Burnscour Beast Hide (Body, 6, 20 kg)        | Body 6 Burnscour Beast Hide; arms and legs 2 Heavy Leathers/Furs; head 0; Armour Weight 27 kg; Primitive notes                                                            |
| AE4 | A1, constructed | Best Carapace Chestplate (Body, 6, 7 kg) and Flak Coat                                           | Body 7 Carapace Chestplate; arms and legs 3 Flak Coat; Armour Weight 3.5 + 5 = 8.5 kg                                                                                     |
| AE5 | A1, constructed | Power Armour (All, 8, 65 kg)                                                                     | Every location 8 Power Armour; Armour Weight 0 kg (power armour left out); note of −30 to Concealment and Silent Move                                                     |
| AE6 | A1, constructed | Guard Flak Armour (All, 4) and Flak Coat (Arms, Body, Legs, 3)                                   | Every location 4 Guard Flak Armour; Armour Weight 11 + 5 = 16 kg                                                                                                          |
| AE7 | A1, constructed | Flak Coat (3) and Xeno Mesh (Arms, Body, Legs, 3, 2 kg)                                          | Arms, body and legs 3 "Flak Coat / Xeno Mesh"; head 0; Armour Weight 7 kg                                                                                                 |
| AE8 | A2, constructed | Burnscour Beast Hide (Primitive, Body, 6, 20 kg) and Flak Coat (Flak, Arms, Body, Legs, 3, 5 kg) | Body 6 Burnscour Beast Hide; arms and legs 3 Flak Coat; Armour Weight 25 kg. Body notes: the hide counts 3 against non-Primitive weapons; the coat counts 5 against Blast |
| HE1 | A3              | Attack rolls 32, 20 and 00                                                                       | Reversed 23, 02 and 00: Left Arm, Head and Left Leg                                                                                                                       |
