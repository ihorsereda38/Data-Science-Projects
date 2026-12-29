# 02 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $-2(x - c)$. The minus sign comes from the inner derivative.
2. $(8 - 5)/2 = 1.5$ standard deviations.
3. $5 \cdot 4 / 2 = 10$ ways. The order doesn't matter, so every pair is counted twice in $5 \cdot 4$.

## 1. One row, one state, one year

**1.1** You know that no row was lost while stacking, because 14 + 14 + 13 = 41. But with at most 14 states per file, 16 different names mean that at least two states probably appear under two spellings. First check: count the rows per name. A correct state has three rows (or two, if a year is missing). Names with one or two rows are the suspects. Then look for a similar name that has exactly the missing years.

## 2. Centre and spread

**2.1**
(a) Mean 25/5 = 5, median 4. The squared distances from the mean are 9, 1, 1, 0 and 25, together 36. With $n$: $\sqrt{36/5} = 2.68$. With $n-1$: $\sqrt{36/4} = 3$.

(b)

| | Sum of squared distances | Sum of distances |
|---|---|---|
| $c = 4$ (median) | 4 + 0 + 0 + 1 + 36 = 41 | 2 + 0 + 0 + 1 + 6 = **9** |
| $c = 5$ (mean) | **36** | 3 + 1 + 1 + 0 + 5 = 10 |

**2.2** (a) Median and quartiles: a few very expensive flats pull the mean up. (b) Mean and standard deviation: height is almost symmetric. (c) Median and quartiles: there is a wall at 0 and a long tail. For a hotline, "9 of 10 callers wait less than …" would be even more useful.

## 3. Shape

**3.1**
(a) Left-skewed: in an easy test most people are close to the upper wall (10 points), and there is a lot of room below.

(b) The mean is 42/6 = 7, the median 8. The squared distances are 36, 0, 1, 1, 4 and 4, together 46, so the standard deviation is $\sqrt{46/6} = 2.77$.

| Points | 1 | 7 | 8 | 8 | 9 | 9 |
|---|---|---|---|---|---|---|
| $z$ | −2.17 | 0 | 0.36 | 0.36 | 0.72 | 0.72 |
| $z^3$ | −10.18 | 0 | 0.05 | 0.05 | 0.38 | 0.38 |

The average of the cubes is $-9.33/6 = -1.55$. The mean is smaller than the median. All three witnesses agree: left-skewed.

(c) The person with 1 point. Without them, the skewness would only be −0.34. One value decides, so with only six people you shouldn't make much of the number.

## 4. Groups

**4.1**
(a) The overall mean is 7.5, the group means are 6 and 9.
- Within: both groups have $(1 + 0 + 1)/3 = 0.67$.
- Between: both group means are 1.5 away, so $1.5^2 = 2.25$.
- Total: $0.67 + 2.25 = 2.92$. Check with all six values: $(2.5^2 + 1.5^2 + 0.5^2 + 0.5^2 + 1.5^2 + 2.5^2)/6 = 17.5/6 = 2.92$.

The share between the groups is 2.25/2.92 = 77 %.

(b) The variance within stays the same, because shifting a whole group doesn't change the distances inside it. The group means are now 6 and 11, so they are 2.5 away from the overall mean: between is 6.25, total 6.92, share 90 %.

## 5. Change over time

**5.1**
(a) C gains 8 points, D 7, B 4.5 and A 3.5. So C and D look like the big winners.

(b) 2022: mean 6, standard deviation $\sqrt{(9 + 1 + 0 + 16)/4} = 2.55$. 2023: mean 11.75, standard deviation 4.04.

| State | $z$ 2022 | $z$ 2023 | Change |
|---|---|---|---|
| A | −1.18 | −1.30 | −0.12 |
| B | −0.39 | −0.56 | −0.16 |
| C | 0.00 | 0.56 | +0.56 |
| D | 1.57 | 1.30 | −0.27 |

Only C moved up compared with the others. D gained 7 points and still fell. For A, B and D the new formula simply turned $x$ into $1.5x + 2$: check it with 3, 5 and 10. (A, B and D fall a little in $z$ because the real gain of C raised the mean and the spread of 2023.)

**5.2** You can't say. The ten worst schools were partly bad and partly unlucky. The luck is new every year, so they'd improve on average even without a programme. You need a comparison: schools with equally bad results that did *not* get the programme, ideally chosen by lot.

## 6. Correlation

**6.1**
(a) $0.6 \cdot 0.5/4 = 0.075$ points per unit of $x$.
(b) $0.6 \cdot 2 = 1.2$ standard deviations. Not 2, because $x$ doesn't determine the score completely. A state that is extreme in $x$ usually has other influences that are average. This is regression to the mean again.
(c) $1 - 0.6^2 = 0.64$, so 64 %.

**6.2** For example: "States where people commute 10 minutes longer have scores that are 0.32 points lower on average. This doesn't show that shorter commutes would make people more satisfied: states with long commutes may differ in other ways as well."

## 7. The test

**7.1** The means are 6.9 and 6.2, so the difference is 0.7.
- Variance of the first group: distances 0.3, −0.5, 0, 0.2. Squares 0.09 + 0.25 + 0 + 0.04 = 0.38, divided by 3 is 0.127.
- Variance of the second group: distances −0.2, 0.4, −0.4, 0.2. Squares 0.04 + 0.16 + 0.16 + 0.04 = 0.40, divided by 3 is 0.133.
- Wobble: $\sqrt{0.127/4 + 0.133/4} = 0.255$, so $t = 0.7/0.255 = 2.75$.
- Common standard deviation: $\sqrt{(0.127 + 0.133)/2} = 0.36$, so $d = 0.7/0.36 = 1.9$.

In words: the difference is 2.75 times as large as it typically wobbles by chance. Check with the short formula: $1.94 \cdot \sqrt{4/2} = 2.75$.

**7.2** For 12 months: $12/(1 + 11 \cdot 0.8) = 12/9.8 = 1.22$. For 120 months: $120/(1 + 119 \cdot 0.8) = 120/96.2 = 1.25$. Ten times the work gives you almost nothing. For large $n$ the value approaches $1/\rho = 1.25$ and stays there. If you want to know more about *states*, you need more states.

(In reality, months that are far apart are less similar than neighbouring months, so $\rho$ isn't constant. But the direction is the same.)

**7.3** By chance, 5 % of the tests give $p \lt 0.05$, so $45 \cdot 0.05 = 2.25$ pairs. Finding two is exactly what you'd expect if no region mattered.

## 8. Dashboard

**8.1** On the axis from 5 to 7, small differences fill the whole panel, so the coast looks full of large differences and lies in the middle of its panel. On the axis from 0 to 10, the mountains look almost flat and also lie near the middle. The reader sees two regions at the same height, one lively and one calm. In truth the coast is higher (6.0 compared with 5.3), and both regions have the same spread (about 0.6). With one common axis, nobody can misread it.
