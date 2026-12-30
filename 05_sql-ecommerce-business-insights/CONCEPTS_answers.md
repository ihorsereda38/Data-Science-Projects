# 05 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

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

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) Four pairs are different in all seven rows: (order, product), (order, price), (product, qty) and (qty, price). (Order, qty) fails, because order 103 contains two lines with the quantity 1. (Product, price) fails, because the fern costs 20 € twice. (2) A new order 105 with one fern for 20 € is enough for two of them: "one fern" and "one piece for 20 €" already exist. If order 105 also contains a second plant for 20 €, (order, price) breaks as well. (3) It can prove that something is *not* a key. It can never prove that something is one. With few rows, a pair can be unique by accident. A key is a statement about the meaning: "the same product can't appear twice in one order". You have to know that. Counting only tells you whether the data contradicts you. (4) The database would refuse the second line, because the pair already exists. So the sentence "the same product can't appear twice in one order" isn't true in this shop. Number the lines within each order, and take (order, line number) as the key.

**2.3** (1) Three. For Dora, both comparisons are "unknown", and "unknown OR unknown" is still unknown. WHERE only keeps true. (2) Nobody. For Ada, "1 is not 2" is true, but "1 is not NULL" is unknown, and "true AND unknown" is unknown. The same happens to everybody. (3) The list now contains a NULL, so the query returns *nothing at all*. It doesn't crash, and an empty result looks like good news: "every customer has ordered". Nobody will look for the mistake, although Dora has never ordered. (4) Use a left join and keep the rows without a partner (Section 3.3), or throw the NULLs out of the list first. The general check: customers with orders plus customers without orders must add up to all customers.

**2.4** (1) The period has five Mondays, five Tuesdays, and four of each other day. So the query says 50, 50, 40, 40, 40, 40, 40. Monday and Tuesday look 25 % better, although every day was the same. (2) Orders per *Monday*, so divide by the number of Mondays in the period. (3) A day without orders has no row in `orders`. You'd divide the Sunday orders by two days instead of four, and Sunday would look as strong as the other days. You need a list of all days that doesn't depend on the orders, a **calendar table**. (4) Two years contain 104 or 105 of each weekday. That's a difference of 1 %. So the mistake is large for short periods, and you can forget it for long ones. But you only know this after you have thought about the denominator.

**3.3** (1) An order with $n$ lines gives $n^2$ rows. Together that's $n_1^2 + n_2^2 + \dots$, here 4 + 1 + 9 + 1 = 15. (2) Seven rows pair a line with itself. The other eight show every pair twice, once as fern–pot and once as pot–fern. With `<>`, 8 rows remain. With `<`, only 4, because the condition allows only the alphabetical order. (3) Fern–pot twice, fern–soil once, pot–soil once. (4) The fern is in half of the orders and the pot, too. If they were independent, they'd meet in $4 \cdot 0.5 \cdot 0.5 = 1$ order. Two instead of one is nothing. You need many more orders and always this comparison, "seen divided by expected". Otherwise the most frequent products win every time. And look out for huge orders: a single one with 100 lines creates 4,950 pairs.

**4.3** (1) $1.5 \cdot 0.8 \cdot 1.25 = 1.5$. (2) $100 \cdot 1.183^3 = 166$ orders. Really it was 150. (3) The third root of 1.5 is 1.145, so 14.5 % per month. (4) Growth multiplies, but the ordinary mean adds. With +50 % and −50 %, the mean says "0 % per month", and really you lose 25 % in two months, which is 13 % per month. Large losses hurt more than equally large gains help, because the next gain starts from a smaller number. If you take logarithms first, the factors turn into sums, and an ordinary mean is right again.

**4.4** (1) 90, 105, 90, 110 and 100. (2) January is only one month, February an average of two. June contains March, April and June: the window counts *rows*, so it reaches back too far. (3) With 0 orders in May: (150 + 0 + 90)/3 = 80. If the numbers have got lost, nobody knows the right value. You can write "unknown", or 120 with the remark "without May". You should never treat both cases in the same way. (4) A calendar table with one row per month. Join the orders to it with a left join, the calendar on the left. Then May gets a row, and you decide whether its NULL becomes a 0.

*In BCI:* a wireless EEG sometimes loses a few samples. If you just put the remaining ones next to each other, everything after the gap has the wrong time.

**5.3** (1) Shop A has 100 new customers and 30 + 20 returning ones: 50/150 = 33 %. Shop B has 400 new ones, 60 from the second month (30 % of 200) and 20 from the first (20 % of 100): 80/480 = 17 %. (2) The percentages are identical: 100 %, 30 % and 20 %. (3) "Your customers are exactly as loyal as those of shop A. The share is lower because you win so many new customers. That's good news." (4) By winning no new customers at all. Then everybody who comes is a returning customer. A number that becomes perfect when the shop is dying isn't a good goal.

