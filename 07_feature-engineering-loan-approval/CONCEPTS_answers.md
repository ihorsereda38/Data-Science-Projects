# 07 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $\ln a - \ln b$.
2. $4 + 4 - 2 \cdot 3 = 2$. The difference moves less than each of the two numbers alone.
3. Pick one person of each kind. With a probability of 75 %, the model gives the higher score to the right one.

## 1. Measuring

**1.1**
(a) A: mean 0.71, range 0.20. B: mean 0.74, range 0.18. Differences: 0.03, 0.02, 0.04 and 0.03, so mean 0.03 and range only 0.02.
(b) "B is better on these splits." It wins every single time. That A and B overlap doesn't matter, because the overlap comes from easy and difficult splits. (Whether B is better *in general* is another question. Section 7.2 answers it.)
(c) Hardly anything. The difference of 0.03 is much smaller than the range of 0.20 that comes from the splits alone. The colleague must repeat the comparison on the same splits.

## 2. Gaps

**2.1**
(a) $-1 + 0.5 \cdot 3 + b_2 = 0$, so $b_2 = -0.5$.
(b) $-1 + 0 + b_2 = 0$, so $b_2 = 1$.
(c) The same: the score is 0, so 50 %. The indicator has compensated for the other filling value.
(d) $z = -1 + 1.5 = 0.5$, so 62 %. It would treat Eli like a person who really has the median income, and it would be too optimistic.

## 3. Scales

**3.1**
(a) Twice as much is one step on the $\log_2$ scale: +0.6. Eight times as much are three steps: +1.8.
(b) $e^{0.6} = 1.8$ and $e^{1.8} = 6.0$.
(c) The log model: from 2 to 4 it's +0.6, from 20 to 22 only $0.6 \cdot \log_2 1.1 = +0.08$. The other model gives +0.2 both times. So for the log model, 2,000 € more change a lot for a poor person and almost nothing for a rich one.

**3.2** It can't build (b), (d) and (e): a quotient, a square and a logarithm. (a) and (c) are sums and differences of existing columns. The model gets them for free by choosing its coefficients.

## 4. Categories

**4.1**
(a) $3/4 = 0.75$.
(b) $(3 + 4 \cdot 0.6)/(4 + 4) = 0.675$.
(c) For each approved row, the others contain two approved and one rejected application: 0.67. For the rejected row, all three others were approved: 1.0. So the *rejected* row gets the highest value.
(d) No. The column still gives away the answer, only upside down: within one postcode, "lower" means "approved". A flexible model can use that. If you take large pieces, all rows with this postcode in one piece get the same value. Then a single answer is no longer visible in it. Smoothing makes the rest of the effect even smaller.

**4.2**
(a) Ordinal, because there's a real order. If you doubt that the steps are equally large, take one-hot. There are only four values.
(b) One-hot. Colours have no order.
(c) Target encoding with smoothing and cross-fitting. One-hot would need 899 coefficients. The 40 cities with one row are pulled almost completely to the average, which is right. Another way is to put rare cities into one group, "other".

## 5. Interactions

**5.1**
(a) Without a lift: $z = 1 - 0.4 \cdot F$. With a lift: $z = 1.5$, on every floor.
(b) The lift cancels the penalty of each floor completely. The product's coefficient is the difference between the slopes 0 and −0.4.
(c) That each floor costs the same in every house. It would find a compromise between 0 and −0.4, which is wrong for both kinds of houses.
(d) It's the advantage of a lift for a flat *on floor 0*, where nobody needs it much. On the fifth floor the advantage is $0.5 + 0.4 \cdot 5 = 2.5$.

## 6. Selection

**6.1**
(a) L1: 1.5, 0, 0.4 and −0.9. L2 divides by 1.5: 1.33, −0.2, 0.6 and −0.93.
(b) L1 uses three features, L2 uses all four.
(c) The numbers in the column become 1,000 times smaller, so the coefficient must become 1,000 times larger to have the same effect. The rent is then huge, and L1 throws the feature out, although it contains the same information. That's why you scale first.

