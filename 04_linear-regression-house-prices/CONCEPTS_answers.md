# 04 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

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

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (a) The derivative of $\sum (y_i - b x_i)^2$ is $-2 \sum x_i (y_i - b x_i)$. It's zero for $b = \sum x_i y_i / \sum x_i^2 = 3.25$. (b) The residuals are 22.5, −22.5, 5, 40, −12.5 and −17.5. They add up to 15, not to 0. But $\sum x_i e_i = 0$ still holds, because that is the condition for $b$. The other condition belonged to the base price, and nobody may turn this screw any more. So the line no longer goes through the mean point: for 70 m² it says 227.5 instead of 230. (c) A line with a free base price may also choose 0. So the line through zero is one of its candidates, and it takes the best of all candidates. (d) $1 - 3100/358000 = 0.991$, compared with $1 - 3100/40600 = 0.924$. The line got worse, but the opponent got *much* worse: "every flat costs 0 €" is a ridiculous baseline. So if an $R^2$ looks too good, check first whether the model has an intercept. (`statsmodels` writes "uncentered" next to it.)

**2.3** (a) A and B, because their predictions follow the real prices exactly, only with another scale or another height. C has 0.975. The baseline says 250 and makes the squared errors 22,500 + 2,500 + 2,500 + 22,500 = 50,000. The models make 75,000, 32,400 and 2,600. So $R^2$ is −0.5, 0.35 and 0.95. (b) C, although it has the lowest correlation. A becomes perfect if you double its predictions, B if you subtract 90. So $r$ tells you how good a model *could* be after such a repair, and $R^2$ how good it *is*. (c) A few movements with a known speed. Their mean error tells you how far to move the predictions. If the scale could also have changed, as in A, you need slow *and* fast movements. This short recalibration is part of almost every BCI session.

**3.2** (a) After subtracting the mean, the noise has 99 dimensions, and every random feature swallows one of them. So $R^2$ is about 10/99 = 0.10, 50/99 = 0.51 and 90/99 = 0.91. (b) The simulation gives the same numbers. (c) On new flats, $R^2$ is negative: about −0.1, −1.0 and −10. That's even worse than the formula for new flats in Section 3.2, which would give about −0.5 for 50 features. The formula is about new prices for flats *of the same kind*. Really new flats also lie at the edge of the cloud or outside, where a wrong line is far off. (d) "What is $R^2$ for people the model has never seen?" With 20 random features and 30 people, chance alone gives 20/29 = 0.69. The 0.72 is hardly more than that.

**3.3** (a) The standard error of a mean is the standard deviation divided by $\sqrt m$: $\sqrt 2 \cdot \sigma^2/\sqrt m$. Compared with $\sigma^2$, that's $\sqrt{2/m}$. For the RMSE it's half as much, $1/\sqrt{2m}$. (b) 10 %, 4 % and 2 %. (c) You can't say. Each of the two numbers wobbles by about 2.4 thousand €, and they differ by only 1.0. (d) Both models find the same flats difficult. So calculate for each flat how much larger the squared error of the first model is, and check whether the mean of these 50 differences is clearly above 0 (compared with *its* standard error). What is difficult for both cancels. In a simulation with two equally good models, whose errors were mostly the same, the difference of the two RMSEs wobbled by 1.0. With two separate test sets it would have been 3.5. One more warning: the calculation in (a) needs a bell curve. With a few villas in the test set, everything wobbles more.

**4.3** (a) Every floor has the variance $s^2$, so the sum has $2s^2$. The covariance between the sum and one floor is $s^2$. So $r = s^2/(\sqrt 2 s \cdot s) = 0.71$. (b) $1/\sqrt{10} = 0.32$. Nobody gets suspicious because of 0.32. (c) The ten rooms explain the living area perfectly. $R_j^2 = 1$, and the VIF is infinite. Some programs stop, others pick one of infinitely many solutions without a word. (d) There are two ways, and they mean different things. *Without the living area:* one more square metre in the kitchen, all other rooms stay the same. The flat gets larger. *Without one room, for example the bathroom:* the living area stays the same, so the kitchen can only grow if the bathroom shrinks. Now the coefficient is the price of a swap. Both models predict the same prices.

