# 02 — Concepts: Descriptive Statistics

Companion to [the brief](02_descriptive-statistics-world-happiness.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. You have finished this project already. For your open fixes you need Section 3 (skewness), Section 5 (yearly means) and Section 7 (the test).

Three of your review questions belong to this project: Q05, Q06 and Q07. The marker 🔁 shows where the text comes close to them. Answer them from memory first, otherwise you only test whether you have just read the answer.

All examples come from an invented survey, never from your dataset.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it before you read on |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Load and reshape | Did a country get lost? | key, tidy table, stacking and joining | 1 |
| 2 Centre and spread | What is typical, and how different are they? | mean, median, SD and its n − 1, IQR | 2 |
| 3 Shape | Where is the long tail? | skewness, kurtosis, histogram, boxplot | 3 |
| 4 Groups | How much do the regions matter? | variance within and between groups | 4 |
| 5 Change over time | Who really improved? | changed measurement, luck, z-scores per year | 5 |
| 6 Correlation | What goes along with the score? | regression line, r², three traps | 6 |
| 7 Statistical test | Could this be chance? | shuffling, t-test, p-value, dependence, effect size | 7 |
| 8 Dashboard | What should the reader see? | one question per panel | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | – | 1.1 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1, 7.2 | 7.3 | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ What is the derivative of $(x - c)^2$ with respect to $c$?
2. ✏️ The mean of a column is 5, the standard deviation 2. How many standard deviations above the mean is the value 8?
3. ✏️ In how many ways can you choose 2 of 5 people?

If the z-score or the correlation $r$ is new to you, read [Section 6 of project 01](../01_titanic-exploratory-data-analysis/CONCEPTS.md) first.

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Spread, tests, intervals | Diez et al., *OpenIntro Statistics* (free: openintro.org/book/os) | chapters 2 and 7 |
| Dependent values, p-values | Reinhart, *Statistics Done Wrong* (free: statisticsdonewrong.com) | "Pseudoreplication: choose your data wisely", "The p value and the base rate fallacy" |
| Dependence in brain research | Lazic 2010, *BMC Neuroscience* 11:5 (free) | the whole paper |
| Which chart for which question | Wilke, *Fundamentals of Data Visualization* (free: clauswilke.com/dataviz) | chapters 7 and 9 |

---

# Part B — Concepts

**The example.** On the invented continent *Miravel*, there are 14 states: 8 on the coast and 6 in the mountains. Every year, 1,000 people per state answer the question "How satisfied are you with your life, from 0 to 10?" The mean of their answers is the **score** of the state. The table also contains other columns: tourists, commuting time, a park score and the share of households with electricity. Your project has the same structure with real countries.

---

## 1. One row, one state, one year

*prepares **Milestone 1***

**The question.** You get three files, one per year. How do you put them together without losing a state?

A table is **tidy** if you can say in one sentence what a row is. Here: *one state in one year*. The columns that identify the row are called the **key**: (state, year). Every combination may appear only once. Everything else in the row describes this combination.

There are two ways to combine tables, and they fail in different ways:

- **Stacking** puts one table under the other. The row counts must add up: 14 + 14 + 13 = 41. If you get another number, something went wrong.
- **Joining** puts columns side by side and matches the rows by a name. An inner join keeps only the names that exist in both tables. If a state is called "Cora" in one file and "Cora Islands" in the other, *both* rows disappear, and there is no error message.

So treat the names as sets, and look at both differences:

| Only in 2022 | Only in 2023 |
|---|---|
| Cora | Cora Islands |
| Dune | |

Cora has a similar partner on the other side, so it's probably a spelling difference. Dune has no partner, so there was probably no survey in 2023. These are two different problems, and only the first one should be repaired.

After stacking, one more check finds almost everything: **count the rows per state**. Most states have three. Those with one or two are either misspelled or really have a gap.

💡 If some states have three years and others only one, the mean over all *rows* gives the first ones three times the weight. That isn't wrong, but it answers another question than the mean over *states*.

**In your project:** write down how many rows each file has, how many the merged table should have, and how many it has. Then list the names you unified and the countries with missing years. That's exactly what the brief means by "no silently dropped countries".

**In BCI:** the key of an EEG table is (person, session, trial). If the events of one run are shifted by a single trial during a join, every label is wrong, and nothing crashes.

**✏️ Exercise 1.1** · *Milestone 1 · quick* — You stack three files with 14, 14 and 13 rows and get 41 rows. But the state column contains 16 different names. What do you know, what do you suspect, and what do you check first?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. The centre and the spread

*prepares **Milestone 2***

### 2.1 Two centres, two questions

Seven states and their tourists per year, in millions:

> 1, 2, 2, 3, 4, 6, 31

The mean is 7, the median is 3. Which one is *the* centre? Both are, but of different questions. Imagine you have to describe all seven states with one single number $c$, and you pay for every miss.

**If you pay the squared distance,** the total price is

$$S(c) = \sum_{i=1}^{n} (x_i - c)^2$$

To find the cheapest $c$, set the derivative to zero: $-2\sum (x_i - c) = 0$. This means that the distances to the left and to the right cancel exactly. The point where that happens is the **mean**. It's the balance point of the data.

**If you pay the plain distance** $\lvert x_i - c \rvert$, the cheapest number is the **median**. Think of $c$ moving to the right by one step: every value on the left gets one step more expensive, every value on the right one step cheaper. Moving pays off as long as more values lie on the right. It stops paying off when both sides hold the same number.

| | Sum of squared distances | Sum of distances |
|---|---|---|
| $c = 3$ (median) | 800 | **36** |
| $c = 7$ (mean) | **688** | 48 |

Now you can see *why* the mean runs after extreme values: the state with 31 million is 28 away from the median, and squared that's 784 of the 800. Squaring makes one far value more important than all others together. The median only counts how many values lie on each side.

So a gap between mean and median is information. Here, six of the seven states have fewer tourists than "the average state".

### 2.2 The standard deviation, and why n − 1

**The question.** How far are the states typically from the mean?

The plain distances don't help: they always add up to 0, as you just saw. So you square them, take the average and pull the root to get back to the original unit:

$$s = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar x)^2}$$

