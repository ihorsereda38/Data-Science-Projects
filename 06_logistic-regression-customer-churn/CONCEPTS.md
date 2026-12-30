# 06 — Concepts: Logistic Regression

Companion to [the brief](06_logistic-regression-customer-churn.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

You've already finished this project. Section 3 answers the question you asked me at the very beginning: *how are the coefficients calculated?* For your open fixes you need Sections 5–8. Read a section, close the document, and only then work on the fix.

Four of your review questions belong to this project. The sections marked with 🔁 come close to them. **Answer Q01–Q04 from memory before you read these sections.** Otherwise you test this document and not yourself.

All examples come from an invented gym, never from your dataset. That's the difference to the old `Churn_concepts_guide.docx`, which worked with your own data.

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
| 1 EDA on the target | Which columns could tell who leaves? | rates, group size, columns that know the future | 1 |
| 2 Pipeline | What does preprocessing learn? | scaling, fit/transform, two kinds of leakage | 2 |
| 3 Baseline model | How are the coefficients calculated? | log-odds, likelihood, log-loss, Newton steps, C | 3 |
| 4 Metrics | What counts as good? | precision, recall, base rate, AUC as pairs | 4 |
| 5 Threshold | Whom do we call? | costs, best of many, out-of-fold predictions | 5 |
| 6 Odds ratios | What does a coefficient say? | odds, back to probability, four reading errors | 6 |
| 7 Imbalance | What do class weights change? | weighted loss, calibration | 7 |
| 8 Ten customers | Why was the model wrong here? | contributions, wrong or unlucky | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | – | 1.1 | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2, 3.3 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ What is $\ln 3 + \ln \frac{1}{3}$? And what is $e^{a+b}$, written as a product?
2. ✏️ What is the derivative of $\ln x$? And of $\ln(1 - x)$?
3. ✏️ Three independent events have the probabilities 0.5, 0.8 and 0.9. How probable is it that all three happen?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Logistic regression, ROC | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 4.3 and 4.4 |
| Newton steps with matrices | Hastie et al., *The Elements of Statistical Learning* (free online) | Ch. 4.4.1 |
| Calibrated probabilities | scikit-learn user guide, "Probability calibration" | first two sections |
| Thresholds and costs | scikit-learn user guide, "Tuning the decision threshold for class prediction" | whole page |

---

# Part B — Concepts

**The example.** An invented gym has 200 members, and 56 of them have cancelled their contract. The gym wants to know who will be next, so that it can call these people in time. Your project does the same with customers of a phone company.

---

## 1. Which columns could tell who leaves?

*prepares **Milestone 1***

**The question.** 28 % of the members cancelled. That's the **base rate**, the best guess if you know nothing about a person. Which column takes you away from this guess?

### 1.1 Compare rates, not counts

| Contract | Members | Cancelled | Rate |
|---|---|---|---|
| Monthly | 120 | 48 | 40 % |
| Yearly | 80 | 8 | 10 % |
| All | 200 | 56 | 28 % |

"48 of 56 cancellations come from monthly contracts" sounds impressive. But 60 % of all members have such a contract, so you'd expect a majority anyway. The useful comparison is 40 % with 28 % and 10 %. These are the two directions from [project 01, Section 4.1](../01_titanic-exploratory-data-analysis/CONCEPTS.md).

A column is useful if two things come together: the rates of its groups are **far from the base rate**, and the groups are **large enough**. "75 % of the people who pay by cheque cancel" is worthless if there are four of them.

For a number such as visits per week, cut it into groups and look at the *shape* of the rates. Do they fall steadily? Then one coefficient is enough. Do they fall and rise again? Then a single coefficient can't describe it, no matter how good the solver is (you'll build better features in project 07).

### 1.2 Columns that know the future

Imagine a column "visits in the last 30 days". People who cancelled have almost always 0 there. Great feature? No. They have 0 because they've *already* left. On the day you want to use the model, you don't have this information for the people you want to warn.

This is called **target leakage**: a column that contains the answer, or a consequence of it. No statistical test finds it. You find it with one question: *on the day of the prediction, what would be in this column?*

### 1.3 Time as a member is special

Long-time members cancel less. Does staying make people loyal? Not necessarily. Whoever wanted to leave did so long ago, and the people who are still there after five years are the loyal ones of the beginning. So the column is good for predicting, but it doesn't say that time *causes* loyalty.

**🔒 Milestone 1 — your three or four candidates.** Name them *before* you fit any model. For each one: the rates, the group sizes, and why you believe it works. After Milestone 6, come back and compare. Which candidate surprised you?

**In BCI:** the same question protects you there. If all trials of "left" were recorded first and all trials of "right" later, then "time" is a perfect feature, and it says nothing about the brain.

**✏️ Exercise 1.1** · *Milestone 1 · quick* — Which of these gym columns can you use to predict who cancels next month? (a) distance from home, (b) number of reminders to give back the locker key, (c) visits in the first month of membership, (d) amount of the last bill, if the last bill after cancelling also contains a closing fee.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does preprocessing learn?

*prepares **Milestone 2***

**The question.** Why should you put the scaling *into* the model instead of doing it once at the beginning?

### 2.1 What scaling does

Which is more, a fee of 60 € or 24 months of membership? The question makes no sense, because the units are different. But you can ask how *unusual* each value is in its own column. Subtract the mean of the column, then divide by its standard deviation:

$$z = \frac{x - \text{mean}}{\text{standard deviation}}$$

After that, every number says "so many standard deviations above or below the average". Now you can compare the fee and the months.

Does logistic regression need this? The curve itself doesn't: it could simply use other coefficients. But two things in the background do. The solver finds the minimum faster (Section 3.6), and the penalty for large coefficients treats all features equally (Section 3.7).

### 2.2 Two numbers that come from data

The mean and the standard deviation in this formula are *learned*. They're part of the model, just like the coefficients. That's why each step has two commands: `fit` learns the numbers, `transform` uses them. For the training data you need both. For the test data you may only use `transform`, with the numbers from the training data.

If you scale everything together first, the test rows have helped to determine the mean. Then they aren't really unseen any more. The same is true for the list of categories, for filled gaps and for selected features.

**How bad is it?** Let me be honest: with a simple scaler and 5,000 rows, you won't notice any difference. With a step that looks at the *answer*, for example "keep the 20 features that fit best to the target", the result can be complete nonsense (project 09). A `Pipeline` protects you from both. It also does the right thing inside cross-validation, where you'd otherwise have to repeat all steps by hand for each part.

### 2.3 Two kinds of leakage

