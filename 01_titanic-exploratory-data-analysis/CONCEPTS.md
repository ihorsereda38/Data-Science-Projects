# 01 — Concepts: Exploratory Data Analysis

Companion to [the brief](01_titanic-exploratory-data-analysis.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order. You have finished this project already, so for your open fixes, Sections 4, 5, 7 and 8 are enough.

Every formula comes with the question it answers, the meaning of its symbols, an example with numbers and its place in the project. All examples come from an invented ferry, never from your dataset.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Load and inspect | What does one value stand for? | kinds of columns, the mean of a 0/1 column | 1 |
| 2 Missingness | Why is a value missing? | MCAR, MAR, MNAR, what filling in changes | 3 |
| 3 One column | What does it look like? | histogram, mean and median, quartiles, log scale | 2 |
| 4 Survival per group | Do the groups really differ? | conditional rates, uncertainty of a rate | 4 |
| 5 Several columns | Is it this column or another one? | weighted averages, confounding, Simpson's paradox | 5 |
| 6 Correlation | Do two columns move together? | r step by step, 0/1 columns, Cramér's V | 6 |
| 7 Outliers | Error or just rare? | IQR rule, what a number refers to | 7 |
| 8 Summary | What may I claim? | describe, generalise, explain | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | – | 1.1 | **Milestone 1** |
| 2 | §3 | 3.2 | 3.1 | **Milestone 2** |
| 3 | §2 | 2.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | – | 7.1 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ 30 of 120 passengers are children. What is their share, as a fraction and in percent?
2. ✏️ What is $\log_{10} 1000$? What is $\log_{10}(ab)$ in terms of $\log_{10} a$ and $\log_{10} b$?
3. ✏️ The mean of 4 numbers is 10. You add a fifth number, 60. What is the new mean?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| EDA as a way of asking questions | Wickham et al., *R for Data Science* (free: r4ds.hadley.nz) | chapter "Exploratory data analysis" |
| Missing data | van Buuren, *Flexible Imputation of Missing Data* (free: stefvanbuuren.name/fimd) | Ch. 1.2–1.3 |
| Simpson's paradox | Wikipedia, "Simpson's paradox" | the kidney stone example |
| Uncertainty of a rate | Wikipedia, "Binomial proportion confidence interval" | Wilson score interval |

---

# Part B — Concepts

**The example.** The invented ferry *Seeadler* sinks with 200 passengers on board. 90 of them survive, so the overall survival rate is 45 %. The passenger list has one row per person: deck, age, sex, fare, luggage, how the ticket was booked, the distance from the cabin to the nearest lifeboat, and whether the person survived. Your project asks the same question about another ship: *what was connected with survival?*

---

## 1. What kind of column is this?

*prepares **Milestone 1***

**The question.** You open the table and see numbers and words. Before you calculate anything, you have to know what a value *means*. A passenger number of 117 and an age of 117 look the same to the computer. But an average passenger number is nonsense, and an age of 117 is probably a typing mistake.

| Kind | Meaning | On the ferry | What you may calculate |
|---|---|---|---|
| Identifier | only a name for the row | passenger number | nothing, only check for duplicates |
| Nominal | groups without an order | sex, port | shares |
| Ordinal | groups with an order, but no known distance | deck 1, 2, 3 | shares, median |
| Numeric | differences mean something | age, fare | mean, spread, everything |
| Binary | yes or no, stored as 1 and 0 | survived | the mean, see below |

The dangerous kind is the ordinal column that is stored as a number. A "mean deck of 2.6" assumes that the step from deck 1 to deck 2 is as big as the step from deck 2 to deck 3. Nobody has measured that.

### The mean of a 0/1 column is a rate

You want one number per group: the share of survivors. You don't need a special command for this. The ordinary mean of the column does it:

$$\bar y = \frac{1}{n}\sum_{i=1}^{n} y_i$$

Here $n$ is the number of passengers, and $y_i$ is 1 if passenger $i$ survived and 0 if not. Adding up ones and zeros simply **counts the survivors**. Dividing by $n$ turns the count into a share. On the ferry: $90 / 200 = 0.45$.

That is why the mean of the survived column, calculated per group, gives the survival rate per group. It also means that everything you know about means holds for rates.

**And its spread?** The variance is the average squared distance from the mean. In a 0/1 column there are only two distances: a survivor is $1-p$ away from the mean, a victim is $p$ away. The share $p$ of the rows has the first distance, the share $1-p$ has the second:

$$\text{Var}(y) = p (1-p)^2 + (1-p) p^2$$

Both terms contain $p(1-p)$. Pull it out, and the rest is $(1-p) + p = 1$:

$$\text{Var}(y) = p(1-p)$$

For $p = 0.45$ that is $0.2475$, so the standard deviation is about $0.50$. If everybody survives ($p = 1$), the variance is 0: no differences, no spread. You need this small formula in Section 4, because it tells you how exact a survival rate is.

**In your project:** go through all columns and write down their kind before you call `.describe()`. Which columns look like numbers but aren't numeric?

**In BCI:** a label 1 for "left hand" and 2 for "right hand" is a name, not a number. The first look at a recording is the same check: how many trials per class, which channels, which units?

**✏️ Exercise 1.1** · *Milestone 1 · quick* — For which of these columns does the mean say something: ticket number, number of children travelling along, deck, survived, postcode? One sentence each.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does one column look like?

*prepares **Milestone 3***

**The question.** Nobody can read 200 fares. You want one picture and a few numbers that describe them honestly.

### 2.1 The histogram and its hidden decision

A histogram cuts the range into bins and counts the values in each bin. The hidden decision is the **bin width**. Wide bins can hide that there are two groups. Narrow bins show hills that are only chance.

How big is "only chance"? If a bin contains $c$ values, its count would typically change by about

$$\pm\sqrt{c}$$

if you could draw the passengers again. The reason: each passenger lands in the bin or not, which is a 0/1 value with variance $p(1-p)$. For $n$ passengers the variances add up to $np(1-p)$. For a narrow bin, $p$ is small, so this is about $np$, which is the count itself. The root of it is the typical change.

So a bar with 4 passengers next to a bar with 7 is not a finding: 4 ± 2 and 7 ± 2.6 overlap. Try three bin widths and only report a shape that you see in all of them.

### 2.2 The middle: mean and median

Twelve passengers paid these fares, in euros:

> 8, 8, 9, 10, 12, 13, 15, 18, 25, 40, 80, 260

- The **mean** shares the total fairly: $498 / 12 = 41.50$ €.
- The **median** is the value in the middle of the sorted list. With 12 values, that's halfway between the 6th and the 7th: $14$ €.

Only 2 of the 12 passengers paid more than the mean. If somebody asks "what does a typical passenger pay?", 14 € is the better answer. The mean isn't wrong. It answers another question: "how much money came in per passenger?"

Change the last fare from 260 € to 2,600 €. The mean jumps to 236.50 €, the median stays at 14 €. The median only asks *how many* values lie on each side, not how far away they are.

### 2.3 The spread: quartiles

A quarter of the values lie below the first quartile $Q_1$, three quarters below the third quartile $Q_3$. The **interquartile range** is the width of the middle half:

$$\text{IQR} = Q_3 - Q_1$$

For the twelve fares, pandas gives $Q_1 = 9.75$ and $Q_3 = 28.75$, so the IQR is 19 €. In words: the middle half of the passengers paid between about 10 € and 29 €. Like the median, the IQR doesn't notice whether the most expensive ticket cost 260 € or 2,600 €.

💡 Where does 9.75 come from, although nobody paid that? pandas counts positions from 0 to 11. A quarter of the way is position 2.75, so it takes the value three quarters of the way from the 3rd fare (9 €) to the 4th (10 €).

### 2.4 When a log scale helps

On a normal axis, ten of the twelve fares are squeezed into the left sixth, because 260 € needs all the space. The logarithm repairs that, because it turns **factors into distances**:

$$\log_{10} b - \log_{10} a = \log_{10}\frac{b}{a}$$

From 10 € to 20 € is a factor of 2, and from 100 € to 200 € is a factor of 2 as well. On a log scale both steps have the same length. Use it for columns in which people think in factors ("three times as expensive") and whose values cover several powers of ten: fares, incomes, prices, populations. Age isn't one of them.

A free ticket (0 €) has no logarithm. Count such rows and mention them, instead of letting them disappear from the plot.

💡 The names for shapes, "left-skewed" and "right-skewed", have their own section in [project 02](../02_descriptive-statistics-world-happiness/CONCEPTS.md).

**🔒 Milestone 3 — one sentence per column.** Three guiding questions for each plot: where does the middle half of the values lie? What do the edges look like? Is there anything special, for example many zeros or two hills? If your sentence would fit any other column too, it says nothing.

**In BCI:** the power of an EEG signal covers several powers of ten. That's why EEG spectra are almost always shown on a log scale (in decibels).

**✏️ Exercise 2.1** · *Milestone 3 · core* — Ten passengers brought this much luggage: 8, 10, 12, 12, 14, 15, 15, 18, 20 and 96 kg. Calculate the mean, the median, $Q_1$, $Q_3$ and the IQR. Which numbers would you report, and why?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. Why is a value missing?

*prepares **Milestone 2***

**The question.** The age is missing for 40 of the 200 passengers. May you simply ignore them? That depends on *why* it is missing.

| Name | Meaning | On the ferry |
|---|---|---|
| **MCAR**, missing completely at random | the gap has nothing to do with anything | a few pages of the list got wet |
| **MAR**, missing at random | the gap depends on a column that you *have* | on the lower deck, nobody asked for the age |
| **MNAR**, missing not at random | the gap depends on the *missing value itself* | elderly passengers preferred not to write down their age |

The names are misleading. "Missing at random" isn't random. It means: random as soon as you know the other columns.

You can write the same thing as conditional probabilities. Let $M$ mean "the age is missing". The bar $\mid$ reads "if you already know". MCAR means:

$$P(M \mid \text{age}, \text{deck}) = P(M)$$

Even if you knew the age and the deck, the chance of a gap would stay the same. MAR means:

$$P(M \mid \text{age}, \text{deck}) = P(M \mid \text{deck})$$

The deck changes the chance, but on a given deck the age doesn't matter any more. For MNAR, no such simplification is possible: the age always stays in the formula.

### 3.1 How to check it

Compare the share of gaps between groups. On the ferry it's 4 of 80 on the upper deck (5 %) and 36 of 120 on the lower deck (30 %). So it isn't MCAR.

There is a limit you should know: **no check can tell MAR from MNAR.** You'd have to compare the ages of the people whose age you don't know. Here only knowledge about the origin of the data helps: who filled in the list, when, and why might somebody leave a field empty?

### 3.2 What goes wrong if you ignore the gaps

The known ages: 76 passengers on the upper deck with a mean of 48 years, 84 on the lower deck with a mean of 30 years. The mean of all *known* ages is

$$\frac{76 \cdot 48 + 84 \cdot 30}{160} = 38.6 \text{ years}$$

Assume the gaps are random within each deck (MAR). Then the missing ages look like the known ones of the same deck, and the mean of *all* passengers is

$$\frac{80 \cdot 48 + 120 \cdot 30}{200} = 37.2 \text{ years}$$

The first number is too high, because the young lower deck makes up 60 % of the passengers but only 53 % of the known ages. With MAR you can repair this: calculate per deck and weight the decks by their real size. With MNAR you can't, because the information isn't in the table.

### 3.3 What filling in changes

A common solution is to put the mean (or the median) into every gap. That isn't neutral. If the share $m$ of the values is missing and you fill in the mean, the standard deviation shrinks:

$$\sigma_{\text{new}} = \sigma \sqrt{1-m}$$

Why? The filled-in values lie exactly on the mean, so their distance is 0 and they add nothing to the sum of squared distances. But you now divide this sum by more rows. With $m = 0.2$ the factor is $\sqrt{0.8} \approx 0.89$: a standard deviation of 15 years turns into 13.4 years. If the gaps are random, every correlation with this column shrinks by the same factor, for example from 0.50 to 0.45.

In words: after filling in, the passengers look more alike than they are, and the histogram has a spike in the middle that never existed.

**🔒 Milestone 2 — your diagnosis.** For every column with gaps:
1. Compare the share of gaps between at least two groups.
2. Name the most plausible of the three cases, and say what speaks for it.
3. Decide: leave it, fill it in, or turn it into a yes/no column "is known"?
4. Say what your decision distorts.

**In BCI:** trials are thrown away when the person blinks or moves. Tired people blink more often. So the remaining trials describe the awake people, and the gap isn't random.

**✏️ Exercise 3.1** · *Milestone 2 · quick* — MCAR, MAR or MNAR? (a) The scanner skipped every 20th line of the list. (b) The fare is missing for crew members, and the list says who belongs to the crew. (c) Passengers with very heavy luggage didn't state its weight.

**✏️ Exercise 3.2** · *Milestone 2 · core* — The luggage weight is missing for 25 % of the passengers. The known weights have a mean of 20 kg. A sailor tells you that mostly heavy pieces weren't weighed, about 32 kg on average. (a) What is the true mean? (b) You fill the gaps with 20 kg. By which factor does the standard deviation change? (c) Could you have found the problem in the table alone?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 3.3 and 🔥 3.4 (Part D).

---

## 4. Do the groups really differ?

*prepares **Milestone 4***

### 4.1 Two percentages that sound the same

| | Survived | Died | Total |
|---|---|---|---|
| Women | 50 | 20 | 70 |
| Men | 40 | 90 | 130 |
| Total | 90 | 110 | 200 |

From the same table you can calculate two different numbers:

- $P(\text{survived} \mid \text{woman}) = 50/70$, so 71 %: of all **women**, this share survived.
- $P(\text{woman} \mid \text{survived}) = 50/90$, so 56 %: of all **survivors**, this share were women.

The question "did women have better chances?" needs the first one, compared with the men: 40/130, so 31 %. The second number also depends on how many women were on board at all. With only 10 women on the ship, it would be tiny even if all of them had survived.

Rule: the percentages must add up to 100 % **inside each group that you compare**.

### 4.2 How exact is a rate?

**The question.** In the cabins next to a lifeboat, 14 of 20 passengers survived, so 70 %. With a little more or less luck it could have been 12 or 16. How much does a rate from 20 people wobble just by chance?

$$\text{SE}(\hat p) = \sqrt{\frac{\hat p (1-\hat p)}{n}}$$

$\hat p$ is the rate you observed, $n$ the size of the group, and SE is the **standard error**: the typical distance between your rate and the rate you'd get with infinitely many passengers.

**Where it comes from.** The rate is the mean of $n$ values that are 0 or 1. One such value has the variance $p(1-p)$ (Section 1). For independent values the variances add up, so the sum of $n$ values has the variance $n p (1-p)$. The mean is this sum divided by $n$, and dividing by $n$ divides a variance by $n^2$. That leaves $p(1-p)/n$, and the root brings it back to the unit of a rate.

**With numbers.** For 14 of 20: $\sqrt{0.7 \cdot 0.3 / 20} = 0.10$, so ± 10 percentage points. The range $\hat p \pm 2 \cdot \text{SE}$ contains the true rate in about 95 % of such cases. Here it goes from 50 % to 90 %. For 140 of 200 passengers it's also 70 %, but the SE is only 3 points. Because $n$ is under the root, you need **four times** as many people to halve the wobble.

![Survival rate for five distances between cabin and lifeboat, each with its 95 % range. The middle three ranges overlap almost completely.](img/rates.svg)

Now look at the claim "the closer the cabin to a lifeboat, the better the chances". The two ends fit: 70 % within 10 m, 20 % beyond 40 m. But the three groups in between have 50, 44 and 47 %. For a **trend**, every step has to go in the same direction, and the steps have to be larger than the wobble.

To compare two groups, combine their standard errors:

$$\text{SE}_{\text{diff}} = \sqrt{\text{SE}_1^2 + \text{SE}_2^2}$$

Both rates wobble independently, so their variances add up. For 20–30 m and 30–40 m: $\sqrt{0.067^2 + 0.076^2} = 0.10$. The difference is 3 points, the wobble 10 points: the data says nothing about these two groups. An honest sentence is: "Within 10 m, 14 of 20 passengers survived, beyond 40 m only 6 of 30. In between there is no clear trend."

💡 The formula is too optimistic for tiny groups and for rates near 0 or 100 %. With 0 of 5 survivors it gives SE = 0, as if you were completely sure. The Wilson interval (`proportion_confint(k, n, method="wilson")` in `statsmodels`) handles these cases.

💡 If you only want to describe this one ferry, its rates are exact: you have everybody on the list. The wobble matters as soon as you mean something more general, such as "cabins near a lifeboat are safer".

### 4.3 Cutting a number into groups

For age groups or fare quartiles, *you* decide where the borders are. Quartiles give four groups of the same size, so all four rates are about equally exact. Borders like 0–12, 13–19, 20–39 are easier to read, but some groups get small. Whatever you choose: move the borders a little. A finding that disappears was made by the borders, not by the passengers.

**🔒 Milestone 4 — before you write a sentence about a chart:** which direction does your percentage have? How many people are in each group? How big is the wobble? Does the order hold at *every* step?

**In BCI:** the accuracy of a decoder is a rate, too. 14 correct answers in 20 trials are 70 %, with the same wobble of ± 10 points. In project 09, this formula decides whether a decoder is better than guessing.

**✏️ Exercise 4.1** · *Milestone 4 · core* — 7 of 12 passengers who knew the ferry from earlier trips survived, and 83 of the other 188. Calculate both rates, both standard errors, the difference and its standard error. What may you write?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — "80 % of the survivors wore a life jacket, so life jackets help." Which number is missing? Invent a case in which the sentence is true and life jackets don't help at all.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. Is it really this column?

*prepares **Milestone 5***

**The question.** 59 % of the passengers who booked online survived, but only 36 % of those who booked at the counter. Did the website save lives? Nobody would believe that. So something else must be hiding behind the difference.

![Survival rate by booking type, split by deck and together. On each deck the counter group is slightly ahead, together the online group is far ahead.](img/two-answers.svg)

On *each* deck, the passengers from the counter did even slightly better. Together, they do much worse. This isn't a calculation error. A total rate is a weighted average:

$$P(S \mid B) = \sum_{d} P(S \mid B, d) \cdot P(d \mid B)$$

$S$ means "survived", $B$ is the kind of booking and $d$ runs through the decks. In words: the rate of a group is the average of its rates on each deck, **weighted by how the group is spread over the decks**.

- Online: 60 of 80 people are on the upper deck. 0.75 · 70 % + 0.25 · 25 % = 59 %
- Counter: only 20 of 120 are on the upper deck. 0.17 · 75 % + 0.83 · 28 % = 36 %

The upper deck is safer, and the online group mostly slept there. So the total compares *decks*, although the chart says "booking".

A variable like the deck is called a **confounder**: it is connected with your column *and* influences the result. If the direction even turns around, as it does here, the effect is called **Simpson's paradox**.

### How to separate the two effects

1. **Compare inside the groups** (stratify): online and counter only on the upper deck, then only on the lower deck. This is what a faceted plot does.
2. **Use the same weights for both.** 40 % of all passengers were on the upper deck, 60 % on the lower deck. With these weights, the online group gets 0.4 · 70 % + 0.6 · 25 % = 43 % and the counter group 0.4 · 75 % + 0.6 · 28 % = 47 %. The big difference is gone.

To find candidates, ask two questions about every other column: is it connected with my column? Could it influence survival on its own? If both answers are yes, compare inside its groups.

There are two limits. Splitting makes the groups smaller, so the wobble from Section 4 grows. And you can only check columns that you have.

**🔒 Milestone 5 — plan the chart before you draw it.** Which column could hide behind which? Build the chart so that the comparison you care about happens inside one panel. Then write one sentence: does the difference stay, shrink or turn around? Your open fix about the fares is exactly this situation.

**In BCI:** if all left-hand trials are recorded first and all right-hand trials later, tiredness hides behind the hand. A decoder can then learn "awake or tired" and look great. That's why the order of the trials is random.

**✏️ Exercise 5.1** · *Milestone 5 · core* — Of 80 passengers with heavy luggage 30 survived, of 120 with light luggage 60. Upper deck: 15 of 20 (heavy) and 42 of 60 (light). Lower deck: 15 of 60 (heavy) and 18 of 60 (light). (a) Calculate the two total rates and the four rates per deck. (b) Calculate both rates with the deck weights of the whole ship. (c) Was the luggage a disadvantage?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. Do two columns move together?

*prepares **Milestone 6***

### 6.1 The correlation, step by step

**The question.** Do older passengers pay more? Age is in years, the fare in euros. To compare them, put both on the same scale first. The **z-score** says how many standard deviations a value lies above the mean:

$$z = \frac{x - \bar x}{\sigma}$$

A z-score of 0 is average, +1 is clearly above, −2 is far below. The units are gone.

The **correlation** is the average product of the two z-scores:

$$r = \frac{1}{n}\sum_{i=1}^{n} z_{x,i} \cdot z_{y,i}$$

Why a product? If a passenger is above average in both columns, the product is positive. If they are below average in both, it's positive again (minus times minus). If one is above and the other below, it's negative. So $r$ asks on average: do the two columns usually lie on the same side of their mean?

| Passenger | Age | Fare | $z$ of age | $z$ of fare | Product |
|---|---|---|---|---|---|
| A | 20 | 10 | −1.41 | −1.41 | 2 |
| B | 30 | 30 | −0.71 | 0 | 0 |
| C | 40 | 20 | 0 | −0.71 | 0 |
| D | 50 | 50 | 0.71 | 1.41 | 1 |
| E | 60 | 40 | 1.41 | 0.71 | 1 |

The products add up to 4, so $r = 4/5 = 0.8$: older passengers tend to pay more in this small group.

$r$ always lies between −1 and 1. The largest possible value appears when both columns have identical z-scores. Then you average $z^2$, and that is 1, because z-scores have the variance 1.

### 6.2 What r can't see

- **Curves.** Take the ages above and a value $y = (x - 40)^2$. It's completely determined by the age, but $r = 0$: on the left it falls, on the right it rises, and the products cancel.
- **Single points.** One extreme passenger can create a correlation or destroy it. So always look at the scatter plot as well.
- **Reasons.** $r$ is the same in both directions, so it can't say what influences what. And a third column can hide behind it (Section 5).

### 6.3 Columns with 0 and 1

Your heatmap also contains the survived column. For a 0/1 column, the same formula turns into something you can read directly:

$$r = \frac{\bar y_1 - \bar y_0}{\sigma_y} \cdot \sqrt{p(1-p)}$$

$\bar y_1$ is the mean fare of the survivors, $\bar y_0$ the mean fare of the others, $\sigma_y$ the standard deviation of all fares and $p$ the survival rate. In words: the difference between the two groups, measured in standard deviations, times a factor that is never larger than 0.5.

With 60 €, 30 €, a standard deviation of 50 € and $p = 0.45$: $r = 0.6 \cdot 0.50 = 0.30$. The survivors paid twice as much, and still $r$ is only 0.3. With 0/1 columns, moderate values are normal, so don't call them "weak" too quickly.

### 6.4 Two columns with groups: Cramér's V

For "port" and "deck" there is no mean and no z-score. Instead, you compare the table that you **observed** with the table you'd **expect** if the columns had nothing to do with each other.

Deck and survival: 80 passengers slept on the upper deck. If the deck didn't matter, 45 % of them would survive, just like everybody else. That's 36 people. In fact it was 57. In general:

$$E = \frac{\text{row total} \cdot \text{column total}}{n}$$

Then add up the squared gaps between observed ($O$) and expected ($E$), each one relative to the size you expected:

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

$\chi^2$ grows with the number of passengers, even if the connection stays the same. Cramér's V removes that by dividing by $n$:

$$V = \sqrt{\frac{\chi^2}{n (k-1)}}$$

$k$ is the smaller number of rows or columns. On the ferry, all four gaps are 21 people, $\chi^2 = 37.1$ and $V = \sqrt{37.1/200} = 0.43$.

$V$ goes from 0 (no connection) to 1 (one column determines the other). It has no sign, because groups have no order.

**🔒 Milestone 6 — discuss, don't just plot.** Before you look at the heatmap, write down for three pairs which sign you expect. Then pick the two biggest surprises. For each one, ask the question from Section 5: who could hide behind it?

**In BCI:** neighbouring electrodes are strongly correlated because they pick up the same sources through the skull. A high correlation between two electrodes doesn't mean that two brain areas talk to each other.

**✏️ Exercise 6.1** · *Milestone 6 · core* — Calculate $r$ for $x = (1, 2, 3, 4, 5)$ and $y = (3, 1, 2, 5, 4)$ with a table like the one above. (Hint: both columns have the same standard deviation, $\sqrt 2$.) What does a sixth point at $(20, 1)$ do to $r$? Answer that part without calculating.

**✏️ Exercise 6.2** · *Milestone 6 · quick* — The correlation between age and fare is 0 on another ferry. Sketch a scatter plot in which the age still tells you a lot about the fare.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 🔥 6.4 (Part D).

---

## 7. Error or just rare?

*prepares **Milestone 7***

**The question.** One passenger has 96 kg of luggage, another one paid 260 €. Are these mistakes?

### 7.1 The IQR rule, and where the 1.5 comes from

"Far away" needs a reference. The mean isn't a good one, because a single extreme value already moves it (Section 2). The middle half of the values is steadier: it lies between $Q_1$ and $Q_3$, and its width is the IQR. The rule builds a fence on each side of it:

$$\text{lower fence} = Q_1 - 1.5\cdot\text{IQR}$$

$$\text{upper fence} = Q_3 + 1.5\cdot\text{IQR}$$

In words: start at the edge of the middle half and go one and a half times its width further out. Everything beyond gets flagged. The 1.5 is made for bell-shaped data: there, the quartiles lie 0.67 standard deviations from the mean, so the IQR is 1.35 standard deviations wide and the fences end up at $0.67 + 1.5 \cdot 1.35 = 2.7$ standard deviations. Only 0.7 % of a bell curve lies further out.

So even in 200 perfectly normal values, the rule flags one or two. In a column with a long tail, it flags many more. For a typical shape of incomes or prices it's about 8 %, so 16 of 200 rows, and nothing is wrong with any of them.

![The same twelve fares twice. On the euro scale the rule flags 80 and 260 euros, on the log scale only 260 euros.](img/fences.svg)

The picture shows the same twelve fares twice. Measured in euros, the rule flags two of them. Measured in factors, only one is left. The rule depends on the scale you choose. "Flagged" means *look at this row*, not *this is wrong*.

### 7.2 Three questions for every flagged row

1. **Is it possible?** An age of 230 isn't. A fare of 260 € is.
2. **What does the number refer to?** One person, a family, a cabin, a booking? The 96 kg were written on one label for a family of four, so it was 24 kg per person. The number was right, only the reading was wrong. This question is the easiest one to forget.
3. **Does another column explain it?** Look at the whole row, and at the rows that share something with it.

| What you found | What you do |
|---|---|
| Error, and you know the right value | correct it and write it down |
| Error, and you don't know the right value | set it to "missing" |
| Real but extreme | keep it, and use the median, quartiles or a log scale |

**🔒 Milestone 7 — your scan.** Make a table with one row per flagged value: the value, the rule that flagged it, your answers to the three questions, your decision. Do it for the fares *and* the family sizes.

**In BCI:** 300 µV in an EEG channel is far too much for a brain signal. It may be a blink (real, but not from the brain) or a loose electrode (an error). What you do with it depends on the answer.

**✏️ Exercise 7.1** · *Milestone 7 · quick* — Use the luggage weights from Exercise 2.1. Which pieces does the IQR rule flag? What changes if you replace 96 kg by the weight per person, 24 kg?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. What may you claim?

*prepares **Milestone 8***

**The question.** You have charts and numbers. Which sentences do they allow?

| Kind of sentence | Example | What it needs |
|---|---|---|
| **Describe** | "Of 80 passengers on the upper deck, 57 survived (71 %)." | a correct count |
| **Generalise** | "Upper decks are safer." | the wobble (Section 4) and other explanations (Section 5) |
| **Explain** | "They survived *because* the lifeboats were near." | an experiment or a strong additional argument, never just a chart |

An EDA can describe, and it can carefully generalise. It can't explain. Often one word makes the difference: "survived more often" describes, while "because", "led to" and "protected" explain.

A good sentence contains four things: **the number, the comparison, how many people it's based on, and the limit.**

| Too much | Better |
|---|---|
| "At the counter you had no chance." | "Of 120 passengers who booked at the counter, 43 survived (36 %), compared with 59 % online. On each deck alone, this difference disappears." |
| "The closer the lifeboat, the better the chances." | "Within 10 m, 14 of 20 survived, beyond 40 m 6 of 30. In between there is no clear trend." |

**🔒 Milestone 8 — the summary.** Write it. Then put the number behind every sentence in brackets, with the chart or cell it comes from. Delete or soften every sentence that has no number. Choose the three charts that carry your most important sentences.

**In BCI:** "the decoder reads thoughts" is an explanation nobody can support. "It told left from right in 86 of 120 trials (72 %) of one person" is a result.

**✏️ Exercise 8.1** · *Milestone 8 · core* — Rewrite these sentences about the ferry: (a) "The vast majority of the passengers died." (110 of 200) (b) "Rich passengers bought their survival." (30 of 40 passengers with a fare above 50 € survived; 36 of these 40 slept on the upper deck) (c) "Age had no influence." ($r = -0.05$ between age and survival)

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 🔥 8.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why is the mean of a 0/1 column a rate, and why does its spread depend only on that rate? (§1)
2. When do you report the median instead of the mean? What question does each one answer? (§2)
3. Why does a log scale make sense for prices but not for ages? (§2)
4. Give one example each for MCAR, MAR and MNAR. Which two can't be told apart with the data? (§3)
5. What happens to the spread if you fill all gaps with the mean, and why? (§3)
6. Two groups have rates of 60 % and 70 %, with 25 people each. May you say that they differ? (§4)
7. How can a group be better on every deck and worse in total? (§5)
8. What does a correlation of 0 tell you, and what doesn't it tell you? (§6)
9. Why does the IQR rule flag so many correct values in a column of prices? (§7)
10. What is the difference between describing, generalising and explaining? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **A table without names.** Somebody deleted the column names of the passenger list. You only have this summary:

| Column | Count | Mean | Smallest | Largest | Different values |
|---|---|---|---|---|---|
| A | 200 | 100.5 | 1 | 200 | 200 |
| B | 200 | 0.45 | 0 | 1 | 2 |
| C | 160 | 50.6 | 0 | 999 | 58 |
| D | 200 | 1.6 | 1 | 2 | 2 |

(a) Which columns are these, and what kind is each one? (b) What does the mean of D tell you, although D isn't really a number? (c) In column C, two passengers have the value 999. What is the mean without them, and what do you do with these two values?

**✏️ Exercise 2.2** · *Milestone 3 · optional* — **Same numbers, different passengers.** (a) Find two groups of eight fares that have the same mean, the same median and the same quartiles, but very different histograms: one with two separate hills, one without. (b) What does this tell you about a report that only contains these four numbers?

**💻 Exercise 3.3** · *Milestone 2 · optional* — **Fill the gaps and see what breaks.** Simulate 10,000 passengers whose age (mean 40, standard deviation 15) has a correlation of 0.5 with the fare. (a) Delete 20 % of the ages at random and fill in the mean of the known ones. Predict the new standard deviation and the new correlation, then check. (b) Start again, but now delete the ages of the 20 % *oldest* passengers. In which direction do the mean, the standard deviation and the correlation move? (c) Which of the two damages can you see in the table alone?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **The best and the worst boats.** A company ranks its 40 boats by the share of satisfied passengers. The three best and the three worst are all small boats with about 15 answers each. The large ferries with 1,000 answers are all in the middle. The boss says: "Small crews are either brilliant or terrible." (a) Assume that the true share is 80 % on every boat. Calculate the standard error for 15 and for 1,000 answers. (b) What is your explanation? (c) How would you make a fair ranking?

**✏️ Exercise 4.4** · *Milestone 4 · optional* — **How many people do you need?** You plan a survey with two groups of the same size. (a) The true rates are 40 % and 50 %. How many people do you need per group, so that the difference is twice its standard error? (b) The same question for 44 % and 47 %. (c) The difference is about three times smaller. By which factor did the number of people grow, and why?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Build the paradox yourself.** Invent numbers for two ferries with 100 passengers each. Ferry A has the higher survival rate among the children *and* among the adults, but ferry B has the higher rate in total. Then say in one sentence which property of your numbers makes this possible.

**💻 Exercise 6.3** · *Milestone 6 · optional* — **Only the expensive tickets.** (a) Simulate 10,000 passengers whose age and fare have a correlation of 0.6. Keep only the 30 % with the highest fares. Before you calculate it: is $r$ larger, smaller or the same in this group? (b) Explain the result with a scatter plot. (c) A BCI lab invites only its best 30 % for a second session, and finds that the results of both sessions hardly go together. Does this prove that BCI performance isn't stable?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **When the rule goes wild.** (a) What is the largest share of values that the IQR rule can flag? Build an extreme example. (b) 160 of the 200 passengers travel without children, the others with one to four. What does the rule do with this column? (c) Would you use it there? What would you ask instead?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 3 · extra hard* — **Both are right.** The company says: "On average, our trips are only 40 % full." The passengers say: "Our boats are crowded, on average 60 % full." Five trips with 100 seats each had 10, 20, 30, 50 and 90 passengers.

1. Show that both are right. Over which rows does each side average?
2. Show for any list of trips: the passengers' mean is $\bar x + \sigma^2 / \bar x$, with the mean $\bar x$ and the variance $\sigma^2$ of the trips (divide by $n$). When do both sides agree?
3. In a BCI study, some people deliver 200 clean trials and others only 20, because they blink a lot. The paper reports the mean accuracy over all trials. Whose accuracy is that mainly, and in which direction would you expect the error?

<details>
<summary>Hint</summary>

Let every passenger write down how many people are on their own boat. How often does the number 90 appear in this list, and how often the number 10?

</details>

**🔥 Exercise 3.4** · *Milestone 2 · extra hard* — **How wrong would you have to be?** On the upper deck, 76 ages are known (mean 48) and 4 are missing. On the lower deck, 84 are known (mean 30) and 36 are missing. You want to write: "The passengers on the upper deck were older." But nobody can tell you why the ages are missing.

1. Describe two different ships, one with MAR and one with MNAR, that would give you exactly this table.
2. All ages lie between 0 and 90. Between which two numbers must the true mean of each deck lie, whatever the missing ages are? Does the table alone prove your sentence?
3. Take the worst case for the upper deck. How old would the 36 missing people of the lower deck have to be on average to make your sentence wrong?
4. What do you write in the report?

<details>
<summary>Hint</summary>

For question 2, fill all gaps with 0 once and with 90 once. For question 3, set both means equal and solve for the missing age.

</details>

**🔥 Exercise 4.5** · *Milestone 4 · extra hard* — **Two rules about error bars, both wrong.** 100 passengers were asked on each of three ferries. Satisfied were 60 on ferry A, 45 on ferry B and 52 on ferry C. Every rate is drawn with its range of ± 2 standard errors.

1. "The ranges of A and B overlap, so there is no clear difference." Check it.
2. "A is clearly above 50 %, C isn't. So A is clearly better than C." Check it.
3. Two groups have the same standard error. How far apart must their rates be so that the difference is clear (twice its own standard error)? How far, so that the ranges don't overlap any more? What lies in between?
4. The second mistake is one of the most common ones in brain research. Write down what a correct comparison of "effect in group 1" and "effect in group 2" needs.

<details>
<summary>Hint</summary>

The standard errors of two groups add up like the sides of a right-angled triangle, not like two sticks in a row.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **One table, two stories.** This table belongs to two different stories:

| | Group A | Group B |
|---|---|---|
| Part 1 | 56 of 80 survived | 14 of 20 survived |
| Part 2 | 4 of 20 survived | 16 of 80 survived |

*Story 1:* A booked online, B at the counter. Part 1 is the upper deck, part 2 the lower deck.
*Story 2:* A heard the alarm at once, B five minutes later. Part 1 are the people who reached a lifeboat within ten minutes, part 2 those who took longer.

1. Calculate the total rates and the rates inside both parts. What happens to the difference?
2. In which story do you trust the total, and in which one the split rates? Give a reason for each.
3. Turn this into a rule: when do you compare inside groups, and when is it a mistake?
4. Which number in the table tells you which story you are in?

<details>
<summary>Hint</summary>

Draw arrows for "influences". Does the third variable come *before* your column, or does it lie *on the way* from your column to survival?

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **A friend of a friend.** The age correlates with the fare (0.7), and the fare correlates with the weight of the luggage (0.7).

1. Guess: does the age then have to correlate with the luggage?
2. Take the z-scores of a column and divide each one by $\sqrt n$. Think of the result as an arrow with $n$ coordinates. Show that every such arrow has the length 1, and that $r$ is the cosine of the angle between two arrows.
3. Use this picture to find the smallest and the largest possible correlation between age and luggage.
4. How large must both given correlations be at least, so that the third one is certainly positive?

<details>
<summary>Hint</summary>

Translate 0.7 into an angle. Hold a pencil upright: it's the fare. In which directions can the other two arrows point?

</details>

**🔥 Exercise 8.2** · *Milestones 1–8 · extra hard* — **Check the report.** Somebody wrote this about another invented ferry, the *Möwe*, with 400 passengers, of whom 240 survived. Decide for each sentence whether it is right, wrong or not supported. Calculate whatever you can, and write a better sentence.

> 1. 180 of the 240 survivors slept on the upper deck, so it was three times as safe as the lower deck. (300 passengers had a cabin on the upper deck, 100 on the lower deck.)
> 2. Three of the four passengers with a dog survived. Dogs notice danger early, so they increase the chances.
> 3. The age was missing for 30 % of the passengers, so we filled in the mean. The standard deviation of the age is 12 years.
> 4. The correlation between fare and survival is only 0.2, so the survivors had paid hardly more than the others. (All fares together have a mean of 62 € and a standard deviation of 50 €.)
> 5. 66 of the 100 passengers with a new life jacket survived, but only 174 of the 300 with an old one. The new jackets save lives.

<details>
<summary>Hint</summary>

The sections you need, in this order: 4.1, 4.2, 3.3, 6.3 and 4.2 again. In sentence 4, solve the formula for the difference between the two means.

</details>
