# 03 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. Between 40 (all rows without a price are copies as well) and 70 (no row has both problems).
2. "There is at least one price that is not positive." Not "all prices are negative".
3. MCAR: the gap has nothing to do with anything. MAR: it depends on a column you have. MNAR: it depends on the missing value itself.

## 1. What is one row?

**1.1**
(a) Order → customer: yes. An order belongs to one customer.
(b) Customer → order: no. Good customers order more than once.
(c) Code → price: not necessarily. Prices change over the year, and there are discounts. A violation is a reason to look, not an error.
(d) Order → date: yes. Two dates in one order are suspicious.

## 2. Types

**2.1**
(a) "12.05": the number 12.05, the 12th of May (or the 5th of December), or five past twelve. Other values in the column decide: "31.12" can only be a date, "99.95" only a number.
(b) "1,250": 1250 with an English thousands separator, or 1.25 with a German decimal comma. If "0,99" appears in the same column, the comma is a decimal comma.
(c) "07/08/26": the 7th of August, the 8th of July, or even the 26th of August 2007. A value above 12 in one position decides, or the order numbers, which must grow with the date.
(d) "0017": the number 17 or the name "0017". If all values have four characters, it's an ID and the zeros belong to it. As a number you'd lose them.

## 3. Duplicates

**3.1**
(a) One duplicate: the first and the last line are exactly equal.
(b) Two: now the second line is equal to the first one as well.
(c) Three: the third line joins them.
(d) One line with quantity 2 and one with quantity 1 are left. Open question: were these really copies? An export that writes a line twice would copy the spelling, too. Different spellings mean that somebody typed the product several times. That speaks more for several people or several systems than for a technical copy.

## 4. Missing values

**4.1**
(a) $0.8 \cdot 30 + 0.2 \cdot 55 = 35$ €.
(b) If you delete the gaps, you report 30 €, so you are 5 € too low. The formula says the same: $0.2 \cdot (30 - 55) = -5$. If you fill the gaps with 30 €, the mean is still 30 €, so the error is exactly the same.
(c) Filling with the mean doesn't repair anything. It only makes the problem invisible, and it shrinks the spread. What helped was information from outside the table, the paper invoices.

**4.2** In random places: $0.9^5 = 0.59$, so 59 % of the rows are complete. If the gaps are always in the same rows, 90 % are complete. So first look at *how the gaps overlap*, before you decide about deleting rows.

## 5. Invalid records

**5.1** The mean is $a/n$. The distance of $a$ from the mean is $a(n-1)/n$, the distance of every zero is $a/n$. The sum of the squared distances:

$$\frac{a^2(n-1)^2}{n^2} + (n-1)\frac{a^2}{n^2} = \frac{a^2(n-1)}{n}$$

(Pull out $a^2(n-1)/n^2$. The rest is $(n-1) + 1 = n$.) Dividing by $n-1$ gives $s^2 = a^2/n$, so $s = a/\sqrt n$. Now

$$z = \frac{a(n-1)/n}{a/\sqrt n} = \frac{n-1}{\sqrt n}$$

The size of the typo cancels, because it makes the distance and the ruler larger in the same way. For $n = 10$ you get 2.85, for $n = 11$ you get 3.02. So the rule needs at least 11 values before it can flag anything.

**5.2** For example "Postcard with teapot" and "Compostable tea filters". Before you delete, look at the list of all different names that contain the pattern, with the number of rows for each.

## 6. Names

**6.1**

| | – | m | i | n | z | e |
|---|---|---|---|---|---|---|
| **–** | 0 | 1 | 2 | 3 | 4 | 5 |
| **m** | 1 | 0 | 1 | 2 | 3 | 4 |
| **i** | 2 | 1 | 0 | 1 | 2 | 3 |
| **n** | 3 | 2 | 1 | 0 | 1 | 2 |
| **t** | 4 | 3 | 2 | 1 | 1 | **2** |

The distance is 2: replace "t" by "z", then insert "e". The similarity is $1 - 2/5 = 60$ percent. Don't merge automatically: "mint" and "mind" have a similarity of 75 % and mean different things. Here you need knowledge about the language, or the product code.

## 7. Validation

**7.1**
(a) Can't fail, it only shows a number. Better: stop if the number of missing prices is not 0.
(b) Can fail, as soon as there is one negative price. This is a real check.
(c) Can't fail, because a count is never below 0. Better: stop if a row with a negative quantity has no label *return*.
(d) Can't fail, because the line before makes it true. Better: stop if the deletion removes more rows than you expect, for example more than 2 %.
(e) Tests the wrong table. It rings even when the cleaning was perfect. Better: check the cleaned table, and allow either a customer number or the label *guest*.