| | Preprocessing leakage | Target leakage |
|---|---|---|
| What happens | a step has seen the test rows | a column contains the answer |
| Example | mean of all rows | "visits in the last 30 days" |
| Does a pipeline help? | yes | **no** |

So a clean pipeline isn't a certificate. The second kind can only be found by thinking (Section 1.2).

💡 One column per category leads into the dummy trap ([project 04, Section 4.1](../04_linear-regression-house-prices/CONCEPTS.md)). With a penalty for large coefficients, the calculation works anyway. But if you want to *interpret* the coefficients, drop one category, and remember which one.

**🔒 Milestone 2 — a table of your steps.** For every step of your pipeline: what exactly does it learn, and from which rows? What should happen if the test data contains a category that never appeared in training?

**In BCI:** people like to clean and scale a whole EEG recording before splitting it. Some of these steps are harmless, others aren't. The table above, with "what does it learn, from which rows?", is how you find out.

**✏️ Exercise 2.1** · *Milestone 2 · core* — Training members have 2, 4 and 6 visits per month, a test member has 14. (a) Scale the test value with the numbers from the training data (divide by $n$ for the variance). (b) Now do it with mean and standard deviation of all four values. (c) The value has become much smaller. What did the test member "tell" the model about itself?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. How the coefficients are calculated

*prepares **Milestone 3*** · 🔁 *Answer review questions Q02 and Q03 before you read Section 3.2.*

**The question.** You call `fit`, and a moment later there are coefficients. Where do they come from? Let's do it by hand for six members:

| Visits per week | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Cancelled | yes | yes | no | yes | no | no |

People who come often cancel less. But it isn't a clean rule: the member with 3 visits left, the one with 2 visits stayed.

### 3.1 Why not a straight line?

Write 1 for "cancelled" and 0 for "stayed", and use least squares from project 04. You get $1 - 0.2 \cdot \text{visits}$. For somebody with 7 visits, that's −0.4: a probability of −40 %. That can't be. You need a curve that never leaves the range between 0 and 1.

![Six members as dots at 100 percent (cancelled) and 0 percent (stayed). A straight line falls below 0 percent for many visits. The S-shaped curve stays between 0 and 100 percent.](img/curve.svg)

### 3.2 Where the S-curve comes from

The trick: keep the straight line, because it's simple and its coefficients have a meaning. But let it run on another scale.

**Step 1: odds.** Compare the two possible outcomes with each other:

$$\text{odds} = \frac{p}{1 - p}$$

With $p = 0.75$, the odds are $0.75/0.25 = 3$: "three leave for each one who stays". Odds have no upper limit, but they still can't be negative.

**Step 2: the logarithm.** Odds of 3 and odds of 1/3 are equally strong statements in opposite directions. But 3 is far away from 1, and 1/3 is close to it. The logarithm makes them symmetric: +1.1 and −1.1.

| Probability | Odds | Log-odds |
|---|---|---|
| 1 % | 0.01 | −4.6 |
| 10 % | 0.11 | −2.2 |
| 25 % | 0.33 | −1.1 |
| 50 % | 1 | 0 |
| 75 % | 3 | 1.1 |
| 90 % | 9 | 2.2 |
| 99 % | 99 | 4.6 |

This scale is open on both sides, so a straight line may go wherever it wants. That's the whole model:

$$\ln \frac{p}{1 - p} = b_0 + b_1 x$$

Call the right side $z$, the **score**. To get the probability back, solve for $p$. Taking $e$ to the power of both sides gives $p = e^z (1 - p)$, and collecting $p$ gives

$$p = \frac{1}{1 + e^{-z}}$$

This is the **sigmoid**. Nobody chose it because it looks nice. It's what a straight line on the log-odds scale looks like when you translate it into probabilities.

💡 There's a second reason for the log-odds. Independent pieces of evidence *multiply* the odds, so on the log scale they *add up*. That's why a sum of features makes sense here. In project 18 you'll collect evidence from one brain signal after the other in exactly this way.

### 3.3 Which curve is the best one?

In project 04, the best line had the smallest squared error. Here you can ask a more natural question: **if this curve were true, how probable would it be that exactly this happened?**

To have only one unknown number, I count the visits from the middle (2.5). So $z = b \cdot (x - 2.5)$, and we look for the slope $b$. Here are two candidates. Each cell is the probability the curve gives to *what really happened*: $p$ for people who cancelled, $1 - p$ for people who stayed.

| Visits | Happened | b = −0.4 | b = −1.2 |
|---|---|---|---|
| 0 | cancelled | 0.73 | 0.95 |
| 1 | cancelled | 0.65 | 0.86 |
| 2 | stayed | 0.45 | 0.35 |
| 3 | cancelled | 0.45 | 0.35 |
| 4 | stayed | 0.65 | 0.86 |
| 5 | stayed | 0.73 | 0.95 |
| Product | | 0.045 | 0.084 |

The members decide independently, so the probabilities are multiplied. The result is the **likelihood** of the curve. The steep curve makes our data almost twice as probable as the flat one. It does worse for the two members in the middle, but better for the other four.

Is steeper always better? No. With $b = -3$, the product is only 0.033. This curve is too sure of itself: it gives the two members in the middle just 18 %. So the best slope lies somewhere around −1.2. Choosing the curve with the largest likelihood is called **maximum likelihood**.

### 3.4 From the likelihood to the log-loss

With 5,000 customers, you'd multiply 5,000 numbers below 1. The result is so small that the computer rounds it to 0. The logarithm solves this: it turns the product into a sum, and the largest product still has the largest logarithm. Put a minus in front, and "as large as possible" becomes "as small as possible". Now it's a loss:

$$L = -\sum_i \big[ y_i \ln p_i + (1 - y_i) \ln (1 - p_i) \big]$$

It looks worse than it is. $y_i$ is 1 or 0 and works like a switch. For somebody who cancelled, only $\ln p_i$ remains. For somebody who stayed, only $\ln(1 - p_i)$. So it's still "the logarithm of the probability of what happened", added up over everybody. This is the **log-loss**.

What does it punish?

| Given to what happened | 99 % | 90 % | 50 % | 10 % | 1 % |
|---|---|---|---|---|---|
| Loss | 0.01 | 0.11 | 0.69 | 2.3 | 4.6 |

Being unsure costs a little. **Being sure and wrong costs a lot.** Accuracy can't see this difference: 51 % and 99 % are both simply "right".

### 3.5 The condition for the best coefficients

At the minimum, the derivative is zero. Let's find it, first for a single member. The loss depends on $p$, $p$ depends on $z$, and $z$ depends on the coefficients. That's the chain rule in three parts.

