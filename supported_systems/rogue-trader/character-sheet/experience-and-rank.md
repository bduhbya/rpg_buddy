# Experience and Rank

Register rows 4, 39 and 40 in the [field register](README.md). Citations follow the [source conventions](../README.md#conventions).

## Sources

| Ref | Pages            | Content                                                                              |
| --- | ---------------- | ------------------------------------------------------------------------------------ |
| X1  | p. 13 (PDF 17)   | Creation stages; starting characters receive 500 xp to spend                         |
| X2  | p. 30 (PDF 34)   | Starting Experience: 4,500 xp counted as spent, 500 more to spend, total spent 5,000 |
| X3  | p. 37 (PDF 41)   | Advances cost xp per Career Path; costs are cumulative                               |
| X4  | p. 38 (PDF 42)   | Ranks, Gaining Ranks, Table 2-2: Ranks, worked example, Buying an Advance            |
| X5  | p. 291 (PDF 295) | Experience Points as rewards; how the GM awards them                                 |

## Rules

- **Rule (X2).** Every character begins with 4,500 xp that counts as already spent on their starting abilities, and 500 xp to spend during creation. Once the 500 is spent, Total XP Spent is 5,000.
- **Rule (X4).** Buying an Advance deducts its cost from the unspent xp and adds it to the total spent. Some advances carry a multiplier, such as ×2, and can be bought that many times at that Rank.
- **Rule (X4).** Rank depends only on Total XP Spent and is the same for every Career Path. It rises after the Advance that reaches the threshold has been taken.
- **Rule (X5).** The GM awards xp for sessions, encounters and roleplaying. Awards are added to the unspent pool by the user; the application does not calculate them.

## Fields

| Field          | Kind    | Rule                                                                                                                                                                                    |
| -------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| XP to Spend    | number  | Edited directly (mission G5). Purchases deduct from it. It may go negative with a notice rather than a block (mission G5).                                                              |
| Total XP Spent | number  | Purchases add to it. **Decision ([OQ-11](open-questions.md#oq-11-rank-outside-table-2-2), 2026-12-09):** also editable directly. A new character starts at 4,500, with XP to Spend 500. |
| Rank           | derived | Table 2-2 lookup by Total XP Spent.                                                                                                                                                     |

Advance costs come from each Career Path's tables, inventoried in Phase 29 and applied by the purchase phases.

## Table 2-2: Ranks

| Rank | Total XP Spent |
| ---- | -------------- |
| 1    | 5,000–6,999    |
| 2    | 7,000–9,999    |
| 3    | 10,000–12,999  |
| 4    | 13,000–16,999  |
| 5    | 17,000–20,999  |
| 6    | 21,000–24,999  |
| 7    | 25,000–29,999  |
| 8    | 30,000–34,999  |

The table covers 5,000 to 34,999 with no gaps or overlaps. **Decision ([OQ-11](open-questions.md#oq-11-rank-outside-table-2-2), 2026-12-09):** below 5,000, Rank shows a dash with a notice that the starting 500 xp is not yet spent. From 35,000, Rank stays 8 with a notice that the table ends there and the GM decides.

Calculation needs (Phase 31): a range lookup from an integer to an integer, with a defined result outside the table. Purchases need add and subtract on two fields in one edit (Phase 60).

## Worked examples

| #   | Source      | Inputs                                         | Result                                             |
| --- | ----------- | ---------------------------------------------- | -------------------------------------------------- |
| XE1 | X4, book    | Total XP Spent 9,800                           | Rank 2                                             |
| XE2 | X4, book    | Spend 250 on a Characteristic Advance from XE1 | Total 10,050, Rank 3; XP to Spend falls by 250     |
| XE3 | X2, book    | 4,500 counted, all 500 starting xp spent       | Total 5,000, XP to Spend 0, Rank 1                 |
| XE4 | constructed | Total 6,999 then 7,000                         | Rank 1 then Rank 2                                 |
| XE5 | constructed | Total 34,999                                   | Rank 8                                             |
| XE6 | constructed | XP to Spend 100, buy an advance costing 250    | XP to Spend −150 with a notice; Total rises by 250 |
| XE7 | constructed | New character: Total 4,500, XP to Spend 500    | Rank shown as a dash with the creation notice      |
| XE8 | constructed | Total 36,000                                   | Rank 8 with the end-of-table notice                |
