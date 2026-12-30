# 06 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $\ln 3 + \ln \frac{1}{3} = \ln 1 = 0$. The two logarithms are equally far from 0, in opposite directions. And $e^{a+b} = e^a \cdot e^b$.
2. $1/x$ and $-1/(1 - x)$.
3. $0.5 \cdot 0.8 \cdot 0.9 = 0.36$.

## 1. Useful columns

**1.1**
- (a) Yes.
- (b) No. Only people who have cancelled get such a reminder. It's a consequence of the answer.
- (c) Yes, you know it early.
- (d) No, not in this form: the closing fee gives the answer away. The last bill *before* the prediction day would be fine.

## 2. Preprocessing

**2.1**
(a) The mean is 4, and the standard deviation is $\sqrt{8/3} = 1.63$. The test value becomes $10/1.63 = 6.1$.
(b) Now the mean is 6.5 and the standard deviation 4.56. The value becomes $7.5/4.56 = 1.6$.
(c) It told the model that such large values exist. It moved the mean towards itself and stretched the scale, so it looks almost normal. In real life, this member arrives later, and the model must cope with a 6.1.

## 3. The coefficients

**3.1**
(a) All probabilities are 0.5, so $y - p$ is +0.5, −0.5, +0.5 and −0.5. The first sum is 0. The second one is $0 \cdot 0.5 - 1 \cdot 0.5 + 2 \cdot 0.5 - 3 \cdot 0.5 = -1$.
(b) $b_0 = 0$ and $b_1 = -0.2$.
(c) The scores are 0, −0.2, −0.4 and −0.6.

| Visits | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Probability | 0.500 | 0.450 | 0.401 | 0.354 |
| Of what happened | 0.500 | 0.550 | 0.401 | 0.646 |

Before: $4 \cdot \ln 2 = 2.773$. After: $0.693 + 0.598 + 0.913 + 0.437 = 2.642$. The loss has fallen.

(d) Up. The probabilities now add up to 1.71, but two members really cancelled. So the sum of $y - p$ is +0.29. The new slope has lowered all probabilities, and the intercept must make up for it. That's why the solver has to go back and forth, or move both at the same time.

**3.2** Write $p = (1 + e^{-z})^{-1}$. The chain rule gives

$$\frac{dp}{dz} = \frac{e^{-z}}{(1 + e^{-z})^2}$$

Split this into two factors. The first one, $1/(1 + e^{-z})$, is $p$. The second one, $e^{-z}/(1 + e^{-z})$, is $1 - p$. The product $p(1 - p)$ is largest for $p = 0.5$, where it's 0.25. There the curve is the steepest.

**3.3** With 200 features you can separate 40 rows perfectly, even if the features are pure noise. Then steeper is always better, the coefficients run away, and the solver has stopped somewhere. "All training rows correct" means nothing here. Recommendation: a smaller $C$, chosen with cross-validation, fewer features, and a test on rows the model hasn't seen.

## 4. Metrics

**4.1**
(a) Three people are called (0.85, 0.70, 0.55), and two of them cancelled. Precision: $2/3 = 67$ %. Recall: $2/3 = 67$ %.
(b) Five people are called, and all three who cancelled are among them. Precision: $3/5 = 60$ %. Recall: 100 %.
(c) There are $3 \cdot 5 = 15$ pairs. 0.85 beats all five, 0.55 beats four and 0.35 beats three. That's $12/15 = 0.80$.

**4.2** The base rates are different, so you can't compare the two precisions. Guessing would have reached 30 % in the old year and 10 % in the new one. So the old model was twice as good as guessing, the new one four times. It may well be better. To find out, test both on the same data.

## 5. Threshold

**5.1**
(a) If the member wants to leave (probability $p$), the call saves 120 € in every fourth case, so 30 € on average. It always costs 5 €. Together: $30p - 5$.
(b) $30p \gt 5$, so from $p = 1/6 = 17$ % on.
(c) Down. A call now saves 60 € on average, so the threshold is $5/60 = 8$ %. If calling is worth more, it already makes sense for members with a smaller risk.