1. **From the score to the probability.** The derivative of the sigmoid is $p(1 - p)$. (That's Exercise 3.2.)
2. **From the score to the loss.** If the member cancelled, the loss is $-\ln p$, and its derivative is $-\frac{1}{p} \cdot p(1 - p) = p - 1$. If the member stayed, the loss is $-\ln(1 - p)$, and you get $p$. Both cases fit into one expression: $p - y$.
3. **From the coefficients to the score.** If $b_0$ grows by 1, $z$ grows by 1. If $b_1$ grows by 1, $z$ grows by $x$.

Put together and added up over all members:

$$\frac{\partial L}{\partial b_0} = \sum_i (p_i - y_i)$$

$$\frac{\partial L}{\partial b_1} = \sum_i (p_i - y_i) x_i$$

All logarithms and powers have disappeared. What remains is "prediction minus reality", the residual you know from project 04. At the minimum, both sums are zero. Read them as sentences:

- $\sum p_i = \sum y_i$: **in total, the model predicts exactly as many cancellations as really happened.** If 56 members left, all predicted probabilities add up to 56.
- $\sum (y_i - p_i) x_i = 0$: **the errors have nothing to do with the visits any more.** If they did, the model could still improve by counting visits more or less.

These are the same two conditions as in linear regression ([project 04, Section 5.1](../04_linear-regression-house-prices/CONCEPTS.md)). Only the curve in between is a different one.

### 3.6 Walking to the minimum

In linear regression, you could solve these conditions for $b$. Here you can't: $b$ sits in the exponent of every single member, and no algebra gets it out. So the computer **walks**.

Start with the slope 0. Then everybody gets $p = 0.5$. The residual $y - p$ is +0.5 for people who cancelled and −0.5 for people who stayed. Multiply it with the visits, counted from the middle:

| Visits | From the middle | y − p | Product |
|---|---|---|---|
| 0 | −2.5 | +0.5 | −1.25 |
| 1 | −1.5 | +0.5 | −0.75 |
| 2 | −0.5 | −0.5 | +0.25 |
| 3 | +0.5 | +0.5 | +0.25 |
| 4 | +1.5 | −0.5 | −0.75 |
| 5 | +2.5 | −0.5 | −1.25 |
| Sum | | | −3.5 |

The sum isn't zero, so this isn't the minimum yet. Its sign tells you the direction: the slope must become negative. But how far should you go?

**Small steps (gradient descent).** Always go a tenth of this sum: to −0.35, then to −0.55, then to −0.69. After 20 steps you're at −1.17. It works, but it's slow, and somebody has to choose the tenth.

**Clever steps (Newton).** Also ask how fast the sum *changes* if you move $b$. That's the second derivative, the curvature of the valley:

$$H = \sum_i p_i (1 - p_i) x_i^2$$

The visits are counted from the middle again. At the start, the curvature is $0.25 \cdot 17.5 = 4.375$. So if you move $b$ by 1, the sum changes by about 4.4. You want it to change by 3.5. So the right step is $-3.5/4.375 = -0.8$. Then you calculate everything again:

| Step | Slope b | Sum | Curvature | Log-loss |
|---|---|---|---|---|
| 0 | 0 | −3.50 | 4.38 | 4.159 |
| 1 | −0.80 | −0.69 | 2.23 | 2.607 |
| 2 | −1.11 | −0.14 | 1.41 | 2.485 |
| 3 | −1.21 | −0.01 | 1.22 | 2.478 |
| 4 | −1.214 | 0.00 | 1.20 | 2.478 |

After four steps, nothing moves any more. **That's the coefficient that `fit` gives you: −1.214.** (Without the shift to the middle, the model is $z = 3.04 - 1.214 \cdot \text{visits}$.)

![Log-loss for every slope between −3 and 0.3. It is a single valley. The first step goes from slope 0 to −0.8, the second one almost to the bottom.](img/valley.svg)

With twenty features it's the same: the sum becomes a list of twenty sums, and the curvature becomes a table. The default solver of scikit-learn (L-BFGS) is something in between. It doesn't calculate the curvature but estimates it from its last steps. If you ever see the warning "failed to converge", it ran out of steps before the sums were close enough to zero. Scaled features usually solve that.

**Is there only one minimum?** All parts of the curvature are positive, so the valley is bent upwards everywhere. Such a curve has only one lowest point. The start doesn't matter, and every computer finds the same coefficients. That's a luxury: k-means (project 10) and neural networks don't have it.

**Who steers?** The factor $p(1 - p)$ is 0.25 for a member with 50 %, but only 0.01 for one with 99 %. People the model is already sure about (and right) hardly move the coefficients. The doubtful cases do.

### 3.7 When the coefficients run away

Change one thing: now the member with 2 visits left, and the one with 3 visits stayed. The visits separate both groups perfectly. Which slope is the best one?

| Slope | −1 | −3 | −10 |
|---|---|---|---|
| Log-loss | 1.51 | 0.43 | 0.01 |

Steeper is always better, so the minimum is at minus infinity. The computer stops somewhere on its way, with some huge number. This happens when you have few rows and many features, so in BCI almost always.

The remedy is **regularisation**: large coefficients have to pay rent.

$$L + \frac{1}{2C} \sum_j b_j^2$$

Now a steeper curve is only worth it if it improves the log-loss by more than its rent. The number $C$ says how generous you are: **small $C$ means high rent and small coefficients, large $C$ means almost free coefficients.**

This isn't an exotic option. **scikit-learn does it by default**, with $C = 1$. For our six members, you'd get −0.77 instead of −1.21. With thousands of customers, the log-loss is a sum of thousands of parts, and the rent hardly matters.

💡 From version 1.10 on, scikit-learn calls this parameter `alpha`, and `alpha` is $1/C$. So there, a *large* number means high rent. The old name `C` still works for now, but it prints a warning.

Two consequences. The rent depends on the *size* of the coefficients, and that depends on the units: another reason to scale. And the intercept pays no rent, so the sentence "in total, the model predicts as many cancellations as really happened" stays true.

**🔒 Milestone 3 — the naive competitor.** What does "nobody cancels" reach in your data? Which second naive model could you build that gives *probabilities* instead of yes and no, and what is its log-loss? Your model must beat both.

**In BCI:** one of the simplest decoders for motor imagery is exactly this model: a few features from the EEG, a weighted sum, a sigmoid. With 100 trials and 200 features, Section 3.7 decides about success or failure.

**✏️ Exercise 3.1** · *Milestone 3 · core* — Four members with 0, 1, 2 and 3 visits. The first and the third one cancelled, the others stayed. Start with $b_0 = 0$ and $b_1 = 0$. (a) Calculate both sums from Section 3.5, written with $y - p$. (b) Make one step: add 0.2 times each sum to its coefficient. (c) Calculate the four new probabilities and the log-loss before and after. (d) Which way does $b_0$ want to go now, although it was content before?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — Show that the derivative of $p = 1/(1 + e^{-z})$ is $p(1 - p)$. For which $p$ is the curve the steepest?

**✏️ Exercise 3.3** · *Milestone 3 · quick* — Somebody shows you a model for 40 rows and 200 features. All training rows are classified correctly, and some coefficients are larger than 500. What has happened, and what do you recommend?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.4, 3.5, 3.6 and 🔥 3.7 (Part D).

---

## 4. What counts as good?

*prepares **Milestone 4***

**The question.** The gym's model gave these ten members a probability. Later you find out who really cancelled:

| Predicted | 90 % | 80 % | 70 % | 60 % | 50 % |
|---|---|---|---|---|---|
| Cancelled | yes | yes | no | yes | no |

| Predicted | 40 % | 30 % | 20 % | 15 % | 10 % |
|---|---|---|---|---|---|
| Cancelled | no | yes | no | no | no |

How good is it?

### 4.1 Four kinds of cases

The gym calls everybody with at least 50 %:

| | Really cancelled | Really stayed |
|---|---|---|
| **Called** | 3 (hits) | 2 (false alarms) |
| **Not called** | 1 (missed) | 4 (left in peace) |

This is the **confusion matrix**. The English names are easy to mix up: "positive" and "negative" are what the *model* says, "true" and "false" say whether it was right. So a false positive is a false alarm.

### 4.2 Two questions in opposite directions

- **Precision:** "If the model raises an alarm, how often is it right?" $3/5 = 60$ %. This is what the person on the phone feels: how many calls are for nothing?
- **Recall:** "Of all people who cancel, how many does it find?" $3/4 = 75$ %. This is what the owner feels: how many leave without a call?

Both have the 3 at the top. Only the group at the bottom changes. If you lower the threshold, you find more people (recall rises), but you also call more people for nothing (precision usually falls).

**F1** squeezes both into one number, the harmonic mean:

$$F_1 = \frac{2 \cdot P \cdot R}{P + R}$$

Why not the ordinary mean? With a precision of 90 % and a recall of 10 %, the ordinary mean is 50 %, which sounds fine. F1 is 18 %. Like a chain, it's about as strong as its weaker link. But F1 assumes that both are equally important to you. Are they?

### 4.3 Precision depends on how many people leave

A model finds 80 % of the people who cancel and raises a false alarm for 20 % of those who stay. How good is its precision? You can't say yet. Take 1,000 members each:

| | Gym A (28 % leave) | Gym B (3 % leave) |
|---|---|---|
| Hits | 80 % of 280 = 224 | 80 % of 30 = 24 |
| False alarms | 20 % of 720 = 144 | 20 % of 970 = 194 |
| Precision | 61 % | 11 % |

It's the same model with the same recall. But in gym B, the few people who leave drown in the many who stay. So never compare the precision of two datasets without looking at their base rates. (This is Bayes' rule, told with people instead of a formula.)