$x_i$ is the score of state $i$, $\bar x$ the mean, $n$ the number of states. For the scores 5.2, 5.6, 5.9, 6.1, 6.2, 6.6 and 7.1, the mean is 6.1 and the squared distances add up to 2.36. So $s = \sqrt{2.36/6} = 0.63$. In words: a typical state is about 0.6 points away from the mean.

**Why 6 and not 7?** Suppose the seven states are a sample, and you want to know the spread $\sigma$ of *all* states around their true mean $\mu$. You don't know $\mu$, so you measure the distances from $\bar x$ instead. But $\bar x$ comes from the same seven values, and it's exactly the point with the smallest squared distances (Section 2.1). So your distances are always a little too small. How much, you can calculate:

$$\textstyle\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2$$

- The left side is $n\sigma^2$ on average, because that's how the variance is defined.
- In the last term, $\bar x$ is a mean of $n$ values. Its squared distance from the truth is $\sigma^2/n$ on average. Times $n$, that's one $\sigma^2$.
- So for the middle term, $n\sigma^2 - \sigma^2 = (n-1)\sigma^2$ is left.

Your sum contains only $n-1$ portions of $\sigma^2$, not $n$. Dividing by $n-1$ gives the right size. The extreme case makes it obvious: from one single state you can't learn anything about the spread. Its distance from "the mean" is 0, and with $n - 1 = 0$ the formula refuses to answer.

💡 `np.std` divides by $n$, pandas `.std()` by $n-1$. With 150 rows, the difference is only 0.3 %. With 5 rows it's 12 %.

### 2.3 Which pair belongs together?

Every centre needs a spread that asks the same kind of question:

| Pair | When |
|---|---|
| mean ± standard deviation | roughly symmetric columns |
| median with the quartiles (IQR) | long tails or extreme values |

The tourists show what happens otherwise. "7 ± 10.7 million" suggests that some states have minus 4 million tourists. "Median 3 million, and the middle half of the states has 2 to 5 million" describes the same data without nonsense.

**🔒 Milestone 2 — your table.** For the score and every factor: centre, matching spread, and one sentence about the gap between mean and median. Judge the gap relative to the spread: a gap of 0.1 is large in a column with $s = 0.2$ and nothing in a column with $s = 5$. The brief also wants the *why*: which countries pull the mean away?

**In BCI:** reaction times have a floor (nobody is faster than about 0.1 s) and a few very long values, when the person wasn't paying attention. Papers therefore report the median, or they take the logarithm first.

**✏️ Exercise 2.1** · *Milestone 2 · core* — Five values: 2, 4, 4, 5, 10. (a) Calculate the mean, the median and the standard deviation with $n$ and with $n-1$. (b) Show with numbers that the mean beats the median when you pay squared distances, and the other way round for plain distances.

**✏️ Exercise 2.2** · *Milestone 2 · quick* — Which pair do you report, and why: (a) monthly rents in a city, (b) the height of adult women, (c) waiting times on a telephone hotline?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. The shape: where is the long tail?

*prepares **Milestone 3***

> 🔁 **Q05** asks about this section. Answer it before you read on.

**The question.** "The column is skewed" is only half a sentence. In which direction, and how strongly?

### 3.1 Skewness, step by step

The **skewness** is the average of the *cubed* z-scores:

$$g = \frac{1}{n}\sum_{i=1}^{n} z_i^3$$

Remember: $z$ says how many standard deviations a value lies above (+) or below (−) the mean. Why the third power? It does two things at once.

1. It **keeps the sign**. Values above the mean push the result up, values below push it down. (A square would throw the sign away.)
2. It **exaggerates far values**. A value at $z = 0.5$ contributes 0.125. A value at $z = 2.4$ contributes about 14.

So the far values win the vote, and the sign tells you on which side they are. With the tourists:

| Tourists | 1 | 2 | 2 | 3 | 4 | 6 | 31 |
|---|---|---|---|---|---|---|---|
| $z$ | −0.61 | −0.50 | −0.50 | −0.40 | −0.30 | −0.10 | 2.42 |
| $z^3$ | −0.22 | −0.13 | −0.13 | −0.07 | −0.03 | 0.00 | 14.19 |

The average is $+1.94$. Six states vote "down", one state votes "up", and it wins easily.

**The direction is named after the tail, not after the hill.** A positive skewness means a long tail to the right: right-skewed. This is the most common mistake, because the eye looks at the hill.

![Three histograms. In the right-skewed one, the hill is on the left, the tail on the right, and the mean lies to the right of the median. The left-skewed one is its mirror image.](img/shapes.svg)

