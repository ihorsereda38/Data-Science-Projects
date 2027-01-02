# 34 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $\sqrt{0.2 \cdot 0.8/100} = 0.04$, so 4 points.
2. If there were no difference, such a large one (or a larger one) would occur by chance in 3 % of the cases.
3. It makes them smaller. With a very large α, they all approach zero.

## 1. Prior and data

**1.1** (a) Beta(3, 13): 1 + 2 swallowed, 9 + 4 not. (b) 10 %, 33 % and 19 %. (c) $0.375 \cdot 0.333 + 0.625 \cdot 0.1 = 0.1875$. The weight is 6/(6 + 10): your six new coins against ten remembered ones. (d) Beta(12, 94), so 11 %. Six coins can hardly shake a knowledge worth 100. (e) Everything above 50 % is still impossible. The whole curve is squeezed together just below 50 %, although 95 % would be obvious. So never give something the probability zero, only a very small one.

## 2. The difference

**2.1** (a) 8 of 10, so 80 %. (b) 6 of 10, so 60 %. (c) 2.0 points. (d) $\sqrt{0.8 \cdot 0.2/10} = 0.13$, so 13 points. With 4,000 draws, 0.6 points. (e) Too wide. It assumes that B is at its best *and* A at its worst at the same time. That rarely happens.

## 3. Statements

**3.1** (a) Only (2) and (3). (1) turns the direction around: the p-value says nothing about the probability that B is better. (4) mixes up "how sure" and "by how much". (b) If you switch, you lose 3 in one world and 1 in another: 4/10 = 0.4 points. If you stay, you miss out on 24/10 = 2.4 points. (c) Switch: you gain 2 points on average, and it costs 1. (d) This is open to discussion. With a medicine, many would want the second promise: whoever sells something useless should only get through rarely. With button colors, a false alarm between two equally good ones does hardly any damage, so the expected loss is a good guide there.

## 4. The line

**4.1** (a) Precisions 1 and 4, together 5. Value (0 · 1 + 3 · 4)/5 = 2.4, standard deviation $1/\sqrt{5} = 0.45$. (b) Both have the precision 1: value 1.5, standard deviation 0.71. With less data, the prior counts for more. (c) 3 ± 0.5 and 3 ± 1, as without a prior. (d) The data are used twice: once as a prior and once as data. The interval becomes five times too narrow, and it only *looks* like knowledge. (e) Not for a confidence interval. Correct: "If I repeated the experiment very often, 95 % of the intervals calculated in this way would contain the true value." For a credible interval, the sentence is right (given the model and the prior).

## 5. The walk

**5.1** (a) With 3/6 = 50 %. From 2 to 6 always. (b) No. It takes tiny steps and hardly gets anywhere. (c) That doesn't help: each chain stays in its own place, only for longer. There seem to be two different explanations for the data. Look for the reason in the model first. Perhaps two parameters can be exchanged for each other, or the priors are far too wide. (d) $5/\sqrt{100} = 0.5$. (e) You don't know. The walk worked, that's all. Whether the model fits, you only find out by comparing its predictions with the data.

## 6. Two extremes

**6.1** (a) 50 %, 30 % and 30 %. Standard errors 23, 4.6 and 1.9 points. (b) 212 of 704, so 30 % for all. (c) Almost nothing. With a flat prior, anything from 15 to 85 % is believable. (d) Small hospitals, both at the top and at the bottom. (e) For example: "How many penalties will be scored altogether next season?" If you only need the total, the individual teams don't matter.

## 7. The family

**7.1** (a) $0.01/(0.01 + 0.04) = 0.2$, then 0.5 and 0.9. (b) 26 %, 35 % and 47 %. (c) For example: "With four throws, 50 % is easily luck. So I'm mainly guessing what's usual in the club. With 144, it can't be luck any more." (d) From $n = \sigma^2/\tau^2$ on, here 16. (e) From three groups, you can hardly tell how much groups differ. Then your prior for τ decides. So show the result for two or three different priors, and say so.

## 8. Fair or not