**5.4** (1) $1 - 0.9^9 = 61$ %. (2) In every month, 10 % of the whole cohort are active, but the query divides by the 61 % it still knows: 0.10/0.61 = 16 %. (3) With 5 months: 24 %. With 2 months: 53 %. With 1 month: 100 %, because now "came back at least once" and "active in this month" are the same thing. (4) "The newer our customers are, the more loyal they are: from 16 % up to 100 %!" But nobody has changed. The mistake even has a direction, and that makes it so convincing. The check: the cohort sizes must add up to the number of all customers. Here most of them are missing.

**6.2** (1) About 21 %, as in Section 6.2. (2) About 6 %. The people who bought most in the first year were lucky, and luck doesn't come back. They're just 6 % of all customers (10 % of the 63 % who have bought something), and so they bring 6 % of the sales. (3) In my simulation 29 % in the first year and 21 % in the second. (4) How much of the first place was luck. If the best customers fall back to their share of the people, there was nothing special about them. If they stay far above it, they really are different. One year alone can't tell you, because both curves look good: 21 % and 29 % aren't far apart. Before the shop spends money on its best customers, it should look at whether last year's best ones are still good this year.

**7.3** (1) The first, second and fourth question. For customer 5, the rows lie next to each other, sorted by day, so March is one piece and the newest order is the last entry. The third question can't use it. It's like looking for everybody with the first name Anna: they're spread over the whole book. (2) Then the book is sorted by day first, and the orders of customer 5 are scattered over all days. It's better for exactly one question, "all orders of one day". (3) (person, session, trial). All trials you need lie next to each other and are already sorted. The rule: first the columns you compare with "=", then the column you sort by or cut a range from.

**8.2** (1) 2025: 19,500 €/500 = 39 €. 2026: 34,000 €/1,000 = 34 €. (2) The shop has won 500 new orders in Hamburg, where orders are smaller. So Hamburg now has a weight of 80 % instead of 60 %. That's Simpson's paradox from [project 01, Section 5](../01_titanic-exploratory-data-analysis/CONCEPTS.md). (3) With the old shares: 0.4 · 62 + 0.6 · 27 = 41 €. So the customers spend 2 € more (39 → 41), and the new mixture lowers the average by 7 € (41 → 34). Together that's −5 €. (4) No. The revenue rose from 19,500 to 34,000 €, by 74 %. An average always describes a mixture. If the mixture changes, compare the groups separately, or keep the shares fixed as in (3).

## Extra hard

**3.4** (1) Ana: 5 €, because only the values 5 and 0 are different. Bo: 20/7 · 4 = 11.43 €. Cleo: 2.5 + 2.5 + 5 + 0 + 0 + 0 + 5 = 15 €. (2) If no two orders have the same shipping price (apart from 0). Then every value belongs to exactly one order, and throwing out equal values throws out exactly the copies. Real shipping prices are 5 € again and again, so it almost never works. "It worked last time" isn't proof. Ana's way removes equal *values*, but what she wants to remove are equal *orders*. (3) Bo's average counts an order as often as it has lines. So large orders get too much weight. He is right if all orders have the same number of lines, or if the number of lines has nothing to do with the shipping price. Here the largest order was sent for free, so his result is too low. (4) An order with $n$ lines and the shipping price $s$ appears in $n$ rows. Cleo writes $s/n$ into each of them, and $n \cdot s/n = s$. So every order counts exactly once, no matter what $n$ and $s$ are. If the parcels are joined as well, an order has "lines times parcels" rows. She has to divide by the number of *rows of the order in the joined table*, not by the number of lines. (5) The filter throws away some of the $n$ rows, and only a part of $s$ is left: of the shipping for order 101, only 2.50 € remain. The safest way is not to create the copies at all. First make one row per order out of `items`, then join. Then nobody has to know a trick, and no later change can break it.

**4.5** (1) The difference is 0, 0, 0, 1, 1, 3, 3, 3, 3, 5. It's the same for all days of one streak. Within a streak, the day and the number both grow by 1, so the difference stays. Over a gap, the number still grows by 1, but the day grows by more. So the difference jumps up, and it never comes down again. In words: the difference counts the days this customer has missed so far. (2) First, one row is one day of one customer, together with the difference (the numbering starts again for each customer). Then group by customer and difference: one row is one streak, with its length as a count. Then group by customer: one row is one customer, with the largest length. (3) The visits 1, 2, 2, 3 get the numbers 1, 2, 3, 4. The differences are 0, 0, −1, −1, and one streak breaks into two. DENSE_RANK gives both visits of day 2 the same number, so the difference stays 0. But then count the *different* days, not the rows. It's cleaner to reduce the table to one row per customer and day first. (4) From 31 March to 1 April, the day of the month falls from 31 to 1, and every streak breaks at the end of the month. Take a number that never starts again: the days since a fixed date. (5) Number the clean seconds and subtract this number from the time in seconds. All seconds with the same difference belong to one clean piece. Count them, and keep the pieces with at least 10. The difference even tells you how many bad seconds came before.