The mean follows the tail, too (Section 2.1), so mean and median usually give you the same answer as the skewness. "Usually", because with few values or two hills it can fail. That's why you look at all three: the number, the picture and the pair of mean and median.

### 3.2 Where do tails come from?

Often a wall is the reason. The share of households with electricity in seven states:

> 99, 98, 97, 97, 95, 92, 72 %

Nobody can have more than 100 %, but there is a lot of room below. The mean is 92.9, the median 97, the skewness −1.8: left-skewed. Tourists have their wall on the other side, at 0. Before you calculate, ask: *does this column have a wall, and on which side?* That gives you a prediction. But only the calculation decides. A name like "income" tells you nothing if somebody already took the logarithm of the column.

**How large is large?** As a rule of thumb, below 0.5 a column is roughly symmetric, above 1 strongly skewed. But the skewness itself wobbles by chance, in normal data by about $\sqrt{6/n}$. With 150 rows that's 0.2, so a skewness of 0.3 isn't worth a sentence.

**What the logarithm does.** It pulls large values together, because factors turn into distances ([project 01, Section 2.4](../01_titanic-exploratory-data-analysis/CONCEPTS.md)). For the tourists the skewness falls from 1.94 to 0.97.

### 3.3 Kurtosis: how heavy are the tails?

With the fourth power, the sign disappears and far values count even more:

$$k = \frac{1}{n}\sum_{i=1}^{n} z_i^4 - 3$$

The $-3$ is a comparison: a normal distribution has an average $z^4$ of 3, so after subtracting it gets 0. A positive value means: more extreme values than a normal distribution with the same spread. Many texts say that kurtosis measures how pointed the hill is. That's a misunderstanding: values near the mean contribute almost nothing to $z^4$.

### 3.4 Histogram or boxplot?

| | Shows well | Hides |
|---|---|---|
| Histogram | hills, gaps, the shape | depends on the bin width |
| Boxplot | median, quartiles, comparing many groups | two hills look like one box |
| Violin plot | shape *and* comparison | smooths, so it invents shapes for small groups |

**🔒 Milestone 3 — three witnesses.** For each column, first write down your guess about the direction (is there a wall?). Then collect three witnesses: the skewness, the histogram, and the order of mean and median. Do your words agree with all three? If not, one of them is wrong, and you should find out which one.

**In BCI:** the power of an EEG signal can't be negative and is sometimes very large, so it's right-skewed. After taking the logarithm it looks almost normal. That's why decoders use the *log*-variance, as you'll see in projects 07 and 11.

**✏️ Exercise 3.1** · *Milestone 3 · core* — Six people get these points (0–10) in an easy test: 1, 7, 8, 8, 9, 9. (a) Predict the direction of the skewness and give a reason. (b) Calculate the mean, the median, the six z-scores (use the standard deviation with $n$) and the skewness. (c) Which person decides about the sign?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2, 3.3 and 🔥 3.4 (Part D).

---

## 4. Comparing groups

*prepares **Milestone 4***

**The question.** The coast has a mean score of 6.0, the mountains 5.3. Is the region important, or are the differences *inside* the regions much larger?

### 4.1 Splitting the variance

Look at a single state. Its distance from the overall mean has two parts:

$$x - \bar x = (x - \bar x_g) + (\bar x_g - \bar x)$$

$\bar x_g$ is the mean of its group. In words: *how far am I from my region* plus *how far is my region from everybody*. If you square this and average over all states, something nice happens: the mixed term disappears, because inside each region the distances from the region's mean add up to 0. What remains is

$$\text{total variance} = \text{within} + \text{between}$$

- **Within:** the average variance inside the groups.
- **Between:** the variance you'd get if every state had exactly the mean of its region.

A small example with two groups, A = 6, 7, 8 and B = 4, 5, 6. The overall mean is 6, the group means are 7 and 5.

- Within: both groups have the variance $(1 + 0 + 1)/3 = 0.67$.
- Between: the group means are 1 away from the overall mean, so $1^2 = 1$.
- Total: $0.67 + 1 = 1.67$. You can check it with all six values.

Now divide: $1/1.67 = 60$ percent of the variance is between the groups. For the 14 states of Miravel it's only 29 %. So the region matters, but 71 % of the variance is found *inside* the regions. A sentence like "people on the coast are satisfied, people in the mountains aren't" would be wrong.

This split is behind many methods you'll meet later: the F-test, decision trees (project 08) and k-means (project 10) all compare "within" and "between".

### 4.2 Fair comparison

- **Group size.** The mean of two states wobbles much more than the mean of twenty. Always write $n$ next to a group.
- **What counts once?** The mean over states gives a tiny island the same weight as a state with 50 million people. It describes *states*, not *people*. Both are possible, but you have to say which one.
- **Position inside the group.** A score of 6.1 is normal on the coast ($z = 0.2$ within the region), but remarkable in the mountains ($z = 1.3$). A z-score within the group answers "compared with its neighbours?" You need this for the leaderboard in the stretch goals.

**🔒 Milestone 4 — read your own plot.** For each region: $n$, mean, variance. Which regions have so few countries that you shouldn't interpret their box? Then judge for two regions of your choice: is the distance between the boxes large or small compared with the boxes themselves?

**In BCI:** brain signals differ more *between* people than between two mental tasks *within* a person. That's why a decoder that was trained on one person often fails on the next one.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Group A = 5, 6, 7 and group B = 8, 9, 10. (a) Calculate the variance within, between and in total, and check the sum. (b) Every value in B grows by 2. Which of the three numbers stays the same, and what is the new share "between"?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 4.3 (Part D).