**4.4** (a) The numbers have the mean 2, the prices 250. The slope is $(-1 \cdot 50 + 0 \cdot (-10) + 1 \cdot (-40))/2 = -45$. The line $340 - 45 \cdot \text{number}$ predicts 295, 250 and 205 instead of 300, 240 and 210. (b) Now the slope is −30. The line predicts 280 for the centre, 250 for the south (really 210) and 220 for the north (really 240). The flats are the same, only the numbers on the paper have changed. A good model must not depend on that. (c) That the districts have an order, and that the step from 1 to 2 is worth exactly as much as the step from 2 to 3. (d) If there is a real order with steps of similar size, for example a condition from 1 to 5. You can check it with dummy columns: if their coefficients rise in roughly equal steps, one number is enough.

**5.3** (a) Use the formula from Section 5.4 the other way round: $0.5 = \beta_1 + 90 \cdot 0.01$, so $\beta_1 = -0.4$. In the same district, a flat that is one year older costs 400 € *less*. (b) Then $\delta = 0$, and you see −0.4. (c) The slope compares old buildings with new ones, not one building today and in ten years. The flat won't move into the centre by getting older. If one of the numbers helps the owner at all, it's −0.4. And even this is a comparison between different flats. (d) Age and centre are now less connected, so $\delta$ falls. With 0.002 instead of 0.01, you'd see $-0.4 + 90 \cdot 0.002 = -0.22$. A coefficient with a missing feature doesn't only describe flats. It describes this *mixture* of flats. That's one reason why a model can fail in another city.

**6.2** (a) $e^{5.5} = 245$ thousand €. Half of the logarithms lie above 5.5, and the logarithm doesn't change the order. So half of the prices lie above 245. (b) The factor is $e^{0.045} = 1.046$, so 256 thousand €. A step of +0.3 in the logarithm means +86 thousand €, a step of −0.3 only −63. The expensive side is longer, and this pulls the mean up. (c) About 11 thousand € per flat, so 11 million € for 1,000 flats. (d) If somebody wants to know a typical price, or if you're judged by the absolute error (the median makes it smallest). For sums and budgets you need the mean.

**6.3** (a) B: 2 · 30.6 − 4 · 15.3 = 0. The row is symmetric, so the products with $\Delta x$ = −40, −20, −10, 10, 20, 40 cancel. C: the residuals add up to 0, and 168 + 140 + 84 + 476 − 252 − 616 = 0. These are the two conditions for the best line (Sections 1.3 and 5.1). If they hold, no other line is better. (b) Almost none. $R^2$ (0.93), the RMSE (21.6), the standard error, $t$ and the interval only need the squares, the areas and the slope. The MAE differs a little (16.7, 20.4 and 15.9), but nobody would guess the reason from it. (c) B is a curve: small and large flats are more expensive than the line says. A squared feature would help. In C, five flats lie exactly on another line, $20 + 2.86x$, and one flat is 59 thousand € above it. Look at this flat first: a typo, a special sale, or a missing feature? A is what noise looks like. No table of results shows you these differences. That's what the plots are for.

**7.3** (a) At the mean point, the height of the line is simply the mean price, and a mean of $n$ values wobbles with $s^2/n$. From there, a wrong slope turns the line. The further away you go, the more it matters: the variance of the slope times the squared distance. (b) 70 m²: $\sqrt{700/6} = 10.8$ for the line and $\sqrt{700 + 117} = 28.6$ for a single flat. 200 m²: 54.2 and 60.3. (c) The first one almost disappears. The second one stays above $\sqrt{700} = 26.5$, because the noise of a new flat doesn't care how many others you know. (d) The buyer needs the second one, the city the first one. In BCI it's the same: you can know the *average* brain signal of 1,000 trials very precisely, and still not be able to read a single trial. (e) That the connection isn't a straight line any more. The formula takes the line for granted, and no flat above 110 m² could contradict it.

**7.4** (a) 5 % of 50, so 2 to 3. (b), (c) In my simulation, about 13 features survive, and 5 to 6 of these are now below 0.05. That's twice as many, although there are fewer features. $R^2$ falls from 0.51 to 0.31, which is still impressive for random numbers. (d) The reader sees a tidy model with 13 features, almost half of them "significant", and believes in a discovery. The second test doesn't know that the first one has picked the lucky ones. Honest ways: report the full model, or choose the features with one half of the flats and calculate the p-values with the other half.

