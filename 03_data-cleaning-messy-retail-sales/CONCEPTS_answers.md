# 03 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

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