---

## 5. Who gained, who lost?

*prepares **Milestone 5***

**The question.** The park score of a state rose from 3.9 to 5.8. Is that an achievement? A change in a table can have four reasons:

1. The state really changed.
2. The **measurement** changed.
3. It was **luck**.
4. You compare different sets of states, because some are missing in one of the years.

### 5.1 When the measurement changed

![Five states over four years. On the left, one state rises while the mean stays almost the same. On the right, all states jump up together in 2022.](img/jump.svg)

On the left, one state improves and the others don't. That's what a real change looks like: every state has its own story. On the right, all five states jump in the same year. It's very unlikely that the whole continent built parks in 2022. It's much more likely that the score was *calculated* differently from then on.

So before you rank gainers, look at the **mean of all states per year**. If it jumps, read the documentation of the data for that year.

**What can you still compare?** Positions within a year. Turn every value into a z-score with the mean and the standard deviation *of its year*:

$$z = \frac{x - \bar x_{\text{year}}}{s_{\text{year}}}$$

In words: how far above the average of this year is this state? If the new method adds the same amount to everybody, $\bar x_{\text{year}}$ grows by the same amount, and the difference stays. If it doubles all values, the numerator and $s_{\text{year}}$ both double, and the ratio stays. So shifts and stretches cancel. Ranks per year do the same job.

You pay a price for that: if the *whole* continent really improves, z-scores can't show it. They only show who moved compared with the others.

### 5.2 When it was luck

The score of a state comes from 1,000 interviews. The answers have a standard deviation of about 2, so the mean of a state wobbles by $2/\sqrt{1000} = 0.063$. The difference between two years contains this wobble twice: $\sqrt{2} \cdot 0.063 = 0.09$.

That sounds harmless. But you look at the *largest* of 150 differences. If nothing changes at all and you simply repeat the survey, the biggest "gainer" still wins about 0.24 points on average. A ranking always has a winner, even if there is no race.

There is a second effect with the same reason. The observed score is *truth + luck*. A state at the very top is probably good **and** was lucky. Next year the truth is the same, but the luck is new. So the top states tend to fall and the bottom states tend to rise, without any real change. This is called **regression to the mean**.

**🔒 Milestone 5 — is it a fair comparison?** Make the list of the ten biggest gainers and losers. Then try to destroy it: did the mean of all countries jump in some year, in the score *or* in the factors? Are the changes larger than the wobble? Do all countries exist in both years? Only what survives goes into your text.

**In BCI:** you test 64 electrodes and choose the one with the best accuracy. In the next session it's worse. That isn't bad luck, it's regression to the mean: you selected good luck. Project 09 shows how to measure honestly in spite of that.

**✏️ Exercise 5.1** · *Milestone 5 · core* — Park scores: in 2022 A 3, B 5, C 6, D 10. In 2023, with a new formula: A 6.5, B 9.5, C 14, D 17. (a) Who has the largest gain in points? (b) Calculate the z-scores per year (standard deviation with $n$). Who really moved up compared with the others, and who fell?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — The ten schools with the worst results get a new reading programme. A year later, their results are better on average. Does the programme work? What would you need to know?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 4.2, 5.3 and 🔥 5.4 (Part D).

---

## 6. What goes along with the score?

*prepares **Milestone 6***

**The question.** Which factor is connected with satisfaction most strongly, and what may you say about it?

Six states, their average commuting time per day and their score:

| Commute (min) | 20 | 30 | 40 | 50 | 60 | 70 |
|---|---|---|---|---|---|---|
| Score | 6.9 | 6.3 | 6.6 | 5.8 | 6.0 | 5.0 |

The correlation is the average product of the z-scores ([project 01, Section 6](../01_titanic-exploratory-data-analysis/CONCEPTS.md)). Here $r = -0.89$: longer commutes go along with lower scores.

### 6.1 What the regression line has to do with r

Your scatter plots need a regression line. Where does it come from? In z-units it goes through the origin, so only its slope $b$ is unknown. A good line has small squared errors $(z_y - b z_x)^2$. Average them over all states and multiply out:

$$\text{error}(b) = 1 - 2br + b^2$$

This works because the average of $z_y^2$ is 1, the average of $z_x^2$ is 1, and the average of $z_x z_y$ is $r$. The parabola has its lowest point at $b = r$. So **the correlation is the slope of the best line in z-units**: one standard deviation more in $x$ goes along with $r$ standard deviations more in $y$.

Now insert $b = r$, and you get the error that is left: $1 - r^2$. At the start, without a line, it was 1. So the line removes the share

$$r^2$$

of the variance. For the commute, $r^2 = 0.80$: 80 % of the variance of the scores goes along with the line, 20 % is left over.

In the original units, the slope is $r \cdot s_y / s_x$. With $s_y = 0.61$ points and $s_x = 17.1$ minutes: $-0.89 \cdot 0.61/17.1 = -0.032$ points per minute. Ten more minutes go along with 0.32 points less.

💡 Statisticians say that the commute "explains 80 % of the variance". That is a technical term for the calculation above. It doesn't mean that the commute is the reason.

### 6.2 Three traps

**Trap 1: years and states in one pot.** Three states over three years:

