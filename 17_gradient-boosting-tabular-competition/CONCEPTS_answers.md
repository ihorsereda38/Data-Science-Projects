# 17 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 18, the mean. It's the single number with the smallest sum of squared errors.
2. $p - y = 0.7 - 1 = -0.3$. The negative sign means: the loss falls if the log-odds rise.
3. The trees are independent attempts, and the prediction is their mean. With more trees, the mean only becomes calmer.

## 1. What's left over

**1.1** (a) The mean is 25, and the leftovers are −15, −5, +5 and +15. (b) Near: −10, far: +10. The sum of squares decreases by $2 \cdot 100 + 2 \cdot 100 = 400$. Evening (numbers 2 and 4): $(-5 + 15)/2 = +5$, otherwise −5. That's $4 \cdot 25 = 100$. So the distance comes first. (c) 20, 20, 30 and 30. The new leftovers are −10, 0, 0 and +10. (d) Near/far has the means −5 and +5, and the evening as well. Both are worth 100, so it's a tie. The surprise: although the distance has just been asked, it's still as useful as the evening. With half a step, only half of its effect has been used up. (e) Boosting. The large leftover stays large for many rounds, and every new tree works on it, because its square dominates everything. In a forest, the row only spoils the one leaf of each tree in which it lies, and a third of the trees haven't even seen it.

## 2. Yes or no

**2.1** (a) $G = 6 \cdot 0.5 - 5 = -2$ and $H = 6 \cdot 0.25 = 1.5$. (b) $2/1.5 = 1.33$ and $2/2.5 = 0.8$. (c) The score rises by $0.5 \cdot 0.8 = 0.4$, and the sigmoid gives 60 %. (d) Left: $G = -1.5$, $H = 0.75$. Right: $G = -0.5$, $H = 0.75$. With $\lambda = 0$: $0.5 \cdot (3 + 0.33 - 2.67) = 0.33$, so it splits. With $\lambda = 1$: $0.5 \cdot (1.29 + 0.14 - 1.6) = -0.09$, so it doesn't. (e) Because with the brake, two small leaves are both believed less than one large leaf, and the split has to make up for this loss first.

**2.2** (a) The leftover is 0.1, and the curvature 0.09. (b) The one that's on time. Its leftover is −0.9, nine times as large, with the same curvature. (c) Close to 0 and close to 1. Such a leaf has a tiny $H$. Without a brake, $G/H$ would be a wild number. So there's λ, and a knob for the smallest allowed $H$ in a leaf.

## 3. New columns

**3.1** (a) No, the order is the same. (b) Yes, it's a ratio of two columns. (c) No, it only throws information away. (d) Yes, this information isn't in the row at all. (e) No, the order is the same.

## 4. Stopping

**4.1** (a) At about 240 or a bit later. (b) 200 for judging, 160 for stopping, 640 for learning. (c) With 10: the value after 40 trees (2.95) is no new best one, so it stops and takes 30 trees. With 30: it goes on, finds 2.8 after 50 trees, then there's no better value after 60, 70 and 80, so it stops and takes 50. (d) At the fifth fold: is there something special in it (other customers, a few extreme values)? And at its curve: perhaps it's so flat that 90 and 350 are equally good. (e) The smaller the fold, the more its error trembles. And the more something trembles, the further the lowest point lies below the truth.

## 5. Knobs

**5.1** (a) Shape, chance, brake, shape. (b) For example: fewer leaves (or more rows per leaf), a larger λ (or a smaller learning rate with early stopping), a smaller share of columns. (c) Good with +1: 1, 2, 5, in total 8. Rest with +1: 6, 6, 6, in total 18. The ratios are 0.38, 0.75 and 1.88. So next try between 31 and 63, and perhaps the range should even be extended upward. (d) The improvement of 0.09 is smaller than the scatter, and it's the best of 100. Compare fold by fold with the baseline, and test the winner on fresh data. Most likely, little or nothing is left. (e) $5^6 = 15{,}625$ settings, each with five trainings.

## 6. Two libraries

**6.1** (a) 32. At least 5 deep, and at most 31, if each question splits off only one leaf. (b) 199,999 and 254. (c) −0.02, +0.02, −0.05, −0.02, −0.03, so −0.02 on average. L is better in four of five folds, but by 0.02, while the folds themselves differ by half a minute. In practice, they're equally good. (d) Number of cores, number of trees until the stop, and size of the trees. Also how often it was measured. (e) X with up to 64 leaves. But L may go deeper in one place, because its depth isn't limited.

## 7. Importance

**7.1** (a) They aren't more useful than chance for this model. Add several random columns and repeat it, so that the border isn't accidental itself. (b) Together, they'll have about 50. How it's shared depends on small accidents, for example which column a tree was allowed to see. (c) It only offers a single border, so it can be used only once on each path. A column with many values can collect gain again and again.

## 8. Ensembles