**8.1** (a) Kosta. His 33 % come from 300 throws, so they're far more certain than the 60 % from five. (b) With 400 throws, λ = 94 %. Her own throws say clearly enough that she's below average. (c) No pooling and partial pooling are almost the same (λ = 98 %). Complete pooling still says 20 %. (d) "It's better on average for the club. For a single member, it can be worse, especially for exceptionally good or bad ones with few throws."

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) Beta(3, 17), mean 15 %. Then Beta(8, 22), mean 27 %. (2) First Beta(7, 13), then also Beta(8, 22). (3) The same again. The order and the splitting don't matter, only the counts. (4) 27 %. For two hits: 8 · 9/(30 · 31) = 7.7 %, and not 7.1 %. If the first one hits, you believe more in a good Boris, so the second one becomes more likely as well. (5) That p is the same for all throws. Then the order *does* matter, and the newer throws should count for more.

**2.2** (1) With 100 draws, it fluctuates by about ±2.2 points, with 1,000 by ±0.7, and with 10,000 by ±0.2. (2) That's exactly what $\sqrt{0.95 \cdot 0.05/N}$ says. (3) Median 1.30, interval 0.95 to 1.78. (4) About 69 %. (5) The probability falls to about 93 %, and the difference from 3.6 to 3.0 points. Both kinds are pulled towards the same 20 %, so they get closer to each other.

**3.2** (1) 90 %. Loss if you switch 10/10 = 1.0, otherwise 0.09. (2) 50 %. Loss if you switch 0.1, otherwise 2.0. (3) B. You often gain a lot, and lose almost nothing. The rule "at least 90 % sure" would have chosen A, that is, exactly the wrong one. (4) For example, a medicine that helps nearly everybody a little, but has a terrible side effect in rare cases. (5) The person affected. The statistician's job is to make the losses visible, not to decide on them in secret.

**4.2** (1) The standard deviation at the edge is $\sqrt{100^2 + 200^2} = 224$. So 95 % of the lines lie between about −450 and +450. (2) Everything below 0 and above 100. That's most of it. (3) For example, a: 20 ± 10, because an average member hits about 20 of 100. b: 0 ± 3, because an hour more per week won't bring more than about 6 hits. (4) That one single *minute* more can bring up to 4 hits, so an hour up to 240. (5) It can't be negative. About 4 to 5 hits is sensible: that's how much chance alone makes with 100 throws and 20 %.

**5.2** (1) 98, 95, 49 and 5 %. (2) Only 0.25. With 0.02, the chains creep (R-hat 1.13), with 0.005, they've hardly moved (R-hat above 4), and with 3, they get stuck for a long time. (3) Exactly 0.333. In my run: 0.377, 0.293, 0.333 and 0.327. (4) The height there is zero, so the walker never goes. (5) Each of them stays on the peak near its starting point. R-hat is about 7. A single walker would have looked perfectly healthy, and you would never have found out about the second peak.

**6.2** (1) 2.0, 0.63 and 0.20 points. (2) 36 %. With 500 inhabitants 0.004 %, so practically never. (3) "More than a third of all tiny villages have no case at all, even if the air is the same everywhere. Large places can't have this luck." (4) Small villages as well. In about a quarter of them, the rate is 4 % or more by pure chance. (5) Show the number of inhabitants (for example as the size of a dot), or estimates with partial pooling instead of the raw rates.

**7.2** (1) 20 %, and the range is about 4 to 36 % (two times τ in each direction). (2) $8/\sqrt{12} = 2.3$ points, so ±4.6. (3) The first one is about a *single person*, and the second one about the *average*. With more members, the second one gets smaller and smaller, but the first one never falls below τ. (4) No pooling: nothing at all, because there are no throws. Complete pooling: 20 % ± 2, which is much too sure. (5) "Is the ±1 % about the average of your test persons, or about one new person? And how much did they differ from each other?"

**8.2** (1) Down, by about 2 to 3 points. (2) The model sees huge differences, so it hardly mixes at all. It's almost the same as no pooling. (3) About 16 points, so λ = 84 %. Each rate is then mostly taken as it is, with all its chance. With two means, the differences *within* a family are small, and so it can learn a lot from the others. (4) The rates form two humps instead of one. (5) For example, one common mean for healthy people and patients. The patients' accuracy would be estimated too high, and they'd get a device that doesn't work for them.

