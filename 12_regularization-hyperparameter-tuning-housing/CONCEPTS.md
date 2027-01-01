# 12 — Concepts: Paying for large coefficients (Ridge, Lasso, Elastic Net)

Companion to [the brief](12_regularization-hyperparameter-tuning-housing.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

You've met the idea twice already: in [project 06, Section 3.7](../06_logistic-regression-customer-churn/CONCEPTS.md), large coefficients had to pay rent, and in [project 07, Section 6.1](../07_feature-engineering-loan-approval/CONCEPTS.md), one kind of rent threw features out. Here you'll see what the rent does to many features at once, how the result is calculated, and how high the rent should be. You also need [project 04](../04_linear-regression-house-prices/CONCEPTS.md), mainly Sections 1 and 4.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it first |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Many columns | How do 80 columns become 300? | dummies, squares, products | 1 |
| 2 Overfitting | What does a model do with too much freedom? | R² from noise, quiet directions | 2 |
| 3 Ridge | What does the square rent do? | shrinking per direction, scale | 3 |
| 4 Lasso | Why do coefficients become exactly zero? | corners, one at a time | 4 |
| 5 Elastic Net | What about twins? | sharing the rent | 5 |
| 6 Choosing alpha | How high should the rent be? | too stiff or too shaky, validation | 6 |
| 7 Selection | What does a zero mean? | stability | 7 |
| 8 Comparison | Which model do you deploy? | equal test, number of columns | 8 |
| BCI bridge | What if there are more features than trials? | sample covariance, shrinkage | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | – | 1.1 | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |
| 9 | §9 | 9.1 | – | **BCI bridge** |

## A2. Prerequisite check (3 min)

1. ✏️ Minimise $(b - 3)^2 + b^2$.
2. ✏️ Two features have a correlation of 0.95. What does this do to the coefficients of a linear regression, and what to its predictions? (Project 04, Section 4.2)
3. ✏️ Why may a scaler only see the training data?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Ridge and Lasso | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 6.2 |
| The same with more mathematics | Hastie et al., *The Elements of Statistical Learning* (free online) | Ch. 3.4 |
| What scikit-learn minimises exactly | scikit-learn user guide | "Linear Models" |
| Shrinkage of a covariance | scikit-learn user guide | "Covariance estimation" |

---

# Part B — Concepts

**The example.** An invented estate agent sells flats. For every flat, the agent knows the area and the number of rooms. Both say "how large is it?", so they're almost twins ($r = 0.9$). The agent wants to predict the price and writes down more and more: distance to the station, floor, colour of the door, street number. All columns are scaled (mean 0, standard deviation 1). The price is counted in 100,000 €, as the distance from the mean price. So a coefficient of 0.8 means: "one standard deviation more area goes along with 80,000 € more".

---

## 1. How do 80 columns become 300?

*prepares **Milestone 1***

**The question.** Your task says: make the table too wide *on purpose*. Where do all these columns come from, and which of them are dangerous?

### 1.1 Counting

- **Categories.** A column with 25 districts becomes 25 columns with zeros and ones ([project 04, Section 4.1](../04_linear-regression-house-prices/CONCEPTS.md)).
- **Squares and products.** Squares allow curves: the tenth square metre is worth more than the hundredth. Products allow "it depends" ([project 07, Section 5](../07_feature-engineering-loan-approval/CONCEPTS.md)): a lift is worth more on the sixth floor.

With $p$ columns, you get $p$ squares and $p(p-1)/2$ products. Together with the original ones:

$$p + p + \frac{p (p - 1)}{2} = \frac{p (p + 3)}{2}$$

For $p = 10$, that's 65. For $p = 50$, it's 1,325. That's why your brief takes only the top 8 to 10 columns.

### 1.2 Three kinds of troublemakers

1. **Rare categories.** If only two of your flats lie in the district "Harbour", this column contains two ones and otherwise zeros. Its coefficient is then practically the mean error of these two flats. That's not knowledge, that's a memory of two customers.
2. **New twins.** For the numbers 1 to 10, $x$ and $x^2$ have a correlation of 0.97. So with every square, you've built a twin. (If you subtract the mean of $x$ first, the correlation falls to zero for evenly spread numbers.)
3. **Columns that are constant in one part.** If the only flat with a pool lies in the test data, the training data know nothing about pools. Then the column has the standard deviation 0, and scaling divides by zero.

### 1.3 More columns than rows

If a table has more columns than rows, there's no longer *one* best solution. There are infinitely many, and all of them hit every training row exactly. Which one you get depends on the program. So "too wide" isn't only "a bit worse". The question itself has no clear answer any more, unless you add a wish, such as "please with small coefficients". That's what this project is about.

**🔒 Milestone 1 — build it with open eyes.** Before you run it: calculate how many columns you'll get, and compare. How many categories appear fewer than five times in the training data, and what do you do with them? At which point do you split the data, and which steps learn something from the rows? How many training rows do you have per column?

**A reviewer would ask:** "How many of your columns contain fewer than ten non-zero values?"

**✏️ Exercise 1.1** · *Milestone 1 · quick* — A table has 12 numeric columns and 5 categorical ones with 3, 4, 4, 6 and 25 categories. All categories become dummy columns (one per category). For the best 8 numeric columns, squares and products are added. (a) How many columns are there now? (b) The training data have 120 flats. How many rows are there per column? (c) One district appears in one single training flat. What will its coefficient say?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does a model do with too much freedom?

*prepares **Milestone 2***

### 2.1 Explaining noise

**The question.** The agent adds the street number, the colour of the door and the first letter of the owner's name. And the training R² rises every time! How can that be?

A line needs two numbers, and it can pass exactly through any two points. Three numbers: three points. With as many numbers as flats, the model hits every price exactly, no matter what the columns contain. R² is then 100 %, and the model knows nothing.

Between "two" and "all", it rises evenly. If you predict pure noise from $p$ random columns with $n$ rows, the training R² is on average

$$R^2_\text{train} \approx \frac{p}{n - 1}$$

With 100 flats and 50 useless columns, that's 51 %. And what about *new* flats? There, the model makes its usual errors, plus the nonsense it has learned. The squared error grows by about the factor

$$1 + \frac{p}{n - p - 1}$$

![Squared error against the number of useless columns for 100 flats. On the training flats it falls in a straight line to zero. On new flats it rises, slowly at first, then steeply.](img/freedom.svg)

| Useless columns (100 flats) | R² on the training flats | Error on new flats |
|---|---|---|
| 10 | 10 % | 1.1 times |
| 50 | 51 % | 2 times |
| 90 | 91 % | 11 times |

So the gap between training and test isn't an accident, and it isn't a sign of bad data. You can calculate it in advance. And a test R² can also be **negative**: then the model is worse than somebody who always says the mean.

### 2.2 Why the coefficients explode

Freedom alone explains the gap. But where do coefficients like +820 and −818 come from?

Ask the two twins, area and rooms, two different questions:

- **The sum question:** "Is it a large flat?" The flats differ a lot here, so the data give a clear answer.
- **The difference question:** "Does it have more rooms than usual *for its size*?" Hardly any flat differs here, because the twins nearly always go together. So the data say almost nothing.

Now with numbers. Each column has the variance 1, and the correlation is 0.9. Then the sum direction has a variance of 1.9, and the difference direction only 0.1. (Those are the eigenvalues. You'll meet them in [project 11, Section 1.2](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md), or you've just met them there.) The model calculates in each direction: *what goes along with the price, divided by the variance*.

| Direction | Goes along with the price | Variance | Result |
|---|---|---|---|
| sum | 1.27 | 1.9 | 0.67 |
| difference | 0.14 | 0.1 | 1.41 |

Look at the second line. A tiny accident of 0.14 is divided by 0.1 and becomes ten times as large. This gives the coefficients 1.47 for the area and −0.53 for the rooms. The model says that an additional room makes a flat *cheaper*! With hundreds of columns, there are many such quiet directions, some with a variance of 0.0001. So you get coefficients in the hundreds that cancel each other. On the training flats, this works perfectly. A new flat that's a little different in this direction gets an absurd price.

**In BCI:** neighbouring electrodes are such twins, and you have 64 of them. A decoder without any rent lives almost entirely on quiet directions. Section 9 shows what happens then.

**🔒 Milestone 2 — show the disease.** What training R² would you expect from pure noise with your number of rows and columns? How much higher is yours? Find the largest coefficients. Are there pairs with opposite signs, and what do the two columns have in common? Which test flat has the worst prediction, and in which column is it unusual? If the test R² is negative: say in one sentence what that means for a customer.

**A reviewer would ask:** "What's the R² if you shuffle the prices?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — You have 50 training flats. (a) You add 25 useless columns. Which training R² do you get from noise alone, and by which factor does the error on new flats grow? (b) The same with 45 columns. (c) What happens with 49 columns, and why? (d) In a model, "area" has the coefficient +820, and "area including the balcony" has −818. Explain it with the two questions from Section 2.2. For which flat would the model give a completely wrong price?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. What does the square rent do?

*prepares **Milestone 3***

### 3.1 One coefficient

**Ridge** makes every coefficient pay for its square. For a single feature, you minimise

$$\sum_i (y_i - b x_i)^2 + \alpha b^2$$

Set the derivative to zero, and you get

$$b = \frac{\sum x_i y_i}{\sum x_i^2 + \alpha}$$

Without rent, it's the usual slope. With rent, the denominator becomes larger. With $\sum x^2 = 10$ and $\sum xy = 20$: for $\alpha = 0$, the coefficient is 2. For $\alpha = 10$, it's 1. For $\alpha = 90$, it's 0.2. However large you make $\alpha$, it never becomes exactly zero, because you only divide by something large.

### 3.2 Many coefficients: loud and quiet directions

Now the beautiful part. With many features, the same thing happens **in every direction separately**. Call $q$ the strength of a direction in the data (the sum of squares along it). Then Ridge multiplies the solution in this direction by

$$\frac{q}{q + \alpha}$$

An example with $\alpha = 10$:

| Strength $q$ | Factor | What does it mean? |
|---|---|---|
| 1000 | 0.99 | The data speak clearly. Hardly any change. |
| 100 | 0.91 | a little |
| 10 | 0.50 | half |
| 1 | 0.09 | The data say nothing. Almost switched off. |

So Ridge isn't simply "everything a bit smaller". It believes the loud directions and distrusts the quiet ones. That's *exactly* the cure for the disease in Section 2.2, because the absurd coefficients came from the quiet directions.

Back to area and rooms, with a rent of 0.2 (counted per flat). In the sum direction, 1.27 is divided by 2.1 instead of 1.9, so almost nothing changes. In the difference direction, 0.14 is divided by 0.3 instead of 0.1, so only a third is left. The coefficients change from 1.47 and −0.53 to 0.76 and 0.10. Now both are positive, as you'd expect.

Here's the formula for all coefficients at once, if you'd like to program it:

$$b = (X^\top X + \alpha I)^{-1} X^\top y$$

The rent adds the same number to every entry on the diagonal. So every direction gets at least the strength $\alpha$, and dividing by almost zero is impossible. Even with more columns than rows, there's exactly one solution.

### 3.3 How many coefficients do you still have?

Add up the factors of all directions. In the table above: $0.99 + 0.91 + 0.50 + 0.09 = 2.5$. The model has four coefficients, but only as much freedom as a model with two and a half. This sum is called the **effective number of parameters**. It falls smoothly from $p$ to 0 when $\alpha$ grows. So $\alpha$ is a knob for the freedom of the model.

### 3.4 Two traps

**Scale.** The rent looks at the size of the *number*, and this depends on the unit. If the area is in cm² instead of m², its coefficient is 10,000 times smaller, and so it's practically free of rent. So scale all columns first. Only the intercept doesn't pay, because the general price level isn't a mistake of the model.

**The word alpha.** In scikit-learn, `Ridge` adds up the squared errors of all rows, as above. `Lasso` and `ElasticNet` take the *mean* of the errors (and divide by 2). So the same number means something completely different in both, and the rows of the two paths don't fit together.

**How do you read a path?** To the left (small rent), you see the wild coefficients of Section 2.2. To the right, everything goes to zero. In between, not every curve simply falls. Some change their sign, and some grow for a while. Look for them: they belong to twins.

**🔒 Milestone 3 — read your path.** Which axis do you put on a logarithmic scale, and why? Choose two curves that cross or change their sign. Which columns are they, and what do they have in common? At which $\alpha$ do you no longer see any absurd coefficients? Why is that *not* a good reason to choose this $\alpha$?

**A reviewer would ask:** "Were the features scaled, and was the intercept left out of the penalty?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) One column has $\sum x^2 = 50$ and $\sum xy = 150$. Calculate the coefficient without rent, with $\alpha = 50$ and with $\alpha = 450$. (b) A dataset has two directions with the strengths 90 and 10. Without rent, the solution is 2 in the first one and 6 in the second one. Calculate both for $\alpha = 10$ and $\alpha = 90$. (c) How many effective parameters does the model have each time? (d) In which of the two directions did the 6 probably come from noise? Why?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — A colleague has 200 flats and compares `Ridge(alpha=100)` with `Lasso(alpha=100)`. The Lasso has only zeros. "Ridge is much better", they say. (a) What went wrong? (b) scikit-learn's `ElasticNet` without the L1 part adds $\frac{\alpha}{2} b^2$ to half the mean squared error. Which alpha there corresponds to `Ridge(alpha=100)`?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3, 3.4 and 🔥 3.5 (Part D).

---

## 4. Why do coefficients become exactly zero?

*prepares **Milestone 4***

### 4.1 A short reminder

**Lasso** takes the absolute value as the rent. In [project 07, Section 6.1](../07_feature-engineering-loan-approval/CONCEPTS.md), you've seen the consequence for one scaled feature: everything is moved toward zero by the same amount $\lambda$, and what's smaller than $\lambda$ becomes exactly zero. Call this operation $S$:

$$S(c, \lambda) = \text{sign}(c) \cdot \max(\lvert c \rvert - \lambda, 0)$$

For example, $S(1.0, 0.2) = 0.8$ and $S(0.08, 0.2) = 0$. But that was *one* feature. What happens if the features have something to do with each other?

### 4.2 The picture with the corner

Think of the rent as a budget. "Find the best coefficients that don't cost more than a certain amount." With the absolute values, all affordable pairs form a diamond. With the squares, they form a circle.

![Left: the diamond of Lasso. The error ellipse touches it at the corner, where the number of rooms is zero. Right: the circle of Ridge. The ellipse touches it a little above the axis, both coefficients are different from zero.](img/corner.svg)

The black dot is the solution without rent (1.47 and −0.53). The ellipses around it are lines of equal error. Let the ellipse grow until it touches the budget. At the diamond, this often happens at a *corner*, because corners stick out. And at a corner, one coefficient is exactly zero. The circle has no corners. It's touched somewhere, and there, both coefficients are usually different from zero. With 300 features, the "diamond" has 600 corners and a huge number of edges. Most of its surface belongs to solutions with many zeros.

### 4.3 How the computer finds it: one at a time

There's no formula for all coefficients at once, because the absolute value has a kink at zero. But for *one* coefficient, you know the solution: $S$. So do it in turns. Hold all others fixed, and ask: what's left for this feature to explain? Then move on to the next one, round after round. This is called **coordinate descent**.

Let's do it with area and rooms. Alone, the area goes along with the price by 1.0 and the rooms by 0.8 (the mean of column times price). The twins have a correlation of 0.9, and the rent is $\lambda = 0.2$:

1. Both start at zero. The area sees 1.0: $S(1.0, 0.2) = 0.8$.
2. Now the rooms. They'd like to explain 0.8. But the area has already explained $0.9 \cdot 0.8 = 0.72$ of it. What's left is 0.08, and $S(0.08, 0.2) = 0$. The rooms get nothing.
3. Back to the area: nothing has changed. Finished.

The result is 0.8 and 0. You can see what happened: the rooms aren't *useless*. They only came second. Almost everything they know was already known.

Two more things that you can read from this. If $\lambda$ is larger than the strongest connection (1.0), all coefficients are zero. That's the right end of every Lasso path. And if $\lambda$ gets smaller, the features come in one after the other, the strongest first.

### 4.4 The price: everybody pays

The coefficient of the area is 0.8 and not 1.0, although nobody doubts that the area is important. Lasso moves *all* coefficients toward zero, also the good ones. In a simulation with 200 rows, ten real features (true coefficients 0.40) and 90 useless columns, the real ones came out at 0.31 on average. So never read a Lasso coefficient as "the effect". It's a deliberately understated one.

**🔒 Milestone 4 — two paths side by side.** Choose the two axes so that the paths can be compared fairly (Section 3.4). What does the left end look like in both, and what the right end? In which order do the features enter the Lasso? Is the first one also the largest one at the left end? Find a feature that Lasso sets to zero while Ridge keeps it at a clearly visible value. Explain this pair with Section 4.3.

**A reviewer would ask:** "Is a feature with a zero irrelevant, or was another one faster?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — The same twins: connections 1.0 and 0.8, correlation 0.9. (a) Do one round of coordinate descent with $\lambda = 0.1$. Is it finished? (b) For which $\lambda$ are both zero? (c) Now $\lambda = 0.04$. Calculate the first round. Which sign does the coefficient of the rooms have, and what would the sentence for a customer be? (d) Without any rent, you'd get 1.47 and −0.53. Describe the path of the rooms from $\lambda = 1$ to $\lambda = 0$ in words.

**✏️ Exercise 4.2** · *Milestone 4 · quick* — True or not? (a) "Lasso set the floor to zero, so the floor doesn't influence the price." (b) "At the chosen $\lambda$, the area has 0.8, so the true effect is probably larger." (c) "Ridge has no zeros, so it can't be used for a table with more columns than rows."

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. What about twins?

*prepares **Milestone 5***

### 5.1 Who pays less?

**The question.** Area and "area including the balcony" are almost the same column. Together, they should get a weight of 2. How should they share it?

| Split | Rent with L1 | Rent with L2 |
|---|---|---|
| 2 and 0 | 2 | 4 |
| 1.5 and 0.5 | 2 | 2.5 |
| 1 and 1 | 2 | **2** |
| 3 and −1 | 4 | 10 |

Ridge has a clear favourite: share equally. For Lasso, all splits without a minus sign cost the same. So a tiny accident in the data decides, and often one twin gets everything.

I tried this 300 times with new data. Two twins ($r = 0.98$), both really important with the coefficient 1:

| Method | Spread of the first coefficient | One twin is zero | Sum of both |
|---|---|---|---|
| no rent | 1.04 | 0 % | 2.0 |
| Ridge | 0.12 | 0 % | 1.8 |
| Lasso | 0.69 | 41 % | 1.8 |
| Elastic Net | 0.19 | 0 % | 1.8 |

Look at the last column: the sum is the same for all. So the *predictions* hardly differ. What differs is the story you would tell about the single coefficients.

### 5.2 Both rents at once

**Elastic Net** takes a mixture. With the share $\rho$ for L1 (in scikit-learn: `l1_ratio`), each coefficient pays

$$\alpha \left( \rho \lvert b \rvert + \frac{1 - \rho}{2} b^2 \right)$$

The L1 part still throws out what isn't needed. The L2 part makes twins share, and so a whole *group* comes in or stays out. With $\rho = 1$, it's Lasso. With $\rho = 0$, it's Ridge (with another scale for alpha).

Now you have two knobs, so you need a grid: for each $\rho$, a whole path of $\alpha$. Good values for $\alpha$ are different for each $\rho$. And the grid has many winners that are almost equally good. Don't read too much into the exact pair.

**In BCI:** five electrodes above the same hand area form such a group. Lasso picks one of them, and next week another one. Elastic Net takes all five.

**🔒 Milestone 5 — when would you take it?** Find a group of twins in your table (Milestone 1 tells you where to look). Compare their coefficients under the three methods. Then write for two invented customers: for whom would you take Lasso, for whom Ridge, for whom Elastic Net? One wants the shortest form to fill in. The other one wants to know which properties matter.

**A reviewer would ask:** "Do you get the same features again with another random split?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — Three identical columns should get a total weight of 3. (a) Calculate the rent under L1 and under L2 (sum of squares) for the splits 3, 0, 0 and 1, 1, 1 and 4, −1, 0. (b) Which one does each method choose? (c) Calculate the rent for Elastic Net with $\alpha = 1$ and $\rho = 0.5$ for the first two. (d) Your Lasso chose "area" in January and "area including the balcony" in February. Is that a problem for the price predictions? And for a report with the title "What makes flats expensive"?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. How high should the rent be?

*prepares **Milestone 6***

### 6.1 Too shaky or too stiff

**The question.** Without rent, the model believes every accident. With an enormous rent, it always says the mean. Where's the best point in between, and why is there one at all?

Take one coefficient. Its true value is 1. Your estimate without rent is right on average, but it's shaky: with other flats, it would be 0.5 or 1.5 (standard error 0.5). Now shrink it: multiply it by a number $k$ between 0 and 1. Two things happen:

- It gets **less shaky**. The variance falls to $k^2 \cdot 0.25$.
- It gets **wrong on purpose**. On average, it's now $k$ instead of 1, so it's off by $1 - k$.

The expected squared error is the sum of both:

$$(1 - k)^2 \cdot 1 + k^2 \cdot 0.25$$

![The squared error against the amount of shrinking. The shaky part falls, the deliberate error rises, and the sum has its lowest point at 20 percent.](img/valley.svg)

At $k = 1$, it's 0.25. At $k = 0.8$, it's 0.20. That's the lowest point. A bit of deliberate error pays off, because at the beginning, it costs almost nothing ($0.2^2 = 0.04$), while the shakiness falls noticeably. This is the **bias–variance trade-off**: bias is the deliberate error, and variance the shakiness.

In general, for a true value $b$ and a standard error $s$, the best factor is

$$k = \frac{b^2}{b^2 + s^2}$$

For a strong, well-measured coefficient, it's almost 1. For one that disappears in the noise, it's almost 0. Compare this with the factor of Ridge in Section 3.2. It has the same form!

### 6.2 Measuring instead of guessing

You don't know $b$. So you can't calculate the best point, you have to measure it: try many values of $\alpha$, and for each of them, measure the error on flats that the model hasn't seen. That's cross-validation ([project 09, Section 1](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md) and [project 06, Section 5.2](../06_logistic-regression-customer-churn/CONCEPTS.md)).

Practical points:

- **The grid is logarithmic:** 0.1, 1, 10, 100. What counts is the *factor* between rent and data, not the difference. Between 1,000 and 1,001, nothing happens.
- **If the best value is at the edge of the grid,** make the grid larger. The valley may continue outside.
- **Everything that learns belongs inside the folds.** That's the scaler, the dummies, and the choice of the "best 8 columns". The clean way is one pipeline, and a grid search around the whole pipeline. If you scale first and then call `RidgeCV`, the inner folds have already seen each other a little. With a scaler, this is usually harmless, but you should know it.

### 6.3 The valley is flat

The curve of the validation error usually has a broad floor. Every point of it is measured with noise: five folds give five numbers, and their mean has a standard error. In a test with 100 rows and 40 columns, I chose $\alpha$ 30 times with the same data, only with other random folds. I got values between 46 and 147.

So the exact number isn't a discovery. Two sensible rules:

- take the value with the smallest mean error, and report the region in which the error is practically the same, or
- take the **strongest rent that's still within one standard error of the best value**. That gives the simplest model that isn't clearly worse.

And decide which rule you use *before* you look.

**In BCI:** with 40 trials, the validation error is so noisy that choosing a knob with it can do more harm than good. That's why people like formulas that calculate the rent directly (Section 9.3).

**🔒 Milestone 6 — a number with a reason.** Plot the validation error with error bars for Ridge and Lasso. Is the minimum inside the grid? How broad is the floor, as a factor? What do both rules choose, and how many features does Lasso keep each time? How different is $\alpha$ if you change the random seed of the folds? Then close this milestone: from now on, $\alpha$ is fixed, and the test data haven't been touched yet.

**A reviewer would ask:** "Was the test set used to choose alpha, even only by looking?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A Lasso gives these validation errors (RMSE in thousand €, standard error in brackets):

| Alpha | 0.01 | 0.1 | 1 | 10 |
|---|---|---|---|---|
| Error | 31.0 (1.6) | 24.0 (1.0) | 24.6 (1.1) | 29.0 (1.3) |
| Features | 210 | 84 | 23 | 3 |

(a) Which alpha has the smallest error? (b) Which one does the one-standard-error rule choose? What do you gain? (c) Another grid only went up to 0.1, and 0.1 won. What should have made the person suspicious? (d) A single coefficient has the true value 2 and a standard error of 2. What's the best factor $k$, and by how much does the expected squared error fall?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — Where's a leak, and how bad is it? (a) All rows are scaled, then split into training and test. (b) Scaler, squares and Lasso are in one pipeline, and a grid search runs over the training data. (c) $\alpha$ is the value at which the test R² is highest. (d) The training data are scaled, and then `LassoCV` is used on them.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3, 6.4 and 🔥 6.5 (Part D).

---

## 7. What does a zero mean?

*prepares **Milestone 7***

### 7.1 Zero isn't "unimportant"

You know three reasons for a zero from Section 4:

1. The feature really has nothing to do with the price.
2. Another feature already said almost the same.
3. The effect is real, but too small for this rent and this number of flats.

Lasso doesn't tell you which one it is. So write "wasn't needed next to the others", and not "has no influence".

### 7.2 And a survivor isn't "proved"

The other direction is just as dangerous. The $\alpha$ with the best *prediction* is usually too small to find the *true* features. In the simulation from Section 4.4, the Lasso with cross-validation found all ten real features. But it also let in 18 of the 90 useless ones! For the prediction, this hardly matters, because their coefficients are tiny. But in a list "features that matter", 18 of 28 names would be wrong.

### 7.3 Ask a hundred times

How reliable is a selection? Repeat it. Draw rows at random with replacement ([project 08](../08_decision-trees-random-forests-loan-default/CONCEPTS.md) does the same for trees), fit the Lasso again with the same $\alpha$, and count how often each feature is in. A feature that's in 100 of 100 times is a stable result. One with 60 of 100 isn't much more than a coin toss: even useless columns reach 50 % and more at a small rent.

For twins, count differently: how often is *at least one* of them in?

**🔒 Milestone 7 — a list you'd sign.** Which kinds of features were thrown out: rare categories, squares, twins? Check three survivors whose sign surprises you. What else could explain them? Repeat the selection with other rows: which features are in almost always? Write the list with these frequencies next to it, and one sentence on what a customer may *not* conclude from it.

**A reviewer would ask:** "How many of these features would survive with other data?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — The agent repeats a Lasso 100 times with resampled rows. In how many of the runs was each feature chosen?

| Feature | Chosen |
|---|---|
| distance to the station | 100 |
| area | 57 |
| area including the balcony | 46 |
| floor | 71 |
| colour of the door | 38 |
| street number | 33 |

(a) "Area" and "area including the balcony" were in together only 4 times. In how many runs was at least one of them in? What do you write? (b) What does the line "street number" tell you about the others? (c) Would you report the floor as a result? What could you do to find out more? (d) The agent wants to know how much one floor is worth in euros. Why isn't the Lasso coefficient the answer?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 4.5 (Part D).

---

## 8. Which model do you deploy?

*prepares **Milestone 8***

### 8.1 A fair race

All four models get the same training rows, the same preparation and the same test rows. Everything that had to be chosen was chosen before. Then each model makes its predictions *once*.

Most likely, three of them end up close together. Is the difference real? Both models are tested on the same flats, so compare them flat by flat: where is which model better, and by how much? As in [project 09, Section 5](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), the *differences* are the data. Draw the test flats at random with replacement, calculate the difference in RMSE each time, and you get an interval. If it contains zero, don't speak of a winner.

### 8.2 The other columns of the table

If two models predict equally well, other questions decide:

- **How many features must somebody collect?** Every column costs work, can be missing, and can change its meaning. That's why your table asks for the non-zero coefficients.
- **How stable is the model?** If the coefficients jump with every update, nobody will trust it.
- **Who wants to read it?** Shrunk coefficients are too small, on purpose (Section 4.4). So the sentence from project 04 "one more square metre costs 2,900 €" isn't allowed any more.

**🔒 Milestone 8 — a decision.** Fill in the table once, and don't go back. How large is the difference between the best two models, compared with its uncertainty? Compare with your result from project 04 on the same kind of data: did the 200 additional columns bring anything? Which model do you deploy, for whom, and what would change your mind?

**A reviewer would ask:** "Would a model with 20 columns and no tricks be good enough?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — Results on 300 test flats (RMSE in thousand €):

| Model | R² training | R² test | RMSE | Non-zero |
|---|---|---|---|---|
| no rent | 0.97 | 0.41 | 46 | 236 |
| Ridge | 0.91 | 0.83 | 25 | 236 |
| Lasso | 0.90 | 0.84 | 24 | 41 |
| Elastic Net | 0.90 | 0.84 | 24 | 58 |

(a) The interval for the difference "Ridge minus Lasso" is −0.6 to 2.4. What do you conclude? (b) The training R² is best without rent. Why doesn't this count? (c) Which model do you deploy for an agent who fills in every form by hand?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. The bridge follows when you've finished B02. Optional practice for later: 8.2 and, after the bridge, 🔥 9.4 (Part D).

---

## 9. BCI bridge: more features than trials

*prepares the **BCI bridge***

### 9.1 The same disease in another place

**The question.** In BCI, you don't have 100 flats and 50 columns. You have 40 trials and 500 features. And your decoder isn't a regression, it's an LDA. Where does the disease sit there?

LDA needs the covariance matrix of the features ([project 09, Section 4](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)), and it divides by the variance in every direction. So everything depends on how well you *know* these variances. You only have an estimate from a few trials.

Here's an experiment in which I know the truth. 50 features, all independent, each with the variance 1. So the true variance is 1 in *every* direction. Then I estimate the covariance matrix from a few trials and look at its eigenvalues:

![Measured variance in the 50 directions, sorted. The truth is 1 everywhere. With 200 trials the values run from 2.1 to 0.3, with 60 trials from 3.5 to almost 0.](img/spectrum.svg)

With 200 trials, the measured variances run from 2.1 down to 0.3. With 60 trials, they run from 3.5 to 0.01. Nothing of that is true. Theory gives the two ends for $p$ features and $n$ trials:

$$\left(1 \pm \sqrt{p/n}\right)^2$$

Only the ratio $p/n$ counts. And for $n$ smaller than $p$, at least $p - n$ of the values are exactly zero.

### 9.2 The cure, a second time

Ledoit and Wolf suggested a mixture. Take your estimate $S$, and mix in a very simple matrix: the same variance $\nu$ in every direction and no correlations ($\nu$ is the mean of the measured variances).

$$S_\text{new} = (1 - \gamma) S + \gamma \nu I$$

The directions stay the same, and every eigenvalue is pulled toward the mean. With $\gamma = 0.2$ and $\nu = 1$, a 3.5 becomes 3.0, and a 0.01 becomes 0.21. LDA divides by these numbers, so the second change is the important one: a weight of 100 becomes a weight of 5.

Do you recognise it? Something is added on the diagonal, as in Ridge (Section 3.2). It's the same cure: **don't believe in quiet directions.**

### 9.3 How much, without cross-validation?

With 40 trials, cross-validation is a poor guide for $\gamma$. Ledoit and Wolf found a formula that gets by without it. In words: **γ is how shaky $S$ is, divided by how far $S$ is from the simple matrix.** (Both are sums of squares over all entries.)

The shakiness can be measured: look at how much the products $x x^\top$ of the single trials differ from each other. If you have few trials, the numerator is large, and $\gamma$ goes toward 1. If the features really have very different variances and strong correlations, the denominator is large, and the formula becomes careful. With many trials, $\gamma$ falls to 0 by itself. It's the same trade as in Section 6.1, *shaky* against *wrong on purpose*, only calculated directly.

**🔒 Bridge, step 3 — before you draw the curves.** How many features per trial do you have at 10, 30 and 60 trials per class? Where do you expect the largest distance between plain and shrinkage LDA? Write it down.

**🔒 Bridge, step 4 — explain the picture.** PCA *searches* for the direction with the largest variance in your few trials. What do you know about the winner of a search ([project 09, Section 6](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md))? What does this mean for the largest eigenvalue, and what for the smallest? What exactly does LDA then do with a direction whose variance looks ten times smaller than it is?

**🔒 Bridge, step 5 — the survivors.** Neighbouring electrodes are twins. What does Section 7 say about a list such as "C3 yes, CP3 no"? How would you count the survivors so that the result is stable?

**✏️ Exercise 9.1** · *BCI bridge · core* — Four features, four measured eigenvalues: 4.0, 1.5, 0.48 and 0.02. (a) What's $\nu$? Calculate the new eigenvalues for $\gamma = 0.2$. (b) LDA uses 1 divided by these numbers as weights. How large is the ratio between the largest and the smallest weight, before and after? (c) What's left for $\gamma = 1$, and which simple decoder is that? (d) You have 64 electrodes and 5 bands, and 100 trials. How many eigenvalues are certainly zero? Between which two numbers would the others lie if the truth were 1 everywhere?

> ➡️ **You now have everything for the BCI bridge.** Optional practice for later: 9.2, 🔥 9.3 and 🔥 9.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why does the training R² rise with every column, even a random one? (§2)
2. What's a quiet direction, and why does it produce huge coefficients? (§2)
3. Why does Ridge help exactly there? (§3)
4. Why must all columns have the same scale? (§3)
5. Describe one step of coordinate descent in a sentence. (§4)
6. Why does a diamond give zeros and a circle doesn't? (§4)
7. Why do Lasso coefficients of important features come out too small? (§4)
8. What does Elastic Net do with twins, and why? (§5)
9. Why is a little deliberate error a good deal? (§6)
10. Which steps belong inside the folds if you choose alpha? (§6)
11. Name three reasons for a zero. (§7)
12. Why does a covariance matrix from a few trials show directions with almost no variance? (§9)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Home-made twins.** A column has the values 1, 2, 3, 4, 5. You add the squares 1, 4, 9, 16, 25.

1. Calculate the correlation of the two columns.
2. Subtract the mean from the first column *before* squaring. What are the two columns now, and what's their correlation?
3. Show that the model has the same freedom in both cases: any curve from the first version can also be written with the second one.
4. Why does the change matter for Ridge and Lasso, although it doesn't matter without rent?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **How much can noise explain?** Create prices from pure noise for 50 flats, and 5, 25 and 45 columns of pure noise.

1. Predict the training R² for the three cases, then simulate each of them 200 times.
2. Predict the squared error on 1,000 new flats, then measure it. In which case is the formula from Section 2.1 least exact?
3. Now shuffle the prices of a real, small dataset of your choice and fit it. What does the training R² tell you?
4. How could you use this trick to judge a table from somebody else's paper?

**✏️ Exercise 3.3** · *Milestone 3 · optional* — **Invented flats.** You can get Ridge without any special program. Add $p$ invented rows to your table, one for each column: in row $j$, column $j$ contains $\sqrt{\alpha}$, all others contain 0, and the price is 0. Then do an ordinary regression without an intercept.

1. Write down the squared errors of the invented rows for given coefficients. What's their sum?
2. So why is the result exactly the Ridge solution?
3. What do the invented flats "say" about every feature, in plain words?
4. For which number of real flats does their opinion no longer matter?

**💻 Exercise 3.4** · *Milestone 3 · optional* — **The curve that first grows.** Simulate 80 flats with two twins ($r = 0.95$). Only the area counts, with the coefficient 3. The noise has a spread of 2.

1. Predict the two coefficients for a very small and for a very large $\alpha$.
2. Draw both paths for $\alpha$ from 0.1 to 10,000. What does the coefficient of the rooms do?
3. Explain it with the sum direction and the difference direction.
4. Somebody says: "The rooms become more important at $\alpha = 10$." Correct this.

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Ping-pong between twins.** The area goes along with the price by 1.0, and the rooms by 0.95. Their correlation is 0.9, and $\lambda = 0.05$.

1. Do three rounds of coordinate descent by hand.
2. In the end, the values are 0.74 and 0.24. Check that neither of them wants to move any more.
3. Why does it take so long? What would happen with a correlation of 0.99, and what with 0?
4. What's the sum of both coefficients after each round? Why does it settle much faster than the single values?

**✏️ Exercise 4.4** · *Milestone 4 · optional* — **Too small on purpose.** In the simulation from Section 4.4, the true coefficients are 0.40, and Lasso gives 0.31.

1. An obvious idea: take the features that Lasso has chosen, and fit them again *without* rent. Which problem does this solve?
2. Lasso had also let in 18 useless columns. What happens to their coefficients in the second step?
3. In the simulation, the real coefficients came out at 0.39 then, but the total error of all coefficients rose from 0.44 to 0.58. Explain it.
4. Suggest a better combination. (You could choose the rent for each of the two steps separately.)
5. Somebody calculates p-values in the second step, with the usual formulas. Why are they too small?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **Who gets the weight?** Repeat the experiment from Section 5.1: 100 rows, two twins with $r = 0.98$, both with the true coefficient 1, and a noise with the spread 2.

1. Fit OLS, Ridge, Lasso and Elastic Net to 300 new datasets each, and draw all pairs of coefficients as points.
2. Predict for each method: along which line do the points lie?
3. What changes if only the first twin is really important (coefficients 2 and 0)? Can any of the methods find this out?
4. What does this say about the sentence "Elastic Net finds the right group"?

**✏️ Exercise 6.3** · *Milestone 6 · optional* — **Ten times as many flats.** With 200 flats, $\alpha = 50$ was the best choice for a Ridge regression. Now you have 2,000 flats of the same kind.

1. In Section 6.1, the best factor is $b^2 / (b^2 + s^2)$, and for one feature the standard error is $s^2 = \sigma^2 / \sum x^2$. Compare it with Ridge's factor $\sum x^2 / (\sum x^2 + \alpha)$. Which $\alpha$ is the best one?
2. Does this $\alpha$ change with ten times as many flats? Does its *effect* change?
3. For Lasso, scikit-learn uses the mean error instead of the sum. Does the best alpha change there?
4. What follows for somebody who tunes alpha on a tenth of the data to save time?

**💻 Exercise 6.4** · *Milestone 6 · optional* — **How sure is the winner?** Simulate one dataset with 100 rows, 40 columns (ten of them real), and a lot of noise. Choose the $\alpha$ for Ridge with five-fold cross-validation, 30 times, each time with other random folds.

1. How far apart are the smallest and the largest choice, as a factor?
2. Measure the true error of each choice with 20,000 new rows. How much worse is the worst choice?
3. Which $\alpha$ would really have been the best one? Did the cross-validation find it?
4. Suggest two ways to make the choice more stable, without new data.

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Zero isn't no.** In an invented city, flats near the park are more expensive, because the air is better there. The table contains "distance to the park" and "air quality". Lasso keeps the air quality and sets the distance to zero.

1. The mayor reads: "The park has no influence on the prices, so we can build on it." What's wrong?
2. Next year, the air quality is measured with a cheaper, noisier device. Which feature will Lasso choose now?
3. Which question does the Lasso answer, and which one did the mayor have?
4. Write the sentence that the agent should have put below the list.

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **What does a column cost?** Checking one column costs the agent 20 cents per flat. An error in the price costs money, too: on average 3 € per thousand € of error (MAE). Model A needs 120 columns and has an MAE of 15.0. Model B needs 23 columns and has 15.6. Model C needs 6 columns and has 19.

1. Calculate the total costs per flat for all three.
2. At which price per column would A be as cheap as B?
3. The interval for the difference in MAE between A and B is −0.1 to 1.3. Does this change your decision?
4. Name two costs of a column that aren't in the 20 cents.

**💻 Exercise 9.2** · *BCI bridge · optional* — **The spectrum of nothing.** Draw $n$ trials with 50 independent features, each with the variance 1. Calculate the eigenvalues of the covariance matrix.

1. Predict the smallest and the largest value for $n$ = 200, 100 and 60 with the formula in Section 9.1. Then simulate.
2. What happens for $n = 30$? How many values are zero, and how large is the largest one?
3. Somebody shows you the spectrum of a real dataset and says: "Two directions clearly stand out." With which picture would you compare it?
4. Use `ledoit_wolf` from scikit-learn on your data. Which $\gamma$ does it choose, and why is that the right answer here?

## Extra hard

**🔥 Exercise 3.5** · *Milestones 3, 4, 6 · extra hard* — **Rent is an opinion.** Before you see any data, you have an opinion: "The coefficients are probably small, around 0, with a spread of $\tau$", a bell curve. The prices scatter around the model with the spread $\sigma$, also a bell curve.

1. Write down the probability of the data for given coefficients, and multiply it by the probability of the coefficients. Take the negative logarithm. Show that the most probable coefficients are those of Ridge, with $\alpha = \sigma^2 / \tau^2$.
2. The noise is 20 thousand €, and you believe that most coefficients (for scaled columns) lie between −10 and +10 thousand €, so $\tau = 5$. Which $\alpha$ is that? And if you're sceptical, with $\tau = 1$?
3. What kind of opinion does $\alpha = 0$ stand for? And $\alpha \to \infty$?
4. Which opinion belongs to Lasso? Sketch the curve and compare it with the bell, in the middle and far outside.
5. Here's a strange thing: with Lasso's opinion, the probability that a coefficient is *exactly* zero is zero. Why do you get exact zeros anyway?
6. With more and more flats, the opinion matters less and less. Where do you see this in the formula?

<details>
<summary>Hint</summary>

The logarithm turns products into sums. For question 5, ask what "the most probable point" has to do with a kink at zero.

</details>

**🔥 Exercise 4.5** · *Milestones 4, 7 · extra hard* — **Lasso can't count further than n.** You have 45 trials and 576 features. Show that there's always a best Lasso solution with at most 45 coefficients different from zero.

1. Suppose a best solution $b$ uses more than 45 columns. Why is there a direction $v$, which only uses these columns, with $X v = 0$?
2. Move the solution a little: $b + t v$. What happens to the predictions?
3. As long as no coefficient changes its sign, how does the rent change with $t$? Why must this change be zero if $b$ was the best solution?
4. Now keep going. What happens at some point, and what have you won?
5. Why doesn't the same argument work for Ridge?
6. Suppose 60 features are really important. What can't you find with Lasso and 45 trials, and how would you notice it in a paper?

<details>
<summary>Hint</summary>

More vectors than dimensions are always linearly dependent. And a sum of absolute values is a straight line as long as all signs stay the same.

</details>

**🔥 Exercise 5.3** · *Milestones 1, 3, 5 · extra hard* — **Copies pay less tax.** A column is in the table $m$ times (exact copies). Together, the copies should get the weight $B$.

1. How does Ridge split the weight, and how much rent do the $m$ copies pay together? So which rent does the *group* effectively have?
2. Take a column with $\sum x^2 = 10$ and $\alpha = 10$. By which factor is its weight shrunk for 1, 2 and 10 copies?
3. Does the same trick work with Lasso?
4. In your project, you built area, area², area times rooms, area times distance, and so on. What does this mean for the information "area" compared with a feature that only appears once?
5. In an EEG, five electrodes lie over the left hand area, and only one good electrode over the right one. The true signal is equally strong on both sides. What does a Ridge decoder do?
6. Suggest two ways out and the price of each.

<details>
<summary>Hint</summary>

Splitting a weight into m equal parts makes each part m times smaller. Square them and add them up.

</details>

**🔥 Exercise 6.5** · *Milestones 3, 6 · extra hard* — **Is shrinking always a good idea?** An estimate $c$ is right on average, with the true value $b$ and the standard error $s$. You use $k c$ instead.

1. Show that the best factor is $k = b^2 / (b^2 + s^2)$, and that the smallest error is $b^2 s^2 / (b^2 + s^2)$.
2. Show that *every* $k$ between $(b^2 - s^2)/(b^2 + s^2)$ and 1 is better than not shrinking at all. Calculate this region for $b = 1$ and $s = 0.5$.
3. So a little shrinking always helps, whatever $b$ is! What's the catch?
4. Now you have $p$ coefficients with the same $s$ and one common factor $k$. Show that the best one is $\sum b^2 / (\sum b^2 + p s^2)$.
5. You don't know $\sum b^2$. But the sum of the squared *estimates* is $\sum b^2 + p s^2$ on average. Build a rule for $k$ that uses only the data. Calculate it for $p = 10$, $s = 1$ and $\sum c^2 = 40$.
6. The ten coefficients belong to ten completely different things: prices, temperatures, heart rates. Does the rule still lower the total error? And is that good news for the one coefficient with the true value 5?

<details>
<summary>Hint</summary>

For question 4, add up the p single errors first, then take the derivative. For question 6, look at the error of a single coefficient when k is fixed.

</details>

**🔥 Exercise 9.3** · *BCI bridge · extra hard* — **The hill that nobody expects.** 50 features, two classes. I trained a plain LDA (scikit-learn's default) and one with Ledoit–Wolf shrinkage with more and more trials. Accuracy on new trials in per cent:

| Trials | Plain | Shrinkage |
|---|---|---|
| 10 | 58 | 69 |
| 20 | 64 | 76 |
| 40 | 66 | 81 |
| 54 | **59** | 83 |
| 60 | 66 | 84 |
| 80 | 74 | 85 |
| 120 | 80 | 87 |
| 400 | 87 | 88 |

1. Describe what's strange in the first column of results.
2. What's special about a number of trials slightly above 50? What does the smallest eigenvalue of the covariance matrix look like there?
3. For fewer trials, some eigenvalues are exactly zero, and scikit-learn simply leaves these directions out. Why does that work better than keeping a direction with an almost-zero variance?
4. Why is there no hole in the other column?
5. A colleague has 40 trials and 66 %. They record 14 more and fall to 59 %. Their conclusion: "The person got tired." Name a calculation that decides between "tired" and "arithmetic", without a new recording.
6. At which number of trials would you expect the hole with 198 features? Would it be visible in your curve from the bridge?

<details>
<summary>Hint</summary>

Compare with the formula for the two ends of the spectrum: when does the lower end touch zero? Two class means have to be estimated as well, and each of them costs one trial.

</details>

**🔥 Exercise 9.4** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We compared Ridge and Lasso at the same alpha of 10. Lasso performed worse."
>
> **B.** "Lasso removed the electrode CP3. So the area below CP3 isn't involved in the movement."
>
> **C.** "The pipeline of scaler, squares and Lasso was tuned with five-fold cross-validation on the training data. The error was practically the same for alphas between 0.05 and 0.4, and we took the largest of them. On the test data, used once, the RMSE was 24, and for Ridge 25. The interval for the difference contains zero."
>
> **D.** "The training R² rose from 0.84 to 0.97 after we had added 200 columns. The new columns are valuable."
>
> **E.** "We tested 50 alphas on the test data. The best one was 3.2, with an R² of 0.86."
>
> **F.** "The Lasso coefficient of the area is 0.8. So one more standard deviation of area raises the price by exactly 80,000 €."
>
> **G.** "With 576 features and 45 trials, the covariance matrix had 200 eigenvalues of exactly zero. These are features that the brain doesn't use."
>
> **H.** "Ridge needs no scaling, because it doesn't throw any features out."

1. Which statement is fine, and why isn't it a weakness that it doesn't name a winner?
2. What's wrong with the others?
3. Statement G also contains a number that can't be right. Which one?
4. Repair statement B so that it could stand in a paper.

<details>
<summary>Hint</summary>

For G, count how many directions 45 trials can fill at most.

</details>