**8.2** (a) 30 · 0.05 = 1.5 properties. At least one: $1 - 0.95^{30} = 0.79$. (b) $1 - 0.349 - 0.387 - 0.194 = 0.07$. (c) About 2 in a million. (d) Multiply each probability by the number of properties you looked at. Balcony: 30 · 0.07 = 2.1. So you expect two such cases by chance alone, and the balcony isn't a lead. Pool: 30 · 0.000002 = 0.00006. That is still almost impossible, so it's worth checking. Be honest when you count: the properties you looked at and didn't mention count as well.

## Extra hard

**1.4** (1) The errors in the area. In the picture, these are the horizontal distances to the line instead of the vertical ones. The slope is $\sum \Delta x_i \Delta y_i / \sum \Delta y_i^2 = 12600/40600 = 0.31$ m² per thousand €. 1/3 would be the first line, read backwards. But the first line makes the *price* errors small, and that's another task. (2) $\frac{12600}{4200} \cdot \frac{12600}{40600} = \frac{12600^2}{4200 \cdot 40600}$, and that's the definition of $r^2$ (0.93). Both lines are the same only for $r^2 = 1$, when all points lie on one line. (3) 110 → 350 → 107.2 → 341.7 → 104.7 → … Every round trip multiplies the distance to the mean by $r^2 = 0.93$. So the journey ends at the mean point, 70 m² and 230 thousand €. In standard deviations, every single prediction is $r$ times the distance you started with. A prediction is always more careful than the observation, because a part of every extreme value was luck. (4) The buyer asks "given the price", so the second line has to answer: $70 + 0.31 \cdot 120 = 107$ m². Some flats for 350 thousand € are large flats at a normal price, others are smaller flats that are expensive for other reasons. This pulls the mean area down.

*In BCI:* "movement → signal" and "signal → movement" are two different regressions, too. You can't turn one of them around to get the other. And a decoder is careful in the same way: fast movements come out too slow.

**3.4** (1) 0.548, 0.262, 0.190, 0.190, 0.262 and 0.548. The sum is 2, the number of coefficients. That's always so: the first parts add up to 1, the second parts, too. So $h_i$ says how the two coefficients are shared among the flats. The two flats at the edges own more than half a coefficient each. (2) The other five have the mean point (62, 208) and the slope 7320/2280 = 3.21. For 110 m² they predict 362.1, so the error is −22.1. The formula says −10/(1 − 0.548) = −22.1. (3) The prediction is $\hat y_i = \bar y + b_1 \Delta x_i$. If $y_i$ rises by 1, the mean rises by $1/n$ and the slope by $\Delta x_i/\sum \Delta x^2$. Together, the prediction moves by $h_i$.

Now let $q$ be the price that the other five predict for flat $i$. Replace $y_i$ by $q$. The line of the five is still the best line for all six, because the new point lies on it and adds no error. So with the price $q$, the prediction is $q$. Go back to the real price: it's higher by $y_i - q$, so the prediction moves by $h_i (y_i - q)$:

$$\hat y_i = q + h_i (y_i - q)$$

Subtract both sides from $y_i$, and you get $e_i = (1 - h_i)(y_i - q)$. That's the claim. (4) The errors are 22.1, −40.6, 0, 49.4, −13.5 and −22.1, with an RMSE of 29.6. The training error was 21.6. The formula gives $\sqrt{700 \cdot (1 + 2/6)} = 30.6$. (5) The line goes almost exactly through this flat, whatever its price is. So its residual is close to 0, even if the price is a typo. The residual plot can't warn you. That's why some people plot the residuals against $h_i$.

*In BCI:* the same trick works for every method whose predictions are weighted sums of the known answers, for example ridge regression. So testing a decoder by leaving out one trial at a time costs nothing. But if neighbouring trials are similar, one trial isn't enough: its neighbours know the answer.