**5.2** All ten fail with the probability $0.945^{10} = 0.57$. So at least one succeeds in 43 % of cases. The "talent" is a matter of having enough candidates.

## 6. Odds ratios

**6.1**
(a) With a trainer: 10 %, odds $5/45 = 0.111$. Without: 30 %, odds $30/70 = 0.429$.
(b) The odds ratio is $0.429/0.111 = 3.9$. The rate is only 3 times as high.
(c) $\ln 3.86 = 1.35$ for a column "no trainer". For a column "trainer" it would be −1.35.
(d) That isn't shown. People who book a trainer are probably more motivated from the start. A trainer for people who don't want one may change nothing. You'd find out by giving trainers to members chosen by chance.

**6.2** Per standard deviation: $e^{-0.8} = 0.45$. Per month: $e^{-0.8/24} = 0.967$, so the odds fall by 3.3 % each month. Per year: $e^{-0.4} = 0.67$.

## 7. Class weights and calibration

**7.1**
(a) First group: 2 of 20 are 10 %, the promise is kept. Second group: 9 of 20 are 45 %, the model is too low. Third group: 10 of 20 are 50 %, the model is too high.
(b) Yes: 10 %, 45 %, 50 %.
(c) No. For "the 20 with the highest risk", only the order counts. But if the gym calculates with costs, the wrong sizes matter a lot.

**7.2** People who left: $1000/(2 \cdot 100) = 5$. People who stayed: $1000/(2 \cdot 900) = 0.556$. Check: $100 \cdot 5 = 500$ and $900 \cdot 0.556 = 500$.

## 8. Single cases

**8.1**
(a) Finn: $z = -1.0$, so 27 %. Gina: $z = -1.0 + 1.8 + 0.7 = 1.5$, so 82 %.
(b) Finn left, although the model only gave this 27 %: the loss is $-\ln 0.27 = 1.31$. Gina stayed, and the model gave this only 18 %: the loss is $-\ln 0.18 = 1.70$. So Gina surprises it more.
(c) The one for the monthly contract, the one for January, or the start value. One person can't tell you which. Take all members like Gina and compare the average prediction with the real rate, as in Section 7.2.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 40 %, 10 % and 40 %. The base rate is 28 %, and all three groups are large. So yes, this is one of the best columns the gym has. (2) Zero. Check it: with $b_1 = 0$ and 28 % for everybody, the predictions add up to 56, so the first condition holds. In the second condition, the youngest group counts with −1 and the oldest with +1. Both have the same error (24 − 16.8 = 7.2), so they cancel. Both conditions are fulfilled, and there's only one minimum. (3) A coefficient only answers the question "does the rate rise or fall *steadily*?" Here it falls and then rises. A bar chart with the rate per age group shows it at once. So look at the shape first, and at the coefficient afterwards. (4) One yes/no column per age group (without one of them), or an additional column that measures the distance from the middle, such as the squared one: 1, 0, 1.

**2.2** (1) One standard deviation is 1.71 visits, so the coefficient becomes −1.214 · 1.71 = −2.07. The new zero is a member with 2.5 visits, so the intercept is 3.04 − 1.214 · 2.5 = 0.005, almost 0. (2) −1.214/52 = −0.023. (3) 0.74 for visits per week, 2.15 for scaled visits, and 0.0003 for visits per year. (4) All three are the *same* model with the same predictions, but they pay different rents. A feature with large numbers needs only a tiny coefficient and lives almost for free. A feature with small numbers pays a lot and is pressed down. So without scaling, the units decide which features the model may use. Nobody wants that. If there's no penalty, all three versions give the same predictions, and scaling only helps the solver.

**3.4** (1) All members: 56 and 56.0. Monthly: 48 and 48.0. January: 18 and 18.0. The first one is the condition for the intercept. The other two belong to the two coefficients: in "errors times column, added up", a yes/no column simply picks the members with a yes. So the model is right on average in every group that has *its own column*. (2) It has three coefficients for four groups. On the log-odds scale, January must add the same amount to both kinds of contracts. In reality, January changes nothing for yearly contracts (10 % and 10 %) and a lot for monthly ones (32 % and 80 %). The model takes a compromise in between. (3) "Monthly contract *and* joined in January". Then there are four coefficients for four groups, and all four fit exactly. Such a column is called an interaction. (4) A model without any column that says 28 % to everybody. Its predictions also add up to 56, and it can't tell two members apart. The right total is only the first condition, and every logistic regression with an intercept fulfils it on its training data (without class weights).

