# 02 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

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

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (a) A join looks for all partners. If a name appears twice in the second table, every matching row of the first table finds two partners and is written twice. (b) One state is in there twice, for example with its old and its new capital. It has three years of scores, so you get exactly 3 additional rows: 41 + 3 = 44. (c) This state now counts twice, so the mean moves towards its score. (d) Check that the key of the second table is unique. In pandas, `merge(..., validate="many_to_one")` does it for you and stops if it isn't. And compare the number of rows before and after every join. They have to be equal here.

**2.3** (a) Move $c$ one step to the right. Every state above $c$ saves 3 €, every other state costs 1 € more. So moving pays off as long as three times the number above is larger than the number below. Between 4 and 6, two states are above and five below: 6 > 5, so go on. Between 6 and 31, it's 3 against 6, so stop. The cheapest number is 6. (Total price 93 €. With 5 it's 94 €, with 7 it's 96 €.) (b) The third quartile. At the best point, about three quarters of the values lie below, and this share is 3/(3 + 1). Every quantile is the answer to such a question. (c) If both mistakes cost the same.

**3.2** (a) and (b) Nothing. A z-score measures in standard deviations from the mean. Stretching changes the distance and the ruler by the same factor, shifting moves the value and the mean together. (c) It becomes −1.2. Every distance from the mean changes its sign, and so does its third power. (d) It gets smaller, often close to 0, but how much depends on the values. The logarithm is not a straight line, so the z-scores change. (e) Satisfaction is $10 -$ dissatisfaction, so it is the mirror image: left-skewed, with the same strength. The direction depends on what you call "up".

**3.3** (a) By about 0.5. The rule of thumb $\sqrt{6/14} = 0.65$ is a little too large for so few values. (b) On average only about 1.2 instead of 2, and in 44 % of the cases the result is below 1. The long tail consists of rare values, and in 14 draws they are often simply not there. (c) About 1.85 on average, and almost never below 1. (d) A skewness from 14 values says very little. Even its sign can be chance: with a scatter of 0.5, a symmetric column easily shows +0.5. Show the 14 points instead.

**4.2** (a) Coast: from 48.0/8 = 6.00 to 42.4/7 = 6.06. Mountains: from 31.8/6 = 5.30 to 37.4/7 = 5.34. (b) No. Not a single number has changed. (c) Its score must lie between the two means: below the mean of the group it leaves, and above the mean of the group it joins. (d) Whether the regions contain the same states in both years. This effect is known as the *Will Rogers phenomenon*. It also appears in medicine, when better scanners move patients from "healthy" to "slightly ill": the mean of both groups improves, and nobody has become healthier.

**4.3** The mean is $(8 \cdot 6.0 + 6 \cdot 5.3)/14 = 5.7$. For the spread, add up squared distances and use the split from Section 4.1.
- Within: $7 \cdot 0.58^2 + 5 \cdot 0.59^2 = 4.10$. (You multiply by $n - 1$, because the standard deviation was divided by it.)
- Between: $8 \cdot 0.3^2 + 6 \cdot 0.4^2 = 1.68$.
- Together 5.78. Divided by 13 that's 0.44, so the standard deviation is 0.67.

The share between the regions is 1.68/5.78 = 29 %. The total spread is larger than the spread in each region, because the distance between the regions is added.

**5.3** (a) About 0.24 points. (b) Fewer people per state. With 1,000 states, the biggest gain only grows to about 0.29: the maximum of more lottery tickets grows very slowly. With 100 people per state, it jumps to about 0.75, because every single difference wobbles $\sqrt{10} = 3.2$ times as much. (c) Simulate the race without runners with the real number of countries and interviews. If the largest real gains aren't clearly larger than the simulated ones, your list of winners shows luck.

**6.3** (a) Over all people, the free time has the variance 1² + 2² = 5. The satisfaction has $0.3^2 \cdot 5 + 2^2 = 4.45$. So $r = 0.3 \cdot \sqrt 5/\sqrt{4.45} = 0.32$. (b) In a mean over 1,000 people, the noise is almost gone: its variance is $4/1000 = 0.004$. The state means of the free time have the variance 1. So $r = 0.3/\sqrt{0.09 + 0.004} = 0.98$. (c) $0.98^2$ is about 95 %, but only for state *means*. For a single person, it's $0.32^2 = 10$ percent. The slope is the same in both cases. What differs is how much noise is averaged away. So never carry a correlation between countries over to people. This mistake is called the ecological fallacy.

**7.4** (a) $3 = 1.2 \cdot \sqrt{n/2}$, so $n = 2 \cdot (3/1.2)^2 = 12.5$: 13 states per region. (b) $n = 2 \cdot (3/0.3)^2 = 200$ per region. A quarter of the effect needs 16 times as many states. (c) Nothing. With 7 states per region, a small difference can't be seen even if it exists. "We found no difference" would only mean "we couldn't have seen one".

**7.5** (a) In about 43 % of the runs, although there is nothing to find. (b) In about 5 %, just as the limit promises. (c) They mostly read about differences that don't exist. In a world without any effects, the journal would still be full of them. And another group that calculates in the same way "confirms" a result almost every second time.

## Extra hard

**2.4** (1) Let $m$ be the median and $\bar x$ the mean. Then

$$\lvert \bar x - m \rvert = \left\lvert \frac1n \sum (x_i - m) \right\rvert \le \frac1n \sum \lvert x_i - m \rvert$$