**6.2** They're twins. Each one can replace the other, and small differences between the splits decide which one is taken. In the report: "One of these two columns is needed, and it doesn't matter much which one. We keep income, because it's easier to get." Don't write that "tax paid" is unimportant.

## 7. Ablation

**7.1**
(a) One part tests, nine parts train: $1/9 = 0.11$.
(b) Naive: $0.030/\sqrt{100} = 0.0030$. Corrected: $0.030 \cdot \sqrt{0.01 + 0.11} = 0.0104$.
(c) 6.7 times and 1.9 times. With the honest number: "It probably helps, but we can't quite tell it apart from chance."
(d) To $0.030 \cdot \sqrt{1/9} = 0.010$. It hardly gets any smaller, no matter how long the computer works. Only more applications would help.

## 8. The final set

**8.1** The best set has 0.755, minus 0.010 is 0.745. The simplest set above this limit has 9 columns (0.752). The set with 5 columns is below it.

## 9. BCI bridge

**9.1**
(a) $\ln 2 - \ln 6 = \ln \frac{2}{6} = -1.10$. C3 is weaker.
(b) Doubled amplitudes mean four times the power. Every log power grows by $\ln 4 = 1.39$. The difference stays at −1.10, because the same number is added on both sides.
(c) C3: $2/8 = 25$ %. C4: $6/16 = 37.5$ %. The direction is the same, but the contrast is smaller (a factor of 1.5 instead of 3), because C4 is also stronger in the other bands.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) From $0.00003 = 0.00213 + 0.00207 - 2C$ follows $C = 0.002085$. Divided by both standard deviations, that's a correlation of 0.99. The two models are good and bad on almost exactly the same parts. (2) The covariance is 0, so the variances add up: 0.0042. The standard deviation is 0.065, twelve times as large as your 0.0055. (3) The variance of a mean falls with the number of values. So the colleague needs 0.0042/0.00003 = 140 times as many. Your five parts are worth as much as 700 separate ones. (4) If the two models had nothing in common, so that a part that is hard for one says nothing about the other. The covariance would be 0. In practice this hardly ever happens, because strange applications are difficult for every model.

*In BCI:* that's why each person tests both methods. A paired comparison with ten people can show what two separate groups with hundreds of people couldn't.

**2.2** (1) With a gap 6 of 177 = 3 %, without a gap 414 of 423 = 98 %. (2) The two shares are 171/180 = 95 % and 414/420 = 98.6 %. The mean is 0.97. (3) The bank agrees on an interest rate only *after* it has decided to give the loan. So the gap is a consequence of the decision: target leakage. For a new application, this column is empty for everybody, and the feature is worth nothing. (4) "When does this gap come into being: before the decision, or because of it?"
- *Income:* before. The applicant left it empty.
- *Date of the first instalment:* because of it. Only approved loans have one.
- *Reason for the rejection:* because of it. Here a gap means "approved".
- *Phone number of the employer:* you have to ask. If the form asks everybody for it, it's fine. If the bank only asks when it has doubts, the gap already contains a part of the decision.

(5) "Reaction time is empty" is the answer itself with another name. If this column, or anything calculated from it, gets into the features, the decoder looks perfect and has learned nothing about the brain.

**3.3** (1)

| | 0 € | 500 € | 2,000 € | 4,000 € |
|---|---|---|---|---|
| x in € | 0 | 6.2 | 7.6 | 8.3 |
| x in thousand € | 0 | 0.41 | 1.10 | 1.61 |

(2) In €, the first step is 6.2 and the second one only 2.1. So this column mainly says "is there an income at all?" In thousand €, the steps are 0.41 and 1.20, so it mainly says "how much?" It's the same formula, but two different features. The unit has decided it, and nobody has thought about it. (3) The first column is 1 if there's an income, otherwise 0. The second one is $\ln x$ if there's an income, and 0 otherwise. This 0 is only a placeholder. People without an income get their own level from the first column, as with the gaps in Section 2.2. (4) In €, all logarithms are larger by $\ln 1000 = 6.9$, but only for people with an income. Their scores grow by $6.9 \cdot b_2$. For exactly these people, the first column is 1. So its coefficient falls by the same amount, and all predictions stay the same.

