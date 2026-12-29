# 06 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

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
