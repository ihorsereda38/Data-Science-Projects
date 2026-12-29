# 04 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The first one is smallest for $b = 5$, because then it's 0. For the sum, set the derivative to zero: $-4(10 - 2b) - 2(6 - b) = 0$, so $10b = 52$ and $b = 5.2$. The solution is a compromise that listens more to the first bracket, because $b$ has the larger factor there. That is already least squares.
2. If their dot product is 0.
3. $\sigma^2/n$.

## 1. The best line

**1.1** The means are 3 years and 15 thousand €.

| Age | Price | $\Delta x$ | $\Delta y$ | $\Delta x \cdot \Delta y$ | $\Delta x^2$ |
|---|---|---|---|---|---|
| 1 | 20 | −2 | 5 | −10 | 4 |
| 2 | 18 | −1 | 3 | −3 | 1 |
| 4 | 13 | 1 | −2 | −2 | 1 |
| 5 | 9 | 2 | −6 | −12 | 4 |

$b_1 = -27/10 = -2.7$ and $b_0 = 15 + 2.7 \cdot 3 = 23.1$. In words: a car loses 2,700 € per year. The intercept would be the price of a new car, 23,100 €. That's outside the data (no car is younger than one year), but here it's at least plausible.

Predictions: 20.4, 17.7, 12.3 and 9.6. Residuals: −0.4, 0.3, 0.7 and −0.6. They add up to 0.

**1.2** Down. The line predicts 620 for 200 m², but the flat costs only 400. The new slope is 1.7 instead of 3.0. A flat with 75 m² that is also 220 thousand € too cheap only changes the slope to 2.8. The weight is $\Delta x^2$: the first flat is far away from the mean, the second one is close to it. It pulls the whole line down a little instead of turning it.

## 2. How good is the line?

**2.1** Predictions: 140, 230 and 320. Errors: 10, −20 and 10.
- MAE: $40/3 = 13.3$ thousand €.
- RMSE: $\sqrt{600/3} = 14.1$ thousand €.
- The mean of the three prices is 230. The baseline makes the squared errors $80^2 + 20^2 + 100^2 = 16800$, so $R^2 = 1 - 600/16800 = 0.96$.

**2.2** The part from the area is $(3 \cdot 3)^2 = 81$, so $R^2 = 81/(81 + 467) = 0.15$. It's the same line with the same errors in euros. Only the flats are so similar that there is little to explain.

## 3. Unseen flats

**3.1**
(a) $p/n = 0.5$. Training: $20 \cdot \sqrt{0.5} = 14.1$ thousand €. New flats: $20 \cdot \sqrt{1.5} = 24.5$ thousand €.
(b) Now $p/n = 0.7$. Training: 11.0. New flats: 26.1. The colleague celebrates a model that got worse.
(c) The ratio of the two errors is about $1 + p/n$. For 5 % you need $p/n = 0.05$, so $n = 500$. That's 20 flats per coefficient.

## 4. Choosing features

**4.1**
(a) $1/(1 - 0.95^2) = 1/0.0975 = 10.3$.
(b) $\sqrt{10.3} = 3.2$ times.
(c) To make the standard error 3.2 times smaller, you need $3.2^2 = 10.3$ times as many flats. That's a second way to read the VIF: only every tenth flat really counts for this coefficient.

**4.2** First: −60 is the difference to the *centre* (the reference), not to the average. Second: "makes cheaper" claims a cause. Better: "In this data, flats in the north are 60 thousand € cheaper than flats in the centre."

## 5. Coefficients

**5.1**
(a) $2.5 + 40 \cdot (-0.005) = 2.3$ thousand € per m². Large flats look a bit less valuable per square metre, because they are renovated less often.
(b) If renovation had no influence on the price, or if small and large flats were renovated equally often.

**5.2** 10 m² more add 0.08 to the logarithm. That multiplies the price by $e^{0.08} = 1.083$, so it's 8.3 % more expensive. For small numbers, you can read the coefficient directly as percent: 0.8 % per m².

## 6. Residuals

**6.1**
(a) A curve: the connection isn't a straight line. Predictions *and* coefficients are wrong in a systematic way. Add a squared feature, or use a logarithm.
(b) A funnel: the spread grows with the price. The line itself is still fine on average, but standard errors, p-values and intervals are wrong. Predict the logarithm of the price or use robust standard errors.
(c) A few flats are much more expensive than the model expects, more than a bell curve allows. P-values in small samples and intervals for single flats suffer. First look at these flats: maybe a feature is missing. A logarithm of the price often helps, too.

## 7. Certainty

**7.1** $s^2 = 1.10/(4-2) = 0.55$. The standard error is $\sqrt{0.55/10} = 0.23$, so $t = -2.7/0.23 = -11.5$ (with unrounded numbers). The interval is $-2.7 \pm 4.30 \cdot 0.23$, from −3.7 to −1.7.

In words: "A year costs between 1,700 and 3,700 €." The points lie almost exactly on the line, and still the interval is wide. With only 2 degrees of freedom, you hardly know how large the noise is.

**7.2** The very small and very large flats: they make $\sum \Delta x^2$ much larger, so the standard error gets smaller. But then you no longer see what happens in between. If the true connection is a curve, you won't notice it.

## 8. Error analysis

**8.1** With 60 % in the whole table, you expect 6 of 10. Seven is nothing special (chance alone gives seven or more in 38 % of cases), so there's no reason for a new feature. With 10 %, you'd expect 1. Then seven would be a strong lead, and you'd check in the training data whether ground-floor flats have residuals with the same sign.