**3.4** (1) −1.39, −0.69, 0, 0.69 and 1.39. (2) Against $\log_2$ of the income. There, each step to the right is one doubling, and each time the log-odds rise by 0.69. Against the income itself, you get a curve that rises steeply at first and then gets flatter and flatter. (3) Each doubling of the income doubles the odds, because $e^{0.69} = 2$. (4) It's too optimistic at both ends (30 % instead of 20 %, 85 % instead of 80 %) and too pessimistic in the middle (42 % instead of 50 %, 59 % instead of 67 %). If you put a straight line through a curve that bends downwards, the line lies above the curve at both ends and below it in the middle. Such a pattern in the errors tells you that the scale is wrong. (5) Only training rows, and in cross-validation only the training part. The picture contains the answers, so looking at it is already learning.

**4.3** (1) My simulation (40 repetitions) gave:

| Postcodes | none | 2 | 20 | 60 | 200 | 600 |
|---|---|---|---|---|---|---|
| Rows in each | – | 300 | 30 | 10 | 3 | 1 |
| AUC | 0.74 | 0.73 | 0.75 | 0.79 | 0.89 | 1.00 |

(2) The fewer rows share a rate, the more each row finds its own answer in it. With 300 rows, one answer disappears in the crowd. With 3 rows, it's a third of the rate. With 600 postcodes, the column *is* the answer. (3) No. +0.015 looks like a usual, small success. You can't recognise a leak by the number, only by the way the column was built. So for each column, ask: "could this row have influenced its own value?" And test every method with a column of random numbers. It must not help.

**4.4** (1) The measured rate is the true rate plus noise. So your estimate misses the true rate by $w$ times the noise, and by $1 - w$ times the distance between the true rate and $r$. These two mistakes have nothing to do with each other. So the squares add up on average, and the mixed term disappears: $w^2 \sigma^2/n + (1 - w)^2 \tau^2$. (2) The derivative is $2w \sigma^2/n - 2(1 - w)\tau^2$. Set it to zero:

$$w = \frac{\tau^2}{\tau^2 + \sigma^2/n} = \frac{n}{n + \sigma^2/\tau^2}$$

So $m = \sigma^2/\tau^2$. It compares the noise of a single application with the real differences between the postcodes. (3) With $\sigma^2 = 0.21$, you get $m = 21$, 233 and 2.3. If all postcodes are nearly the same, an unusual rate is probably only noise. Then you need many applications before you believe it. If postcodes are really very different, two or three applications are enough. (4) The noise alone has the variance 0.21/20 = 0.0105. You see 0.15² = 0.0225. The rest, 0.012, must be real. So $\tau = 0.11$ and $m = 0.21/0.012 = 17.5$. The group has told you how far you can trust a single member. This idea is called *empirical Bayes*.

*In BCI:* a new person has recorded only 20 trials. How much do you believe these trials, and how much the average of all earlier people? It's the same formula.

**5.2** (1) 15 points for employees and 23 points for self-employed people. In points: yes, it depends. (2) The log-odds are 1 and 2 for employees, −1 and 0 for self-employed people. The years add 1 in both groups, so the product gets the coefficient 0. (3) Both. "Interaction" always means "on this scale". The model works with log-odds, and there it doesn't need a product. But for the person at the desk, points are what counts. So always say which scale you mean. (4) For example 50 % and 70 % in one group, 75 % and 95 % in the other. That's 20 points each time, but the log-odds rise by 0.85 and by 1.85. (5) No. After 0 years, the employees are ahead (69 % and 23 %). After 10 years, the self-employed people are ahead (73 % and 88 %). A scale can stretch and squeeze distances, but it can't turn an order around. "No interaction" would mean that the distance between the two groups is the same everywhere. Then the same group would always be ahead.

