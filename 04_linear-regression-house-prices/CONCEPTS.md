# 04 — Concepts: Linear Regression

Companion to [the brief](04_linear-regression-house-prices.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This is your first model, and it's worth going slowly: least squares, "holding everything else constant" and the difference between training and new data come back in every later project, including the BCI ones. Every formula comes with its question, its origin and a calculation you can check by hand. All examples come from invented flats, never from your dataset.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Line by hand | Which line is the best one? | residual, least squares, slope as a weighted average | 1 |
| 2 Simple regression | How good is it? | RMSE, MAE, R² and the baseline | 2 |
| 3 Train/test split | Why test on unseen houses? | swallowed noise, optimism | 3 |
| 4 Choosing features | Do two features say the same? | dummy columns, collinearity, VIF | 4 |
| 5 Multiple regression | What does a coefficient mean? | normal equations, "holding constant", omitted features | 5 |
| 6 Residuals | What did the model miss? | patterns, funnel and logarithm, Q-Q plot | 6 |
| 7 Inference | How sure is a coefficient? | standard error, t, interval | 7 |
| 8 Error analysis | Where does it fail, and why? | absolute and relative error, comparing with the rest | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (5 min)

1. ✏️ For which $b$ is $(10 - 2b)^2$ as small as possible? For which $b$ is $(10 - 2b)^2 + (6 - b)^2$ as small as possible?
2. ✏️ When are two vectors perpendicular? Give the condition with the dot product.
3. ✏️ A mean of $n$ independent values with variance $\sigma^2$ has which variance? If you don't know, read [Section 7.2 of project 02](../02_descriptive-statistics-world-happiness/CONCEPTS.md) first.

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The whole topic | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 3.1–3.3 |
| Least squares as a projection | Strang, *Introduction to Linear Algebra*, or his lecture 16 (MIT 18.06, free online) | "Projection matrices and least squares" |
| Training and test error | same book as in the first line | Ch. 2.2 and 5.1 |
| Reading weights in brain decoding | Haufe et al. 2014, *NeuroImage* 87 (free) | first half |

---

# Part B — Concepts

**The example.** You want to estimate the price of flats in an invented city. Six flats have been sold:

| Area $x$ (m²) | 30 | 50 | 60 | 80 | 90 | 110 |
|---|---|---|---|---|---|---|
| Price $y$ (thousand €) | 120 | 140 | 200 | 300 | 280 | 340 |

The mean area is 70 m², the mean price 230 thousand €. Your project does the same with houses from the city of Ames, only with more rows and more features.

---

## 1. The best line through six flats

*prepares **Milestone 1***

### 1.1 The model is a sentence

"Every flat costs a base price, plus a fixed amount for each square metre, plus something we don't know." As a formula:

$$y_i = b_0 + b_1 x_i + e_i$$

- $b_1$, the **slope**, is the price of one additional square metre. Its unit is thousand € per m².
- $b_0$, the **intercept**, is the base price. Be careful with its meaning: it's the price of a flat with 0 m², and nobody sells one. Usually it only makes sure that the line has the right height.
- $e_i$, the **residual**, is the part of the price the line doesn't get right: real price minus predicted price.

### 1.2 Which line is "the best"?

There are infinitely many lines. You need a price for being wrong. Least squares takes the sum of the squared residuals:

$$\text{SSE} = \sum_{i=1}^{n} (y_i - b_0 - b_1 x_i)^2$$

SSE stands for "sum of squared errors". Why square? If you simply add the residuals, +50 and −50 cancel, and a terrible line could get a total of 0. Squaring removes the sign. It also makes one error of 40 worse than four errors of 10 (1,600 compared with 400), so the line avoids large misses.

💡 There is a deeper reason. If the unknown part $e$ follows a bell curve, then the line with the smallest SSE is exactly the line that makes your data most probable. You'll use this idea ("maximum likelihood") in project 06.

### 1.3 How the two numbers are calculated

**First the height.** Take the derivative with respect to $b_0$ and set it to zero:

$$-2 \sum_{i=1}^{n} (y_i - b_0 - b_1 x_i) = 0$$

This says that the residuals add up to zero. Divide by $n$, and you get $\bar y = b_0 + b_1 \bar x$. In words: **the best line always goes through the mean point** (70 m², 230 thousand €). So as soon as you know the slope, you know the height.

**Then the slope.** Put the origin into the mean point. Write $\Delta x_i = x_i - \bar x$ and $\Delta y_i = y_i - \bar y$. Now only one number is unknown, and you minimise $\sum(\Delta y_i - b_1 \Delta x_i)^2$. The derivative with respect to $b_1$ is zero when

$$b_1 = \frac{\sum \Delta x_i \Delta y_i}{\sum \Delta x_i^2}$$

| Flat | $\Delta x$ | $\Delta y$ | $\Delta x \cdot \Delta y$ | $\Delta x^2$ | $\Delta y / \Delta x$ |
|---|---|---|---|---|---|
| 30 m² | −40 | −110 | 4,400 | 1,600 | 2.75 |
| 50 m² | −20 | −90 | 1,800 | 400 | 4.5 |
| 60 m² | −10 | −30 | 300 | 100 | 3.0 |
| 80 m² | 10 | 70 | 700 | 100 | 7.0 |
| 90 m² | 20 | 50 | 1,000 | 400 | 2.5 |
| 110 m² | 40 | 110 | 4,400 | 1,600 | 2.75 |
| Sum | 0 | 0 | 12,600 | 4,200 | |

So $b_1 = 12600/4200 = 3$ and $b_0 = 230 - 3 \cdot 70 = 20$. One more square metre costs 3,000 € more.

**What the formula really does.** Look at the last column. Every flat proposes its own slope: from the mean point straight to the flat. The regression slope is the average of these proposals, **weighted with $\Delta x^2$**. You can see it by writing $\Delta x \cdot \Delta y$ as $\Delta x^2 \cdot (\Delta y/\Delta x)$. The flat with 80 m² proposes a wild 7.0, but it lies close to the mean, so its weight is only 100 of 4,200. The two flats at the edges have a weight of 1,600 each. This makes sense: if you want to know how steep a road is, two points far apart tell you more than two neighbouring ones.

The influence of far points is called **leverage**. It's useful and dangerous at the same time: one strange flat at the edge can turn the whole line.

![Six flats with the best line. Vertical orange lines mark the errors, the largest ones are +40 and −30. A dashed line shows the mean price of 230.](img/line.svg)

💡 The slope is also $r \cdot s_y/s_x$: the correlation, translated back into the original units ([project 02, Section 6.1](../02_descriptive-statistics-world-happiness/CONCEPTS.md)).

**🔒 Milestone 1 — your own line by hand.** Take five or six houses of your training data, with small and large ones. First draw the points and guess the slope from the picture. Then fill in the table above for your houses. Later, compare your slope with the one the library finds for all houses. If they are far apart: why isn't that a contradiction?

**In BCI:** when a person blinks, the electrodes on the forehead pick up a large signal from the eyes. If you also record the eye signal, you can calculate the slope between the two and subtract "slope times eye signal" from the EEG. That's exactly this regression, and you'll do it in B02.

**✏️ Exercise 1.1** · *Milestone 1 · core* — Four used cars: after 1, 2, 4 and 5 years they cost 20, 18, 13 and 9 thousand €. Calculate the slope and the intercept with the table method. Say in words what both numbers mean. Then calculate the four residuals and check that they add up to 0.

**✏️ Exercise 1.2** · *Milestone 1 · quick* — A seventh flat is added: 200 m² for only 400 thousand €. Does the slope go up or down? Why would a flat with 75 m² and an equally bad price change the slope much less?

> ➡️ **Checkpoint: you now have everything for Milestone 1.**

---

## 2. How good is the line?

*prepares **Milestone 2***

**The question.** The six residuals are +10, −30, 0, +40, −10 and −10. How do you say in one number how good that is?

### 2.1 Errors in euros

The **MAE** (mean absolute error) forgets the signs and takes the average:

$$\text{MAE} = \frac{1}{n}\sum \lvert e_i \rvert$$

Here $100/6 = 16.7$ thousand €. That's how far off a prediction is on average. The **RMSE** (root of the mean squared error) squares first, as least squares does, and pulls the root at the end to get back to euros:

$$\text{RMSE} = \sqrt{\frac{1}{n}\sum e_i^2}$$

The squares add up to 2,800, so $\sqrt{2800/6} = 21.6$ thousand €.

The RMSE is never smaller than the MAE. If both are almost equal, all errors have a similar size. If the RMSE is much larger, there are a few very bad misses. So the *pair* tells you more than either number alone.

### 2.2 Compared with what?

Is 21.6 thousand € good? That depends on how difficult the task is. So you need the simplest possible competitor, a **baseline**: it ignores the area and always answers "230 thousand €", the mean. Its squared errors add up to 40,600, so its RMSE is 82.3. Now compare:

$$R^2 = 1 - \frac{\text{SSE of the line}}{\text{SSE of the baseline}}$$

Here that's $1 - 2800/40600 = 0.93$. Read it as: *the line removes 93 % of the squared error that the baseline makes*. 1 is perfect and 0 means "as good as always saying the mean". On new data, $R^2$ can be **negative**: then your model is worse than somebody who doesn't look at the flat at all. That isn't a bug, it's a message.

### 2.3 What R² doesn't tell you

$R^2$ depends on how different your flats are. Split the variance of the prices into two parts, the part that comes from the area and the noise around the line:

$$R^2 = \frac{b_1^2 s_x^2}{b_1^2 s_x^2 + \text{noise}}$$

For the six flats, the area has a standard deviation of 26.5 m². So the first part is $(3 \cdot 26.5)^2 = 6300$, the noise is $2800/6 = 467$, and $6300/6767 = 0.93$. If you only look at flats between 55 and 65 m², the noise stays the same, but the first part almost disappears, and so does $R^2$. The line didn't get worse. The task got harder. So never compare the $R^2$ of two different datasets, and always report the RMSE in euros as well.

**🔒 Milestone 2 — before you look at the result:** calculate the RMSE of the baseline on your test set. Then write down which RMSE you expect from the line. After the run: how large is the gap between RMSE and MAE, and which houses cause it?

**In BCI:** some decoders predict how fast a hand moves. Papers often report only the correlation $r$. But $r$ doesn't notice if all predictions are half as large as they should be. $R^2$ does. If you read such a paper, look for the measure first.

**✏️ Exercise 2.1** · *Milestone 2 · core* — Test the line $20 + 3x$ on three new flats: 40 m² for 150, 70 m² for 210 and 100 m² for 330 thousand €. Calculate the predictions, the MAE, the RMSE and $R^2$. (For the baseline, use the mean of these three prices.)

**✏️ Exercise 2.2** · *Milestone 2 · quick* — Somebody uses the same line only for flats whose area has a standard deviation of 3 m². The noise has a variance of 467. Which $R^2$ do they get?

> ➡️ **Checkpoint: you now have everything for Milestone 2.**

---

## 3. Why you need flats the line has never seen

*prepares **Milestone 3***

**The question.** The line was *chosen* so that the errors for these six flats are as small as possible. What do these errors tell you about a seventh flat?

### 3.1 The extreme case

Suppose you use six numbers for your six flats: area, floor, age, distance to the station and colour of the door, plus the intercept. Six equations with six unknowns almost always have a solution, so the error is exactly 0. That's not because the colour of the door is important. The model simply had enough screws to turn.

### 3.2 How large is the self-deception?

Imagine that every price is *truth + noise*, and the noise has the variance $\sigma^2$. The noise of your $n$ flats is an arrow in a space with $n$ dimensions. A model with $p$ coefficients can reach every point of a $p$-dimensional plane in this space, and least squares picks the point of the plane that is closest to the data.

So the noise arrow is split into two parts:

- The part **inside** the plane has $p$ dimensions. The model follows it, because it can't tell noise from truth. It *swallows* this noise.
- The part **perpendicular** to the plane has $n - p$ dimensions. The model can't reach it. This is what you see as training error.

Noise has no favourite direction, so every dimension contains $\sigma^2$ on average. That gives you the average squared error on the training flats:

$$\sigma^2 \Big(1 - \frac{p}{n}\Big)$$

For new flats of the same size, you pay twice: there is new noise, and the swallowed old noise makes your line slightly wrong.

$$\sigma^2 \Big(1 + \frac{p}{n}\Big)$$

In words: **every coefficient makes the training error look better and the real error worse, by the same amount.** The training error isn't only a bit too optimistic. It moves in the wrong direction.

| Flats $n$ | Coefficients $p$ | Training | New flats |
|---|---|---|---|
| 1,000 | 10 | $0.99 \sigma^2$ | $1.01 \sigma^2$ |
| 100 | 50 | $0.50 \sigma^2$ | $1.50 \sigma^2$ |
| 6 | 2 | $0.67 \sigma^2$ | $1.33 \sigma^2$ |

![Simulation with 60 training flats. The more useless features are added, the smaller the training error gets and the larger the error for new flats.](img/optimism.svg)

In the picture, only the first feature is useful. All others are random numbers. The blue line promises that the model gets better and better. Only the new flats tell the truth.

### 3.3 "Before any fitting" is meant literally

Everything that learns something from the data belongs to the model, not only the regression itself: the mean you use to fill gaps, the scaling, the choice of features, even the decision to remove outliers above some limit. If the test flats took part in any of these steps, they aren't new any more. So split first, then look.

And one test set is only one sample. With a small one, the RMSE itself wobbles, because a few expensive houses decide about it.

**🔒 Milestone 3 — your paragraph.** Write it for a homeowner who asks: "Why don't you use all houses to test? More is better!" Three questions help you: what did the model do with the houses it has seen? How large is $p/n$ in *your* two models, and which gap do you expect from the formulas above? Which steps of your notebook, apart from the fitting, could have seen the test houses?

**In BCI:** a recording often has 100 trials and hundreds of features (channels times frequencies times time points). So $p$ is larger than $n$. A decoder can then reach 100 % on its training trials with pure noise. That's why this section matters more in BCI than almost anywhere else.

**✏️ Exercise 3.1** · *Milestone 3 · core* — 50 flats, 25 coefficients, and the noise has $\sigma = 20$ thousand €. (a) Which RMSE do you expect on the training flats and on new ones? (b) A colleague adds 10 useless features and is happy that the training error got smaller. What happened to the real error? (c) How many flats would you need so that the two errors differ by less than about 5 %?

> ➡️ **Checkpoint: you now have everything for Milestone 3.**

---

## 4. Which features go in?

*prepares **Milestone 4***

### 4.1 Words in a formula: dummy columns

**The question.** The district is a word. How can you multiply it by a slope?

You turn it into yes/no columns: "Is it in the centre?", "Is it in the north?", "Is it in the south?" Every flat has exactly one 1 in them. But this creates a trap. In every row the three columns add up to 1, and 1 is also the column that belongs to the intercept. So you can take 20 thousand € out of the intercept and add them to all three districts. No prediction changes. There are infinitely many equally good solutions, and "the" coefficients don't exist. This is the **dummy trap**.

The way out: leave out one district. It becomes the **reference**, and its price sits in the intercept. Suppose the average prices are 300 (centre), 240 (north) and 210 (south):

| Reference | Intercept | Other coefficients |
|---|---|---|
| Centre | 300 | north −60, south −90 |
| South | 210 | centre +90, north +30 |

Both models predict the same prices. But the coefficients answer different questions: "compared with the centre" or "compared with the south". A dummy coefficient is always a **difference to the reference**, so you have to name the reference when you explain it.

### 4.2 Two features that say the same

Now eight flats with their area and their number of rooms:

| Area (m²) | 40 | 40 | 60 | 60 | 80 | 80 | 100 | 100 |
|---|---|---|---|---|---|---|---|---|
| Rooms | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| Price (thousand €) | 158 | 146 | 216 | 204 | 274 | 262 | 332 | 320 |

Large flats have more rooms ($r = 0.91$). So if large flats are more expensive, is it because of the area or because of the rooms? The model can only find out from flats in which the two *don't* go together. If there are few of them, the answer is shaky. This is called **multicollinearity**.

**How shaky?** Predict one feature from all the others with a regression, and call the result $R_j^2$. It says which share of the feature the others already know. Only the rest, $1 - R_j^2$, brings something new. The **variance inflation factor** is

$$\text{VIF}_j = \frac{1}{1 - R_j^2}$$

Read it as: *the variance of this coefficient is VIF times as large as it would be if the feature had nothing in common with the others*. For area and rooms, $R_j^2 = 0.91^2 = 0.83$, so the VIF is 6 and the standard error is $\sqrt 6 = 2.4$ times as large. Section 7 shows where the standard error comes from.

| $r$ between two features | VIF | Standard error times |
|---|---|---|
| 0.5 | 1.3 | 1.2 |
| 0.8 | 2.8 | 1.7 |
| 0.9 | 5.3 | 2.3 |
| 0.95 | 10.3 | 3.2 |
| 0.99 | 50 | 7.1 |

People often use 5 or 10 as a limit. That's a habit, not a law.

**What it breaks and what it doesn't.** In a simulation, I gave two datasets the same truth: 3 thousand € per m², rooms worth nothing. Area and rooms were almost copies of each other ($r = 0.98$). The results:

| Dataset | Per m² | Per room | Prediction for 70 m², 3 rooms |
|---|---|---|---|
| 1 | 3.7 | −8 | 228 |
| 2 | 1.6 | +33 | 230 |

The coefficients are useless, but the predictions agree. So ask what you need the model for. If you only want to predict, collinearity hardly matters. If you want to *explain* coefficients (Milestone 5), it's a serious problem. Then leave out one of the twins or combine them, for example into "m² per room".

💡 A correlation matrix finds pairs only. Three features can be harmless in pairs and still determine each other: living area = ground floor + upper floor. The VIF finds that.

**🔒 Milestone 4 — choose and justify.** Write your 5–10 features down *before* you calculate anything, with one sentence each: why should this influence the price? Which pairs do you expect to be twins? Then calculate the VIF and compare. What do you do with the twins, and why does that fit your goal?

**In BCI:** neighbouring electrodes are twins, with correlations of 0.9 and more. So the weight of a single electrode in a decoder says very little. A channel with a large weight may contain no brain signal at all; it may only help to subtract noise from its neighbour. Haufe et al. (reading list) show how to read such weights.

**✏️ Exercise 4.1** · *Milestone 4 · core* — "Distance to the centre" and "commuting time" have $r = 0.95$. (a) Calculate the VIF. (b) How many times larger is the standard error? (c) A standard error falls with $1/\sqrt n$. How many times more flats would you need to make up for the collinearity?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — In the district example, somebody writes: "The north has the coefficient −60, so living in the north makes flats cheaper than average." Two things are wrong. Which ones?

> ➡️ **Checkpoint: you now have everything for Milestone 4.**

---

## 5. What does a coefficient say?

*prepares **Milestone 5***

### 5.1 Several features at once

With several features, the price is a sum:

$$\hat y = b_0 + b_1 \cdot \text{area} + b_2 \cdot \text{rooms} + \dots$$

You could again take derivatives, but there is a more beautiful way. Write all prices as one vector $y$ and all features as the columns of a table $X$ (the first column contains only ones, for the intercept). The predictions $Xb$ are mixtures of these columns. They form the plane from Section 3. The closest point to $y$ in a plane is the foot of the **perpendicular**. So the residual must be perpendicular to every column of $X$:

$$X^T (y - Xb) = 0$$

Each row of this equation is one dot product: "feature times residual, added up over all flats, is zero". In words: **the residuals contain nothing that any of the features could still explain.** Otherwise, the model could improve by using it. You can check it with the six flats: $\sum e_i = 0$ and $30 \cdot 10 - 50 \cdot 30 + 0 + 80 \cdot 40 - 90 \cdot 10 - 110 \cdot 10 = 0$.

Solve for $b$, and you have the famous formula:

$$b = (X^T X)^{-1} X^T y$$

These are the **normal equations** ("normal" is an old word for perpendicular). With one feature, they turn into the slope formula from Section 1. If two columns are the same, $X^TX$ has no inverse. That's the dummy trap again, now in the language of matrices.

### 5.2 "Holding everything else constant"

For the eight flats from Section 4.2, the model finds

$$\text{price} = 30 + 3.5 \cdot \text{area} - 12 \cdot \text{rooms}$$

A room makes a flat 12 thousand € *cheaper*? But in the table, flats with more rooms are clearly more expensive. If you use the rooms alone, the slope is +46. Both numbers are right. They answer different questions.

![Price against the number of rooms. All flats together show a rising line. But two flats with the same area are connected by a falling line each time.](img/rooms.svg)

- **+46:** "Compare any flat with another one that has one more room." The second one is also 17 m² larger on average, and that brings much more than the room costs.
- **−12:** "Compare two flats *of the same size*, one of them with one more room." The rooms are smaller, and buyers don't like that.

That's Simpson's paradox from [project 01, Section 5](../01_titanic-exploratory-data-analysis/CONCEPTS.md). A multiple regression compares *inside* the groups with equal area, automatically.

**How does it do that if no two flats are equal?** It uses only the part of a feature that the others can't explain. Predict the rooms from the area. The rest is "more rooms than usual for this size", here always +0.5 or −0.5. Now do a simple regression of the price on this rest. Its slope is exactly −12. That's what "holding the area constant" means in practice: the coefficient of a feature is the simple slope of its *own, new part*.

### 5.3 A coefficient has a unit

3.5 thousand € per m² is 0.035 thousand € per dm². Nothing has changed, but the number is a hundred times smaller. So a large coefficient isn't an important feature. To compare features, ask what a *typical step* does: multiply the coefficient by the standard deviation of the feature. For the area: $3.5 \cdot 22.4 = 78$ thousand €. For the rooms: $-12 \cdot 1.2 = -15$ thousand €.

### 5.4 What happens if a feature is missing

Suppose you know only the area and not the rooms. The true model is $30 + 3.5 \cdot \text{area} - 12 \cdot \text{rooms}$. In your data, a flat gets 0.05 more rooms per m² on average. So one m² more brings 3.5 directly, and it silently brings along 0.05 rooms at −12 each:

$$3.5 + (-12) \cdot 0.05 = 2.9$$

The simple regression on the area gives exactly 2.9. In general:

$$\text{slope you see} = \beta_1 + \beta_2 \cdot \delta$$

$\beta_1$ is the true effect of your feature, $\beta_2$ the effect of the missing one, and $\delta$ says how much of the missing feature comes along with one step of yours. The error disappears only if the missing feature has no effect ($\beta_2 = 0$) or no connection with yours ($\delta = 0$). This is called **omitted-variable bias**. You never have *all* features, so you never know whether a coefficient is the true effect.

That's the reason for the last line in the evaluation checklist: "the model predicts X" is a statement about flats in the table. "X causes Y" would be a statement about what happens if you *change* a flat. If somebody builds a wall into the living room, will the price fall by 12 thousand €? This model can't know.

**🔒 Milestone 5 — one sentence per coefficient.** Use this pattern: "Between two houses that are equal in all other features of the model, the one with … costs … on average." Check each sign: does it surprise you? If yes, which twin (Section 4) could be behind it? Then the homeowner summary: which sentences are advice, and which ones only describe?

**In BCI:** a decoder for a robot arm adds up "weight times firing rate" over all neurons. If a neuron has a negative weight, that doesn't mean it stops the arm. It means: *given what the other neurons already say*, its activity points in the other direction.

**✏️ Exercise 5.1** · *Milestone 5 · core* — The truth in a city: 2.5 thousand € per m², and a renovated flat costs 40 thousand € more. Large flats are renovated less often: the share of renovated flats falls by 0.005 per m². (a) Which slope do you get if you only use the area? (b) In which case would the slope be correct although the feature is missing?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — A model predicts the *logarithm* of the price, and the area has the coefficient 0.008 per m². By how many percent is a flat more expensive if it has 10 m² more? (Section 6.2 explains why one does this.)

> ➡️ **Checkpoint: you now have everything for Milestone 5.**

---

## 6. Reading the residuals

*prepares **Milestone 6***

**The question.** The model has said everything it can say. What is left are the residuals. Is there still a pattern in them?

If the model is right, residuals look like pure noise: no shape, the same spread everywhere. Every pattern is information that the model missed.

![Three residual plots. Fine: a cloud without shape. Curve: positive, negative, positive again. Funnel: the spread grows with the predicted price.](img/patterns.svg)

| Pattern | What it means | What to do |
|---|---|---|
| Curve | the connection isn't a straight line | add a squared feature or a logarithm |
| Funnel | the errors grow with the price | logarithm of the price, robust standard errors |
| Single far points | special flats | look at them (Section 8) |

### 6.1 Why against the predicted price?

You could also plot the residuals against the *real* price. Don't: there you always see a rising line, even if the model is perfect. The reason is that the real price contains the residual: $y = \hat y + e$. A flat with a large positive $e$ automatically has a high $y$. The predicted price and the residual, on the other hand, are perpendicular (Section 5.1), so their correlation is exactly 0. Every shape you see there is real.

### 6.2 The funnel and the logarithm

Buyers and sellers think in percent. A price is maybe 10 % too high or too low. For a flat of 100 thousand € that's 10 thousand, for one of a million it's 100 thousand. So the errors grow with the price, and you get a funnel.

The logarithm turns factors into sums. "10 % more" is always the same step:

$$\ln(1.1 \cdot y) = \ln y + 0.095$$

No matter how expensive the flat is, 10 % is a step of about 0.1. So if you predict $\ln y$ instead of $y$, the funnel disappears. The coefficients now speak in percent: if one m² adds 0.012 to $\ln y$, it multiplies the price by $e^{0.012} = 1.012$, so +1.2 %.

One warning: if you turn the prediction back with $e^{(\dots)}$, you get the *median* price for such flats, not the mean. For skewed prices, that's a bit lower.

### 6.3 The Q-Q plot, built by hand

**The question.** Do the residuals follow a bell curve? A histogram with few values can't show that. A Q-Q plot can, because it compares position by position.

Sort the six residuals. Then ask: if six values came from a perfect bell curve, where would the smallest one typically lie, where the second smallest, and so on?

| Residual, sorted | −30 | −10 | −10 | 0 | 10 | 40 |
|---|---|---|---|---|---|---|
| Expected $z$ | −1.38 | −0.67 | −0.21 | 0.21 | 0.67 | 1.38 |

Plot the first row against the second one. If the points lie on a line, the shape is a bell curve (its slope is the standard deviation). If the right end bends upwards, the largest errors are larger than a bell curve allows.

**Which assumption protects what?** That's important, because people often throw away good models for the wrong reason:

| If this fails | then this suffers |
|---|---|
| straight-line shape | predictions and coefficients |
| equal spread | standard errors, p-values, intervals |
| bell curve | p-values in small samples, intervals for single flats |

The predictions themselves don't need a bell curve.

**🔒 Milestone 6 — three plots, three verdicts.** For each plot: what do you see, which row of the two tables above does it belong to, and which of your results do you trust less because of it? "The plot shows the residuals" isn't a verdict.

**In BCI:** EEG residuals have another disease: neighbouring time points are similar. Then the residuals look fine in a cloud plot, but standard errors are far too small, because 1,000 samples aren't 1,000 independent values ([project 02, Section 7.3](../02_descriptive-statistics-world-happiness/CONCEPTS.md)). So plot residuals against time as well.

**✏️ Exercise 6.1** · *Milestone 6 · core* — Three descriptions: (a) The residuals are positive for cheap and for expensive flats, and negative in the middle. (b) For cheap flats they lie within ±10, for expensive ones within ±80. (c) In the Q-Q plot, the middle follows the line, and the right end bends far upwards. For each one: name the problem, say which results suffer, and suggest a remedy.

> ➡️ **Checkpoint: you now have everything for Milestone 6.**

---

## 7. How sure is a coefficient?

*prepares **Milestone 7***

**The question.** Your slope is 3.0. With six other flats from the same city, you'd get another number, maybe 2.6 or 3.5. How much does it wobble?

### 7.1 The standard error of the slope

Remember the slope formula: $b_1 = \sum \Delta x_i y_i / \sum \Delta x_i^2$. (You can write $y_i$ instead of $\Delta y_i$, because the $\Delta x_i$ add up to zero.) So $b_1$ is a **weighted sum of the prices**, and the weights are fixed numbers. Each price carries noise with the variance $\sigma^2$. If you multiply a noisy number by a weight, its variance gets multiplied by the squared weight. Adding everything up:

$$\text{Var}(b_1) = \frac{\sigma^2}{\sum \Delta x_i^2}$$

This small formula tells you the three ways to know a slope better: **less noise, more flats, or a wider range of areas.** Six flats between 65 and 75 m² are almost useless, no matter how carefully you measure.

You don't know $\sigma^2$, but you can estimate it from the residuals. In Section 3 you saw that the training errors add up to only $(n-p)\sigma^2$. So divide by $n - p$, here $6 - 2 = 4$:

$$s^2 = \frac{2800}{4} = 700$$

Then $\text{SE} = \sqrt{700/4200} = 0.41$ thousand € per m². (The $n-1$ of the ordinary standard deviation is the same idea with $p = 1$.)

### 7.2 t, p and the interval

The slope is 3.0, and its typical wobble is 0.41. Could the true slope just as well be zero? Compare the two numbers by dividing them:

$$t = \frac{b_1}{\text{SE}} = \frac{3.0}{0.41} = 7.3$$

Read it as: the slope is 7.3 times as large as its typical wobble. The p-value answers: *if the area had no influence at all (given the other features), how often would chance alone produce such a large value?* Here in 0.2 % of cases.

The **95 % interval** is more useful: $3.0 \pm 2.78 \cdot 0.41$, so from 1.9 to 4.1 thousand € per m². (The factor 2.78 belongs to 4 degrees of freedom. With more than 30 flats it's about 2.)

### 7.3 "Not significant" isn't "no effect"

A garage has the coefficient 12 with an interval from −8 to +32. The interval contains 0, so $p$ is larger than 0.05. Does that mean garages are worth nothing? No. It means the data fits a loss of 8 thousand € as well as a gain of 32 thousand €. You *don't know*. Only a narrow interval around 0, such as −1 to +2, would say "practically no effect".

There are three typical reasons for a large p-value, and only the first one is a reason to drop the feature:

1. The feature really has almost no influence.
2. There are too few flats with this feature.
3. It has a **twin**. If area and rooms are both in the model, both can look insignificant, although together they explain almost everything. If you delete both, the model collapses. So never drop several features at once.

The reverse is also true: with 100,000 flats, a coefficient of 5 € per m² gets a tiny p-value and is still irrelevant.

### 7.4 When the standard error lies

The formula assumes the same noise everywhere. In a funnel (Section 6), expensive flats have much more noise, and since large flats often lie at the edge, they have the most weight as well. Then the SE is too small. Robust standard errors (in `statsmodels`: `cov_type="HC3"`) let each flat bring its own noise instead of one common $\sigma^2$.

And there is a mistake in the order: if you select the features with the smallest p-values and then report these p-values, you've rewarded luck. It's the "biggest gainer" from [project 02, Section 5.2](../02_descriptive-statistics-world-happiness/CONCEPTS.md).

**🔒 Milestone 7 — a table with verdicts.** For each coefficient: value, interval, VIF. For every feature that isn't significant: which of the three reasons is the most plausible? What does the interval allow? Then decide about dropping it, and check what happens to the RMSE.

**In BCI:** a map of the brain with coloured spots often comes from this very $t$, calculated separately for each place or each time point. With 10,000 places, 500 of them are "significant" by chance alone. That's why such analyses need a correction.

**✏️ Exercise 7.1** · *Milestone 7 · core* — Take the four cars from Exercise 1.1 (slope −2.7, squared residuals together 1.10, $\sum \Delta x^2 = 10$). Calculate $s^2$, the standard error, $t$ and the 95 % interval. (With 2 degrees of freedom the factor is 4.30.) Say the interval in words.

**✏️ Exercise 7.2** · *Milestone 7 · quick* — You may buy the data of 20 more flats. You can choose: twenty flats around 70 m², or ten very small and ten very large ones. Which choice makes the slope more certain, and what can you no longer check then?

> ➡️ **Checkpoint: you now have everything for Milestone 7.**

---

## 8. Where does the model fail?

*prepares **Milestone 8***

**The question.** You have the ten worst predictions. What can you learn from them?

**Worst in what sense?** An error of 80 thousand € is a disaster for a small flat and nothing special for a villa. The ten largest *absolute* errors are almost always the most expensive houses. The ten largest *relative* errors (error divided by price) are often very cheap ones. Make both lists. They tell different stories.

**Compare with everybody.** Four of your ten worst houses have a pool. Is that striking? Only if you know how many houses have a pool in general:

| Property | Among the ten worst | Among all | Expected in ten |
|---|---|---|---|
| Pool | 4 | 1 % | 0.1 |
| Sold in summer | 6 | 55 % | 5.5 |

The pool is a lead, the summer isn't. Without the third column, both would have sounded like a discovery.

**Four typical reasons for a large error:**

1. **Outside the known range.** The model has never seen a house of this size, so it simply extends its line.
2. **A missing feature.** The house has a lake view, but the table doesn't know that. Look at the sign: are the houses too expensive or too cheap for the model?
3. **A special sale,** for example between relatives. The price is real, but it doesn't follow the market.
4. **An error in the data** (project 03).

**A hypothesis isn't a proof.** You've picked the ten most extreme of all errors. A part of them is simply bad luck. A hypothesis becomes convincing if it predicts something you haven't looked at yet: "if the pool is the reason, then the other houses with a pool should also be underestimated". You can check that in the *training* data.

**🔒 Milestone 8 — ten houses, three hypotheses.** Make the comparison table for your ten worst houses. Write one hypothesis for each lead, say what else would have to be true, and check it. Which one would you repair with a new feature, and which one can't be repaired with this table?

**In BCI:** nobody learns much from "72 % accuracy". The interesting question is which trials fail. Are they late in the session (tiredness)? Right after a blink? All from one person? It's the same table with the same third column.

**✏️ Exercise 8.1** · *Milestone 8 · quick* — Of your ten worst flats, seven are on the ground floor. In the whole table it's 60 %. A colleague wants to build a new feature because of that. What do you answer? What would you say if it were 10 % in the whole table?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C.

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why does the best line always go through the mean point? (§1)
2. Which flats have the most influence on the slope, and why is that reasonable? (§1)
3. What does a negative $R^2$ on the test set tell you? (§2)
4. Why does every additional coefficient make the training error smaller, even a useless one? (§3)
5. What does collinearity destroy, and what does it leave intact? (§4)
6. The coefficient of "rooms" is negative, but flats with more rooms are more expensive. Explain it to a homeowner. (§5)
7. What does it mean that the residual is perpendicular to all features? (§5)
8. Why do you plot residuals against the predicted and not against the real price? (§6)
9. Name three ways to make a slope more certain. (§7)
10. What is the difference between "not significant" and "no effect"? (§7)