| State | Commute | Score |
|---|---|---|
| X | 20, 24, 28 | 5.0, 4.8, 4.6 |
| Y | 40, 44, 48 | 6.0, 5.8, 5.6 |
| Z | 60, 64, 68 | 7.0, 6.8, 6.6 |

Over all nine rows $r = +0.92$. But *inside* every state the score falls while the commute grows ($r = -1$). These are two different questions: "are states with long commutes more satisfied?" and "what happens when the commute of a state grows?" If you calculate one $r$ over all rows, you mix them. And if a factor was measured differently in some years, this change is mixed in as well. So calculate $r$ for each year separately and check whether the order of the factors stays the same.

**Trap 2: the correlation is built in.** Suppose the final grade of a course is the sum of three tests. Then every test correlates with the grade, even if the three tests have nothing to do with each other. For independent tests with the same variance $\sigma^2$, the first test shares exactly its own part with the sum, so the covariance is $\sigma^2$. The sum has the standard deviation $\sigma\sqrt 3$:

$$r = \frac{\sigma^2}{\sigma \cdot \sigma\sqrt 3} = \frac{1}{\sqrt 3} = 0.58$$

A strong correlation without any discovery. So check for every column: was it used to calculate the score, or was it calculated *from* the score, for example as "the rest"?

**Trap 3: close ranks.** With 150 rows, a correlation of 0.78 wobbles by about $(1 - r^2)/\sqrt n = 0.03$. So 0.78 and 0.75 have no clear order. Don't write "the most important factor" if two are that close.

### 6.3 Words that claim too much

| Sounds like a cause | Describes a connection |
|---|---|
| Long commutes *reduce* satisfaction. | States with longer commutes *have* lower scores. |
| The commute *is responsible for* 80 % of … | The commute *goes along with* 80 % of … |
| If you shorten the commute, the score *will rise*. | We don't know what happens if somebody shortens it. |

Your brief is for a policy audience. Politicians change things, so they automatically read the left column. That makes the right column your job.

**🔒 Milestone 6 — your ranking.** For every factor: $r$ per year, not only in total. Does the order hold? Is one of the columns built from the score? Then write your ranking so that a reader can't misunderstand it as a list of causes.

**In BCI:** the 10 Hz rhythm over the back of the head grows when people are tired *and* when they close their eyes. A correlation between this rhythm and "attention" can simply mean that inattentive people close their eyes more often.

**✏️ Exercise 6.1** · *Milestone 6 · core* — A factor $x$ has the standard deviation 4, the score $y$ has 0.5, and $r = 0.6$. (a) What is the slope of the line in original units? (b) A state lies 2 standard deviations above the mean in $x$. How many standard deviations above the mean do you expect its score? Why not 2? (c) Which share of the variance is left?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — Rewrite for a policy audience: "Reducing the commute by 10 minutes increases satisfaction by 0.32 points."

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 🔥 6.4 (Part D).

---

## 7. Could it be chance?

*prepares **Milestone 7***

> 🔁 **Q06** and **Q07** ask about Sections 7.3 and 7.4. Answer both before you read on.

**The question.** The states of Miravel and their scores, averaged over all years:

- Coast: 6.1, 5.4, 6.8, 5.9, 6.4, 5.2, 6.6, 5.6, with a mean of 6.0
- Mountains: 5.0, 5.8, 4.6, 5.5, 6.1, 4.8, with a mean of 5.3

The difference is 0.7. If the region had no influence at all, could such a difference come up by chance?

### 7.1 Shuffle the labels

If the region didn't matter, the words "coast" and "mountains" would be nothing but lottery tickets on 14 numbers. So let's do that: take the 14 scores, deal out 8 coast tickets and 6 mountain tickets at random, and calculate the difference again. There are exactly 3,003 ways to do it. This is the result of all of them:

![Histogram of the differences for all 3,003 ways to deal out the labels. The real difference of 0.70 lies near the edge; the bars at least that far from zero are orange.](img/shuffle.svg)

In 165 of the 3,003 cases, the difference is at least 0.7 in one of the two directions (orange). So

$$p = \frac{165}{3003} = 0.055$$

This is the **p-value**: the share of results at least as extreme as yours, *in a world where the group doesn't matter*. Read the second half of the sentence twice. The p-value assumes that there is no difference. So it can't be the probability that there is none.

| "p = 0.055 means …" | |
|---|---|
| "… the regions are equal with a probability of 5.5 %." | wrong, $p$ *assumes* that they are equal |
| "… with 94.5 % certainty there is a real difference." | wrong, the same mistake again |
| "… the difference is small." | wrong, $p$ says nothing about the size |
| "… if the region didn't matter, chance would produce such a difference in 5.5 % of cases." | right |

### 7.2 The t-test: the same idea without shuffling

Shuffling 14 states is easy, but in 1908 nobody had a computer. The t-test calculates instead how much the difference wobbles by chance. You know the ingredients: a mean of $n$ values has the variance $s^2/n$, and for a difference of two independent means, the variances add up.

$$t = \frac{\bar x_1 - \bar x_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}$$

Read it as *difference divided by its typical wobble*. For Miravel: $s_1^2 = 0.334$ and $s_2^2 = 0.352$, so the wobble is $\sqrt{0.334/8 + 0.352/6} = 0.32$ and $t = 0.70/0.32 = 2.2$. The difference is 2.2 times as large as its wobble. The matching p-value is 0.050.

This version is called **Welch's t-test**. The classic version assumes that both groups have the same variance. Welch doesn't, so it's the better default.