*In BCI:* "feedback helps beginners more than experts" may only be a matter of scale, because nobody can get above 100 %. But "it helps beginners and disturbs experts" is a result on every scale.

**5.3** (1) 50 % everywhere. (2) 50 % for everybody. With $b_1 = b_2 = 0$, the predictions are right on average for all rows, for all rows with $A = 1$ and for all rows with $B = 1$. So all three conditions hold, and there's only one minimum. (3) The four scores must be 2.2, −2.2, −2.2 and 2.2. So the intercept is 2.2, $A$ and $B$ both get −4.4, and the product gets 8.8. Check the last group: 2.2 − 4.4 − 4.4 + 8.8 = 2.2. (4) Both columns are thrown away, and with them all the information. A check of single columns can't see an interaction. That's why Section 5.3 asks for a sentence with "it depends" and a reason: you have to *think* of it. (5) "Same currency: yes or no." It needs one coefficient instead of three, and everybody understands it.

*In BCI:* the brain reacts if a cursor moves to the wrong side. The side that the person wants says nothing about this reaction, and the side of the movement says nothing either. Only the comparison does.

**6.3** (1) 0.50. (2) The wrong way gives about 0.87, the right way about 0.51. (3) With 20 columns it's 0.60, with 1,000 rows 0.64. The mistake is large if many columns compete for few rows. Among 1,000 random columns with 100 rows, the best one has a correlation of about 0.32 with the approval, by pure luck. (4) The columns were chosen because they fit these 100 rows, including the rows that are tested later. The cross-validation only sees the second half of the work. It must contain every step that has looked at the answers. (5) That's 320 columns and 100 trials. With pure noise, this method gives an AUC of 0.81. So the paper hasn't shown anything yet. It may still have found something, but nobody can know it from this number.

**6.4** (1)

| Pair | Rent under L1 | Rent under L2 |
|---|---|---|
| 2 and 0 | 2 | 4 |
| 1.5 and 0.5 | 2 | 2.5 |
| 1 and 1 | 2 | 2 |
| 3 and −1 | 4 | 10 |

(2) 1 and 1. If the first one is $b$, the second one is $2 - b$. The derivative of $b^2 + (2 - b)^2$ is $2b - 2(2 - b)$, and it's zero for $b = 1$. So L2 always divides an effect equally among twins. (3) It doesn't care. As long as no coefficient is negative, the rent is always 2. Real twins are never perfect copies, so tiny differences decide. That's why the choice jumps from split to split. (4) Income and tax are twins and have shared one effect. Together they have 2.0, more than the years. So before you read coefficients, look for twins and read them together. (5) The L2 part makes twins share, so they stay or leave together. The L1 part still throws the useless columns out.

**7.2** (2) In 1,000 invented data sets, the naive result was beyond ±2 in 66 % of the cases. The corrected one never was. (3) Each additional coefficient also learns a bit of noise. So the random column makes the predictions slightly worse, here by 0.0015. (4) The naive formula treats the 50 differences as 50 independent experiments. But they all come from the same 600 rows. In one data set, the random column happens to fit a little better, in the next one a little worse, and all 50 splits see the same coincidence. So the differences agree with each other, and the formula takes that for certainty. The corrected formula hardly ever raises a false alarm. The price is that it also overlooks small, real gains. So "can't tell" never means "no effect".

**8.2** (1) 84 · 36 = 3,024. (2) The pairs aren't independent. Each rejected person is part of 84 pairs. If one of them has an unusually high score, dozens of pairs go wrong at the same time. (3) 0.1875/0.05² = 75. That's about as many as there are people, and nowhere near 3,024. (4) The question "how high do rejected people score?" is still answered by 36 people. You know the approved ones much better now, but that was never the bottleneck. With 500 of each, both sides are known well. So always count the *smaller* group. (5) Count the targets, not the flashes. 600 flashes contain only 100 targets, and these 100 decide how precise your AUC is.

