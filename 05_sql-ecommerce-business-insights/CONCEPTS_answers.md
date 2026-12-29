# 05 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $4 \cdot 7 = 28$.
2. At 75 % of the start: $1.5 \cdot 0.5 = 0.75$.
3. Ten. Each step halves the rest, and $2^{10} = 1024$ is more than 1,000.

## 1. Tables and keys

**1.1**
(a) One row is one parcel of one order.
(b) The pair (order_id, parcel_no). The number alone isn't enough, because every order has a parcel 1.
(c) 1:n. One order has many parcels, and each parcel belongs to one order. The foreign key order_id is in `parcels`, on the "many" side.
(d) The city is a fact about the customer, not about the parcel. You reach it over parcels → orders → customers. There's one good argument for storing an address a second time: if Ada moves later, the old parcel still went to the old address. That's a different fact, "the address of this order", and it belongs into `orders`.

## 2. Aggregation

**2.1**
(a) Four rows, one per product: fern 3, pot 3, cactus 1, soil 4. So the pot has 3.
(b) Only soil (4).
(c) Nothing. No single line has more than 3 pieces. HAVING asks "which product was sold more than three times *in total*?", WHERE asks "which *line* has more than three pieces?"
(d) 2 (Ada and Cem). Dora is missing: her city is unknown, so "is it different from Hamburg?" is unknown as well, and WHERE keeps only true.

**2.2** The total is $10 \cdot 50 + 990 \cdot 20 = 20300$ €, divided by 1,000 orders: 20.30 €. The average of averages would be 35 €, because it gives ten orders the same weight as 990.

## 3. Joins

**3.1**
(a) $3 \cdot 2 = 6$ rows: each line meets each parcel.
(b) The goods count twice (two parcels): 102 € instead of 51 €. The weight counts three times (three lines): 15 kg instead of 5 kg.
(c) First make one row per order out of `items` (sum of the goods). Then make one row per order out of `parcels` (sum of the weight). Now join both with `orders`. Every join is 1:1, so nothing is multiplied.

**3.2** A left join with `products` on the left, because every product must stay. For a product nobody bought, the join returns one row with NULL in the columns of `items`. `COUNT(*)` counts this row and says 1. `COUNT(i.order_id)` skips the NULL and says 0, which is right.

## 4. Window functions

**4.1**

| Day | Visitors | Running total | LAG | Difference | Growth |
|---|---|---|---|---|---|
| Mon | 10 | 10 | NULL | NULL | – |
| Tue | 15 | 25 | 10 | +5 | +50 % |
| Wed | 15 | 40 | 15 | 0 | 0 % |
| Thu | 6 | 46 | 15 | −9 | −60 % |

| Day | Visitors | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|---|
| Tue | 15 | 1 | 1 | 1 |
| Wed | 15 | 2 | 1 | 1 |
| Mon | 10 | 3 | 3 | 2 |
| Thu | 6 | 4 | 4 | 3 |

ROW_NUMBER isn't unique: Tuesday and Wednesday can swap their numbers. Add the day as a second sorting column, and it's fixed.

**4.2** $1.20 \cdot 1.05 \cdot 0.95 = 1.197$, so 19.7 %. The 5 % down are taken from a larger value than the 5 % up, so together they lose a little: $1.05 \cdot 0.95 = 0.9975$.

## 5. Cohorts

**5.1**

| Cohort | Size | Age 0 | Age 1 | Age 2 | Age 3 |
|---|---|---|---|---|---|
| January | 3 | 3 (100 %) | 1 (33 %) | 1 (33 %) | 0 (0 %) |
| February | 2 | 2 (100 %) | 1 (50 %) | 1 (50 %) | – |
| March | 1 | 1 (100 %) | 1 (100 %) | – | – |

- January, age 1 is Kim, and age 2 is Max. Max bought twice in March but counts once.
- January, age 3 is a real zero: April is in the data, and nobody came. The cells with "–" are unknown.
- Check: the ages 0 add up to $3 + 2 + 1 = 6$, the number of customers.
- With one to three people per cohort, the percentages say nothing about loyalty.

**5.2** Two of these are enough:
- Only old cohorts have reached age 6. If the very first customers were special fans, the average of this column goes up. Different people are being compared.
- If you average percentages, a small cohort counts as much as a large one.
- Age isn't the only clock. If age 6 happens to fall into spring for many cohorts, everybody buys plants.

## 6. Pareto

**6.1**
(a) The total is 600 €. Cumulated: 50 %, 70 %, 85 %, 95 %, 100 %.
(b) No. The best 20 % (one of five) bring 50 %, not 80 %.
(c) "Best customer" mixes two groups: people who come often and people who paid a lot once. A loyalty discount for the company probably brings nothing, because its office is furnished. For this group, the better question is where to find more such companies.

## 7. Speed

**7.1**
(a) $2000000/100 = 20000$ pages.
(b) $20000/3$, so about 6,700 times.
(c) 1 % are 20,000 rows, so at least 20,000 pages. That's as many as the full scan. So in this example, the index is already useless at 1 %. (It's a simplification: some pages are used twice, and some are already in memory. On the other hand, reading pages one after the other is faster than jumping.)

**7.2** (a) and (c) can use it. In (b), a function hides the column. In (d), the beginning is unknown, and a sorted list only helps if you know the beginning.

## 8. Report

**8.1**
(a) From $500 \cdot 25 = 12500$ € to $450 \cdot 30 = 13500$ €: +8 %.
(b) The factor for the orders is 0.90, the factor for the value per order is 1.20, and $0.90 \cdot 1.20 = 1.08$. All growth comes from the value per order. The number of orders *fell*, and the report must say that.
(c) Several things: the same plants may simply cost more now. Or the customers with small orders have left, which raises the average although nobody buys more. Or there were a few very large orders. To find out, compare the prices of the same products in both years, and look at the distribution of the order values instead of only the average.
