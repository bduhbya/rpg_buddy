# Profit Factor

Register rows 41–43 and 52 in the [field register](README.md#profit-factor). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                                                 |
| --- | ---------------- | ------------------------------------------------------------------------------------------------------- |
| P1  | p. 33 (PDF 37)   | Stage 5: Table 1-5: Starting Profit Factor and Ship Points; Origin Path choices may add to it           |
| P2  | p. 270 (PDF 274) | Profit Factor; Table 9-34: Profit and Power; starting Profit Factor; Awards, Endeavours and Misfortunes |
| P3  | p. 271 (PDF 275) | Acquisition: the group shares one Profit Factor; Acquisition Tests; Herodor example                     |
| P4  | p. 283 (PDF 287) | Misfortunes and their cost to Profit Factor                                                             |

## Fields

| #   | Printed label           | Field                  | Kind   | Source |
| --- | ----------------------- | ---------------------- | ------ | ------ |
| 41  | Profit Factor: Starting | `startingProfitFactor` | number | P1, P2 |
| 42  | Profit Factor: Current  | `currentProfitFactor`  | number | P2, P3 |
| 43  | Misfortunes             | `misfortunes`          | rows   | P2, P4 |
| 52  | Acquisitions (page 2)   | `acquisitions`         | rows   | P3     |

## Rules

- **Rule (P1).** A new group rolls 1d10 on Table 1-5 for its starting Profit Factor and Ship Points; the GM may roll or choose instead. Origin Path choices and other creation options may add to the starting Profit Factor. Starting Profit Factor is therefore an input.
- **Rule (P2, P3).** Profit Factor belongs to the dynasty: all Explorers in the group share it. Talents, skills or gear may rarely give one Explorer a higher or lower level of access.
- **Rule (P2).** Profit Factor is not spent when used. It rises through Awards (one point each) and Endeavours (the main source), and falls through Misfortunes.
- **Rule (P3).** An Acquisition Test is a 1d100 roll against Profit Factor, modified by Availability, Craftsmanship and Scale. Success gains the item.
- **Rule (P4).** A Misfortune lowers Profit Factor by the amount Table 9-41 gives as soon as it happens. Acting quickly can restore some or all of the loss, so the GM should note the amount lost with each Misfortune.

Table 1-5, by the 1d10 roll:

| Roll | Profit Factor | Ship Points (not on this sheet) |
| ---- | ------------- | ------------------------------- |
| 1    | 60            | 30                              |
| 2–3  | 50            | 40                              |
| 4–7  | 40            | 50                              |
| 8–9  | 30            | 60                              |
| 10   | 20            | 70                              |

Current Profit Factor cannot be calculated from the sheet: Awards and Endeavours are not recorded on it. It is an input.

**Decision ([OQ-19](open-questions.md#oq-19-profit-factor-on-each-sheet-and-misfortunes), 2026-12-09):** each sheet stores its own Starting and Current Profit Factor, as on paper; keeping the group's sheets in step is up to the players. Both are numbers the user edits, and a new character starts with Current equal to Starting. Misfortune rows record a description and an optional cost, and do not change Current.

## Rows

- **Misfortunes** are rows describing the Misfortune, with the Profit Factor it cost (P4). The sheet prints one labelled line and two blank lines.
- **Acquisitions** are rows naming what the group has acquired. Acquisition Tests are rolls and are not recorded.

Row structure is the Sheet collections contract (Phase 35). Phase 45 stores these fields; Phase 51 edits Profit Factor and Phase 53 the Misfortune rows.

## Worked examples

| #   | Source          | Inputs                                                                | Result                                                                        |
| --- | --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| PE1 | P1              | The group rolls 5 on Table 1-5                                        | Starting Profit Factor 40 (and 50 Ship Points, not on this sheet). Current 40 |
| PE2 | P1, boundaries  | Rolls of 1 and 10                                                     | Starting Profit Factor 60 and 20                                              |
| PE3 | P1, constructed | Roll 2 and an Origin Path choice adding 1                             | Starting Profit Factor 51                                                     |
| PE4 | P3              | Herodor, Profit Factor 40, seeks an item with a total modifier of +10 | He needs 50 or less. No sheet value changes                                   |
| PE5 | P4, OQ-19       | Current 40. A Misfortune costs 3                                      | A Misfortunes row with a cost of 3; the user lowers Current to 37             |
| PE6 | P2, OQ-19       | Current 37. The GM gives an Award                                     | The user raises Current to 38; Starting stays 40                              |