### 4.4 All thresholds at once: ROC and AUC

Which threshold should you use for a comparison of two models? You can avoid the question by looking at all of them. Go through the ten members from the highest to the lowest score. For everybody who really cancelled, move one step up. For everybody who stayed, move one step to the right. That's the **ROC curve**:

![ROC curve as a staircase for ten members. A dashed diagonal shows guessing. Thresholds 0.5 and 0.3 are marked.](img/roc.svg)

The area below it is the **AUC**, and it has a meaning you can count. Take every pair of one member who cancelled and one who stayed: $4 \cdot 6 = 24$ pairs. In how many of them did the one who cancelled get the higher score?

- 90 % beats all six, and so does 80 %.
- 60 % beats five. It loses against 70 %.
- 30 % beats three: 20 %, 15 % and 10 %.

Together 20 of 24, so the AUC is 0.83. In words: *if you pick one person who left and one who stayed, the model puts them into the right order with a probability of 83 %.*

Why is that the area? Each step to the right belongs to one person who stayed. The height of the curve at this place is the share of leaving people who have already been passed, so of those with a higher score. Adding up these strips means counting the pairs.

So the AUC uses **only the order** of the scores. It doesn't look at the numbers themselves. Guessing gives 0.5.

💡 If the event is rare, also look at the **precision-recall curve**. The ROC curve divides the false alarms by the huge group of people who stay, so even many false alarms look small. The precision compares them with the hits. For this curve, guessing doesn't give 0.5 but the base rate.

**🔒 Milestone 4 — your paragraph about accuracy.** Accuracy is the share of right answers. Which accuracy does "nobody cancels" have, and how many people does it find? What does that say about a sentence like "our model is 80 % accurate"? Then choose the measure that answers the *team's* question, and say why.

**In BCI:** in a P300 speller, the rows and columns of a grid of letters flash one after the other. Of twelve flashes, only two contain your letter, so always saying "no" is right in 83 % of the cases. Papers with such data that only report accuracy tell you nothing.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Eight members with the scores 0.85, 0.70, 0.55, 0.45, 0.35, 0.30, 0.20 and 0.10. The first, the third and the fifth one cancelled. (a) Precision and recall for the threshold 0.5. (b) The same for the threshold 0.32. (c) The AUC by counting pairs.

**✏️ Exercise 4.2** · *Milestone 4 · quick* — A colleague says: "Our new model has a precision of 40 %, the old one had 60 %, so it got worse." The old one was tested in a year with 30 % cancellations, the new one in a year with 10 %. What do you answer?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 🔥 5.5 and 🔥 7.5 (Part D).

---

## 5. Whom do we call?

*prepares **Milestone 5*** · 🔁 *Answer review question Q01 before you read this section.*

### 5.1 The threshold comes from the costs

**The question.** A member has a predicted probability of 30 %. Should the gym call?

That's not a statistical question. It depends on what the errors cost. Suppose a call to somebody who would have stayed anyway costs 10 € (time, and it annoys people). Not calling somebody who then leaves costs 40 €. For a member with the probability $p$, compare what each decision costs on average:

- **Not calling:** with probability $p$ the member leaves. Expected cost: $p \cdot 40$.
- **Calling:** with probability $1 - p$ the call was for nothing. Expected cost: $(1 - p) \cdot 10$.

Call if not calling is more expensive: $40p \gt 10(1 - p)$, so $p \gt 10/50$. In general:

$$t = \frac{c_\text{alarm}}{c_\text{alarm} + c_\text{miss}}$$

Here $c_\text{alarm}$ is the cost of a false alarm and $c_\text{miss}$ the cost of a miss. If a miss is four times as expensive as a false alarm, the threshold is 20 %. The famous 50 % is only right if both errors cost the same.