## 8. The log

**8.1**
(a) $1000 - (40 + 30 - 12) = 942$.
(b) Copies first: 1,000 → 40 out → 960 → 18 out → 942.
(c) Price first: 1,000 → 30 out → 970 → 28 out → 942.
(d) The start (1,000), the end (942) and the sum of the removed rows (58) are the same. The numbers of the single steps aren't. That's why they must come from the run itself.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 2 of the 4 codes. 47 + 20 = 67 rows belong to them. If you keep the most frequent name for each code, you have to change 5 + 2 rows of T10 and 10 rows of K01, so at least 17. (2) The number of codes says how many decisions you have to make. The 67 rows say how many lines the question touches, but most of them are correct. The 17 rows (11 % of 150) are the smallest possible damage. For the report, take the last number and write down how you counted. Otherwise somebody else counts 67 and thinks that you made a mistake. (3) Maybe the name is right and the *code* is wrong: somebody typed T10 for another product. The price decides. A pack with 10 g should be much cheaper than one with 100 g. In row 7 of the example it costs the same, so there the name is probably the typo.

**2.2** (1) For all days up to the 12th: 12 · 12 = 144 days, so 39 %. (Section 2.2 says 36 %, because on 12 of these days both readings give the *same* date. They can't be misread.) (2) $0.39^5$ is about 1 %. So a handful of random dates is almost always enough. (3) For example, if the file only contains the 1st to the 12th of April. Then the dates aren't spread evenly, and the calculation in (2) isn't valid. The order numbers don't help at first sight: in the wrong reading, 01/04, 02/04, 03/04 turn into the 4th of January, the 4th of February and the 4th of March, which also grow. But then the shop would have sold something only on the 4th of every month. So look at the distances between the dates, too.

**2.3** (1) You get 99.9999999999986. Every step adds a tiny rounding error, and here most of them go in the same direction. (The built-in `sum` of newer Python versions corrects this and gives exactly 100. The problem is hidden there, not solved.) (2) Only 4: .00, .25, .50 and .75. Finitely many binary digits mean that the number is a fraction with 2, 4, 8, 16 … as its denominator. 0.25 = 1/4 is one, 0.10 = 1/10 isn't. (3) The check rings although nothing is wrong. Allow a tolerance of half a cent, or calculate in whole cents, which are stored exactly. But round when you convert: the computer calculates 4.35 · 100 as 434.99999999999994, and cutting off the decimals would give 434 cents.

**3.2** (1) Lower case, removing the edges, and filling the gaps are idempotent. (After filling there is no gap left, so the second round changes nothing.) Removing the last character isn't, and "ID-" isn't either: you get "ID-ID-17". (2) After the first round you have "Green Tea " with a space at the end, because the tenth character is a space. In the second round, this space disappears: "Green Tea". So the result depends on how often you run it. Cutting creates a new edge, and the step that cares about edges is already over. (3) Remove the edges, cut, and remove the edges again. After that, there is no space at the edges and there are at most 10 characters, so nothing can change any more. (4) "Green Tea 100g" and "Green Tea 10g" both become "Green Tea". A normal form may only remove differences that don't matter.

**4.3** (1) With the formula from Section 4.1:

| Column | Error | True mean | Relative |
|---|---|---|---|
| Order value | 0.02 · (40 − 240) = −4 € | 44 € | 9 % too low |
| Packs per order | 0.3 · (5 − 4) = +0.3 | 4.7 | 6 % too high |
| Delivery time | 0.1 · (50 − 90) = −4 h | 54 h | 7 % too low |

The column with the fewest gaps has the largest error. (2) The rule only looks at one of the two factors. A small share is no help if the rows behind it are very different. (3) Maybe large orders from companies get a hand-written invoice. Compare the rows with and without a gap in the columns you *do* have. If the rows with a gap have far more packs, you know that deleting changes the mean, and you even know the direction.

**5.3** (1)
- `^(test|probe)`: Test order, Probe pack Earl Grey.
- `^test|probe`: these two and Microprobe thermometer, because the `^` only belongs to "test".
- `tea$`: Iced tea. "Tea pot" and "Ginger tea gift edition" don't *end* with it.
- `\bgift\b`: Gift card and Ginger tea gift edition. In "Giftbox", the word doesn't end after "gift".
- `[0-9]+ ?g$`: Mint 50g and Latest Harvest 100 g. The question mark allows one space or none.

(2) The first one finds exactly the right names, but you only know this because you have looked at the list. If the shop starts selling "Testarossa Rooibos" tomorrow, it disappears without a message. So look at the list of the removed names after every import. (3) A number, maybe followed by a point or a comma and more digits, then maybe a space, then "g" or "kg", then the end.

**5.4** (1) None. The −5 gives back two purchases at once, the −1 gives back only a part, and there is no +6. The simple rule would call all three suspicious. (2) Add up the quantities in the order of time. This running sum must never fall below 0. Here it is 2, 5, 0, 4, 3, −3, so only the last return breaks the rule. (3) The purchase was before the first day of the table, or it was booked without a customer number, or under another code. Every export cuts off the past, so expect such returns in the first weeks. (4) They lower the sales by three packs whose purchase isn't in the table. Move the return into the exceptions table, and write down how much it's worth.

**6.2** (1) Split the name into words and sort them by alphabet. Both become "assam black". (2) Yes. Sorted words stay sorted. (3) "Milk chocolate" and "chocolate milk". (4) Two different codes or two very different prices now belong to one name. That's the rule from Section 1.3, read from the other side.

**6.3** (1) 1000 · 999/2 = 499,500 pairs. Every table has 31 · 31 = 961 fields, because there is one row and one column for "no letter yet". Together that's 480 million fields. (2) 20 · (50 · 49/2) = 24,500 pairs, 5 % of all. (3) All typos in the first letter, such as "Sasam black". Make a second round with different groups, for example names with the same last word, and put the candidates of both rounds together. Now you only miss a typo if it changes both the first letter *and* the last word. This idea is called blocking.

**7.2** For example:

| (1) The table | (2) The check that finds it |
|---|---|
| All prices are in cents instead of euros. | The median price must lie between 2 and 20 €. |
| It contains the same row 950 times. | The key (order, product) must be unique. |
| The price column slipped down by one row, so every price belongs to the product above. | Every code has only one price, or very few. |

(3) A plausible wrong value: somebody typed 3 packs instead of 2. The table has no contradiction, so it can't contain a hint. You need a second source that was written independently, for example the monthly total from the accounting. If both agree, a mistake would have to happen twice in the same way.

**7.3** Empty cells and negative numbers are always found, and so are values times 100, if every column has an upper limit. Swaps are the interesting case. Rules that look at a single column *never* find them: the value is allowed, it just stands in the wrong row. With the rules "one code, one name" and "one code, one price", about 90 % of the swapped codes, names and prices ring. In the other 10 %, both rows had the same product, so nothing was damaged. Swapped *quantities* are never found, because no rule connects the quantity with another column. The lesson: rules *between* columns are worth more than ten rules for single columns.

**8.2** (1) 60 + 50 + 40 = 150 counts the rows with two problems twice. So subtract the pairs: 150 − 15 − 10 − 8 = 117. But the 3 rows with all three problems were counted three times and then subtracted three times. Now they're missing completely, so add them once: 120. (2) Only a copy: 60 − 15 − 10 + 3 = 38. Only no price: 50 − 15 − 8 + 3 = 30. Only no date: 40 − 10 − 8 + 3 = 25. Together 93. (Check: 12 + 7 + 5 = 24 rows have exactly two problems, and 93 + 24 + 3 = 120.) (3) 1,000 → 60 out → 940. Then 940 → 35 out → 905. Then 905 → 25 out → 880. The numbers 50 and 40 from the quality report don't appear in the log.

## Extra hard

**3.3** (1) 0.5² + 0.3² + 0.2² = 0.38. (2) So 62 % of the real double purchases have unequal quantities. If 12 pairs are these 62 %, there are 12/0.62 = 19.4 real pairs, and 7.4 of them are equal. So about 7 of the 48 equal pairs are real, and about 41 are copies. (3) If you delete, you lose about 7 real sales. If you keep everything, you count about 41 sales that never happened. Deleting is the smaller mistake, but it isn't free. (4) That both quantities are independent. A person who always takes two packs will take two packs again. With 70 % there would be 12/0.3 = 40 real pairs, 28 of them equal, and only 20 copies. Now *deleting* is the larger mistake. So the right decision depends on a habit of the customers that this table doesn't show. That belongs in the log, and a time stamp per line would help more than any calculation.

**4.4** (1) (12 · 4.5 + 7 · 3.5)/19 = 4.13. Account customers are more satisfied *and* rate more often: they are 30 % of the customers, but 63 % of the ratings. (2) Repair 1: (30 · 4.5 + 70 · 3.5)/100 = 3.8. Repair 2: (12 · 2.5 · 4.5 + 7 · 10 · 3.5)/100 = 3.8. (3) Take a group with $n$ customers, $k$ ratings and the mean $m$. After repair 1, the known ratings add up to $km$ and the filled ones to $(n-k)m$, together $nm$. In repair 2, every rating counts $n/k$ times, so $km$ turns into $nm$ as well. The mean is the same, the *spread* isn't. After repair 1, your table looks like 100 ratings with hardly any differences, although you have only 19. Every test on this table would be far too sure of itself. (4) That the silent customers of a group would have rated like the others in it (MAR). This is wrong if people mostly write when they're delighted or angry. Then the gap depends on the missing value itself (MNAR). (5) If all silent customers gave 1 star, the account customers would have a mean of 2.4 and the guests 1.25, together 1.6. With 5 stars it's 4.8 and 4.85, together 4.8. So the data alone only says "between 1.6 and 4.8". The rest of the 3.8 is your assumption.

**5.5** (1) The mean is $ka/n$. A typo is $a(n-k)/n$ away from it, a zero $ka/n$. Add up all squared distances:

$$k \cdot \frac{a^2(n-k)^2}{n^2} + (n-k) \cdot \frac{k^2a^2}{n^2} = \frac{a^2k(n-k)}{n}$$

(Pull out $a^2k(n-k)/n^2$. The rest is $(n-k) + k = n$.) Divide by $n-1$, and you have $s^2$. Now square the z-score:

$$z^2 = \frac{a^2(n-k)^2}{n^2} \cdot \frac{n(n-1)}{a^2k(n-k)} = \frac{(n-k)(n-1)}{nk}$$

The size of the typo cancels again. For $k = 1$, you get the result of Exercise 5.1. (2) One typo: $z = 4.25$, found. Two typos: $z = 2.92$, and *both* stay hidden. Each one makes the ruler longer for the other. (3) With $f = k/n$, the formula becomes $z^2 = \frac{1-f}{f} \cdot \frac{n-1}{n}$. The second factor is always below 1. For $f = 0.1$ the first factor is 9, so $z$ is below 3. For a larger share it's even smaller. More rows don't help. (4) The 3-sigma rule says that everything is fine ($z = 2.7$). For median and MAD, 9999 is thousands of MADs away, so it is flagged at once. The list of the most frequent values shows it as well, because 12 % of the rows have the same strange number. The median fails when more than half of the values are wrong. Then 9999 is "normal", and the real quantities look like outliers.

**6.4** (1) There is a list of $d(a,b)$ steps that leads from $a$ to $b$, and a list of $d(b,c)$ steps from $b$ to $c$. One after the other, they lead from $a$ to $c$. The shortest list can only be as long as this one or shorter. (2) Every step changes the length by at most 1. So you need at least as many steps as the lengths differ. On the other hand, you can always replace letter by letter and then insert or delete the rest. That takes as many steps as the longer word has letters. (So the similarity in Section 6.3 always lies between 0 and 100 %.) (3) Every word is one step away from its neighbour, so all six end up in one group. The shop now sells tea and bears under one name, although no single step looked wrong. (4) At most 2: one step from the first member to the canonical name, one from there to the second member. That's exactly question 1. The price: the result depends on which names you choose as canonical, and a name with two typos stays outside. And "Mint 50g" and "Mint 10g" are still only one step apart, so you still have to look at every candidate.

**8.3** (1)
- *Order:* the copies were deleted before the names were brought to normal form. Search for copies once more after step 2.
- *One rule for all gaps:* step 3 deletes 24 % of the rows. Compare the rows with and without a customer first.
- *Masking:* "there are none" only means that the rule didn't find any. Use median and MAD, and look at the largest values.
- *Lost rows:* step 4 ends with 3,730, step 5 begins with 3,700. 30 rows disappeared without a line in the log.
- *Filter:* 95 rows are a lot for test entries. Look at the list of the names: "Latest" and "Contest" also contain "test".
- *Check that can't fail:* a number of rows is always at least 0. It has to be exactly 0.
- *No exceptions table:* everything was deleted, so nobody can correct a wrong decision.
- *Conclusion:* a higher mean isn't a better mean.

Step 2 is fine: it removes nothing and says how many rows it changed. (2) The share of the deleted lines is 1,150/4,880 = 0.236. From $7 = 0.236 \cdot (38 - \bar y_{\text{gap}})$ you get 8.30 €. So these customers buy very little at a time, probably guests with a single pack. Step 3 didn't remove mistakes. It removed small customers. (3) For example: "Lines with a customer number are worth 38 € on average. Over all lines, including guests, it's 31 €."