**8.1** (a) $6 \cdot \sqrt{0.95} = 5.8$ and $6 \cdot \sqrt{0.6} = 4.6$. (b) $\sqrt{(36 + 49)/4} = 4.6$. Yes, it's clearly better than A alone, although C is the worse model. (c) On the training data, the model that learns best by heart looks best. It would get the largest weight, although it may be the worst one on new data.

## 9. The list

**9.1** (a) $\sqrt{0.9 \cdot 0.1/500} = 1.3$ points. (b) No. 1.7 points are a bit more than one such scatter, and the CV isn't exact either. (c) They've adapted to the public part. At the end, they'll fall back, probably below the place that their best CV version would have reached. (d) The test rows come from another time. The mixed folds let the model learn from the future, so the CV is too optimistic. Cut by time: learn from the old orders, judge on the newest. (e) Harmless: luck with the public rows, or the final model has learned from more data than the models in the folds. Not harmless: an error in the CV, or test rows that are also in the training data.

## 10. Stairs

**10.1** (a) The tree. Two questions are enough. (b) The line. (c) Now the tree needs a single question. But you only know this column because you already know the rule. With eight columns, there are infinitely many directions to try. (d) Only for the line. (e) With few rows, the line is ahead, because its error is small compared with the uncertainty of the staircase. At some point, the line can't get any better, because it isn't bent. From there on, the trees win. The less the border is bent, the later the curves cross.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) With 0.5, it's 30. With full steps: 30 after the first tree. The leftovers are −4, −2, 6, −4, 6 and −2, the rain gets +6, and the prediction is 36. (2) The one with the small steps hits exactly 30. (That it's so exact is an accident, but the direction isn't.) (3) With two questions, you've described six rows almost perfectly. So the trees had nearly as many free numbers as there were rows. Perfect fits are cheap then. (4) For example: "You can say 'about 20 minutes' for near and 'about 30' for far. You have only two rainy deliveries, and one of them had a flat tyre. Write down 50 more before you believe in the rain."

**2.3** (1) Yes, if you test the borders between the values and use half steps. (2) The training error falls all the time, and the error on new data has a valley. (3) That the rain *only* counts for long distances. Your trees add "rain" everywhere the same. So they find a compromise: too much rain for the short ones, too little for the long ones. (4) From the buckets, from λ, from the smallest number of rows in a leaf, and from ties.

**4.2** (1) About 15, 113 and 459. The products are 7.5, 11 and 14, so similar. The same way is covered with smaller steps. (2) In my simulation with a step of 0.1, the best numbers were about 150, 110 and 170, and the errors 3.13, 2.56 and 2.15. So the valley gets deeper with more data, but it doesn't move clearly to one side. (3) The number of trees scatters wildly, for example from 56 to 476. But the real error only gets worse by about 0.03. The bottom of the valley is flat. So a small stopping piece hurts the *reported* number more than the model.

**5.2** (1) $4^5 = 1024$ settings, and 5,120 trainings. (2) $1 - 0.95^{40} = 87$ %. (3) With 40 tries, a grid can only have two values per knob ($2^5 = 32$). So it tries only two values of each important knob. Random search tries 40 different ones, no matter how many unimportant knobs there are. (4) For example: 10 random tries, then 30 with TPE, for four knobs (leaves, rows per leaf, λ, share of columns), with a fixed learning rate of 0.1 and early stopping. Stop earlier if 15 tries in a row bring nothing new.

**6.2** (1) Seven questions, so at most 7 levels. In the deepest leaf, there are $1000 \cdot 0.9^7 = 478$ rows. (2) 100, 10, 1: after three questions, there's a single row left. (3) The smallest number of rows in a leaf. (4) Two halves of the data: on the left, seven questions in a row bring 10, 9, 8 … On the right, the first question only brings 1, but after it, two questions with 100 each are waiting (a rule like in Exercise 5.3). "Best leaf first" spends all its questions on the left. By levels, the right side also gets its turn.

**8.2** (1) $w^2 a^2 + (1 - w)^2 b^2 + 2 w (1 - w) \rho a b$. (2) $w = b^2/(a^2 + b^2)$. Each model is weighted with one over its squared error. Twice as wrong means a quarter of the weight. (3) $w = 81/117 = 0.69$, and the error is $54/\sqrt{117} = 5.0$. So the worse model helps: 5 instead of 6. (4) The deep tree has almost no error on the training data and gets almost the whole weight. The mixture is then nearly the same as the model that has learned by heart.

**9.2** (1) 85 % on the public list, and 80 % on the private one. (2) With 5 models, 83 %. With 500, 87 %. On the private list, it's always 80 %. (3) Smaller: the best one is then only 2 points above the average instead of 5. But on the private list, it's again nothing. (4) Only in about one of ten cases! 49 equal models have 49 chances to be lucky.

**10.2** (1) A few large steps, then many small ones, then almost a slanted line. (2) In this world, the trees are still a bit behind even with 5,000 rows. (3) The LDA doesn't care, because it has no preferred direction. The trees get better at once: with 200 rows, they rise from about 76 % to 80 %. (4) For example, "late if exactly one of two things is large". With 200 rows, the trees reached about 76 % there, and the LDA 50 %, so nothing at all.