**3.5** (1) 0.1 needs 36 steps, 0.5 only 8, and 1.5 again 20, because it jumps from one side of the valley to the other. (2) With 1.7, the slope jumps between −1.07 and −1.40 forever. With 3 it jumps wildly between −0.75 and −3.2. (3) Let $d$ be the distance to the minimum, $H$ the curvature and $s$ the step size. One step changes $d$ into $d - s \cdot H \cdot d = d(1 - sH)$. The distance only shrinks if $1 - sH$ lies between −1 and 1, so if $s \lt 2/H$. With $H = 1.20$ (last line of the table in Section 3.6), the limit is 1.67. That fits: 1.5 works, 1.7 doesn't. This also explains why scaling helps. If one feature has numbers a hundred times larger, its curvature is ten thousand times larger. The step has to be tiny because of this one feature, and all others crawl. (4) The slope jumps to +3.0, then to −57, and then away to infinity. At −3, most members have probabilities close to 0 or 1, so the curvature is only 0.13, a tenth of its value at the minimum. "Sum divided by curvature" becomes a giant step to the other side, where the curvature is even smaller. There's still only one minimum, but not every way of walking arrives there. From 0, Newton arrives without problems (the limit is about −2.5). Real solvers check after each step whether the loss has fallen. If not, they take a shorter step.

**3.6** (1) The chain rule gives $2(p - y) \cdot p(1 - p)$. (2)

| Prediction | 50 % | 88 % | 99.3 % |
|---|---|---|---|
| Log-loss | 0.50 | 0.88 | 0.993 |
| Squared error | 0.25 | 0.19 | 0.014 |

(3) The log-loss pushes the harder the more wrong the model is. The squared error does the opposite: the factor $p(1 - p)$ becomes tiny, so it hardly corrects the worst mistakes. It gives these members up. (4) The loss becomes almost flat far away from the minimum, so the walk hardly moves there. The curve isn't bent upwards everywhere any more, and with several members there can be more than one valley. The log-loss is made for the sigmoid: exactly the factor that causes the trouble cancels in Section 3.5.

**4.3** (1) Red: 3 leaving members and 1 staying. Yellow: 1 and 2. Green: 0 and 3. A red leaver beats 2 yellow and 3 green stayers and ties with 1 red one. That's 5.5 points, three times. The yellow leaver beats 3 green ones and ties with 2 yellow ones: 4 points. Together 20.5 of 24, so 0.85. If two members have the same colour, you have to guess who leaves first, and a guess is right in half of the cases. (2) By luck. The staying member with 70 % stood above the leaving one with 60 %. Now both are red, and a mistake has turned into half a mistake. With the border at 70 %, you'd get only 19/24 = 0.79. In general, colours throw information away. (3) Red: 3 leaving and 2 staying members, green: 1 and 4. The pairs give 3 · 4 + (3 · 2 + 1 · 4)/2 = 17 of 24, so 0.71. The two shares are 3/4 and 4/6, and their mean is also 0.71. It's always like that: the ROC curve of a yes/no score has only one corner, and the area below it is this mean. (4) The AUC of a single threshold, not of the model. It's usually too low and looks like a bad model. If an AUC surprises you, check first what you gave to the function.

**5.3** (1) *Nobody:* 10 + 18 + 28 = 56 misses, 2,240 €. *Everybody:* 90 + 42 + 12 = 144 false alarms, 1,440 €. *From 20 % on:* 10 misses and 42 + 12 = 54 false alarms, 400 + 540 = 940 €. (2) 1,440 − 940 = 500 €. "What is the AUC?" is a question for you. "What does it save us?" is the question of the owner, and now you can answer it. (3) The 40 with 70 %, and then 10 of the 30 % group. That leaves 10 + 50 · 0.3 = 25 misses and 12 + 7 = 19 false alarms: 1,190 €. The lack of time costs 250 €. If an additional employee costs less than that, it's worth it. (4) Perfect means no misses and no false alarms, so 0 €. It would be worth 1,440 €. The model reaches 500/1,440 = 35 % of that. That isn't bad: members with 30 % can't be predicted well by anybody who only knows this 30 %.