## Extra hard

**3.3** (1) With a flat prior, the curve is a normal distribution around D with the width s. The area above 0 is $\Phi(D/s)$. (2) The one-sided p-value is $1 - \Phi(D/s)$. So both add up to 1. (3) "Stop as soon as the one-sided p-value is below 5 %." It's the same rule in different words, so put your two plots side by side. (4) The mean becomes $w D$ and the standard deviation $\sqrt{w} s$. Divided by each other, that's $\sqrt{w} \cdot D/s$. At the beginning, s is large, so w is almost 0, and the probability stays close to 50 %. The wild first days can't cause any excitement then. (5) The first one: "I'm honest." The posterior only depends on the data and the prior. Why you stopped doesn't appear in it. But it only holds if the true differences really come from your prior. The world "both are equally good" is a different question.

**4.3** (1) With β for the slope, the exponent is $-\frac{\beta^2}{2 t^2} - \frac{(b - \beta)^2}{2 s^2}$. (2) Sorted by β, this is $-\frac{1}{2} P \beta^2 + \frac{b}{s^2} \beta$ plus a constant, with $P = 1/t^2 + 1/s^2$. Completing the square gives $-\frac{P}{2} (\beta - m)^2$ with $m = \frac{b/s^2}{P}$. That's a normal distribution with the precision P, and m is the mean weighted by precision. (3) Minus the logarithm is $\frac{\Vert y - Xw \Vert^2}{2 \sigma^2} + \frac{\Vert w \Vert^2}{2 t^2}$. Multiplied by $2 \sigma^2$, that's Ridge with $\alpha = \sigma^2/t^2$. (4) The Laplace distribution: it has a sharp peak at zero, and its logarithm is the absolute value. (5) The whole curve: how uncertain each coefficient is, and the probability that it's positive. And α gets a meaning: noise divided by previous knowledge.

**5.3** (1) From A: 50 % to B, 50 % to C. From B: 25 % to A, 50 % to C, stays 25 %. From C: 10 % to A, 20 % to B, stays 70 %. (2) A to C: 50, C to A: 50. A to B: 50, B to A: 50. B to C: 100, C to B: 100. (3) Exactly as before, because every stream is balanced by its opposite. So it also stays like this after a thousand steps. (4) From h to H: h walkers, suggested with ½, always accepted: h/2. From H to h: H walkers, suggested with ½, accepted with h/H: also h/2. (5) The highest place. That's the most probable value, but it says nothing about how wide the curve is. So no interval and no probability could be calculated from it.

**7.3** (1) Mean 20 %, variance 0.0051 (so a standard deviation of 7.2 points). (2) 0.16/50 = 0.0032 (5.7 points). (3) 0.0019, so τ = 4.4 points and λ = 0.0019/0.0051 = 0.375. (4) 16, 18, 19, 21.5, 22 and 23 %. (5) The difference would be negative, so you take τ = 0. But that's no proof. With only a few members, chance can also make the variance small. A Bayesian model doesn't decide on one value. It keeps a whole curve for τ, for example "0 to 6 points", and takes all of it into account.

**8.3** (1) D. It uses all the schools together, gives an interval, compares it with the average, and honestly says "we don't know yet". (2)
- *A:* The p-value has been turned around. It says nothing about the probability that the course is better.
- *B:* With an R-hat of 1.4, the chains tell different stories. A plausible mean doesn't change that.
- *C:* 4 of 4 is luck in most cases. Small schools are always at the top, and at the bottom.
- *E:* The data were used twice. The narrow intervals aren't knowledge.
- *F:* Narrower only means "surer", not "more correct". It may simply come from the prior.
- *G:* Two promises are mixed up. "95 % certain" isn't the same as "false alarms in 5 % of the cases". Your own simulation shows what becomes of the 5 %.
- *H:* With 30 tests, some of them are significant by chance alone.

(3) 1.5 with a one-sided test. So two aren't unusual at all. (4) Close to 74 %, because its own students would then count for almost everything. And the interval would be much narrower.