## Extra hard

**2.4** (1) The slope is +1 if the prediction is too high, and −1 if it's too low. So the leftover is only a sign: +1 for "too low", −1 for "too high". (2) Two deliveries with the leftovers +1 and +100 minutes both tell the next tree the same: "+1, more". (3) Zero, because the loss consists of two straight lines. Then $H = 0$, and the step would be determined by $\lambda$ alone. A parabola doesn't fit to a corner. (4) The **median** of the leftovers. Move the value by a tiny step to the right: each delivery that lies further right gets better by this step, and each one on the left gets worse by it. So it's worth moving as long as there are more on the right than on the left. You stop where both sides are equal. (5) With squared errors, the leaf is pulled by about $390/10 = 39$ minutes. The median moves by one place at most. (6) Close to the truth, it has a real valley with a curvature, so the steps become smaller, and it can come to rest. Far away, no single delivery can dominate.

**4.3** (1) After one tree, $\nu \bar{y}$ has been covered, and $(1 - \nu) \bar{y}$ is missing. Every further tree again covers the share $\nu$ of what's missing. After $m$ trees, $(1 - \nu)^m \bar{y}$ is missing. (2) $\bar{y} n/(n + \lambda)$, so $\bar{y} \lambda/(n + \lambda)$ is missing. (3) $(1 - \nu)^m = \lambda/(n + \lambda)$, so $\lambda = n (1 - \nu)^m/(1 - (1 - \nu)^m)$. (4) $m = \ln(5/25)/\ln 0.9 = 15$ trees for $n = 20$, and $m = \ln(5/105)/\ln 0.9 = 29$ for $n = 100$. (5) Both pull the prediction toward the starting value. But stopping shrinks all leaves by the same factor, no matter how much evidence they have. λ slows down small leaves more than large ones. So they complement each other. (6) "If you stop a stepwise search early, this has an effect like a penalty for large values." In Ridge as well, the clearly visible directions are learned first, and the quiet ones last. Whoever stops early never gets to the quiet ones.

**5.3** (1) Each half contains 50 % late deliveries, so $G = 0$ on both sides. Both gains are zero. (2) Nothing. Every first question costs γ and brings nothing. (3) Suppose the score is $a(\cdot) + b(\cdot)$. Two opposite corners are "late": $a(1) + b(0)$ and $a(0) + b(1)$ are high. The other two, $a(0) + b(0)$ and $a(1) + b(1)$, are low. But both pairs have the same sum: $a(0) + a(1) + b(0) + b(1)$. So twice "high" would equal twice "low", and that's impossible. (4) Depth 2. In general: with depth $d$, a tree can express relations between at most $d$ columns. (5) By accident, one combination is a little more frequent, so the first question has a tiny gain. If it's asked, the second question has a huge one. Random shares of rows and columns also help. (6) If the smallest gain is too large, the tree never begins. And a search that only tries single questions can't know that something is hidden there.

**8.3** (1) $V(v) = (1 - v)^2 a^2 + v^2 b^2 + 2 v (1 - v) \rho a b$. At $v = 0$, the derivative is $-2 a^2 + 2 \rho a b$. (2) It's negative exactly if $\rho b \lt a$. Then the variance falls with the first bit of B. (3) $a/b = 0.83$. At 0.8, it helps, but only from 10 to 9.98. At 0.9, it doesn't. (4) B makes the same mistakes as A, only larger. So you could use B to recognize A's mistakes and subtract them. This depends on knowing $\rho$ very exactly, and a small error in it makes everything worse. (5) $(100 + 144 + 240 \rho)/4 \lt 100$ gives $\rho \lt 0.65$. (6) "The partner may be worse, but the correlation of the errors has to be smaller than the ratio of the errors. For equal weights, it has to be much smaller." So rather a linear model than a second LightGBM.

**9.3** (1) E. The spread is given, the gap is compared with what luck can do, and the list didn't influence any decision. (2)
- *A:* The same fold stops and judges. And 35 to 410 isn't an adaptation but a sign of uncertainty.
- *B:* Trees only look at the order, and the logarithm doesn't change it. So 0.001 is chance.
- *C:* 200 tries against none. That compares effort and not libraries.
- *D:* 60 uploads are tuning on the public part. The CV is the better test.
- *F:* Five near-duplicates bring 0.01. That's the opposite of "essential", and it's probably within the scatter.
- *G:* An identification number has many different values, so it collects gain. Perhaps the numbers also contain the time at which somebody became a customer.
- *H:* The training error always falls. This says nothing about new data.

(3) The borders are in the same places, so the trees are the same. Differences can come from the buckets (their edges are calculated from the values), from random numbers, or from a second change that somebody forgot. (4) Leave out the column and look at the folds. In addition, shuffle the numbers between the customers: if the gain stays high, it was only the many borders.