**4.5** (1) Total area: 0.71. Cellar: exactly 0, because flats with and without a cellar have the same mean price (180). A filter that sorts by correlation would throw the cellar away. (2) Alone: $R^2 = 0.71^2 = 0.5$, with a slope of 1.5. That's only half of the true 3, because half of the differences in the total area come from the cellar. Living area = total area − cellar, so the price is exactly $3 \cdot \text{total} - 3 \cdot \text{cellar}$, and $R^2 = 1$. (3) "Of two flats with the same *total* area, the one with 1 m² more cellar costs 3 thousand € less", because it has 1 m² less living area. It doesn't mean that a cellar makes a flat cheaper. This column knows nothing about the price. It knows something about the *mistake* of the other column. (4) +1 for the motor cortex and −1 for the forehead: "brain + blink" minus "blink". (If the forehead electrode has noise of its own, its weight gets smaller, but it doesn't disappear.) On the map, the forehead looks as important as the motor cortex, and somebody will write that it contains information about the movement. It contains none. This is the central point in Haufe et al. (reading list). (5) Not "what does it know alone?", but "what does it add to the others?" Compare the model with and without the column on flats it hasn't seen.

**7.5** (1) Write the model for one flat, multiply by $r_i$, and add up:

$$\sum r_i y_i = b_0 \sum r_i + b_1 \sum r_i \text{area}_i + b_2 \sum r_i \text{rooms}_i + \sum r_i e_i$$

$r$ is the residual of a regression on the intercept and the area, so it's perpendicular to both. The first two sums are 0. $r$ is itself a mixture of the columns (rooms, area, ones), and $e$ is perpendicular to all of them. So the last sum is 0, too. In the third one, write $\text{rooms}_i$ as "predicted rooms + $r_i$". The predicted part is a mixture of area and ones, so it disappears, and $\sum r_i^2$ is left. Divide, and you have the formula. (2) The area predicts $0.05 \cdot \text{area} - 0.5$ rooms. So $r$ is −0.5 for the first flat of each pair and +0.5 for the second one. $\sum r_i y_i = 0.5 \cdot 4 \cdot (-12) = -24$ and $\sum r_i^2 = 2$. The result is −12. (3) $b_2$ is again a sum of prices with fixed weights, so its variance is $\sigma^2/\sum r_i^2$. By definition, $\sum r_i^2$ is the share $1 - R_j^2$ of $\sum \Delta \text{rooms}_i^2$. So the variance is $\sigma^2/\sum \Delta \text{rooms}_i^2$ (without twins) times $1/(1 - R_j^2)$, the VIF. For the eight flats, only 2 of 12 are left. (4) Two average flats bring $r = 0$. $\sum r_i^2$ stays 2, and they help nothing. One flat with 100 m² and 1 room and one with 40 m² and 5 rooms raise it to 18.9. The standard error falls to a third. Two well-chosen flats are worth more than fifty typical ones. (5) The movement has no "own, new part": everything it does to the signal, the eyes do at the same time. No method can separate the two afterwards. Change the experiment: everybody looks at a cross in the middle, or the eyes move left and right at random in all conditions.

**8.3** (1) G is fine. Constant errors in percent are exactly the case for the logarithm.
- *A:* $R^2$ on the training houses rises with every feature, even with random ones. Test it on new houses.
- *B:* The 30 houses were used to choose. The best of 12 results is partly luck, so 21 is too optimistic. You need houses that took part in no decision.
- *C:* A coefficient has a unit. The fireplace can only change by 1, the area by 100 and more. Multiply by a typical step before you compare.
- *D:* The interval allows −8, but also +32. The data can't decide.
- *E:* The two are twins. Together they may explain almost everything. Delete one, look again, then decide.
- *F:* The coefficient compares houses. It doesn't say what happens if you rebuild one. And "two houses with the same area" means that the second bathroom takes its space from other rooms.
- *H:* This picture always rises, even for a perfect model, because the real price contains the residual. The correction would make good predictions worse.
- *I:* There are two mistakes. Nobody knows whether the line continues up to 400 m². And ±12 belongs to the *line*. A single house has its own noise on top of it.
- *J:* How many of all houses were sold in summer? If it's 55 %, six of ten is normal.

(2) The remaining error is 14 % of the variance, and it's spread over 299 − 10 = 289 directions. 80 random columns swallow 80/289 = 28 % of it. That makes $R^2 = 0.86 + 0.14 \cdot 0.28 = 0.90$. So the 80 features did exactly what random numbers would have done. (3) For example, D: "Our data fits a loss of 8 thousand € as well as a gain of 32 thousand €. We can't say yet what a garage is worth." F: "Of two houses that are equal in all other features of the model, the one with a second bathroom was 6 thousand € cheaper on average."