**5.4** (1) 67 %, 77 % and 85 %. (2) 59 %. Ten times more flips push the winner from 77 % down to 59 %, ten times fewer people only to 67 %. More data helps more than fewer candidates. (3) 55 %. The shared flips give everybody the same 50 % on average. Only two flips are left for luck, and among 100 people somebody always gets both right: (9 + 2)/20. (4) Like (3). The thresholds 30 % and 31 % make the same decision for almost all members, only the few people in between are treated differently. So a hundred thresholds are like a few independent candidates. The luck of the winner is smaller than in (1), but it isn't zero. The fewer members there are, the larger it gets.

**6.3** (1)

| Change | Odds ratio | Ratio of the rates |
|---|---|---|
| 1 % → 3 % | 3.06 | 3.0 |
| 10 % → 40 % | 6 | 4 |
| 60 % → 90 % | 6 | 1.5 |

(2) For rare events. With the rates $p_1$ and $p_2$, the odds ratio is

$$\frac{p_2}{p_1} \cdot \frac{1 - p_1}{1 - p_2}$$

If both rates are small, the second fraction is almost 1. (3) The odds ratio becomes 1/6: the same number, turned around. The ratio of the rates becomes 0.6/0.9 = 0.67, and not 1/4. So the odds ratio doesn't care whether you describe leaving or staying. The ratio of the rates does. (4) For rare events it's almost right. For events that happen in more than one sixth of the cases it's impossible, because six times this rate would be more than 100 %.

**6.4** (1) 1.8/0.6 = 3 visits. A member with a monthly contract who comes 5 times gets the same score as one with a yearly contract who comes twice. (2) The score falls by 1.2, so the odds are multiplied by $e^{-1.2} = 0.30$. (3) Add first: 1.8 + 0.7 = 2.5 and $e^{2.5} = 12.2$. Or multiply the two odds ratios: 6.05 · 2.01 = 12.2. (4) −1.8. The intercept becomes −1.0 + 1.8 = 0.8, because the new reference is a member with a monthly contract. All predictions stay the same. So the sign of a coefficient only makes sense together with the question "compared with whom?"

**7.3** (1) Copies of the same person can end up in the training *and* in the test data. A model that remembers all rows recognises them. Most leaving members in the test have a twin in the training data, so the recall looks wonderful. For new people, this model knows nothing. (2) Split first, then copy, and only the training rows. In cross-validation, that has to happen again inside every fold. The test must look like reality, so nothing is copied there. (3) The coefficients stay the same: every part of the loss appears ten times, and the lowest point of ten times a valley is at the same place. The standard errors shrink by $\sqrt{10}$, to a third. The computer believes that there are ten times as many people. Every interval becomes far too narrow, and useless columns become "significant". (4) 56. No copy tells you anything the original hasn't told you.

**7.4** (1) 0.28/0.72 = 0.389 and 0.10/0.90 = 0.111. The second one is 2/7 = 0.286 times as large. (2) What the features say about a person is the same in both gyms. Only the starting point is different. So multiply the odds by 0.286:

| Model says | Odds | Corrected | Probability |
|---|---|---|---|
| 20 % | 0.25 | 0.071 | 7 % |
| 40 % | 0.667 | 0.190 | 16 % |
| 90 % | 9 | 2.57 | 72 % |

(3) 20 % means odds of 0.25. In the old model, that belongs to odds of 0.25/0.286 = 0.875, so 47 %. If the second gym calls from 20 % of the *old* model on, it calls far too many people. (4) Only the base rate, so one number. You don't need to know who has cancelled. But the assumption has to be right that leaving members look alike in both gyms. If people leave the second gym for completely different reasons, no correction helps.

*In BCI:* a decoder may be trained with as many targets as non-targets and then used in a situation in which targets are rare. The same correction repairs its probabilities.

