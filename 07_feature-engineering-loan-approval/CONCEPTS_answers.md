# 07 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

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