The denominator also gives you a **confidence interval**: 0.70 ± 2.2 · 0.32, so from 0.0 to 1.4 points. This is more useful than $p$, because it shows which sizes of the difference fit the data: anything from "nothing" to "enormous".

**Mann-Whitney U** asks a different question: if you pick one state from the coast and one from the mountains, how often does the coast win? Here it wins 38.5 of the 48 pairs (one tie counts half), so 80 %. It only uses the order, so a single extreme value can't disturb it. Its p-value is 0.070.

Three valid tests, three numbers: 0.050, 0.055 and 0.070. "Significant" and "not significant" would be opposite headlines for the same data. The limit of 0.05 is a habit, not a wall. So report the number, the difference and the interval.

### 7.3 How many independent values do you have?

The formula for $t$ contains $n$. More rows make the wobble smaller and the result "more significant". So $n$ has to be honest.

If you measure the temperature of one cup of tea a hundred times, you know a lot about *this* cup, but nothing about tea in general. The hundred values aren't independent. The same happens with yearly values: a state that is satisfied this year will probably be satisfied next year as well.

How much are $n$ similar values worth? Let $\rho$ be the correlation between two values of the same state. The variance of their mean is

$$\text{Var}(\bar x) = \frac{\sigma^2}{n}\Big(1 + (n-1)\rho\Big)$$

**Where it comes from.** If you square a sum of $n$ values, you get $n$ squares and $n(n-1)$ mixed products. Each square contributes $\sigma^2$. Each mixed product contributes the covariance $\rho\sigma^2$, which is zero only for independent values. Then divide by $n^2$, because it's a mean.

**What it says.** For $\rho = 0$ you get the familiar $\sigma^2/n$. For $\rho = 1$ you get $\sigma^2$: all values are copies, and a thousand of them are worth one. In between, the **effective number** of values is

$$n_{\text{eff}} = \frac{n}{1 + (n-1)\rho}$$

With 6 yearly values and $\rho = 0.9$: $6/5.5 = 1.1$. Six years of one state tell you about as much as one year.

If you put all 14 · 6 = 84 rows into a t-test, it believes that you surveyed 84 independent states. The wobble comes out too small by a factor of up to $\sqrt 6 = 2.4$, and almost everything becomes "significant". The solution is simple: **reduce the data to one number per independent thing**, here the mean per state, and test those. This mistake is called pseudoreplication, and it's one of the most common ones in published research.

### 7.4 Large enough to matter?

**Cohen's d** measures the difference in standard deviations, so it doesn't depend on the unit:

$$d = \frac{\bar x_1 - \bar x_2}{s}$$

$s$ is the common standard deviation inside the groups. For Miravel: $0.70/0.58 = 1.2$. The pictures show what such numbers mean. Below each one you see how often a random value from the orange group beats a random value from the blue group. 50 of 100 would be a coin toss.

![Two bell curves for d = 0.2, 0.8 and 2. At 0.2 they are almost identical (56 of 100 pairs), at 2 they are clearly separated (92 of 100).](img/effect.svg)

What does $d$ have to do with $p$? If both groups have $n$ values, insert the definition of $d$ into the formula for $t$:

$$t = d \cdot \sqrt{\frac{n}{2}}$$

So $t$ (and with it $p$) mixes two things: how large the effect is, and how much data you have. Take a tiny effect of $d = 0.1$:

| Values per group | $t$ | $p$ |
|---|---|---|
| 100 | 0.7 | 0.48 |
| 1,000 | 2.2 | 0.025 |
| 20,000 | 10 | practically 0 |

The effect is the same in every row. Only the amount of data changes. So a small $p$ says "this isn't only chance", and never "this is important". For that you need $d$ or, even better, the difference in points that everybody understands.

**🔒 Milestone 7 — the test.** Decide in this order, *before* you calculate:
1. What is your independent thing, and how many of them are there per region?
2. Why these two regions? If you choose them because their boxes look so different, you have already searched for luck (Section 5.2).
3. Which test, and why?

Then report the difference in points, the interval, $p$, $d$, and one or two sentences about the limits. Are the countries of a region a random sample of anything?

**In BCI:** 10 people with 200 trials each are not 2,000 independent values. The claim "my decoder works for people" has $n = 10$. Project 09 is built around this idea.

**✏️ Exercise 7.1** · *Milestone 7 · core* — Two regions with four states each: 7.2, 6.4, 6.9, 7.1 and 6.0, 6.6, 5.8, 6.4. Calculate the two means, both variances (with $n-1$), $t$ and $d$. What does $t$ say in words?

**✏️ Exercise 7.2** · *Milestone 7 · core* — You have 12 monthly values from one state, and $\rho = 0.8$ between two months. How many independent values are they worth? And 120 months? What do you conclude about "collecting more months"?

**✏️ Exercise 7.3** · *Milestone 7 · quick* — A colleague tests 10 regions against each other in all 45 pairs and finds two pairs with $p \lt 0.05$. How many would you expect if no region mattered?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.4, 7.5 and 🔥 7.6 (Part D).

---

## 8. One picture that tells the story

*prepares **Milestone 8***

**The question.** What should a reader know after ten seconds?

A dashboard isn't a collection of all your plots. Every panel answers one question, and the panels are ordered like a story:

| Question | Chart |
|---|---|
| How is the score distributed? | histogram |
| Which regions differ? | boxplots, sorted by median |
| What changed over time? | lines, with the mean of all as a reference |
| What goes along with the score? | scatter plot with a line, or bars of $r$ |

Four rules prevent most mistakes:

1. **Same quantity, same axis.** Two panels with scores need the same range. Otherwise a small difference looks large.
2. **The title states the finding,** not the content: "The coast scores higher, but the regions overlap" instead of "Score by region".
3. **Sort by value,** not by alphabet.
4. **Write down what the picture is made of:** which years, how many states, and what is missing.

**🔒 Milestone 8 — your figure.** Before you open matplotlib, write the three sentences a reader should remember. Every panel has to support one of them. Panels that don't belong to a sentence go out.

**In BCI:** Figure 1 of a good paper works in the same way: the task, the electrodes, the signal and the main result, all in one picture.

**✏️ Exercise 8.1** · *Milestone 8 · quick* — One panel shows the coast on an axis from 5 to 7, the panel beside it shows the mountains on an axis from 0 to 10. What does the reader see, and what is true?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 🔥 8.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. How do you find out that a country got lost in a merge, and why doesn't pandas tell you? (§1)
2. Which kind of distance does the mean make small, which one the median? (§2)
3. Why do you divide by $n-1$? Explain it without a formula. (§2)
4. Why does the skewness use the third power and not the second? (§3)
5. What does it mean if 90 % of the variance lies within the groups? (§4)
6. How do you recognise that a measurement changed and not the world? (§5)
7. Why does the best state of this year probably get worse next year? (§5)
8. Give an example of a strong correlation that is built into the data. (§6)
9. Say in one sentence what a p-value is, starting with "If …". (§7)
10. When are 100 measurements worth only one? (§7)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **A join that creates rows.** You join the 41 rows of scores (state, year) with a table of capitals. The result has 44 rows, and nothing crashed.

1. How can a join create rows?
2. What is probably wrong in the table of capitals?
3. What happens to the mean score over all rows?
4. Which check *before* the join would have found it?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **When one side is more expensive.** A travel agency orders the same number of beds for each of the seven states in Section 2.1 (they need 1, 2, 2, 3, 4, 6 and 31). Every bed too many costs 1 €, every missing bed costs 3 €.

1. Which number is the cheapest? Use the argument with the moving $c$.
2. Which well-known quantity is this?
3. For which prices would you get the median?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Stretch, shift, flip.** A column has a skewness of 1.2. What happens to it in the first four cases? Give the reason with z-scores.

1. You multiply all values by 10.
2. You add 5 to all values.
3. You replace every value $x$ by $10 - x$.
4. You take the logarithm.
5. A survey asks for *dis*satisfaction from 0 to 10, and the column is right-skewed. What do you know about satisfaction?

**💻 Exercise 3.3** · *Milestone 3 · optional* — **How much can you trust a skewness?**

1. Draw 14 values from a normal distribution, calculate the skewness and repeat this 5,000 times. How much does the result scatter?
2. Do the same with an exponential distribution (`rng.exponential`), whose true skewness is 2. What do you get on average, and how often is the result below 1?
3. Repeat (2) with 150 values.
4. What do you conclude for a region with 14 states?

**✏️ Exercise 4.2** · *Milestones 4, 5 · optional* — **Both regions got better.** The state with the score 5.6 is moved from the coast to the mountains in the official list. (The scores are in Section 7.)

1. Calculate both regional means before and after.
2. Both have risen. Has anybody become more satisfied?
3. Which property must a state have so that this happens?
4. What do you have to check before you compare regional means of two different years?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Only the summary is left.** Somebody deleted the raw data. You only know: 8 states on the coast with mean 6.0 and standard deviation 0.58, 6 states in the mountains with mean 5.3 and standard deviation 0.59. (Both were divided by $n-1$, as in pandas.) Calculate the mean and the standard deviation of all 14 states. Which share of the variance lies between the regions?

**💻 Exercise 5.3** · *Milestone 5 · optional* — **A race without runners.** Simulate 150 states whose true score never changes. Every year, 1,000 people per state are asked, and single answers have a standard deviation of 2.

1. Take the difference between two years for every state and note the biggest gain. Repeat it 2,000 times. How large is the biggest gain on average?
2. Predict first: what makes it grow more, 1,000 states instead of 150, or 100 people per state instead of 1,000?
3. How could you use such a simulation to judge a real list of winners?

**✏️ Exercise 6.3** · *Milestone 6 · optional* — **Big words about averages.** On Miravel, the states differ in the mean free time of their people (standard deviation 1 hour). Inside every state, people differ even more (standard deviation 2 hours). One hour more goes along with 0.3 points more satisfaction, everywhere. Everything else in a person's life adds noise with a standard deviation of 2 points.

1. Calculate $r$ over all people.
2. Calculate $r$ over the state means, with 1,000 people per state.
3. A newspaper writes: "Free time determines 95 % of our satisfaction." What went wrong?

**✏️ Exercise 7.4** · *Milestone 7 · optional* — **How many states do you need?** Use the formula that connects $t$ and $d$ in Section 7.4.

1. The real effect is $d = 1.2$. How many states per region do you need, so that you can expect $t = 3$?
2. And with $d = 0.3$?
3. Miravel has 14 states in total. What can you say about the question "is there a small difference between the regions"?

**💻 Exercise 7.5** · *Milestone 7 · optional* · 🔁 — **False alarms on order.** Simulate two regions with 7 states each and 6 years per state, *without* any difference between the regions. Two years of the same state have a correlation of 0.9.

