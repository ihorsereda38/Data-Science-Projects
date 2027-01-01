# 27 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 80 megabytes.
2. It doubles all the rows of the first table that have this key.
3. At most 10 times, because the 10 % always remain.

## 1. The limit

**1.1** (a) $200 \cdot 100 = 20{,}000$ megabytes, so 20 GB. (b) $3 \cdot 8 + 2 \cdot 1 + 1 = 27$ bytes per row, so 5.4 GB. (c) Each million costs 0.2 GB, plus 0.05 at the beginning. So about 40 GB. (d) Sorting creates a second table. So for a moment, 40 GB are needed. (e) Read only this one column, and in pieces: add up each piece, remember the sum, and throw the piece away.

## 2. Counting together

**2.1** (a) $(20 + 30 + 10)/(4 + 1 + 5) = 6$. (b) $(5 + 30 + 2)/3 = 12.3$. The helper with a single card counts as much as the one with five. (c) The largest number from their own box. (d) The same place can occur with several helpers, and then it would be counted several times. They have to report the *list* of their places. Only the lists can be combined. (e) The smallest value: yes. The share: yes, with two numbers (how many over 10, how many in total). The median: no.

## 3. The plan

**3.1** (a) Only showing and saving. (b) Twice, because there are two actions. (c) No. Spark moves the filter to the front on its own. (d) The grouping has only been written down. It's carried out during the saving. So the 40 seconds contain everything. (e) Everyone opens their box. Everyone counts on their own and writes a small list. The lists are carried across the hall, sorted by species. At each table, the partial numbers are added up.

## 4. Carrying

**4.1** (a) 200. (b) With 10 boxes, two people need a second round: 2 minutes. With 100 boxes, it's 13 rounds of 6 seconds, so 1.3 minutes. (c) At least 188 are empty. At most 12 helpers have something to do. (d) At most $1/0.4 = 2.5$ times, no matter how many helpers there are. (e) Group, sort, and remove duplicates.

## 5. Joining

**5.1** (a) Shuffle: 40.1 GB. Broadcast: $20 \cdot 0.1 = 2$ GB. (b) Shuffle: 45 GB. Broadcast: 100 GB. So now the shuffle is better. (c) $20 B = 40 + B$, so up to 2.1 GB. (d) The copy must fit into the memory, and there, it's usually larger than as a file. So in practice, the limit is far lower. (e) Spark has probably chosen the broadcast both times, because the small table was under 10 MB. Look into the plan: BroadcastHashJoin or SortMergeJoin?

## 6. Remembering

**6.1** (a) Without: 95, 190 and 570 seconds. With: 115, 120 and 140. (b) After the cleaning and before the three filters. So all three use it. (c) A part of it doesn't fit. Depending on the setting, it goes to the disk or is calculated again. The advantage becomes smaller, and other steps lack the memory. First, leave out columns that you don't need. (d) The operating system still has the file in its memory, and Spark itself has warmed up. So it's no proof for a cache.

## 7. Learning from pieces

**7.1** (a) $(12 - 4)/(30 + 10) = 0.2$. Not the mean of 0.4 and −0.4. (b) $11 \cdot 8 \cdot 100 = 8{,}800$ numbers, compared with 880 million in the table. (c) Mean and spread also come from the test rows. That's a leak. (d) With four times as many, it's half: 0.01. With 100 times as many, it's 0.002. (e) The curve is flat. More rows don't help. Try better features or a more flexible model.

## 8. Storing

**8.1** (a) 12 GB, 3 GB and 0.3 GB. (b) Year: good. It's often asked for, has few values, and each folder has about 1 GB. Place: bad, 11,000 folders with 7,000 cards each. Number of the card: a catastrophe, one folder per card. Species: only if almost all questions ask for a species. Most of the folders are small, and the sparrows are huge. Weekday: few values, but hardly anyone asks for it. (c) $200 \cdot 12 = 2{,}400$ files. First bring all cards of a year into the same boxes, and only then write. That costs a shuffle. (d) 12 pairs.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) pandas with only this column. (2) pandas with only the date column, or piece by piece, because the numbers per month can be added up. (3) The column alone has only 1.6 GB, so pandas can do it. A median can't be put together from pieces, but here you don't need to. (4) Spark (or a database), because both tables have to be brought together. (5) Spark. In three years, it will be 240 GB.

**2.2** (1) $0.1 n = 6 + 0.0375 n$, so from 96 million rows on. (2) $0.1/0.0375 = 2.7$ times. (3) Each core of Spark is three times slower than pandas (0.3 instead of 0.1), and $8/3 = 2.7$. (4) Up to 50 million, pandas is faster, and after that, it doesn't work at all. So the crossing at 96 million is never reached. Here, Spark doesn't win because it's faster, but because it still works.

**3.2** (1) 13 GB. (2) $80 \cdot 24 = 1{,}920$ MB, so 1.9 GB. (3) 0.16 GB. (4) 133,333 rows with 24 bytes, so 3.2 MB. (5) No, it filters first, because the result is the same. It can't change the order if the filter depends on the step before it: "take the first 1,000 cards, and then filter", or "only species with more than a million birds in total".