**9.2** (1) Person A: from 10 to 8, so −20 %. Person B: from 5 to 3, so −40 %. (2) −0.22 and −0.51. Both are smaller than −0.69, because the background doesn't take part. (3) "Person B reacts twice as strongly." In reality, B only has less background. (4) From 10 to 10: nothing at all, although a lot has happened. (5) Look at the neighbours. The background changes slowly from one frequency to the next. So measure the power just below and just above the rhythm, and draw a smooth line through these points. What sticks out above the line is the rhythm. In B02, you'll see this shape in real data.

## Extra hard

**3.5** (1) $b_1 L + b_2 I + b_3 (L - I) = (b_1 + b_3) L + (b_2 - b_3) I$. So each model with three coefficients is also a model with two, and nothing new is possible. (2) $b^2 + b^2 = 2b^2$. (3) The new column gets $c$. For the same predictions, the loan needs $b - c$ and the income $-(b - c)$. The rent is $2(b - c)^2 + c^2$. The derivative, $-4(b - c) + 2c$, is zero for $c = \frac{2}{3}b$. Then the rent is $\frac{2}{9}b^2 + \frac{4}{9}b^2 = \frac{2}{3}b^2$. That's only a third of what it was. (4) No. Now the loan needs $b - c$ and the income $b + c$. The rent is $(b - c)^2 + (b + c)^2 + c^2 = 2b^2 + 3c^2$, and the cheapest choice is $c = 0$. The new column makes nothing cheaper here. (5) You have said: "I believe that the ratio is what matters. Make this direction cheap." The penalty is a prejudice, and you've changed the prejudice, not the information.

I simulated 80 applications in which only the ratio counts. With a strong penalty (`C` = 0.01), the AUC rises from 0.71 to 0.73, although the column contains nothing new. With a weak penalty (`C` = 100), both models reach 0.734. So try several penalties for both versions before you praise the column. If the gain disappears, the column was only a better penalty. That isn't useless: it's your knowledge about banks, written as a column. But then call it that.

**4.5** (1) An approved row sees 6 approvals among the other nine: 0.667. A rejected row sees 7: 0.778. (2) "Below 0.72 means approved." All ten rows are right. (3) They get 0.7, so the rule approves every one of them. The model with the perfect training result can't tell two people apart. (4) An approved row gets $(S - 1)/(n - 1)$, and a rejected row gets $S/(n - 1)$. New people get $S/n$. That's less than $S/(n - 1)$, because the number at the bottom is larger. And it's more than $(S - 1)/(n - 1)$: multiply both by $n(n - 1)$ and compare $S(n - 1)$ with $(S - 1)n$. The first one is larger, because $S$ is smaller than $n$. So a new person always gets a value that no training row has ever had. The model has learned to read a difference that only exists in the training data. (5) The column separates both groups perfectly. So the coefficient runs away, here to minus infinity ([project 06, Section 3.7](../06_logistic-regression-customer-churn/CONCEPTS.md)). (6) If one piece happens to contain more approvals, the other four contain fewer. So this piece receives a *lower* value. The column is still slightly upside down: in a simulation with 600 rows, its AUC on the training rows was 0.45 instead of 0.50. But now 120 rows share one value. It says something about the average of a piece and almost nothing about a single row. If every piece contains the same share of approvals (stratified), even this trace disappears.

*In practice:* this example comes from the paper about CatBoost (Prokhorenkova and others, 2018). Their program calculates each rate only from rows that stand *before* the row in a random order.

