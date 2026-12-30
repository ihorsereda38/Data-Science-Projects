# 07 — Concepts: Feature Engineering

Companion to [the brief](07_feature-engineering-loan-approval.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This project has two halves that people often mix up. One is *building* features. The other is *measuring honestly* whether a feature helped. The second one is harder and more important for you, because in research every "+2 %" must survive the question "is that more than chance?" So Sections 1 and 7 are the heart of this document. All examples come from an invented bank, never from your dataset.

You need project 06 for this: the log-odds, the log-loss and the AUC ([Sections 3 and 4 there](../06_logistic-regression-customer-churn/CONCEPTS.md)).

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
| 1 Raw baseline | Is +0.01 real or luck? | what a linear model can't build, repeated CV, same splits | 1 |
| 2 Missing values | Does the gap itself say something? | indicator column | 2 |
| 3 Numbers | On which scale is the truth a straight line? | logarithm, ratio, boxes | 3 |
| 4 Categories | How do words become numbers? | one-hot, ordinal, target encoding and its leak | 4 |
| 5 Interactions | Does it depend on somebody else? | product column, two slopes | 5 |
| 6 Selection | Which features may stay? | L1, RFE, twins | 6 |
| 7 Ablation | Which step really helped? | order of steps, honest error bars | 7 |
| 8 Final set | What do I expect on the test set? | rule for choosing, one single test | 8 |
| BCI bridge | What are features of a brain signal? | band power, relative power, Hjorth, asymmetry | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |
| 9 | §9 | 9.1 | – | **BCI bridge** |

## A2. Prerequisite check (3 min)

1. ✏️ What is $\ln(a/b)$, written with $\ln a$ and $\ln b$?
2. ✏️ Two random numbers have variances of 4 each and a covariance of 3. What is the variance of their difference?
3. ✏️ In project 06, what does an AUC of 0.75 say about a pair of people?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The whole topic | Kuhn & Johnson, *Feature Engineering and Selection* (free: feat.engineering) | Ch. 5 to 8 |
| L1 and L2 | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 6.2 |
| Target encoding without a leak | scikit-learn user guide, "Target Encoder" | whole section |
| Honest error bars for CV | Nadeau & Bengio 2003, *Machine Learning* 52 | the "corrected resampled t-test" |

---

# Part B — Concepts

**The example.** Six applications at an invented bank:

| Name | Income (€/month) | Loan (€) | Job | Years | Approved |
|---|---|---|---|---|---|
| Ana | 2,000 | 8,000 | employee | 1 | yes |
| Bo | 2,500 | 30,000 | self-emp. | 2 | no |
| Cleo | 3,000 | 15,000 | self-emp. | 9 | yes |
| Dan | 4,000 | 52,000 | employee | 6 | no |
| Eli | *(empty)* | 10,000 | self-emp. | 4 | no |
| Fay | 20,000 | 90,000 | employee | 12 | yes |

Look at the table for a minute before you read on. Which rule does the bank seem to follow?

---

## 1. Is a small improvement real?

*prepares **Milestone 1***

### 1.1 What the model can't do alone

Neither the income nor the loan explains the decisions. Ana has the smallest income and gets the loan. Fay wants the largest loan and gets it. But divide the two: Ana wants 4 monthly incomes, Cleo 5, Fay 4.5. Bo wants 12, and Dan 13. *That* column sorts the table at once.

Logistic regression can only do one thing: multiply each column by a number and add everything up. It can't divide columns, it can't see jumps, and it can't say "only if". So feature engineering means: **give the model columns in which the truth is a straight line on the log-odds scale.** The intelligence moves from the model into the columns. That's the idea of the whole project, and it's why the model stays fixed.

### 1.2 One AUC is only one throw

**The question.** You add a column, and the AUC rises from 0.744 to 0.758. Good column, or luck?

With 600 rows and five parts, each part has only 120 rows for testing. If you drew 120 other applicants, you'd get a different AUC. For an AUC of 0.75, it would typically move by about **0.05**. That's more than three times the improvement you want to see! So a single comparison is worthless.

Two ideas help.

**First: repeat.** Do the cross-validation ten times, each time with a new random division. This averages out the luck of *how the rows were divided*. (Stratified means that every part contains the same share of approved applications. Otherwise this share would add its own noise.)

**Second, and more important: use exactly the same splits for both models.** Here are five parts, tested without and with the new column:

| Part | Without | With | Difference |
|---|---|---|---|
| 1 | 0.71 | 0.72 | +0.01 |
| 2 | 0.78 | 0.80 | +0.02 |
| 3 | 0.74 | 0.75 | +0.01 |
| 4 | 0.69 | 0.71 | +0.02 |
| 5 | 0.80 | 0.81 | +0.01 |
| Mean | 0.744 | 0.758 | +0.014 |
| SD | 0.046 | 0.045 | 0.005 |

![Five pairs of dots, one per part. The level differs a lot from part to part, but in each pair the version with the new column is higher.](img/paired.svg)

If you only look at the first two columns, an improvement of 0.014 disappears in a noise of 0.046. But the noise is *shared*. Part 4 is hard for both models, part 5 is easy for both. In the difference, this common part cancels, and what remains is steady: +0.01 or +0.02 every time.

The formula behind it says the same:

$$\text{Var}(B - A) = V_A + V_B - 2 C$$

$V_A$ and $V_B$ are the variances of the two columns, and $C$ is their covariance. If both models are good and bad on the same parts, the covariance is almost as large as the variances, and nearly everything cancels. With different splits for each model, the covariance is 0, and you add the noise of both instead. That's the reason why the brief insists on fixed splits. It isn't tidiness, it's the measuring instrument.

💡 You know this trick from medicine: measure the same patients before and after the treatment, not two different groups.

**🔒 Milestone 1 — build the measuring instrument first.** Lock the test set away. Create the splits *once* and store them. Then write a function that takes a set of columns and returns **one AUC per split**, not only the mean. Why do you need the single values later? And what is your floor: which AUC would a model without any information have?

**In BCI:** people differ enormously. One person reaches 95 %, another one 60 %. So nobody compares "group A with method 1" and "group B with method 2". You test both methods on *every* person and look at the differences.

**✏️ Exercise 1.1** · *Milestone 1 · core* — Two feature sets on the same four splits. A: 0.70, 0.80, 0.60, 0.74. B: 0.73, 0.82, 0.64, 0.77. (a) Mean and range (largest minus smallest value) of A, of B, and of the differences. (b) Which sentence is justified: "B is better on these splits" or "A and B overlap, so there's no difference"? (c) A colleague used other splits for B than for A, and shows you only the two means. What can you say?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. When the gap speaks

*prepares **Milestone 2***

**The question.** Eli left the income empty. You could fill in the median and forget about it. What do you lose?

### 2.1 Why is it empty?

Maybe Eli forgot it. Then the gap means nothing. Maybe Eli didn't want to write it down. Then the gap *is* information. You know this distinction from [project 01, Section 3](../01_titanic-exploratory-data-analysis/CONCEPTS.md). Suppose the bank looks at 300 old applications:

| Income | Applications | Approved |
|---|---|---|
| filled in | 270 | 72 % |
| empty | 30 | 40 % |

The two groups differ. Filling in the median would hide that: it claims that Eli is an average person.

### 2.2 The indicator column

Keep both: fill the gap with some value $c$ and add a column "was missing" with 1 or 0. The score is

$$z = b_0 + b_1 \cdot \text{income} + b_2 \cdot \text{missing}$$

What does the model do with that? For everybody with a known income, the last part is 0 and nothing changes. For everybody with a gap, the income is always the same number $c$, so their score is $b_0 + b_1 c + b_2$. The model can choose $b_2$ freely, so it can give this group **its own level**, whatever fits best.

A nice consequence: it doesn't matter which $c$ you fill in. If you take a value that is 1,000 € higher, the model simply lowers $b_2$ by $1000 \cdot b_1$, and all predictions stay the same. The indicator makes your filling strategy unimportant. (Exactly true without a penalty for large coefficients, almost true with a small one.)

### 2.3 When it doesn't help

- **Few gaps.** With 30 empty fields, 40 % is uncertain by about ±18 points ([project 01, Section 4.2](../01_titanic-exploratory-data-analysis/CONCEPTS.md)). With 5 fields, the column only adds noise.
- **Random gaps.** Then both groups have the same rate, and $b_2$ is close to 0.
- **The form changes.** If the field becomes mandatory next year, the feature disappears. It described the form, not the applicant.

**🔒 Milestone 2 — one table per column with gaps.** For each one: number of gaps, approval rate with and without a gap, and a guess why somebody leaves it empty. For which columns do you expect a gain? Write that down first, then add the indicators and compare the AUC on the same splits.

**In BCI:** an electrode with bad contact gives no usable signal for some trials. "Channel was replaced" can be a feature. But think about it: does it tell you something about the *brain*, or only that somebody moved their head?

**✏️ Exercise 2.1** · *Milestone 2 · core* — A model has $z = -1 + 0.5 \cdot \text{income} + b_2 \cdot \text{missing}$, with the income in thousand €. Gaps are filled with the median 3. (a) People with a gap are approved in 50 % of cases, so their score should be 0. Which $b_2$ does the model choose? (b) A colleague fills in 0 instead of 3. Which $b_2$ now? (c) What does the prediction for Eli look like in both cases? (d) What would a model *without* the indicator claim about Eli?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. Numbers on a better scale

*prepares **Milestone 3***

### 3.1 The logarithm: equal factors become equal steps

**The question.** Is one more thousand € per month always worth the same?

For Ana (2,000 €), 1,000 € more changes everything. For Fay (20,000 €), it hardly matters. But a linear model gives both exactly the same bonus, $b_1$ times 1,000. On the log scale, it isn't the *difference* that counts but the *factor*:

$$\ln(2x) = \ln x + 0.69$$

No matter where you start, doubling the income is always the same step of 0.69. For many things that have to do with money, that's closer to reality.

There's a second benefit. Take six incomes in thousand €: 1.5, 2, 2.5, 3, 4 and 80. After normal scaling (subtract the mean, divide by the standard deviation):

| Income | 1.5 | 2 | 2.5 | 3 | 4 | 80 |
|---|---|---|---|---|---|---|
| Scaled | −0.49 | −0.47 | −0.45 | −0.43 | −0.40 | 2.24 |
| Log, scaled | −0.81 | −0.59 | −0.42 | −0.29 | −0.07 | 2.18 |

In the first row, five very different people have become almost the same number, because a single one stretches the scale. In the second row, they are apart again. So the logarithm gives the ordinary people their differences back.

![Two histograms of the same simulated incomes. As it is, there is a long tail to the right. After taking the logarithm, the shape is almost symmetric.](img/log.svg)

**Two warnings.** The logarithm of 0 doesn't exist. If there are zeros (no second income), people use $\ln(1 + x)$. But then the unit matters: with € the "+1" is nothing, with thousand € it's a lot. And a logarithm is no miracle cure for every skewed column. It helps if *factors* are what matters.

### 3.2 Ratios: what two columns say together

"30,000 € loan" means nothing without the income. The ratio asks the right question: *how many monthly incomes is that?*

Could the model find this out by itself? Partly. It can draw the border "loan = 8 · income" with two coefficients. But then it treats 10,000 € above the border the same for everybody. For Bo, that's four monthly incomes. For Fay, it's half a month. With the ratio, both are measured in the unit that matters.

**Now an important trap.** Suppose you've already taken the logarithm of both columns. Then

$$\ln \frac{\text{loan}}{\text{income}} = \ln(\text{loan}) - \ln(\text{income})$$

The log-ratio is just "column 1 minus column 2". A linear model could *always* build that: it chooses $b$ for the first and $-b$ for the second column. So adding the log-ratio to a model that already has both logarithms brings **no new information at all**. It only creates perfect twins ([project 04, Section 4.2](../04_linear-regression-house-prices/CONCEPTS.md)). Before you add a feature, ask: *could the model already build it from what it has?* Sums and differences: yes. Products, ratios, squares and logarithms: no.

One more danger: if the number at the bottom can be almost 0, the ratio explodes. Look at the largest values after dividing.

### 3.3 Boxes

If you cut a number into boxes ("up to 2 years", "2 to 5", "more"), the model gets one coefficient per box. It can then follow any shape: a jump, a hill, a valley.

| | One column | Boxes |
|---|---|---|
| Shape | only a straight line | any staircase |
| Coefficients | 1 | one per box, minus one |
| Inside a box | differences count | everybody is equal |
| At the border | smooth | sudden jump |

Boxes cost rows: each coefficient must be learned from its own box. They're worth it if the number is a category in disguise. A loan term that only takes the values 12, 24, 36 and 60 is such a case.

**🔒 Milestone 3 — predict, then change one thing at a time.** For each transformation, write one sentence before you run it: why should the truth be straighter on this scale? For the ratio: is it new information, given the columns you already have? Then log the AUC per split. If you change two things at once, you'll never know which one it was.

**In BCI:** the power of a brain signal is always positive and has a long tail, just like income. That's why papers almost always use the logarithm of the power.

**✏️ Exercise 3.1** · *Milestone 3 · core* — A model uses $\log_2$ of the income, with the coefficient 0.6. (a) How does the score change if somebody earns twice as much? And eight times as much? (b) By which factor do the odds change each time? (c) Another model uses the income itself in thousand €, with the coefficient 0.1. Compare what both models say about a raise from 2 to 4 and from 20 to 22 thousand €.

**✏️ Exercise 3.2** · *Milestone 3 · quick* — Your model already contains `income`, `income_partner` and `loan`. Which of these new columns can it *not* build by itself? (a) income + income_partner, (b) loan / (income + income_partner), (c) loan − 3 · income, (d) income², (e) ln(loan)

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3, 3.4 and 🔥 3.5 (Part D).

---

## 4. Words become numbers

*prepares **Milestone 4***

### 4.1 Three translations

**The question.** "Purpose of the loan: car, holiday, house". How does this get into a formula?

| Encoding | What the column contains | What it claims |
|---|---|---|
| One-hot | one 0/1 column per value | nothing: every value has its own coefficient |
| Ordinal | 1, 2, 3 | there's an order, and the steps are equally large |
| Target | approval rate of this value | the rate says everything about the value |

**One-hot** is the honest standard. It costs one coefficient per value, and you have to drop one value if you want to interpret them ([project 04, Section 4.1](../04_linear-regression-house-prices/CONCEPTS.md)).

**Ordinal** is good if there's a real order: school, bachelor, master. For car, holiday and house it's nonsense. The model has only one coefficient, so it *must* put "holiday" exactly in the middle between the two others, whether that's true or not.

**Target encoding** replaces "car" by the approval rate of all car loans, for example 0.81. It needs only one column, even if there are 200 values such as postcodes. And the column is already on a scale that has to do with the answer. It sounds perfect. That's why it's dangerous.

### 4.2 How the answer sneaks in

Take a postcode with a single application, and this one was approved. Its rate is 1.0. So the column contains 1.0 in this row, and the label is 1. The column has simply *copied the answer*.

How bad is that? I invented 600 applications with one useful column, and in addition 200 postcodes that have **nothing to do with the approval**. The honest AUC is 0.74.

| What I did with the postcodes | AUC in cross-validation |
|---|---|
| left them out | 0.74 |
| rates from *all* rows, before the split | **0.88** |
| rates from the training part only | **0.63** |
| rates from other training rows only | 0.74 |

Both bold numbers are wrong, in opposite directions, and it's worth understanding both.

**Line 2: the leak across the split.** The rates contain the answers of the test rows. So the model gets a glance at the solution, and the AUC rises to 0.88, although the postcodes mean nothing. You'd celebrate, and in reality you'd have 0.74 or worse.

**Line 3: the leak inside the training part.** Now the test rows are safe. But each *training* row still meets its own answer in its rate. So in training the column looks wonderful, the model trusts it blindly, and on the test rows this trust is worth nothing. The AUC gets *worse* than without the column.

### 4.3 The two remedies

**Cross-fitting.** Calculate the rate for a row **only from other rows**. Divide the training part into five pieces; the rates for one piece come from the other four. That's the scheme of the out-of-fold predictions from [project 06, Section 5.3](../06_logistic-regression-customer-churn/CONCEPTS.md), one level deeper.

**Smoothing.** Don't believe a rate from two rows. Mix it with the overall rate:

$$\text{value} = \frac{n_c \cdot r_c + m \cdot r}{n_c + m}$$

Here $n_c$ is the number of rows with this value, $r_c$ their approval rate, $r$ the overall rate, and $m$ a number you choose. Read it like this: pretend that you've already seen $m$ additional applications with this value, and that they were average. With an overall rate of 70 % and $m = 10$:

| Rows | Their rate | Smoothed |
|---|---|---|
| 2 | 100 % | 75 % |
| 20 | 40 % | 50 % |
| 200 | 90 % | 89 % |

Two rows say almost nothing, so the result stays close to the average. Two hundred rows speak for themselves. This principle, *few data: trust the average, many data: trust the data*, is called **shrinkage**. In project 09 it will save your BCI decoder.

💡 `TargetEncoder` in scikit-learn does both. But read its documentation: `fit_transform` on the training data does the cross-fitting, `fit` followed by `transform` doesn't. And its automatic smoothing is weak: for yes/no labels, it's about $m = 1$. You can choose a larger $m$ with `smooth`.

**🔒 Milestone 4 — draw your scheme before you write code.** For the target encoding: which rows calculate the rates, and which rows receive them? Do it for the cross-validation split and for the level inside it. Is there any way for a row to meet its own answer? As a test, encode a column of random numbers. Which AUC change must come out?

**In BCI:** you have 20 people with 100 trials each, and you want to use "which person is it" as a feature. The rate of correct trials per person is a target encoding. The same two leaks are waiting there.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Four applications with the postcode P: approved, approved, rejected, approved. The overall rate is 0.6. (a) The simple rate of P? (b) The smoothed one with $m = 4$? (c) Now calculate for each of the four rows the rate from the *other three*. Which row gets the highest value? (d) So does "only from other rows" solve the problem completely? Why is it better to use five large pieces than single rows?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Which encoding do you choose, and why? (a) T-shirt sizes S, M, L, XL, (b) three colours, (c) 900 cities, 40 of them with only one row.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. "It depends"

*prepares **Milestone 5***

**The question.** The bank likes applicants who have been in their job for a long time. But an employee explains: "For us it hardly matters. For self-employed people it's everything." Can the model say this sentence?

### 5.1 One slope for everybody

An ordinary model has one coefficient for the years, so each year brings everybody the same bonus. That's called **additive**. An **interaction** means: the effect of one feature depends on another one.

The trick is a new column: the product. Let $S$ be 1 for self-employed people and 0 for employees, and $Y$ the years:

$$z = 0.8 - 2.0 \cdot S + 0.02 \cdot Y + 0.3 \cdot S \cdot Y$$

Read it separately for the two groups:

- **Employees** ($S = 0$): $z = 0.8 + 0.02 \cdot Y$. They start high, and the years hardly count.
- **Self-employed** ($S = 1$): $z = -1.2 + 0.32 \cdot Y$. They start low, and each year counts a lot.

So the product column gives the second group **its own slope**. That's the whole secret. Its coefficient, 0.3, is the *difference* between the two slopes.

![Two lines for the score against years in the job. For employees it's almost flat, for self-employed people it rises steeply. They cross after about seven years.](img/interaction.svg)

In probabilities: a self-employed person rises from 23 % at the start to 88 % after ten years, an employee from 69 % to 73 %.

### 5.2 Reading it correctly

With the product in the model, the other coefficients change their meaning. The −2.0 for "self-employed" is now the difference *at zero years*. That's rarely what you want to know. If you subtract the mean from the years before multiplying, it becomes the difference for a person with average experience. The predictions stay the same, and the columns are less similar to each other.

### 5.3 Don't try everything

With 10 columns there are 45 pairs, with 100 columns 4,950. If you test 45 useless pairs, about two of them will look "significant" at the 5 % level, by chance alone. So the brief asks for two or three that you *believe in beforehand*. An interaction needs a sentence with "it depends", and a reason.

**🔒 Milestone 5 — sentence, picture, test.** For each interaction, first the sentence: "The effect of … depends on …, because …" Then draw the two lines you expect. Only then build the column and compare it with the additive model on the same splits. If the AUC doesn't move: does that mean the interaction doesn't exist, or only that you can't see it with so few rows?

**In BCI:** "low power over the left motor area" means little. It may just be a person with low power everywhere. It means something *compared with the right side*. Section 9 comes back to this.

**✏️ Exercise 5.1** · *Milestone 5 · core* — A model for flats: $z = 1 + 0.5 \cdot B - 0.4 \cdot F + 0.4 \cdot B \cdot F$. $B$ is 1 if the house has a lift, and $F$ is the floor (0 to 5). $z$ is the score for "somebody wants to see the flat". (a) Write the formula for houses with and without a lift. (b) What does the coefficient +0.4 of the product say? (c) What would an additive model have to claim about the floors? (d) What does the 0.5 mean exactly?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 5.3 (Part D).

---

## 6. Which features may stay?

*prepares **Milestone 6***

**The question.** You now have thirty columns and 600 rows. Each coefficient also swallows a bit of noise ([project 04, Section 3](../04_linear-regression-house-prices/CONCEPTS.md)). Which columns don't earn their place?

### 6.1 L1: a rent that throws people out

In project 06, large coefficients had to pay rent: $b^2$ each. That's called L2. L1 uses another price: the absolute value.

$$\text{L2: } \sum b_j^2 \quad \text{L1: } \sum \lvert b_j \rvert$$

The difference looks small, but it has a dramatic effect. **L1 sets coefficients to exactly zero, L2 never does.** Why?

Think of a coefficient that's already tiny, and ask: is it worth making it a little smaller still? With L2, the rent for $b$ is $b^2$, and the saving is its derivative, $2b$. Close to zero that's almost nothing. So there's no pressure for the last step. With L1, the saving is always 1 per unit, no matter how small the coefficient already is. The pressure never lets up. So a feature that improves the loss by less than its rent goes down to zero and stays there.

For a single coefficient, you can calculate it. Let $c$ be the best value without rent. Around it, the loss grows like $\frac{1}{2}(b - c)^2$. Now add the rent with the price $\lambda$ and set the derivative to zero:

- **L2**, rent $\frac{\lambda}{2} b^2$: from $b - c + \lambda b = 0$ follows $b = c/(1 + \lambda)$. Everything is divided by the same number.
- **L1**, rent $\lambda \lvert b \rvert$: for a positive $b$, from $b - c + \lambda = 0$ follows $b = c - \lambda$. Everything is moved towards zero by the same amount. If $c$ is smaller than $\lambda$, there's no positive solution, and the best value is 0.

| Without rent | L2, λ = 1 | L1, λ = 1 |
|---|---|---|
| 3 | 1.5 | 2 |
| 0.8 | 0.4 | 0 |
| −2 | −1 | −1 |

![Coefficient with rent against coefficient without rent. L2 is a flatter line through zero. L1 is exactly zero between −1 and 1 and parallel to the original line outside.](img/rent.svg)

Rent depends on the size of the coefficient, so on the units. **Scale the columns first**, or you select by unit instead of by usefulness.

💡 In scikit-learn 1.10 and later, `l1_ratio=1` switches L1 on, and `alpha` is the price $\lambda$. Older instructions on the internet use `penalty="l1"` and `C`. The first one doesn't exist any more, and `C` is $1/\lambda$.

### 6.2 RFE: send one home, ask again

Recursive feature elimination fits the model, removes the feature with the smallest coefficient (in absolute value, scaled!), fits again, and so on. It's simple, but it never takes back a decision.

### 6.3 Why the two methods disagree

Two columns are twins, for example "income" and "tax paid". Together they're useful, but each one is superfluous if the other is there. L1 keeps one of them, and small changes in the data decide which one. RFE throws one out early, and from this moment the other one looks important.

So different selections aren't an error. They tell you that there are several equally good answers. A helpful test: run the selection in every split and count **how often each feature is chosen**. 50 of 50 is solid. 23 of 50 is a coin toss.

### 6.4 Selecting is learning

The selection has looked at the answers. So it belongs *into* the cross-validation: in each split, select on the training part only. Otherwise the test rows have voted on which features stay. That's leakage across the split again (Section 4.2), just less visible.

**🔒 Milestone 6 — two lists and a count.** Which features do both methods keep, and which ones only one of them? Which of these are twins? How often is each one chosen over the splits? And does the smaller set lose AUC at all? If not, what does that say about the features you built with so much effort?

**In BCI:** with 64 electrodes, five frequency bands and 100 trials, you have more columns than rows, and neighbouring electrodes are twins. If L1 picks electrode C3 and not CP3 next to it, that's no discovery about the brain.

**✏️ Exercise 6.1** · *Milestone 6 · core* — Without rent, the coefficients are 2.0, −0.3, 0.9 and −1.4. (a) Calculate them for L1 and L2 with $\lambda = 0.5$. (b) How many features does each method use? (c) A colleague changes the unit of the third column from € to thousand €, without scaling. What happens to its coefficient and to its chances under L1?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — In 50 splits, L1 chooses "income" 27 times and "tax paid" 24 times, but almost never both. What is going on, and what do you write in your report?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3, 6.4 and 🔥 6.5 (Part D).

---

## 7. Which step really helped?

*prepares **Milestone 7***

### 7.1 The order hides something

An **ablation table** adds one step after the other and writes down the change. It looks like a fair competition. It isn't.

I simulated two twin features, both equally useful:

| Order | First step | Second step |
|---|---|---|
| A, then B | A: +0.047 | B: +0.002 |
| B, then A | B: +0.047 | A: +0.002 |

Whoever comes first gets the whole credit. So a row of the table doesn't say "this step is worth +0.047". It says "this step is worth +0.047 **after everything above it**". For your most important claims, check the other direction, too: take the complete model and remove only this step. How much do you lose?

### 7.2 Error bars that don't lie

**The question.** Over 50 splits, a step brings +0.014 on average, and the differences have a standard deviation of 0.020. Is that more than chance?

The usual way would be: divide by $\sqrt{50}$, so the standard error is 0.0028. The improvement is five times as large. Clear case!

But stop. If you do 500 splits instead of 50, the standard error falls to 0.0009, and the improvement is "fifteen times as large". You could make every tiny difference significant just by pressing the button more often. That can't be right. **You still have the same 600 rows.** Repeating doesn't create new data. Any two of the 50 training sets share most of their rows, so the 50 differences aren't 50 independent opinions.

Nadeau and Bengio (2003) suggested a correction that is easy to use:

$$\text{SE} = s \cdot \sqrt{\frac{1}{k} + \frac{n_\text{test}}{n_\text{train}}}$$

Here $s$ is the standard deviation of the differences, and $k$ the number of splits. With five parts, the test part is a quarter of the training part, so the second number is $1/4$.

- The first part, $1/k$, gets smaller if you repeat more often. That's the luck of the division.
- The second part stays. That's the luck of *these 600 rows*, and only new data can reduce it.

For our example: $0.020 \cdot \sqrt{0.02 + 0.25} = 0.0104$. The improvement is only 1.3 times as large as its uncertainty. With 500 splits, you'd get 1.4 times. No more tricks with the button. The honest verdict is: **can't be told apart from chance.** (A usual limit is about 2.)

### 7.3 Six steps, many attempts

If you tried four encodings and kept the best one, its AUC is a bit too good, for the reason you know from the coin throwers ([project 06, Section 5.2](../06_logistic-regression-customer-churn/CONCEPTS.md)). Write down *how many* variants you tried. That's a sign of quality in a report, not of weakness.

A row of a good ablation table looks like this (invented numbers):

| Step | AUC | Change | SE | Verdict |
|---|---|---|---|---|
| raw columns | 0.701 | | | |
| + indicators | 0.742 | +0.041 | 0.012 | helps |
| + logarithms | 0.749 | +0.007 | 0.009 | can't tell |
| + 3 encodings tried, best one | 0.751 | +0.002 | 0.008 | can't tell |

**🔒 Milestone 7 — your table with verdicts.** Which three answers does the brief ask for? For the step with the largest gain: would it also be the winner if it came last? For the steps you can't tell apart from chance: roughly how large would an effect have to be so that you *could* see it with your data?

**In BCI:** here the independent unit is the *person*. Ten people give you ten differences, no matter how many trials each of them did. In project 09, you'll test such differences properly.

**✏️ Exercise 7.1** · *Milestone 7 · core* — Ten-fold cross-validation, repeated 10 times ($k = 100$). A step brings +0.020, and the differences have $s = 0.030$. (a) How large is $n_\text{test}/n_\text{train}$? (b) Calculate the naive and the corrected standard error. (c) How many times its uncertainty is the improvement in each case, and what do you write? (d) To what value does the corrected standard error fall if you repeat infinitely often?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. One single test

*prepares **Milestone 8***

**The question.** You have six candidates for the final feature set. Which one do you take to the test set?

**Decide on the rule before you look.** A good one is: *take the simplest set whose AUC is not more than one standard error below the best one.* It's called the one-standard-error rule. If a set with 8 columns is as good as one with 30, within the uncertainty, then the 22 others have not proved anything. And a small set is easier to explain and breaks less often.

**Write down what you expect.** The test set is just one sample. With about 100 rows, an AUC of 0.75 easily moves by ±0.06, twice as much in a bad case. So if cross-validation says 0.76 and the test says 0.70, that's not a contradiction. If it says 0.55, something is wrong, probably a leak.

**Then open the envelope, once.** If the result is disappointing, you may explain it, but you may not go back, change a feature and test again. After the second look, the test set is just another training set.

**🔒 Milestone 8 — a decision you can defend.** Your rule, your final set, your expected range. Then the result, once. Which sentence do you write if it lies below your range?

**In BCI:** many published accuracies are too good because the authors changed their pipeline until the *test* result looked nice. They didn't lie. They just looked too often.

**✏️ Exercise 8.1** · *Milestone 8 · quick* — Cross-validation: 5 columns 0.741, 9 columns 0.752, 14 columns 0.755, 30 columns 0.753. The standard error of the best one is 0.010. Which set does the one-standard-error rule choose?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. The bridge follows when you've finished B02. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. BCI bridge: features of a brain signal

*prepares the **BCI bridge***

**The question.** One trial of EEG is a wiggly line with several hundred samples per electrode. Logistic regression needs a few numbers. Which ones?

You know the background from B02: if a person imagines moving the right hand, the mu rhythm (8–12 Hz) over the *left* motor area (electrode C3) gets weaker. So you need numbers that say "how strong is the rhythm in this trial?"

### 9.1 Log-variance: strength in one number

Filter the signal so that only the interesting band is left. Now it swings around zero, and the size of the swings is its variance. Parseval's theorem ([B01, Section 6](../B01_signals-dsp-fundamentals/CONCEPTS.md)) says that this is the same as the power in this band. Then take the logarithm, because power has a long tail and because factors are what matters ("the rhythm halved"), exactly as with incomes (Section 3.1).

### 9.2 Splitting the band

One number for 8–30 Hz mixes mu and beta. If mu falls and beta rises, the sum may not move at all, although a lot has happened. Two columns can say it. The price is one more coefficient per electrode.

### 9.3 Relative power

If an electrode has slightly worse contact in some trials, the whole signal is multiplied by a factor $g$, and all powers by $g^2$. Divide by the total power, and $g^2$ cancels. So the relative power removes everything that affects all frequencies equally.

The price: shares add up to 100 %, so they *pull on each other*. An invented example:

| | Mu | Beta | Rest |
|---|---|---|---|
| Power before | 4 | 2 | 4 |
| Share before | 40 % | 20 % | 40 % |
| Power after | 1 | 2 | 4 |
| Share after | 14 % | 29 % | 57 % |

Only mu has changed. But the share of beta *rises* from 20 % to 29 %, as if beta had become active.

### 9.4 Hjorth parameters

Bo Hjorth asked in 1970: can you describe the *shape* of a signal without a Fourier transform? He used three numbers. **Activity** is the variance, the strength. **Mobility** describes how fast the signal moves. **Complexity** describes how far it is from a simple sine wave. All three only need the signal and its derivatives.

**🔒 Bridge, step 4 — derive the two formulas.** Start with a pure sine of frequency $f$ and amplitude $A$. What is its variance? What is the variance of its *derivative*? Combine the two so that $A$ disappears and only the frequency is left: that's mobility. Now apply the same combination to the derivative itself. What comes out for a pure sine, if you compare both results? And what happens if a second sine is added? That's the idea of complexity.

### 9.5 Left against right

The interesting information is the comparison: is C3 weaker *than C4*? So people use the difference of the two log powers. It equals the logarithm of a ratio, and a factor that affects both sides cancels.

**🔒 Bridge, step 5 — predict first.** Your model already contains the log power of C3 and of C4. What does Section 3.2 say about a column "C3 minus C4"? What do you expect in the ablation table? In which kind of model would the column still help?

### 9.6 One trial at a time

All of these features may only use **the trial itself**. "Divide by the mean of all trials" is a different thing: the mean knows the test trials. If you want something like that, it must be learned inside the cross-validation, from the training runs only.

And one more change: the splits. Neighbouring trials are similar, so whole runs go into the test part together (grouped by run). Project 09 explains why this makes such a difference.

**✏️ Exercise 9.1** · *BCI bridge · core* — In a trial, C3 has the powers mu 2, beta 1, rest 5. C4 has mu 6, beta 2, rest 8. (a) Calculate $\ln$(mu at C3) − $\ln$(mu at C4). (b) The amplifier is changed, and *all* amplitudes are twice as large. What happens to the powers, to the log powers and to your result from (a)? (c) Calculate the relative mu power at both electrodes. Does it tell the same story?

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why must all steps use exactly the same splits? Use the word "covariance". (§1)
2. Why doesn't it matter which value you fill in, if you add an indicator column? (§2)
3. When does adding a ratio bring nothing new? (§3)
4. Explain the two leaks of target encoding. One makes the AUC too high, the other one too low. (§4)
5. What does the product of two columns do to the slopes? (§5)
6. Why does L1 produce exact zeros and L2 doesn't? (§6)
7. Two selection methods choose different features. Why isn't that a contradiction? (§6)
8. Why does an ablation table depend on the order? (§7)
9. Why can't you make a difference significant by repeating the cross-validation 1,000 times? (§7)
10. What do you do if the result on the test set is disappointing? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **What the same splits are worth.** Take the five parts from Section 1.2. The variances are 0.00213 (without the new column), 0.00207 (with it) and 0.00003 (difference).

1. Calculate the covariance from the formula for $\text{Var}(B - A)$, and then the correlation between the two columns of AUCs.
2. A colleague uses other splits for the second model. Which variance and which standard deviation does the difference have now?
3. How many times as many parts would the colleague need for a mean difference that is as precise as yours?
4. When would the same splits bring no advantage at all?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **The gap that knows too much.** In another table, the column "agreed interest rate" has gaps. It's empty for 171 of the 180 rejected applications, and for 6 of the 420 approved ones.

1. Calculate the approval rate with and without a gap.
2. Suppose that "was missing" is your only feature. Calculate its AUC. For a yes/no column, it's the mean of two shares: the rejected people who have a gap, and the approved people who don't.
3. It's the best feature you've ever seen, and you must not use it. Why?
4. So which question do you have to ask about *every* gap? Try it on these columns: income, date of the first instalment, reason for the rejection, phone number of the employer.
5. In an experiment, the column "reaction time" is empty if the person didn't press the button. You want to predict from the EEG *before* the signal whether the person will press. Where's the trap?

**✏️ Exercise 3.3** · *Milestone 3 · optional* — **Euros or thousands?** The partner's income is 0, 500, 2,000 or 4,000 € per month. Because of the zero, you use $\ln(1 + x)$.

1. Calculate the four values, once with $x$ in € and once with $x$ in thousand €.
2. Compare two steps in both versions: from 0 to 500 € and from 500 to 4,000 €. Which question does each version mainly answer?
3. Now build two columns that say both things separately: "Is there an income at all?" and "How much is it?" What do you write into the second column if there's no income?
4. Show that with your two columns, the choice between € and thousand € doesn't matter any more (without a penalty).

**✏️ Exercise 3.4** · *Milestone 3 · optional* — **Let the data choose the scale.** The bank sorts its old applications by income:

| Income (thousand €) | 1 | 2 | 4 | 8 | 16 |
|---|---|---|---|---|---|
| Approved (in %) | 20 | 33 | 50 | 67 | 80 |

1. Calculate the log-odds of the five rates.
2. Draw them twice: against the income, and against $\log_2$ of the income. Where do you get a straight line?
3. What does the slope of this line say in words?
4. A model with the income itself predicts 30 %, 34 %, 42 %, 59 % and 85 %. Where is it too optimistic, and where is it too pessimistic? Explain it with your first drawing.
5. Which rows may you use for such a picture?

**💻 Exercise 4.3** · *Milestone 4 · optional* — **How many postcodes does a leak need?** Invent 600 applications with one useful column (AUC about 0.74), and give each application a random postcode. Then build the forbidden column: the approval rate per postcode, calculated from *all* rows before the split.

1. Predict the AUC in cross-validation for 2, 20, 60, 200 and 600 different postcodes. Then measure it.
2. Explain the result with the number of rows per postcode. What happens with 600?
3. With 20 postcodes, the AUC rises only a little. Would you notice this leak? What does that mean for the way you check a new column?

**✏️ Exercise 4.4** · *Milestone 4 · optional* — **Which m is the right one?** In Section 4.3, you could choose $m$ freely. But there's a best value. Suppose that the *true* rates of the postcodes scatter around the overall rate $r$ with the standard deviation $\tau$. You measure a rate from $n$ applications. Its noise has the variance $\sigma^2/n$, with $\sigma^2 = r(1 - r)$.

1. Your estimate is $w$ times the measured rate plus $1 - w$ times the overall rate. Show that its expected squared error is $w^2 \sigma^2/n + (1 - w)^2 \tau^2$.
2. Find the best $w$, and write it as $n/(n + m)$. What is $m$?
3. The overall rate is 70 %. Calculate $m$ for $\tau = 0.10$, 0.03 and 0.30. Say in words why a small scatter means a large $m$.
4. You don't know $\tau$. But you see that the measured rates of 50 postcodes, with 20 applications each, have the standard deviation 0.15. Which part of that is only noise? Estimate $\tau$ and $m$.

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Does it depend? That depends.** Four groups of applicants and their approval rates:

| | 0 years | 10 years |
|---|---|---|
| Employee | 73 % | 88 % |
| Self-employed | 27 % | 50 % |

1. By how many percentage points do ten years raise the rate in each group? So does the effect of the years depend on the job?
2. Now calculate the log-odds. Which coefficient does the product column get?
3. Two people read this table. One says "it depends on the job", the other one says "it doesn't". Who is right?
4. Find four rates for the opposite case: the same difference in points, but an interaction on the log-odds scale.
5. In the picture in Section 5.1, the two lines cross. Is there any scale on which this interaction disappears?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **Useless alone, perfect together.** Another bank lends in euros and in Swiss francs. It likes loans in the same currency as the income. There are 100 applications of each kind:

| Income in | Loan in | Approved |
|---|---|---|
| euros | euros | 90 % |
| euros | francs | 10 % |
| francs | euros | 10 % |
| francs | francs | 90 % |

Let $A$ be 1 if the income is in francs, and $B$ be 1 if the loan is in francs.

1. What is the approval rate for each value of $A$ alone, and for each value of $B$ alone?
2. What does an additive model predict for the four groups? Use the conditions from [project 06, Section 3.5](../06_logistic-regression-customer-churn/CONCEPTS.md).
3. Find the four coefficients of the model with the product column. ($\ln 9 = 2.2$)
4. Somebody cleans up before modelling: "I remove every column that has no connection with the approval on its own." What happens here?
5. Which single column would replace all three?

**💻 Exercise 6.3** · *Milestone 6 · optional* — **Columns that know nothing.** Invent 50 approved and 50 rejected applications with 1,000 columns of random numbers. So nothing explains anything. A colleague takes the 10 columns with the strongest correlation with the approval, calculated from *all* rows. Then they test the model with these 10 columns in five-fold cross-validation.

1. Which AUC would be honest? Which one do you expect?
2. Simulate it. Then do it correctly: in each split, choose the 10 columns again, from the training part only.
3. Repeat the wrong way with only 20 random columns, and then with 1,000 columns and 1,000 rows. When is the mistake large?
4. Why doesn't the cross-validation notice it?
5. A paper has 64 electrodes, 5 frequency bands and 100 trials. The ten best columns were chosen "with a t-test on all trials", and the AUC is 0.81. What do you think?

**✏️ Exercise 6.4** · *Milestone 6 · optional* — **How twins share the rent.** Two columns are exact copies of each other. The data only wants their coefficients to add up to 2.

1. Calculate the rent under L1 (sum of the absolute values) and under L2 (sum of the squares) for these pairs: 2 and 0, 1.5 and 0.5, 1 and 1, 3 and −1.
2. Which pair does L2 choose? Show that no other pair is cheaper.
3. Which pair does L1 choose?
4. Somebody reads an L2 model: "Income 1.0, tax paid 1.0, years in the job 1.4. So the years are the most important feature." What has gone wrong?
5. You can also mix both kinds of rent (it's called *elastic net*). What do you expect from the mixture, for twins and for useless columns?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **A useless column on trial.** Invent 600 applications with one useful column, and add a column of random numbers. Compare the AUC without and with this column in five-fold cross-validation, repeated ten times, always with the same splits. That gives you 50 differences.

1. Divide the mean difference by its standard error, once with the naive and once with the corrected formula from Section 7.2.
2. Do this for 100 invented data sets. How often is each result beyond ±2? Predict both numbers first.
3. On average, the difference isn't 0 but slightly negative. Why?
4. Which mistake does the naive formula make, and what is the price of the corrected one?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Three thousand pairs, thirty-six people.** A test set contains 84 approved and 36 rejected applications. The AUC is 0.75.

1. How many pairs (one approved, one rejected) are behind this number?
2. A colleague calculates the standard error as if the pairs were coin flips, with $\sqrt{0.75 \cdot 0.25/3024} = 0.008$. Why is that far too small?
3. The real standard error is about 0.05. How many *independent* pairs would have this standard error? Compare it with the number of people.
4. The bank collects more data, but nearly all of it is approved: now there are 964 and 36. The standard error only falls to 0.04. With 500 and 500, it would be 0.015. Explain both numbers.
5. In a P300 speller, only one of six flashes is a target. What does that mean for the size of your test set?

**✏️ Exercise 9.2** · *BCI bridge · optional* — **What lies under the rhythm?** The power between 8 and 12 Hz isn't only the mu rhythm. Every brain signal also has a background at all frequencies. Two people imagine a movement. In both of them, the rhythm itself falls from 4 to 2. The background is 6 in person A and 1 in person B, and it doesn't change.

1. Calculate the measured power (rhythm plus background) before and during the movement. By how many percent does it fall in each person?
2. Calculate the difference of the log powers for both. Compare it with $\ln 0.5 = -0.69$, the value for the rhythm alone.
3. Both rhythms did exactly the same. Which wrong conclusion could somebody draw?
4. In person C, the rhythm also falls from 4 to 2, but the background rises from 6 to 8. What do you measure?
5. How could you find out how high the background is at 10 Hz? You don't need a formula.

## Extra hard

**🔥 Exercise 3.5** · *Milestone 3 · extra hard* — **Nothing new, and still a different result.** Your model contains two columns, $L = \ln(\text{loan})$ and $I = \ln(\text{income})$. To keep it simple, both have the same spread. Now you add a third column, $L - I$.

1. Without a penalty, this can't change any prediction. Show it: turn a model with three coefficients into one with two.
2. Now there's an L2 penalty: the rent is the sum of the squared coefficients. *Without* the third column, the model wants $b$ for the loan and $-b$ for the income. How high is the rent?
3. *With* the third column, the model can put a part $c$ of the effect there. Which rent does it pay then? Find the cheapest $c$.
4. Now suppose that the model wants $b$ for *both* columns. Does the third column help here, too?
5. So what have you told the model with a column that contains no new information? What do you check before you write "the log-ratio brings +0.02" into a table?

<details>
<summary>Hint</summary>

For question 3: if the new column gets c, which coefficients must the other two have so that all predictions stay the same? Then write down the sum of the three squares.

</details>

**🔥 Exercise 4.5** · *Milestone 4 · extra hard* — **The postcode that says nothing.** All ten applicants of a small bank live in the same postcode. So this column contains no information at all. Seven of the ten were approved. Somebody encodes the postcode "safely": each row gets the approval rate of the *other nine* rows.

1. Which values does the column contain?
2. Find a rule with a single threshold that gets all ten training rows right.
3. New applicants get the rate of all ten rows. What does your rule say about them?
4. Show for any number of rows $n$ and approvals $S$ (at least one of each kind): the value for new applicants always lies between the two values in the training rows.
5. What happens if you fit a logistic regression without a penalty to this column?
6. With five large pieces instead of single rows, a small trace of the answer still remains. Where is it, and why can a model hardly use it?

<details>
<summary>Hint</summary>

For question 6: imagine that one piece happens to contain more approvals than the others. What does that do to the other four pieces, and so to the value that this piece receives?

</details>

**🔥 Exercise 6.5** · *Milestone 6 · extra hard* — **How loud must a feature be?** At the start, all coefficients are 0 except the intercept. The data pulls at each coefficient with the sum from project 06, Section 3.5: "error times column, added up". Under L1, a feature only gets in if its pull is stronger than the price $\lambda$. All columns are scaled. There are 600 applications, and 70 % are approved.

1. Explain with the derivation in Section 6.1 why the pull must be larger than $\lambda$, and not just larger than 0.
2. A column contains pure noise. Show that its pull scatters around 0 with a standard deviation of about 11.
3. You have 200 such noise columns. The loudest of them typically reaches three standard deviations. Which price keeps nearly all of them out? And how many would get in with $\lambda = 11$?
4. A real feature has the coefficient $b$. If $b$ is small, its pull is about $600 \cdot 0.7 \cdot 0.3 \cdot b$. How large must $b$ be to get in at the price from question 3? Which odds ratio is that?
5. What helps more: four times as many rows, or half as many noise columns? (The loudest of 100 noise columns reaches 2.75 standard deviations.)
6. Do the same calculation for a BCI session with 100 trials, half of them left and half of them right, and 320 columns. (The loudest one reaches 3.1.) What do you conclude?

<details>
<summary>Hint</summary>

For question 2: each row contributes (error) times (value of the column). If the two have nothing to do with each other, the variance of this product is the product of the variances. The variance of the error is 0.7 times 0.3.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **A fair share for every step.** Somebody has tested all combinations of three steps (invented numbers):

| Steps | AUC |
|---|---|
| none | 0.70 |
| A | 0.73 |
| B | 0.74 |
| C | 0.75 |
| A and B | 0.77 |
| A and C | 0.78 |
| B and C | 0.75 |
| A, B and C | 0.78 |

1. Write the ablation table for the order A, B, C and for the order C, B, A. What is B worth in each of them?
2. There are six possible orders. Calculate the average gain of each step over all six.
3. Show that the three averages always add up to the whole gain, whatever the numbers in the table are.
4. Now take the complete model and remove one step at a time. Which step can you drop for free? Compare that with its average from question 2.
5. So there are three numbers for each step: its gain if it comes first, the loss if you remove it at the end, and its average. Which question does each number answer?
6. How many combinations do you have to test for six steps? How many are enough if you only want the first two numbers?

<details>
<summary>Hint</summary>

For question 3, look at a single order first. What do you get if you add up all changes from the first row to the last one?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A bank has 600 old applications. The data team writes:

- **A.** "Our best feature is the postcode, encoded with the approval rates of all 600 applications. In cross-validation, the AUC rises from 0.74 to 0.88."
- **B.** "The model already contains ln(loan) and ln(income). So the column loan/income can't bring anything new."
- **C.** "In the model with the product *self-employed × years*, the coefficient of *self-employed* is −2.0. So self-employed people always have worse chances."
- **D.** "One-hot and target encoding differ by 0.003, with a corrected standard error of 0.007. So both are equally good."
- **E.** "The logarithms bring +0.012, with a corrected standard error of 0.005. We only tried this one version. So this step probably helps."
- **F.** "L1 has set *tax paid* to zero. So the tax has nothing to do with the decision."
- **G.** "We repeated the five-fold cross-validation 1,000 times. The standard error is now only 0.0003. So the gain of 0.002 is clearly real."
- **H.** "On the test set, the AUC was 0.69 at first. Without two of the columns, it rose to 0.76. So we report 0.76."

1. One statement is fine. Which one? What is wrong with the other seven?
2. Calculate the corrected standard error for G.
3. Which values of the true difference fit the numbers in D?

<details>
<summary>Hint</summary>

For question 2: the naive standard error is the standard deviation divided by the root of the number of splits. Work backwards to the standard deviation first.

</details>