**8.2** (1) −1.0 + 1.8 · 0.6 − 0.6 · 2.5 + 0.7 · 0.2 = −1.28, so 22 %. (2) Contract: 1.8 · 0.4 = +0.72. Visits: −0.6 · 0.5 = −0.30. January: 0.7 · 0.8 = +0.56. And −1.28 + 0.72 − 0.30 + 0.56 = −0.30, Eva's score. (3) The contract, closely followed by January. The visits have shrunk from −1.8 to −0.3, because three visits are almost normal. In the first table, Eva was compared with somebody who never comes. (4) Probably the second one. It says what is *special* about Eva: "she has a monthly contract and started in January, and she comes about as often as others." The first table is fine for checking the calculation. Most programs that explain predictions use the second kind, so always look up which "typical" person they compare with.

## Extra hard

**3.7** (1) Sort the members by visits. A limit can lie before the first one, between two neighbours or after the last one, and the leaving people can be on either side of it. The results are "the first $k$ leave, the others stay" and the reverse. That's 12 different results of 64, so 19 %. (2) 14. With "all the same" (2), "one against three" (8) and "two against two" (6), you get all 16. Only two of them can't be separated. If the four points form a quadrilateral, these are the two results in which opposite corners belong together. If one point lies inside the triangle of the others, it's this point against the other three. (3) $n = 6$, $d = 2$: $2 \cdot (1 + 5) = 12$. $n = 4$, $d = 3$: $2 \cdot (1 + 3 + 3) = 14$. For $n = 2d$, the numbers $\binom{2d-1}{k}$ go from $k = 0$ to $2d - 1$. They're symmetric, and the sum takes exactly the first half of them. All together are $2^{2d-1}$, so half of them is $2^{2d-2}$. Times 2, that's $2^{2d-1}$, half of all $2^{2d}$ results. (4) With the intercept, $d$ is 11, 20 and 31. The probabilities are 0.2 %, exactly 50 % and 99.985 %. (5) "How many features?" With 19 features, a coin flip decides whether pure noise can be separated perfectly. With 30, it practically always works. So the sentence says nothing about the brain. And whenever the training data can be separated, the coefficients run away without a penalty (Section 3.7). In BCI, that's the normal case, not the exception.

**5.5** (1) A: the curve goes up to 0.4 and then in a straight line to (1, 1). The area is the mean height, (0.4 + 1)/2 = 0.7. B: a triangle with the area 0.6 · 1/2 = 0.3, and then 0.4 · 1. Together 0.7. (2) A finds 40 % of 280 = 112 leaving people without a single false alarm. So all 100 calls are hits. B collects hits and false alarms at the same time, in the ratio 280 to 0.6 · 720 = 432. Of 100 calls, 100 · 280/712 = 39 are hits. (3) Along a straight piece, the costs change steadily, so the cheapest point is always a corner. Take a false alarm as 1 and a miss as 9:

| Corner | Misses | False alarms | Costs |
|---|---|---|---|
| (0, 0) | 280 | 0 | 2,520 |
| A: (0, 0.4) | 168 | 0 | 1,512 |
| B: (0.6, 1) | 0 | 432 | 432 |
| (1, 1) | 0 | 720 | 720 |

Now B is far better: 432, compared with 720 as the best that A can do. For few calls it's A, for many calls B. The AUC says that both are the same. (4) Let $x$ be the share of false alarms and $y$ the recall. The costs are $c_\text{alarm} \cdot 720x + c_\text{miss} \cdot 280(1 - y)$. If you hold them constant, that's a straight line with the slope

$$\frac{c_\text{alarm} \cdot 720}{c_\text{miss} \cdot 280}$$

In question 3 it's 720/2520 = 0.29. The costs fall towards the upper left. So push this line to the upper left as far as you can: the last point of the curve it touches is the best threshold. Expensive misses make the line flat, and it touches far to the right. (5) Flip a coin for each member: with probability $q$ you follow A at the corner (0, 0.4), otherwise B at the corner (0.6, 1). On average, you land on the straight line between the two corners. So you reach (0, 0) → (0, 0.4) → (0.6, 1) → (1, 1). The area is 0.6 · (0.4 + 1)/2 + 0.4 · 1 = 0.82. In practice you rarely flip coins, but it proves that two models with different strengths are worth more than one. It's the idea behind combining models (project 09 and later).