**6.5** (1) At $b = 0$, a small step improves the loss by the pull times the length of the step, and it costs $\lambda$ times its length. If the pull is smaller than $\lambda$, each step costs more than it brings, in both directions. So the coefficient stays at exactly 0. Under L2, the first step costs nothing, because the derivative of $b^2$ at 0 is 0. That's why every feature gets in there. (2) Each row contributes error times value. The variance of the error is 0.7 · 0.3 = 0.21, and the variance of a scaled column is 1. Over 600 rows, the variances add up to 600 · 0.21 = 126, and the root is 11.2. (3) $\lambda = 3 \cdot 11.2 = 33.7$. With $\lambda = 11$, each noise column gets in if it's beyond about one standard deviation. That happens in a third of all cases, so about 65 of the 200 get in. (4) $126 \cdot b \gt 33.7$, so $b$ must be larger than 0.27. The odds ratio is $e^{0.27} = 1.3$ per standard deviation. In a simulation, a feature of this size got in in about half of the cases. Everything quieter looks like noise to L1, even if it's real. (5) Four times the rows: the noise doubles (root of 4), but the pull grows fourfold. So $b \gt 0.13$ is enough. Half as many noise columns: 2.75 instead of 3 standard deviations, so $b \gt 0.25$. More rows help a lot. Removing noise columns helps only a little, because the loudest of many grows so slowly. (6) The variance of the error is 0.25, so the pull of a noise column scatters by $\sqrt{100 \cdot 0.25} = 5$. The price must be 3.1 · 5 = 15.5. A real feature pulls with $25 \cdot b$, so $b$ must be larger than 0.62: an odds ratio of 1.9. With 100 trials, you can only find strong effects among 320 columns. So don't let a program search blindly. Choose a few columns with your knowledge about the brain, for example C3 and C4 in the mu band.

**7.3** (1) A, B, C: +0.03, +0.04, +0.01. C, B, A: +0.05, 0, +0.03. So B is worth 0.04 or nothing. (2) A always brings 0.03. B brings 0.04 if it comes before C (three of the six orders), and otherwise 0. The average is 0.02. C brings 0.05 before B and 0.01 after it, so 0.03 on average. (3) In a single order, each row starts where the last one ended. So the changes of one order always add up to the whole gain, here 0.08. The three averages together are the average of six such sums, and each of them is 0.08. (4) Without A: 0.75 (−0.03). Without B: 0.78 (nothing lost). Without C: 0.77 (−0.01). So you can drop B for free, although its average is 0.02. B and C tell nearly the same story, and C tells it a little better. (5) *First:* is there any information in it? *Removed at the end:* do I still need it if I have everything else? *Average:* how do I divide the praise fairly? For the final set, the second question counts. (6) $2^6 = 64$, instead of the 7 rows of a normal ablation table. For the first two numbers, you need nothing, everything, each step alone and each step removed: 1 + 1 + 6 + 6 = 14.

This average over all orders is called the *Shapley value*. It comes from game theory: how do you divide a prize among people who have worked together? Programs such as SHAP use it to explain predictions.

*In BCI:* "how much does each electrode contribute?" is the same question. Neighbouring electrodes are twins like B and C, so "first" and "removed at the end" can give completely different answers.

**8.3** (1) E is fine: the gain is 2.4 times its uncertainty, and there was only one attempt.
- *A:* The rates contain the answers of the test rows. In Section 4.2, random postcodes brought exactly the same "success".
- *B:* Only the *logarithm* of the ratio is a difference of the two columns. The ratio itself isn't, so the model can't build it. It may help or not. You have to test it.
- *C:* With the product in the model, −2.0 is the difference at zero years. Depending on the other coefficient, it can disappear after some years, or turn around as in Section 5.1.
- *D:* "We can't tell them apart" doesn't mean "they're equal". See (3).
- *F:* The tax has a twin, the income. One of the two had to go.
- *G:* Repeating doesn't create new applications. See (2).
- *H:* The test set has helped to choose the columns. So 0.76 is the better one of two attempts, and nobody has tested the final model yet. Honest would be: "0.69 on the test set. Afterwards we tried another version."

(2) 1,000 repetitions with five parts are 5,000 splits. The standard deviation of the differences is $0.0003 \cdot \sqrt{5000} = 0.021$. The corrected standard error is $0.021 \cdot \sqrt{1/5000 + 1/4} = 0.011$. So the gain of 0.002 is only a fifth of its uncertainty. (3) About two standard errors in both directions: from −0.011 to +0.017. One of the two encodings may well be better by 0.01, and this experiment wouldn't notice it.
