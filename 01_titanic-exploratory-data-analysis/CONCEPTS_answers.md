# 01 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 30/120 = 1/4 = 25 %.
2. $\log_{10} 1000 = 3$, and $\log_{10}(ab) = \log_{10} a + \log_{10} b$. Products turn into sums, so factors turn into distances.
3. The four numbers add up to 40. With the fifth it's 100, so the new mean is 20. One value doubled the mean.

## 1. Kinds of columns

**1.1**
- Ticket number: no. It's a name made of digits.
- Children travelling along: yes. It's a count, so "0.4 children per passenger" has a meaning.
- Deck: no. The decks have an order, but the distance between them isn't defined. Report the share per deck.
- Survived: yes. The mean of a 0/1 column is the survival rate.
- Postcode: no. It's a name, too. You can use it to form groups, for example regions.

## 2. One column

**2.1** The sum is 220 kg, so the **mean** is 22 kg. The 5th and 6th value are 14 and 15, so the **median** is 14.5 kg.

Quartiles as pandas calculates them: $Q_1$ is at position 0.25 · 9 = 2.25, between the 3rd and 4th value. Both are 12, so $Q_1 = 12$. $Q_3$ is at position 6.75, between the 7th value (15) and the 8th (18), so $Q_3 = 15 + 0.75 \cdot 3 = 17.25$. The IQR is 5.25 kg.

What to report: "The median is 14.5 kg, and the middle half lies between 12 and 17 kg. One piece weighs 96 kg." The mean of 22 kg is larger than nine of the ten values, so it describes nobody.

## 3. Missing values

**3.1** (a) MCAR: the scanner knows nothing about the passengers. (b) MAR: the gap depends on a column you have. (c) MNAR: the gap depends on the missing weight itself.

**3.2**
(a) 75 % of the weights have a mean of 20 kg, 25 % a mean of 32 kg: $0.75 \cdot 20 + 0.25 \cdot 32 = 23$ kg.
(b) The factor is $\sqrt{1 - 0.25} = 0.87$. The spread looks 13 % smaller than the spread of the known weights, and the true spread is even larger, because the heavy pieces are the missing ones.
(c) No. The gap depends on the missing value (MNAR), and the table only contains the weights that were written down. You needed the sailor.

## 4. Rates

**4.1**

| Group | Rate | Standard error |
|---|---|---|
| knew the ferry | 7/12 = 58 % | $\sqrt{0.583 \cdot 0.417 / 12} = 0.142$ |
| didn't know it | 83/188 = 44 % | $\sqrt{0.441 \cdot 0.559 / 188} = 0.036$ |

The difference is 14 points, and its standard error is $\sqrt{0.142^2 + 0.036^2} = 0.147$, so about 15 points. The difference is as large as its own typical wobble.

You may write: "7 of 12 passengers who knew the ferry survived, compared with 83 of 188 who didn't. With only 12 people in the first group, this doesn't show a difference." Notice that almost all of the uncertainty comes from the small group. More people in the large group wouldn't help.

**4.2** The share of life jackets among the **victims** is missing (or among all passengers). Example: everybody has the same chance of 50 %, and 80 % of all passengers wear a life jacket. Then 80 % of the survivors wore one, and 80 % of the victims as well.

## 5. Several columns

**5.1**
(a)

| | Heavy luggage | Light luggage |
|---|---|---|
| Upper deck | 15/20 = 75 % | 42/60 = 70 % |
| Lower deck | 15/60 = 25 % | 18/60 = 30 % |
| Total | 30/80 = 37.5 % | 60/120 = 50 % |

(b) Heavy: 0.4 · 75 % + 0.6 · 25 % = 45 %. Light: 0.4 · 70 % + 0.6 · 30 % = 46 %.

(c) The table doesn't show a disadvantage. Of the passengers with heavy luggage, 60 of 80 slept on the dangerous lower deck, of the others only 60 of 120. That is where the 12.5 points in the total come from. With the same deck weights for both, only 1 point is left, and the differences on each deck point in opposite directions.

## 6. Correlation

**6.1**

| $x$ | $y$ | $z_x$ | $z_y$ | Product |
|---|---|---|---|---|
| 1 | 3 | −1.41 | 0 | 0 |
| 2 | 1 | −0.71 | −1.41 | 1 |
| 3 | 2 | 0 | −0.71 | 0 |
| 4 | 5 | 0.71 | 1.41 | 1 |
| 5 | 4 | 1.41 | 0.71 | 1 |

The sum is 3, so $r = 3/5 = 0.6$.

The point $(20, 1)$ lies far above the mean in $x$ and far below the mean in $y$. Its product is negative and larger than all others together, so it pulls $r$ down and even makes it negative (−0.39). One single point decides about the sign, and you'd only notice it in the scatter plot.

**6.2** Any curve that goes up and down again, for example an arch: young and old passengers pay little, passengers around 45 pay a lot. The products on the left and on the right cancel, although the age tells you a lot about the fare.

## 7. Outliers

**7.1** The fences are $12 - 1.5 \cdot 5.25 = 4.1$ kg and $17.25 + 1.5 \cdot 5.25 = 25.1$ kg, so the rule flags only the 96 kg.

With 24 kg instead, the quartiles don't change, because 24 is still the largest of the ten values. So the fences stay where they are, and 24 kg lies inside. The "outlier" was one family that shared one label.

## 8. Sentences

**8.1** Possible versions:

(a) "110 of 200 passengers died (55 %)." More than half, but "vast majority" sounds like 80 or 90 %.

(b) "Of the 40 passengers who paid more than 50 €, 30 survived (75 %), compared with 45 % of all passengers. 36 of these 40 slept on the upper deck, where 71 % survived in total. So this table can't separate the fare from the deck." "Bought their survival" explains something the data can't explain.

(c) "There is no straight-line connection between age and survival ($r = -0.05$)." A single number can't show whether, for example, children had other chances than adults (Section 6.2).