1. Put all 84 rows into a t-test and repeat it 2,000 times. How often is $p$ below 0.05? Predict it first.
2. Do the same with one mean per state.
3. A journal prints every result with $p$ below 0.05, and all authors calculate as in (1). What do its readers learn?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **How far apart can they be?** Section 2.3 says that you should judge the gap between mean and median relative to the spread. But how large can this ratio become at all?

1. Show for every column: the distance between mean and median is never larger than one standard deviation (with $n$).
2. Calculate the ratio for the tourists from Section 2.1.
3. Find a column whose ratio is almost 1.
4. How can you use this rule if you only have a table in a report and not the data?

<details>
<summary>Hint</summary>

The distance between mean and median is the size of the *average* of all x − median. Put the absolute value inside this average. Then remember which number makes the sum of the plain distances the smallest.

</details>

**🔥 Exercise 3.4** · *Milestone 3 · extra hard* — **The mean on the wrong side.** In most columns, a tail on the right goes along with a mean on the right of the median. Not in all of them.

1. Find seven numbers whose skewness is clearly positive (above 0.5), although the mean is *smaller* than the median.
2. Explain in words how this is possible. Which values decide about the mean, which ones about the skewness?
3. Draw the histogram of your numbers. In which kind of real column should you expect such a contradiction, and what do you write about it?

<details>
<summary>Hint</summary>

Start with three equal small numbers and three equal larger ones. The median sits on one of the larger ones. Now add a single value on the far right, but not too far.

</details>

**🔥 Exercise 5.4** · *Milestone 5 · extra hard* — **What will happen next year?** The observed scores of 150 states have a standard deviation of 1.0. From the number of interviews you know that luck contributes a standard deviation of 0.3, independent of the truth. The true scores stay as they are, only the luck is new every year.

1. What is the variance of the true scores? What is the correlation between the observed scores of two years?
2. A state lies 2.0 points above the mean this year. Predict its position next year. (Section 6.1 is enough for that.)
3. Next year it lies only 1.7 points above the mean. A newspaper writes: "The fall of a model state". Is 1.7 surprising?
4. Now a BCI. The accuracies of 64 electrodes scatter around 60 % with a standard deviation of 5 points. The correlation between two sessions is 0.4. Your best electrode reaches 75 %. What do you expect from it in the next session, and what do you write in the paper?

<details>
<summary>Hint</summary>

The luck of two years is independent, so only the truth contributes to the covariance. In question 3, Section 6.1 also tells you how much variance is left around the line.

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **The factor with the bad ruler.** Every measured column is truth plus noise, and the noise has nothing to do with anything else. The *reliability* of a column is the share of the true variance in its measured variance.

1. The true correlation between commuting time and satisfaction is 0.8. The commuting time was only estimated by the people, its reliability is 0.5. Satisfaction was measured perfectly. Which correlation do you see? Derive it.
2. Factor A has a measured correlation of 0.60 and a reliability of 1. Factor B has 0.50 and a reliability of 0.5. Which one is really connected more strongly with the score?
3. What does this mean for a ranking of factors by $r$? Which sentence belongs under such a ranking?
4. Does more data help against this effect? What is the difference to Trap 3 in Section 6.2?

<details>
<summary>Hint</summary>

Write r as covariance divided by both standard deviations. What does the noise change in the numerator, and what in the denominator?

</details>

**🔥 Exercise 7.6** · *Milestone 7 · extra hard* · 🔁 — **Shuffle correctly.** A colleague has 3 states on the coast and 3 in the mountains, with 6 years each. They say: "The t-test needs independent values, so I don't use it. I shuffle the 36 labels over the 36 rows. That's always right."

1. Which assumption is hidden in shuffling? Is it fulfilled here?
2. How would you have to shuffle instead?
3. How many different results are there then? What is the smallest two-sided $p$-value you can get, even if the difference is gigantic?
4. How many states per region do you need at least, so that $p$ can fall below 0.05? What does this mean for a BCI study with very few people and very many trials?

<details>
<summary>Hint</summary>

Shuffling plays "what if the labels had been dealt out differently?" Which cards were really dealt out here: 36 or 6?

</details>

**🔥 Exercise 8.2** · *Milestones 2–8 · extra hard* — **The press release.** This text is about another invented continent, *Nordmar*, with 40 states. Every sentence contains a mistake. Find it, prove it with a calculation where you can, and say what one may really write.

> 1. The states have 9.4 million tourists on average (median 3.1, standard deviation 5.2).
> 2. The ten states with the lowest scores took part in a programme. A year later, their mean had risen by 0.3 points, while the mean of all 40 states hadn't changed. The programme works.
> 3. North and South differ significantly (t = 2.2, p = 0.03). We compared 60 values per region: 5 states with 12 surveys each. (Two surveys of the same state have a correlation of 0.8.)
> 4. Our wellbeing index is the mean of a health score and a safety score. It has a correlation of 0.71 with health. So health is the key to wellbeing.
> 5. Of 60 indicators, 3 have improved significantly (p < 0.05).
> 6. The region goes along with 4 % of the variance of the scores. So people in the North are happier than people in the South.

<details>
<summary>Hint</summary>

The sections you need, in this order: Exercise 2.4, then 5.2, 7.3, Trap 2 in 6.2, Exercise 7.3 and 4.1.

</details>