**4.2** (1) 15 %. (2) In my simulation, the largest table had 26 % of the cards, 2.1 times an even share. (3) With 32 tables: 18 %, so 5.6 times as fast. With 100: 16 %, so 6.2 times as fast. (4) The most frequent species always stays together at one table. So it can never get faster than $1/0.152 = 6.6$ times.

**5.2** (1) Too large: a species is in the list more than once. Too small: a species is missing in the list. (2) $80.0 + 2.0 - x = 80.9$, so 1.1 million cards. (3) Both mistakes can balance each other out. Then the number looks perfect. (4) "Is each species number in the list exactly once?" and "Is every species number of the cards in the list?"

**6.2** (1) Branch 1 and 2: 135 seconds each. Branch 3: 105. Together 375. (2) $40 + 60 + 10 = 110$ for the cache, twice 30 for J, and three questions: 185. (3) The first branch takes 145, the second one 5, the third one 105: 255. (4) $110 + 30 + 10 + 15 = 165$. (5) C doesn't fit. So after J, with 255 seconds. Or you save C on the disk, or keep only the columns that are needed later.

**7.2** (1) In my simulation: 11.8, 10.3, 10.0, 10.0 and 10.0. (2) From about 1,000 rows on. It stops at 10, and that's the noise, which nobody can predict. (3) It stops at 11.5. That's $\sqrt{100 + 32}$: the noise plus the curve that the straight line can't represent. (4) More rows only remove the uncertainty of the coefficients. They don't remove the noise, and they don't repair a wrong model.

**8.2** (1) One or two. A block covers about 3.7 days. (2) All 100, because every block contains almost every day. (3) Questions about a day become slow, those about a species fast. You can only sort in one way. (4) The same values then stand next to each other and can be written as "value, how often". (5) A complete shuffle. It's worth it if you write once and read often.

## Extra hard

**2.3** (1) The first: n = 3, m = 4, Q = 8. The second: n = 2, m = 11, Q = 2. All: n = 5, m = 6.8, Q = 68.8. (2) For box a, write $x - m = (x - m_a) + (m_a - m)$ and square it. The mixed term is zero, because the distances from the own mean add up to zero. This leaves $Q_a + n_a (m_a - m)^2$. With $m_a - m = \frac{n_b (m_a - m_b)}{n_a + n_b}$, and the same for b, you get the formula. (3) $8 + 2 + \frac{6}{5} \cdot 49 = 68.8$. Correct. (4) It's the spread *between* the boxes. If all the boxes had the same mean, it would be zero. (5) The squares are around $10^{18}$, but the computer only calculates with about 16 digits. The difference between two such giant numbers then consists only of rounding errors. The variance can even become negative.

**4.3** (1) 30 % plus an eighth of the others: 39 %. (2) $30/8 + 70/8 = 12.5$ %. Perfectly even. (3) Each row about sparrows must be there 8 times, once with each number from 1 to 8. Otherwise, some cards don't find their partner. (4) 7 million rows more. In return, the slowest table has only a third of the work. With 80 million cards, that's worth it. (5) Everybody counts the sparrows in their own box first. Then only one line about sparrows per helper travels.

**4.4** (1) The first term is the sharing of the work. The second one is the organization: each additional person has to be instructed and asked. (2) $-W/p^2 + c = 0$ gives $p = \sqrt{W/c}$. Put in, both terms are equal to $\sqrt{W c}$. (3) 30 helpers and 240 seconds. With 8 helpers 482 seconds, and with 100 helpers 436: slower again! (4) Twice as many helpers (60), and twice the time (480 seconds). So four times the data doesn't cost four times the time. (5) The costs are $p T(p) = W + c p^2$. So one single helper is the cheapest. But 8 helpers cost only 7 % more and are 7.5 times as fast. 30 helpers cost twice as much. The best choice depends on what your time is worth.

**7.3** (1) The entry in row j and column k is the sum of $x_{rj} x_{rk}$ over all rows r. You can add up this sum box by box. (2) $d(d+1)/2$ for the symmetric matrix and d for $X^T y$. The number of rows doesn't matter. (3) With a million features, the matrix has $10^{12}$ entries, so 8 terabytes. Up to a few thousand features, it's no problem. (4) The probabilities depend on the coefficients, and that in a curved way. So with each new set of coefficients, you have to go through all the rows again: about 5 to 10 times with Newton's method, and often hundreds of times with gradient descent. (5) One. α is only added *after* the sums have been calculated. Each of the 50 solutions then only costs a small calculation.

**8.3** (1) E. The plans prove that two different ways were measured. It was repeated, the first run was left out, and the number of rows was checked. (2)
- *A:* In Spark, only the plan was written in 0.05 seconds. Nothing has been calculated.
- *B:* The partitions have different sizes. They should have added up sums and numbers.
- *C:* They put everything aside, and the memory overflowed. That's no problem of the version.
- *D:* That's skew. One key has too many rows, and more computers don't change that.
- *F:* That's 500 million folders with one row each.
- *G:* Then the full table has to fit into the memory of a single computer. Exactly what Spark was supposed to avoid.
- *H:* The error is practically the same. So the learning curve has been flat for a long time. It shows the opposite.

(3) With an action at the end, for the same calculation, several times, without the first run, and for several table sizes. (4) Count the rows per key. Often, it's the empty value (missing city) that has collected millions of rows. Then treat this key separately, count first and join later, or use a broadcast.