**5.5** (1) 725, 576, 491 and 375. (After six months, 8 of the 500 people who only wanted to try it are left, and 368 of the plant lovers.) In the first month 27.5 % quit, in the sixth 6.7 %. (2) Nobody has become more loyal. The people who quit easily were gone after a few months, and only the plant lovers are left: at the beginning they are 50 % of the subscribers, after six months 98 %. The *group* has changed, not the people. (3) Really 375 are left, more than twice as many as predicted (139). Why always? Suppose that a person stays with the probability $q$ each month, and $q$ is different for everybody. After two months, the mean of all $q^2$ is left, but the prediction takes the square of the mean. The difference between the two is exactly the variance of $q$ ([project 02, Section 7.2](../02_descriptive-statistics-world-happiness/CONCEPTS.md) uses the same step), and a variance is never negative. For six months, the same argument works with $q^6$: its curve bends upwards, so the mean of the curve lies above the curve at the mean. Only if everybody is the same, the prediction is right. (4) No. Both explanations can produce exactly the same table. A comparison: look for something you knew about the people on the *first day*, for example a voucher or the full price, and draw a separate table for each group. If the monthly loss within a group hardly falls any more, the mixture was the reason. An experiment: choose half of the new customers by chance and give them the first three months for free, so that hardly anybody quits. If staying makes people loyal, this group should lose fewer people afterwards than the others did at the start. If only the mixture counts, they now lose the people who would have quit before. (5) Maybe the electrodes were different from the start: badly placed or damaged ones fail early, good ones last. No electrode has become better. You would need a measurement for each electrode on the first day, for example its resistance or its exact position, and compare electrodes that were equally good at the start.

**7.4** (1) Without an index, $k$ searches cost $kn$. With an index, they cost $n \log_2 n + k \log_2 n$. The second part is tiny, so both are equal at about $k = \log_2 n$: after **20** searches for a million rows, after 30 for a billion. That's surprisingly few. A single search doesn't justify an index, a report that runs every day does. (2) A search saves about a million comparisons, a new row costs 20. So the index is worth it as long as there are fewer than about 50,000 new rows per search. (3) Each with each: $10^{10}$ comparisons. With an index: 1.7 million to build it and 1.7 million for the 100,000 searches. Sorting both lists: 2 · 1.7 million, and then 0.2 million for the walk. The last two are about equal, and both are 3,000 times faster than the first one. So the index isn't magic. *Sorting* saves the work. (4) Now the rows lie next to each other: 200, 2,000 and 10,000 pages, plus three to find the beginning. The full scan always needs 20,000. So the index pays off for every share. A recording is written in the order of time, so "from 10:00 to 10:05" is one connected piece, and reading it is cheap even in a huge file. (5) A table can lie on the disk in only one order. For a second order, you'd need a second copy, which also has to be updated with every new row.

**8.3** (1) E is fine. An order belongs to exactly one customer, so this join can't multiply rows. The two checks from Section 3.2 were made, and both passed.
- *A:* January isn't over. The data covers 17 of 31 days.
- *B:* An average of averages. The 100 large orders count as much as 1,000 others.
- *C:* Percentages don't subtract. The factors have to be divided.
- *D:* Customers without a city are missing in *both* groups. 1,204 is the number of customers who certainly don't live in Berlin.
- *F:* The first group had a year to come back, the second one less than three months.
- *G:* Orders with several lines are counted several times, so 61,000 € is too much.
- *H:* Even if all customers were alike, the best 10 % could bring 31 % (Section 6.2). First look at how often these people buy. And a discount for people who would have bought anyway only costs money.
- *I:* A sum over all orders has to read all orders, so an index can hardly help. The second run is probably faster because the data was still in memory. Repeat both versions several times.

(2) B: (900 · 28 + 1,000 · 30 + 100 · 44)/2,000 = 29.80 €. C: 1.31/1.18 = 1.11, so +11 %. (3) 17/31 = 55 % of a month, so about 45 % lower. That's exactly the number in the report. The crisis is the calendar. (4) "Which share of the customers came back *within two months* after the first purchase, for each starting month?" The cohort table answers it, down a column.