You can also read it backwards, and that's useful if nobody knows the costs. A threshold of 10 % means: "we act as if a miss were nine times as bad as a false alarm". Ask the team whether this is what they want.

One condition: the predicted probabilities must be right. If the model says 30 % and means 15 %, the whole calculation is wrong (Section 7.2).

### 5.2 The best of many

Often people don't calculate the threshold. They try a hundred values and take the best one. To see the danger, forget the gym for a moment.

A hundred people each flip a coin 20 times. The best of them gets about 77 % heads (that's the average result if I simulate it). A talent? Let the same person flip again, and they get about 50 %. Nobody cheated. The first number was too good because you **picked the person for this number**. It's the "biggest gainer" from [project 02, Section 5.2](../02_descriptive-statistics-world-happiness/CONCEPTS.md).

The rule: **a number you've used for choosing can't be used for reporting.** After choosing, you need new flips.

### 5.3 Where do new flips come from?

You need data to choose on. The training predictions are no good, because the model has seen these rows. And the test set must stay closed until the end. The way out is to split the *training* data into five parts:

![Five models. Each one learns from four parts of the training data and predicts the fifth. Together, the predictions cover all training rows.](img/folds.svg)

Each model learns from four parts and predicts the fifth. At the end, every training row has a prediction **from a model that never saw this row**. These are called **out-of-fold predictions** (`cross_val_predict` in scikit-learn). You can try as many thresholds on them as you like.

**🔒 Milestone 5 — which data, and why?** Translate the coin story into your project. What are the hundred people? What is the first round of flips, what is the second one? Now suppose somebody reads the threshold from the curve of the *test set*: which number becomes too good? Is the model itself damaged, or something else? Two or three sentences, without this document.

**In BCI:** the threshold decides when a wheelchair moves. A false alarm is an accident, a miss is only a second attempt. So BCIs often work with high thresholds, and with a third option: "I'm not sure, wait for more signal".

**✏️ Exercise 5.1** · *Milestone 5 · core* — A call costs 5 €. If a member leaves, the gym loses 120 €. But a call only convinces every fourth person who wants to leave. (a) What does a call bring on average if the member has the probability $p$? (b) From which $p$ on is it worth it? (c) The gym finds a better script that convinces every second person. In which direction does the threshold move, and why?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — Ten people guess ten coin flips each. A single person gets 8 or more right with a probability of 5.5 %. How probable is it that at least one of the ten does?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.3, 5.4 and 🔥 5.5 (Part D).

---

## 6. What does a coefficient say?

*prepares **Milestone 6*** · 🔁 *Answer review questions Q02 and Q03 before you read this section.*

### 6.1 The odds ratio, counted by hand

Take the 200 members again:

| Contract | Cancelled | Stayed | Rate | Odds |
|---|---|---|---|---|
| Monthly | 48 | 72 | 40 % | 0.667 |
| Yearly | 8 | 72 | 10 % | 0.111 |

The **odds ratio** compares the two odds: $0.667/0.111 = 6$. In words: "With a monthly contract, the *odds* of cancelling are six times as high as with a yearly one."

And the probability? $40/10 = 4$. So it's wrong to say "six times as likely". Odds and probabilities are different scales, and this mistake is in many newspaper articles.

### 6.2 What this has to do with the model

Fit a logistic regression with this single yes/no column, and its coefficient is 1.79. Now calculate $e^{1.79}$: it's 6. That's no coincidence. **For every coefficient, $e^b$ is an odds ratio:** the factor by which the odds change when this feature grows by 1 and all others stay the same.

**🔒 Milestone 6 — why is that so?** This derivation is yours, it's only three lines long. Start with the model from Section 3.2. Solve it for the *odds*, not for $p$. Write down the odds of a member with the value $x$, and below it the odds of one with $x + 1$. Divide. Which rule for powers do you need? What happens to $b_0$? And why is the factor the same for every $x$, while the change in probability isn't?

### 6.3 Back to a probability

"The odds are multiplied by 6" says little to a retention team. They think in percent, and there the same factor looks different depending on where you start:

| Before | Odds | Times 6 | After |
|---|---|---|---|
| 10 % | 0.111 | 0.667 | 40 % |
| 50 % | 1 | 6 | 86 % |
| 90 % | 9 | 54 | 98 % |

The way back from odds to a probability is $p = \text{odds}/(1 + \text{odds})$. The same coefficient brings +30, +36 or +8 percentage points. That's the S-curve: steep in the middle, flat at the ends. So always say from where you start: "for a typical member with 10 %, it would rise to 40 %".

### 6.4 Four reading errors

1. **Compared with whom?** A category is always compared with the one you dropped, not with "normal" people ([project 04, Section 4.1](../04_linear-regression-house-prices/CONCEPTS.md)).
2. **Per what?** After scaling, "one more" means one standard deviation. If you want the effect of one month, divide the coefficient by the standard deviation *before* you apply $e$.
3. **All else equal?** If two features are twins, "all else equal" describes people who hardly exist, and the coefficients become unstable ([project 04, Section 4.2](../04_linear-regression-house-prices/CONCEPTS.md)).
4. **Not a cause.** Maybe people who already think about leaving *choose* the monthly contract. Then the contract isn't the reason. If the gym forced everybody into yearly contracts, the odds wouldn't simply fall by the factor 6. Finding out needs an experiment.

**In your project:** rewrite the odds-ratio part of your notes and check each sentence against these four points. The sentence should contain: compared with whom, per what, the word *odds*, and no "because".

**In BCI:** decoder weights have the same problem. A large weight doesn't prove that this electrode records the source of the signal (project 04, Section 4.2).

**✏️ Exercise 6.1** · *Milestone 6 · core* — Of 50 members with a personal trainer, 5 cancelled. Of 100 without one, 30 cancelled. (a) Calculate both rates and both odds. (b) What is the odds ratio of "no trainer" compared with "trainer"? How many times higher is the *rate*? (c) Which coefficient would a model with this single column find? (d) The owner says: "If we give everybody a trainer, cancellations fall to 10 %." What do you answer?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — "Months as a member" was scaled, its standard deviation is 24 months, and its coefficient is −0.8. What is the odds ratio per standard deviation, per month and per year?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3, 6.4 and 🔥 6.5 (Part D).

---

## 7. When one group is small

*prepares **Milestone 7*** · 🔁 *Answer review question Q04 before you read this section.*

### 7.1 What class weights do

**The question.** The log-loss is a sum over all members, and 144 of the 200 stayed. So most of the sum comes from them. Can you make the 56 others louder?

Yes: multiply each member's part of the loss by a weight. With `class_weight="balanced"`, the weight of a class is

$$w_c = \frac{n}{2 \cdot n_c}$$

Here $n$ is the number of all members and $n_c$ the number in this class. For the gym: $200/(2 \cdot 56) = 1.79$ for people who left, and $200/(2 \cdot 144) = 0.69$ for people who stayed. Check it: $56 \cdot 1.79 = 100$ and $144 \cdot 0.69 = 100$. Now both groups are equally loud.

It has the same effect as copying each cancellation about 2.6 times. Please notice what that means: **no new information has been added.** Only the emphasis has changed.

### 7.2 What makes a probability good?

A probability is a promise. "30 %" means: of all people who get 30 % from this model, about 30 % will really leave. You can check that. Sort the members into groups by their prediction, and compare:

| Predicted (about) | Members | Really cancelled |
|---|---|---|
| 10 % | 100 | 9 % |
| 30 % | 60 | 32 % |
| 70 % | 40 | 70 % |

This model keeps its promises. It's **calibrated**.

So there are two different qualities. The **right order**: people who leave get higher scores than people who stay. The AUC measures it, and "call the 20 members with the highest risk" needs nothing else. And the **right size**: the numbers mean what they say. The cost calculation in Section 5.1 needs that.

A model can have one without the other. If a model halves all probabilities, the order stays the same, but the promises are broken.

**🔒 Milestone 7 — predict before you run it.** (1) Go back to the first condition in Section 3.5 and put the weights into the sum. Which share of cancellations does the model now "believe" in? In which direction does the intercept have to move? (2) Think of a pair from Section 4.4. What happens to its order if both scores move by the same amount? (3) So which of the two qualities suffers? After that, an experiment: compare the balanced model at the threshold 0.5 with the unweighted one at a lower threshold. How different are they really?

**In BCI:** the P300 speller from Section 4 has this problem: two flashes with your letter, ten without. Weights are popular there, and people often forget that the output is no probability any more. That matters as soon as you add up evidence over several rounds.

**✏️ Exercise 7.1** · *Milestone 7 · core* — A model makes three groups of 20 members each: predicted 10 %, 30 % and 70 %. Really cancelled: 2, 9 and 10 people. (a) Where does the model keep its promises, where is it too low, where is it too high? (b) Is the order of the groups right? (c) The gym wants to call the 20 members with the highest risk. Does the bad calibration matter for that?

**✏️ Exercise 7.2** · *Milestone 7 · quick* — 1,000 members, 100 cancelled. Calculate both weights for `class_weight="balanced"`, and check that both groups get the same total weight.

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.3, 7.4 and 🔥 7.5 (Part D).

---

## 8. Why was the model wrong here?

*prepares **Milestone 8***

### 8.1 Taking a prediction apart

The score $z$ is a sum. So you can see what every feature has contributed. Suppose the gym's model is

$$z = -1.0 + 1.8 \cdot M - 0.6 \cdot V + 0.7 \cdot J$$

$M$ is 1 for a monthly contract, $V$ is the number of visits per week, and $J$ is 1 if somebody joined in January. Eva has a monthly contract, comes 3 times a week and joined in January:

| Part | Contribution |
|---|---|
| Start | −1.0 |
| Monthly contract | +1.8 |
| 3 visits | −1.8 |
| Joined in January | +0.7 |
| Score z | −0.3 |

The sigmoid turns −0.3 into 43 %. Now you can tell a story from the numbers: the contract speaks for leaving, the visits speak against it with the same strength, and January tips the balance a little. If she came only once a week, the score would be +0.9, so 71 %.

Without the features next to the prediction, you can't do this. A table with only "43 %, stayed" explains nothing.

### 8.2 Wrong, or unlucky?

The gym calls from 20 % on, so Eva gets a call. She would have stayed anyway. A false alarm. Was the model wrong?

It said 43 %. That means: of a hundred people like Eva, 57 stay. She's one of them. **A single case can't prove a probability wrong.** So distinguish three kinds of errors:

1. **Undecided.** The probability is near the threshold. The model didn't know and said so. There's nothing to repair here except with better features.
2. **Sure and wrong.** 3 %, and the person leaves. These are the interesting cases. Which feature pushed so strongly in the wrong direction? What would you have to know that isn't in the table? (Somebody moved to another city.)
3. **Strange data.** A value can't be right, or it's a very rare combination.

And count first: how many errors are false alarms, and how many are misses? Your explanation must fit the errors that are really in the table.

**🔒 Milestone 8 — ten customers, with their features.** Make a table with the most important features, the probability, your decision and the outcome. For each error: which kind is it? Which one or two features drove it? What would the model have needed to know? Then one sentence about the pattern, and one about what ten customers can't tell you.

**In BCI:** you'll do this with single trials. "The decoder was 97 % sure of *left*, and it was wrong" is a trial worth looking at. Maybe the person blinked, maybe they did the wrong movement. "52 % and wrong" is just noise.

**✏️ Exercise 8.1** · *Milestone 8 · core* — Use the model above. Finn: yearly contract, 0 visits, joined in May. Gina: monthly contract, 0 visits, joined in January. (a) Calculate the scores and probabilities. (b) Finn left, Gina stayed. Which of the two surprises the model more? Compare the losses from Section 3.4. (c) Which coefficient could be too large if many people like Gina stay?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. A colleague has a clean pipeline and says: "So there can't be any leakage." What do you answer? (§2)
2. Why does the model use a straight line on the log-odds scale and not on the probability scale? (§3)
3. Explain "likelihood" with six members of a gym. (§3)
4. The derivative of the log-loss contains only "prediction minus reality". What do the two conditions say in words? (§3)
5. Why does the computer have to walk to the solution, and why does it always arrive at the same place? (§3)
6. What does `C` do, and why do coefficients explode without it if two groups are perfectly separated? (§3)
7. Why can precision fall although the model hasn't changed? (§4)
8. What does an AUC of 0.83 mean for a pair of people? (§4)
9. Where does a threshold of 20 % come from? (§5)
10. Somebody got 43 % and stayed. Was the model wrong? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **A column without a trend.** The gym looks at the age of its members:

| Age | Members | Cancelled |
|---|---|---|
| under 25 | 60 | 24 |
| 25 to 50 | 80 | 8 |
| over 50 | 60 | 24 |

1. Calculate the three rates. Is the age a useful column?
2. Write −1, 0 and 1 for the three groups and fit a logistic regression with this single column. Which coefficient does it get? Use the two conditions from Section 3.5.
3. Somebody reads the table of coefficients and writes: "The age has no influence." What went wrong, and which plot would have prevented it?
4. Name two ways to give the age to the model so that it can use it.

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Who pays the rent?** The model for the six members in Section 3 is $z = 3.04 - 1.214 \cdot \text{visits}$. The visits have the mean 2.5 and the standard deviation 1.71.

1. Somebody scales the visits first. Which two coefficients give exactly the same predictions as before?
2. Somebody else counts the visits per *year*, so all values are 52 times as large. Which coefficient does the same model have now?
3. In Section 3.7, a coefficient $b$ pays the rent $b^2/2$ (with $C = 1$). Calculate the rent for the three versions.
4. So what does a penalty do to a feature with large numbers, and what to one with small numbers? Why is scaling more than a question of taste here?

**✏️ Exercise 3.4** · *Milestone 3 · optional* — **What the conditions promise.** A model knows two columns, "monthly contract" and "joined in January". It has an intercept and one coefficient for each of them. For the four groups it predicts:

| Contract | Joined | Members | Cancelled | Model says |
|---|---|---|---|---|
| Yearly | other | 60 | 6 | 3.7 |
| Yearly | January | 20 | 2 | 4.3 |
| Monthly | other | 100 | 32 | 34.3 |
| Monthly | January | 20 | 16 | 13.7 |

1. Add up the last two columns: for all members, for all monthly contracts, and for everybody who joined in January. What do you notice? Which condition from Section 3.5 is behind each result?
2. But in the single groups, the model is wrong. Why can't it do better?
3. Which additional column would repair all four groups at once?
4. A colleague says: "In total, the model predicts exactly as many cancellations as really happened. So it's a good model." Invent a useless model that can say the same.

**💻 Exercise 3.5** · *Milestone 3 · optional* — **How long may a step be?** Take the six members with the visits counted from the middle, and a single slope $b$. Start at 0 and walk as in Section 3.6: always go "step size times the sum".

1. Try the step sizes 0.1, 0.5, 1.5, 1.7 and 3. How many steps do you need until the slope stays close to −1.214 (within 0.005)?
2. What happens with 1.7 and with 3?
3. Close to the minimum, the sum is about "curvature times distance to the minimum". Show with this sentence that the step size must be smaller than 2/curvature, and calculate the limit.
4. Now walk with Newton steps, but start at −3 instead of 0. What happens? Does it contradict the sentence "there is only one minimum"?

**✏️ Exercise 3.6** · *Milestone 3 · optional* — **Why not squared errors?** You could also give the S-curve the loss from project 04, $(p - y)^2$.

1. Calculate its derivative with respect to the score $z$. (Exercise 3.2 helps.)
2. A member stayed, so $y = 0$. Calculate this derivative and the one of the log-loss for the predictions 50 %, 88 % and 99.3 %.
3. A model is completely sure and completely wrong. Which of the two losses corrects it, and what does the other one do?
4. What does that mean for the walk to the minimum?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Red, yellow, green.** The people at the front desk don't like percentages. So the ten members from Section 4 get colours: red from 60 % on, yellow from 30 % on, green below that.

1. Calculate the AUC of the colours. If both people of a pair have the same colour, the pair counts half. Why is that fair?
2. The result is *higher* than the 0.83 for the percentages. How can a score with less information be better?
3. Now there are only two colours: red from 50 % on, otherwise green. Calculate the AUC again. Show that it's the mean of two shares: leaving members who are red, and staying members who are green.
4. Somebody gives the AUC function the yes/no predictions of a model instead of the probabilities. What do they get?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **What is a model worth?** Suppose that the probabilities in Section 7.2 are exactly right: 100 members with 10 %, 60 with 30 % and 40 with 70 %. A miss costs 40 €, a false alarm 10 €.

1. Calculate the expected costs if the gym calls nobody, everybody, or everybody from 20 % on.
2. Without a model, the gym would take the better one of the first two. So how much is the model worth for these 200 members?
3. There's only time for 50 calls. Whom do you call, and what does the lack of time cost?
4. What would a perfect prediction be worth? Which share of it does this model reach?

**💻 Exercise 5.4** · *Milestone 5 · optional* · 🔁 — **How lucky is the best one?** Back to the coins from Section 5.2.

1. Simulate the best result among 10, 100 and 1,000 people with 20 flips each.
2. And among 100 people with 200 flips each. What helps more against a lucky winner, fewer people or more flips?
3. Now the hundred people *share* 18 of their 20 flips, and only the last two are their own. Predict the best result before you simulate it.
4. A gym tries the thresholds 30 %, 31 %, 32 % and so on. Are these more like the people in (1) or like those in (3)?

**✏️ Exercise 6.3** · *Milestone 6 · optional* · 🔁 — **Two ways to say "more often".**

1. Calculate the odds ratio and the ratio of the rates for three changes: 1 % → 3 %, 10 % → 40 %, 60 % → 90 %.
2. When are both almost the same? Show it with the formula for the odds.
3. Now describe the second change by the people who *stay*: 90 % → 60 %. What happens to both numbers?
4. A newspaper reads "odds ratio 6" and writes "six times as likely". For which kind of event is that almost right, and for which is it impossible?

**✏️ Exercise 6.4** · *Milestone 6 · optional* — **Trading coefficients.** Take the model from Section 8.1: $z = -1.0 + 1.8 \cdot M - 0.6 \cdot V + 0.7 \cdot J$.

1. How many more visits per week make up for a monthly contract?
2. By which factor do the odds change if somebody comes twice more per week?
3. Compare a member with "monthly contract, joined in January" with one with "yearly contract, joined in May" and equally many visits. Calculate the odds ratio in two ways.
4. Somebody uses a column for the *yearly* contract instead of the monthly one. Which coefficient does it get? What happens to the intercept and to the predictions?

**✏️ Exercise 7.3** · *Milestone 7 · optional* — **Copies.** Instead of using weights, somebody copies rows: every member who cancelled appears three times in the table.

1. They copy first and split into training and test data afterwards. What is wrong with the test? Think of a model that simply remembers all rows.
2. What would be the right order? Should the test rows be copied as well?
3. Somebody copies *all* rows ten times. What happens to the coefficients (without a penalty), and what to their standard errors ([project 04, Section 7.1](../04_linear-regression-house-prices/CONCEPTS.md))?
4. 56 people have cancelled. After copying, the table contains 168 of them. How many people can the model learn from?

**✏️ Exercise 7.4** · *Milestone 7 · optional* · 🔁 — **The model moves.** The model was trained in a gym where 28 % cancel. Now a second gym uses it, where only 10 % cancel. Otherwise people are alike: those who leave look like the leaving members of the first gym, and those who stay look like the staying ones.

1. Calculate the odds of cancelling for a random member in both gyms. By which factor do they differ?
2. For a member of the second gym, the model says 40 %. What is the right probability? What about 20 % and 90 %?
3. The second gym wants to call everybody from 20 % on. To which number of the *old* model does that correspond?
4. What do you have to know about the second gym for this correction, and what don't you have to know?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Compared with whom?** In Section 8.1, Eva's three visits contribute −1.8, as much as her contract. But nearly everybody comes sometimes. So compare her with a *typical* member: 60 % have a monthly contract, 2.5 visits are average, and 20 % joined in January.

1. Put these averages into the model. Which score and which probability do you get?
2. For each feature, calculate how much Eva differs from the typical member: coefficient times (her value − average). Check that the typical score plus the three differences gives Eva's score.
3. What speaks most strongly for Eva leaving now? What has become of her visits?
4. Both tables are right. Which one would you give to the person who calls her?

## Extra hard

**🔥 Exercise 3.7** · *Milestone 3 · extra hard* — **Perfect separation by pure luck.** In this gym, everybody cancels or stays by coin flip. How often can a model still separate the two groups perfectly?

1. Six members all have different numbers of visits. Of the 64 possible results, how many can be separated perfectly by a limit on the visits? (The results "everybody stays" and "everybody leaves" count as well.)
2. Now four members with *two* features: four points in a plane, no three of them on a line. How many of the 16 results can a straight line separate?
3. For $n$ points and $d$ coefficients (including the intercept), Cover found in 1965 how many results can be separated:

$$2 \sum_{k=0}^{d-1} \binom{n-1}{k}$$

Check it with questions 1 and 2. Then show that for $n = 2d$ exactly half of all results can be separated.

4. A BCI session has 40 trials. How likely is a perfect separation by pure luck with 10, with 19 and with 30 features? (Use the computer.)
5. What do you think now when you read "our decoder gets all 40 training trials right"?

<details>
<summary>Hint</summary>

For question 3: the numbers n−1 over k are symmetric, and all of them together add up to 2 to the power of n−1. Where is the middle?

</details>

**🔥 Exercise 5.5** · *Milestones 4, 5 · extra hard* — **Two models, one AUC.** The ROC curves of two models consist of straight pieces. The first number of each point is the share of the staying members who are called for nothing, the second number is the recall:

- Model A: (0, 0) → (0, 0.4) → (1, 1)
- Model B: (0, 0) → (0.6, 1) → (1, 1)

1. Draw both curves, and show that both have the AUC 0.7.
2. Of 1,000 members, 280 will cancel. There's time for 100 calls. How many of the 280 does each model find?
3. Now there's time for everybody, and a miss is nine times as expensive as a false alarm. Which point on which curve is the cheapest?
4. Show that all points with equal costs lie on a straight line in this picture. How steep is it in question 3, and in which direction do the costs fall?
5. You may use both models together. How do you get a curve that is never worse than A or B, and better than both in between? Calculate its AUC.

<details>
<summary>Hint</summary>

For question 5: what happens if you flip a coin for each member and then follow the decision of A at one threshold or the decision of B at another one?

</details>

**🔥 Exercise 6.5** · *Milestone 6 · extra hard* — **The odds ratio changes, and nobody cheated.** Another gym has as many athletes as beginners. In both groups, half of the people have a monthly contract. The rates of cancelling:

| Group | Yearly | Monthly |
|---|---|---|
| Athletes | 1/10 | 4/10 |
| Beginners | 1/2 | 6/7 |

1. Calculate the odds ratio of the contract, separately for athletes and beginners.
2. Now forget the groups, mix everybody and calculate it again. What do you notice?
3. In [project 04, Section 5.4](../04_linear-regression-house-prices/CONCEPTS.md), a missing feature changes a coefficient only if it's connected with yours. Is it connected here? Why does the coefficient change anyway?
4. Which measure of the difference between the two contracts *is* simply the mean of both groups?
5. Two studies about the same contract publish the coefficients 1.8 and 1.4. One of the models has more features. Does the contract have different effects in the two studies?
6. In an experiment, each person notices a stimulus from a certain strength on, some people earlier, some later, and each single curve is steep. What does the average curve over all people look like?

<details>
<summary>Hint</summary>

Draw two S-curves with the same steepness, one shifted to the side. Then draw the mean of their heights at each place.

</details>

**🔥 Exercise 7.5** · *Milestones 4, 7 · extra hard* — **The ceiling.** Suppose that you know the *true* probability of every member: for one half of them it's 20 %, for the other half 60 %. A model that says exactly these numbers is perfect. With this knowledge, nobody can do better.

1. Which AUC does the perfect model have? Which accuracy, if it predicts "leaves" from 50 % on?
2. A colleague reports an AUC of 0.85 for these members. Name three possible explanations.
3. Would a better algorithm help? What has to change so that a higher AUC becomes possible?
4. For which true probabilities would the perfect model reach an AUC of 1?
5. In an experiment, people imagine a movement of the left or the right hand. In 10 % of the trials they imagine the wrong one without noticing it. What is the best accuracy a decoder can reach? What do you measure if the decoder reads the brain correctly in 95 % of the trials?

<details>
<summary>Hint</summary>

For question 1, take 200 members and count: how many people leave and how many stay in each half? Then compare pairs as in Section 4.4. Equal scores count half.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** The gym has tested a model on 1,000 members, and 120 of them have cancelled. The report says:

- **A.** "The strongest column is *reminders to return the locker key*. Almost everybody with a reminder has cancelled. So from now on, we send fewer reminders."
- **B.** "On the training data, the log-loss is 0.00, and the largest coefficient is 640. The model has understood our members."
- **C.** "The solver didn't converge. So we started it from ten different points and kept the best result."
- **D.** "Recall 67 %, precision 75 %, accuracy 96 %."
- **E.** "In our second gym, only 3 % of the members cancel. There, the precision is 40 % instead of 75 %. So the model works worse there."
- **F.** "A miss costs us 90 €, a false alarm 10 €. We have checked that the probabilities are calibrated. So we call everybody from 10 % on."
- **G.** "Member 417 got 35 % and stayed. So the model was wrong here."
- **H.** "The old and the new model have the same AUC. So it doesn't matter which one we use."
- **I.** "Of the members with a yearly contract, only 10 % cancel. If we sell only yearly contracts, cancellations will fall to 10 %."

1. One statement is fine. Which one? What is wrong with the other eight?
2. The three numbers in D can't all be true. Which accuracy belongs to the other two?
3. Show that a precision of 40 % is exactly what you would expect in E if the model works as well as before.

<details>
<summary>Hint</summary>

For questions 2 and 3, count people instead of using percentages. How many hits, misses and false alarms are there among the 1,000 members?

</details>