**6.5** (1) Athletes: odds 1/9 and 2/3, ratio 6. Beginners: odds 1 and 6, ratio 6. (2) Yearly: (10 + 50)/2 = 30 %. Monthly: (40 + 85.7)/2 = 62.9 %. The odds are 0.43 and 1.69, and the ratio is only 3.95. The coefficient falls from $\ln 6 = 1.79$ to 1.37. Both groups say 6, and together they say 4! (3) No. Half of the people have a monthly contract in both groups, so the groups aren't connected with the contract. It's another reason: on the log-odds scale, both groups have a line with the same slope. But if you mix people, you average *probabilities*, not log-odds. The mean of two S-curves that are shifted against each other is flatter than each of them. In linear regression, the mean of two parallel lines has the same slope, so this can't happen there. (4) The difference of the rates: 30 and 35.7 percentage points, and together 32.9, exactly the mean. (5) No. With more features in the model, the coefficients usually get larger, even if nothing is confounded. So you can't compare the coefficients of two logistic regressions with different features. Compare the predicted probabilities, or the difference of the rates. (6) A flat, wide S-curve. It rises slowly, although every single person changes suddenly. So the average curve describes nobody. Look at each person separately before you average.

**7.5** (1) Take 100 members in each half. In the 20 % half, 20 leave and 80 stay, in the 60 % half 60 and 40. So there are 80 leaving and 120 staying people. A leaving person has the high score with probability 60/80 = 0.75, a staying person the low one with 80/120 = 0.67. Right order: 0.75 · 0.67 = 0.50. Equal scores: 0.75 · 0.33 + 0.25 · 0.67 = 0.42, and they count half. The AUC is 0.71. The accuracy is 0.5 · 0.8 + 0.5 · 0.6 = 0.70. That's all a *perfect* model can do. (2) First: their features contain more information than yours, so the true probabilities *given their features* lie further apart. Second: a column contains the answer (Section 1.2). Third: a very small test. With 20 members, the perfect model gets 0.85 or more by luck in about one of ten cases, with 50 members in one of a hundred. (3) No. This model is already perfect. You need columns that split the 60 % half into people with 90 % and people with 30 %. That's why better data often beats a better algorithm. (4) Only if every true probability is 0 or 100 %. So an AUC of almost 1 for human behaviour should make you suspicious. (5) At most 90 %, because in the other 10 % the label is wrong. A decoder that is right about the brain in 95 % of the trials agrees with the label in 0.95 · 0.9 + 0.05 · 0.1 = 86 %. So the measured accuracy tells you about the decoder *and* about the experiment.

**8.3** (1) F is fine: 10/(10 + 90) = 10 %, and the necessary check was made.
- *A:* Target leakage. Only people who have already cancelled get such a reminder. And sending fewer of them doesn't keep anybody in the gym. The reminder is a consequence, not a cause.
- *B:* Perfect separation. The training rows can be separated completely, and the coefficients have run away. Use a smaller $C$, and test on new members.
- *C:* There's only one minimum, so ten starting points lead to the same place, or to ten unfinished walks. Scale the features, or allow more steps.
- *D:* The numbers contradict each other, see (2).
- *E:* The precision depends on the base rate, see (3).
- *G:* 35 % means that 65 of 100 such people stay. A single case can't prove it wrong.
- *H:* Equal areas can belong to very different curves. What counts is the part of the curve that you use.
- *I:* This turns a comparison into a cause. People who want to stay choose the yearly contract. If everybody has to take it, the others have it as well. Only an experiment can tell.

(2) 67 % of 120 are 80 hits and 40 misses. With a precision of 75 %, 80 hits need about 27 false alarms. So 67 of 1,000 predictions are wrong, and the accuracy is 93 %. (3) The model raises a false alarm for 27 of 880 staying members, which is 3 %. In the second gym, take 1,000 members again: 30 leave, and the model finds 20 of them. 970 stay, and 3 % of them are 29 false alarms. The precision is 20/49 = 40 %. So the model works as well as before.