because distances to the left and to the right can cancel on the left side, but not on the right side. The median makes the sum of the plain distances the smallest (Section 2.1). So the mean can only be worse:

$$\frac1n \sum \lvert x_i - m \rvert \le \frac1n \sum \lvert x_i - \bar x \rvert$$

And the average of some numbers is never larger than the root of the average of their squares. (The variance of the distances is the average square minus the squared average, and a variance is never negative.) So the last expression is at most $\sigma$. (2) The mean is 7, the median 3, and $\sigma = \sqrt{688/7} = 9.9$. The ratio is 0.40. (3) Slightly more than half of the values are 0 and the others are 1, for example 11 zeros and 10 ones. The median is 0, the mean 0.476 and the standard deviation 0.499: the ratio is 0.95. With more values, you get as close to 1 as you like. (4) As a test for typos and calculation mistakes. If a report shows a gap that is larger than the standard deviation, at least one of the three numbers is wrong, and you know it without having seen a single row.

**3.4** (1) For example 0, 0, 0, 3, 3, 3, 10. The mean is 19/7 = 2.71, the median 3, the skewness 1.32. (2) For the mean, the plain distances have to balance: the three zeros pull with $3 \cdot 2.71$, almost as strongly as the 10 with 7.29. For the skewness, the distances count to the third power, and there the 10 wins with 387 against 60. So a *group* of values can hold the mean on the left, while one far value decides about the skewness. (3) It has two hills and one far value. Expect it in columns that mix two kinds of rows, for example poor and rich countries. Then "right-skewed" isn't a useful description anyway. Write that there are two groups. For columns with a single hill and one tail, the usual rule almost always holds. (Paul von Hippel collected the exceptions in "Mean, Median, and Skew: Correcting a Textbook Rule", 2005.)

**5.4** (1) The variances add up: $1.0^2 = \text{truth} + 0.3^2$, so the true variance is 0.91. Only the truth appears in both years, so the covariance is 0.91 as well. Both years have the standard deviation 1, so $r = 0.91$. (2) The best line in z-units has the slope $r$. So you expect $0.91 \cdot 2.0 = 1.82$. The state falls a little although nothing has changed. (3) No. Around the line, $1 - r^2 = 0.17$ of the variance is left, so a standard deviation of 0.41. The value 1.7 lies only 0.12 below the prediction, that's a third of it. In about 4 of 10 such states you'd see 1.7 or less. (4) 75 % is 3 standard deviations above the mean. You expect $0.4 \cdot 3 = 1.2$ standard deviations, so 60 + 6 = 66 %. The 75 % is a mixture of a good electrode and good luck, because you used the same data to choose *and* to measure. In the paper you report the accuracy on data that wasn't used for the choice.

**6.4** (1) Let $x$ be the truth, $e$ the noise and $y$ the satisfaction. The covariance doesn't change, because $e$ has nothing to do with $y$. But the standard deviation of the measured column is larger, by the factor $1/\sqrt{\text{reliability}}$. So

$$r_{\text{measured}} = r_{\text{true}} \cdot \sqrt{\text{reliability}}$$

That gives $0.8 \cdot \sqrt{0.5} = 0.57$. (2) Factor B: $0.50/\sqrt{0.5} = 0.71$, which is more than 0.60. The order turns around. (3) A ranking by $r$ mixes two things: how strongly a factor is connected, and how well it was measured. A possible sentence: "Factors that are measured less exactly appear weaker than they are." (4) No. Trap 3 is about wobble: with more rows, $r$ gets more exact. This effect here is a shift. More rows only give you a more exact value of the wrong number. What helps is a better ruler, or knowing the reliability and calculating backwards.

**7.6** (1) That every row could have received every label. This isn't true: a state lies on the coast in all six years, so its six labels are one single decision. If you shuffle rows, each state is spread over both groups. The shuffled groups become almost equal, the shuffled differences too small, and your real difference looks much more special than it is. (2) Deal out one label per *state*, and give it to all six years. (3) You choose 3 of 6 states for the coast: 20 ways. If the real result is the most extreme one, its mirror image is just as extreme. So the smallest possible $p$ is 2/20 = 0.10. Not even a difference of 100 points can beat this. (4) With 4 states per region there are 70 ways, and 2/70 = 0.029. In a BCI study, the people are the states. With 3 people per group, no honest test can reach 0.05, not even with 10,000 trials per person.

**8.2** (1) *Impossible.* The gap between mean and median is 6.3, but it can never be larger than the standard deviation, 5.2. At least one number is wrong. (2) *Regression to the mean.* The ten lowest states were partly unlucky, and new luck lifts them on average without any programme. One may write: "They rose by 0.3 points. Without a comparison group, we don't know why." (3) *Not 60 independent values.* 12 surveys with $\rho = 0.8$ are worth $12/(1 + 11 \cdot 0.8) = 1.2$ values. So a region has about 6 values instead of 60, and the wobble is $\sqrt{60/6.1} = 3.1$ times as large. $t$ falls from 2.2 to 0.7, and nothing is left of the difference. (4) *Built in.* If health and safety had nothing to do with each other, each of them would still have a correlation of $1/\sqrt 2 = 0.71$ with their mean. So the number shows nothing at all. (5) *Expected by chance.* 5 % of 60 is 3. That's exactly what you get if nothing has improved. (6) *Four percent.* 96 % of the variance lies inside the regions. One may write: "The mean in the North is a little higher, but the regions overlap almost completely." Nothing follows about single people.
