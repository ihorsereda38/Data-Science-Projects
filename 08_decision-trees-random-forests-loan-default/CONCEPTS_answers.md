# 08 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. Left then right, or right then left: $2 \cdot 0.4 \cdot 0.6 = 0.48$. You'll meet this number again in Section 1.
2. $\sigma^2/n$.
3. Large coefficients also fit the noise of the training data. Making them smaller costs a little there, but on new people the model makes smaller errors.

## 1. The free tree

**1.1**
(a) $2 \cdot \frac{3}{8} \cdot \frac{5}{8} = 0.469$.
(b) A: the groups have 0.444 and 0.32. Weighted: $\frac{3}{8} \cdot 0.444 + \frac{5}{8} \cdot 0.32 = 0.367$. B: the groups have 0 and 0.375. Weighted: $\frac{1}{2} \cdot 0 + \frac{1}{2} \cdot 0.375 = 0.188$.
(c) B. It gains 0.281, and A only 0.102.

**1.2** Only (d). The first three keep the order of the people, so every division of the training people stays possible, and no new one is added. (The exact border between two neighbours can move a little.) The new column in (d) sorts the people in a new way, so it offers new questions.

## 2. Reading a tree

**2.1**
(a) 1 late payment: the first question is answered with yes, so "pays back", in spite of the low income. For 6,000 € and 5 late payments: no, then no again, so "pays back", too.
(b) For numbers 5 and 7. They have 2 late payments, and with 1 they'd be on the left side. Numbers 2 and 4 would still have at least 2, so nothing changes for them.
(c) About the model. The tree has found a pattern in ten people. It doesn't know whether the same person would really pay back with one late payment fewer.

## 3. Brakes

**3.1**
(a) With `max_depth=5` at most $2^5 = 32$. With `min_samples_leaf=100` at most $10000/100 = 100$.
(b) $1.96 \sqrt{0.2 \cdot 0.8/100} = 0.078$. So 20 % ± 8 points.
(c) $1.96 \sqrt{0.25 \cdot 0.75/4} = 0.42$. So 25 % ± 42 points, which means: we know almost nothing.
(d) Every rate is then based on at least that many people. Extreme values from tiny groups can't appear any more.

## 4. Pruning

**4.1**
(a) Before the question, the group has 0.444, afterwards 0. Weighted with 6 of 10 people: $0.6 \cdot 0.444 = 0.267$. It turns one leaf into two, so it needs one additional leaf: 0.267 per leaf.
(b) From 0.48 to 0 with three leaves instead of one, so two additional ones: $0.48/2 = 0.24$ per leaf.
(c) The whole tree is the weaker link, because 0.24 is smaller than 0.267. If $\alpha$ reaches 0.24, everything falls off *at once*, and only a single leaf remains. So the path has just two trees, the full one and the single leaf.
(d) It makes the second one possible. Asked about all ten people, the income question gains only 0.137. It becomes strong after the people without late payments have been taken out. That's an interaction.

## 5. The forest

**5.1**
(a) About $300 \cdot 0.37 = 110$.
(b) $0.37 \cdot 0.37 = 0.135$, so 14 %.
(c) If you draw $n$ from $n$ people without putting them back, you get everybody exactly once. All trees would see the same data. You'd have to draw fewer people to get differences.

## 6. Averaging

**6.1**
(a) One: 4. Ten: $0.3 \cdot 4 + \frac{0.7}{10} \cdot 4 = 1.48$. Infinitely many: 1.2.
(b) The floor is 1.2, and 10 % of it is 0.12. From $2.8/B = 0.12$ follows $B = 23.3$, so 24 thermometers are enough. The other 476 of a pack of 500 bring almost nothing.
(c) A single one: X, because 4 is smaller than 5. With 500: X has a floor of 2.0, Y one of 1.0. So the *worse* type gives the average that is twice as good.

## 7. Searching

**7.1**
(a) All 60 miss with the probability $0.95^{60} = 0.046$. So at least one hits with 95 %.
(b) Every attempt is one complete combination, and it hits the best 5 % with a probability of 5 %, no matter how many settings are inside. A grid with 4 values for each of 8 settings would already need 65,536 attempts.

## 8. Importance

**8.1**
- **Flat number:** every flat has its own value, so there are thousands of possible borders. The trees used it for learning by heart. On new flats it's worthless. Remove it.
- **Area** and **number of rooms:** they're twins. If you shuffle one of them, the other one takes over, so both look less important than they are together. Shuffle both at the same time, or leave one out and fit again.
- **Balcony:** a yes/no column offers only one border, so the built-in number is small. According to the shuffling it's the most useful single column here. Trust the second number.

## 9. BCI bridge

**9.1**
(a) The draws of both copies are independent here, so $1 - 0.37 = 0.63$. In two of three cases the tree already knows the answer.
(b) $0.37^{19}$, or more exactly $e^{-19}$, is about 6 in a billion.
(c) Such a tree must miss all 20 trials: $e^{-20}$. So you'd need $e^{20}$ trees, about 500 million. What this means for the OOB score is your bridge step.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) After A: 100 people in the first group and 100 in the second one, so 200 mistakes. After B: 200 people in the large group, so 200 as well. (2) A: both groups have $2 \cdot 0.75 \cdot 0.25 = 0.375$, so the average is 0.375. B: $\frac{3}{4} \cdot 2 \cdot \frac{2}{3} \cdot \frac{1}{3} + 0 = 0.333$. (3) B. It has finished 200 people completely, and the tree only has to go on with the others. After A, both groups are still mixed. The number of mistakes only sees which side has the majority. Gini also sees how clear the majority is. (4) The overall rate is $p = q p_1 + (1 - q) p_2$. Put this into $2p(1-p)$ and subtract the two weighted impurities. All linear parts cancel, and $2(q p_1^2 + (1 - q) p_2^2 - p^2)$ remains. That is $2q(1 - q)(p_1 - p_2)^2$. It's never negative, and it's zero only if both groups have the same rate. The factor $q(1 - q)$ rewards groups of equal size: a question that separates a single person brings very little. (Check it with the first question in Section 1.1: $2 \cdot 0.4 \cdot 0.6 \cdot (2/3)^2 = 0.213$.)

**1.4** (1) A cut in the middle, either of the income or of the loan. On the left, 3/4 of the people lie above the diagonal, on the right 3/4 lie below it. So it's right for 75 %. (2) In a strip of width $1/k$, the diagonal rises by $1/k$. The horizontal cut goes through the middle. The wrong people are in two small triangles, one on each side, with the sides $1/(2k)$. Together they have the area $1/(4k^2)$, and there are $k$ strips: $1/(4k)$. (3) Each strip has two leaves. For 1 % wrong, you need $k = 25$, so 50 leaves. For 0.1 %, you need 250 strips and 500 leaves. A real tree with 50 leaves reached 98.9 % in my simulation. So ten times fewer mistakes cost ten times as many leaves, and each leaf needs its own people to learn from. (4) The loan divided by the income: "larger than 1?"

**2.2** (1) $0.7^4 = 24$ %. That happens all the time. (2) From $(1 - p)^4 = 0.05$ follows $p = 1 - 0.05^{1/4} = 0.53$. So this group may default *more often* than the average customer, and you'd still see "0 of 4" in one of twenty cases. (3) $(1 - p)^n = 0.05$ means $n \cdot \ln(1 - p) = -3$. For small $p$, that's $n \cdot p = 3$. For "less than 1 %" you need 300 people without a single default. (4) $(4 + 10 \cdot 0.4)/14 = 57$ % and $(0 + 4)/14 = 29$ %. Much more careful than 100 % and 0 %, and closer to the truth. (5) The expected number of false alarms in 20 minutes may be as high as 3. So it may be 9 per hour. Twenty quiet minutes prove very little. For "less than one false alarm per hour", you have to wait three hours.

**3.2** (1) 2 % of all customers, 60 % of the small group, and 176 of 9,960 = 1.8 % of the others. (2) At most $(24 + 60 \cdot 0.018)/100 = 25$ %. (3) They all get their loans, and more than half of them won't pay back. The tree knows a group with a slightly higher risk, but it can't say how dangerous its core is. (4) From chance. In a random group of 10 ordinary customers, 3 defaults are very rare. But the tree doesn't take random groups. It *searches* among thousands of possible borders for the places where defaults happen to stand close together. It's the best of many again. (5) What a mistake costs, and how much data you have. With a minimum of 30, my simulation found just as many of the special people, and almost no false groups. So there's no universal value, and validation data has to decide.

*In BCI:* an epileptic spike lasts less than a tenth of a second and may appear twice an hour. A model that is only allowed to give calm, averaged answers will never mention it.

**4.2** (1) The first question gains 0: with a low or a high income, exactly half of the people default. The same is true for the late payments. After it, one half contains 200 people with an impurity of 0.5, and the second question makes them pure. Weighted, that's a gain of 0.25 in each half. (2) A single leaf. The brake already stops the first question, and the tree never finds out what would have come next. (3) A lower branch removes 0.25 with one additional leaf, so $g = 0.25$. The whole tree removes 0.5 with three additional leaves, so $g = 0.167$. The whole tree is the weakest link. It survives up to $\alpha = 0.167$ and then falls back to a single leaf at once. (4) If you stop early, you judge a question without knowing what it makes possible. If you cut later, you've already seen it.

**5.2** (1) 4/16 = 25 %. At least once in five questions: $1 - 0.75^5 = 76$ %. (2) The probability that both useful columns are missing is $\frac{90 \cdot 89}{100 \cdot 99} = 0.81$. So at least one is there with 19 %. (3) Four of five questions have to choose the best of ten useless columns. Free trees go on until all leaves are pure, so they divide the people by noise, again and again. (4) 28 %. A larger `max_features` helps, but then the trees become more alike. The better way is to remove useless columns before, with knowledge about the brain: take only the electrodes over the motor area and the two bands that matter.

**6.2** (1) $1.24 = 4\rho + 0.04(1 - \rho)$, so $\rho = 1.2/3.96 = 0.30$. (2) $n$ independent ones have the variance $4/n$. From $4/n = 1.24$ follows $n = 3.2$. You've bought a hundred and got three. (3) Divide $\sigma^2$ by the formula for $V$, and multiply the top and the bottom by $B$. For very large $B$, the result goes to $1/\rho$, here 3.3. (4) One session: $100/(1 + 99 \cdot 0.05) = 17$ independent trials. Ten sessions: each one is worth $10/(1 + 9 \cdot 0.05) = 6.9$, together 69. The number of trials is the same, but the second plan is worth four times as much. The price: you have to put on the cap ten times. That's why good studies prefer many short sessions, and many people, to one long evening.

**6.3** (1) $\rho = -1$. The formula gives $-\sigma^2 + \frac{2}{2}\sigma^2 = 0$. (2) From $\rho + (1 - \rho)/B \ge 0$ follows $\rho (B - 1) \ge -1$, so $\rho \ge -1/(B - 1)$. (3) −1, −0.5, −0.11 and −0.01. If the first thermometer shows too much, the second one must show too little, because they disagree. The third one must also show too little, because it disagrees with the first one. But then it agrees with the second one. (4) From 0.5 to 0.1. For a hundred thermometers, the variance falls from $0.505 \sigma^2$ to $0.109 \sigma^2$. Below zero, there's hardly any room left. "Independent" is practically the best that a large group can reach.

**7.2** (2) On average, the grid reaches 0.68 and random search 0.83 (the top of the hill is 1). The random points are better in about two of three cases. The grid tests only three different values of the setting that matters, and each one three times. (3) Now the grid wins: 0.46 against 0.33. Both hills are narrow in two directions now, and nine random points often leave large holes, while the grid is spread evenly. (4) A few settings must matter much more than the others. In practice, that's common. But it's an assumption about your problem and not a law. Another advantage always holds: you can stop random search at any time or add ten more points. A grid must be finished.

**8.2** (1) About 0.005 for the coin and 0.022 for the random number, so more than four times as much. The random number wins in 94 % of the cases. It has 99 attempts, and the coin only has one. (2) For two halves, the gain is $\frac{1}{2}(p_1 - p_2)^2$. So 0.022 needs a difference of 21 points, for example 30 % and 51 %. A real column with a weaker effect loses against pure chance! (3) 0.026 and 0.084, so the difference must be 41 points. The smaller the group, the better chance looks. In the lower part of a free tree, almost all groups are small. That's where random columns collect their importance.

**8.3** (1) The first tree says "default" for "2 or more late payments *and* income below 4,150 €", and "pays back" for everybody else. The second tree says the same in a different order. So it's the same rectangle in the plane, for all people. (2) After the first question, there are 7 people with 4 defaults: $0.7 \cdot 2 \cdot \frac{4}{7} \cdot \frac{3}{7} = 0.343$. So the income gains 0.48 − 0.343 = 0.137, and the late payments get the rest, 0.343.

| | Income | Late payments |
|---|---|---|
| First tree | 56 % | 44 % |
| Second tree | 29 % | 71 % |

(3) In the first tree it's the income, in the second one the late payments. And both trees are the same model! (4) The same numbers for both, because it only looks at the answers of the model. (5) It describes how the tree was *built*, not what the model does, and certainly not what matters in reality. In a forest, the average over many trees makes this a bit milder, but it doesn't disappear.

**9.2** (1) $(5/6)^6 = 33$ %. (2) Each run is there with 67 %, so $6 \cdot 0.67 = 4$ on average. (3) About 100. In Exercise 9.1, you'd have needed 500 million trees for a single one. (4) A tree learns from only four of the six runs. So it sees less variety, and the single trees get a bit worse. With 3 runs, it's extreme: a tree knows only 2.1 different runs on average, and one of nine trees has drawn the same run three times. What helps isn't a trick but more runs.

## Extra hard

**1.5** (1) For example:

| Person | A | B | C | Default |
|---|---|---|---|---|
| 1, 2 | 0 | 0 | 0 | no |
| 3, 4 | 0 | 1 | 1 | yes |
| 5 | 1 | 0 | 1 | yes |
| 6 | 1 | 0 | 0 | yes |
| 7 | 1 | 1 | 0 | no |
| 8 | 1 | 1 | 1 | no |

People default exactly if A and B are different. So "A?" and then "B?" is enough: two questions in a row, four leaves. (2) The impurity of all eight is 0.5. A divides them into 4 and 4 with two defaults each, so the gain is 0. The same holds for B. C makes two groups of 4 with one and three defaults: $0.5 - 0.375 = 0.125$. So the tree starts with C. But C is wrong about people 6 and 8, and on both sides the tree still needs A and B. It ends with three questions in a row and six leaves. (3) The best first question: 1,000 attempts. With one question more: for each of the 1,000 first questions, you have to search for the best follow-up on both sides, 2 · 1,000 attempts. That's two million. And with every further question, it's multiplied by a thousand or more again. So nobody can search for the best tree of depth 5. (4) The random columns. If C isn't on the list for the first question, the tree has to start with A or B, and then it can finish with two questions in a row. So a rule that *forbids* the best question can lead to better trees.

**4.3** (1) and (2) The three lines are $0.48 + \alpha$, $0.267 + 2\alpha$ and $0 + 3\alpha$. The tree with two leaves is cheaper than the one with three leaves only if $\alpha \gt 0.267$. And it's cheaper than the single leaf only if $\alpha \lt 0.213$. Both together are impossible. So up to $\alpha = 0.24$ the full tree is the cheapest, and after that the single leaf. (That's what Exercise 4.1 found with the weakest link.) (3) Start with the full tree. From 8 to 5 leaves, you lose 0.03 for three leaves, so 0.01 each. From 5 to 2 leaves: 0.20 for three leaves, so 0.067 each. From 2 to 1: 0.08.

| α | Cheapest tree |
|---|---|
| below 0.01 | 8 leaves |
| 0.01 to 0.067 | 5 leaves |
| 0.067 to 0.08 | 2 leaves |
| above 0.08 | 1 leaf |

The tree with 3 leaves never wins. From 5 to 3 leaves, you'd lose 0.08 per leaf. If you're ready to pay that, you're also ready to go on to 2 leaves, which costs only 0.04. (4) The points that can be chosen form a chain that bends downwards like a hanging rope. The point for 3 leaves lies above the line from 2 to 5 leaves: on this line, there would be 0.333, and the tree has 0.36. For each $\alpha$, "equal cost" is a straight line with a negative slope in this picture. You push it from below against the points, and it always touches one of the chain first. A point above the chain is never touched first. (5) No. The path only contains the trees on the chain, not every sensible tree. So if a tree with a simple depth limit is better than your pruned tree, that's no contradiction and no mistake in the program.

**6.4** (1) $(1 + 4)/4 = 1.25$. That's worse than the good one alone. An ordinary average is only a good idea if all members are about equally good. (2) The variance is $(1 - w)^2 + 4w^2$. The derivative is zero for $w = 1/5$, and the variance is $0.64 + 0.16 = 0.8$. So the bad one does help, but only with a small voice. (3) The covariance adds $2w(1 - w)c$. The derivative is $-2(1 - w) + 8w + 2c(1 - 2w)$, and it's zero for $w = (1 - c)/(5 - 2c)$. For $c = 1$ the bad one is useless: all it says is already known. For $c \gt 1$ its weight is negative. (4) $w = -0.8/1.4 = -0.57$, and the good one gets 1.57. The variance is 0.54, better than with two independent thermometers! Both thermometers hang on the same sunny wall, and the bad one feels the sun even more. The difference "bad minus good" contains no temperature, only errors: mostly the sun. So you use the bad one to *measure the disturbance*, and then you subtract it. (5) A negative weight. The neighbour alone can't tell you anything about the movement. But it tells you what is noise in the first electrode. So "contains no information" is only true if you look at the electrode alone. This is the idea behind the spatial filters in B04.

**8.4** (1) If $x_1 = x_2 = x$, then $5x - 4x = x$. (2) Let $s$ be the shuffled value. The prediction of A changes by $s - x$, and the mean square of that is $1 + 1 = 2$. The prediction of B changes by $5(s - x)$, so by $25 \cdot 2 = 50$. (3) A: 0, because it doesn't use $x_2$. B: $4^2 \cdot 2 = 32$. (4) Not at all. The new model takes $f = x_2$. (5) How model B behaves for people who can't exist: poor in column 1 and rich in column 2. The model has never seen such people, and nobody has taught it what to say about them. Its two large coefficients cancel for real people, and after shuffling they don't cancel any more. So the 50 is a property of this particular model, not of the income. (6) Not much. A decoder often gives two neighbours large weights with opposite signs, exactly like model B, in order to subtract their common noise. Then both look extremely important. In another decoder, both look useless, because each one can replace the other. The authors could shuffle whole *groups* of neighbours together, or leave a group out and fit the decoder again. So there are three questions: "What does this model rely on?" (shuffle), "Do I need this column?" (leave out and fit again), and "Is there any information in it?" (fit it alone).

**8.5** (1) E is fine. Each customer appears once, so the trees that don't know a customer really know nothing about them. And the two values differ by less than their uncertainty.
- *A:* A free tree always reaches 1.00 on its training data, even for coin flips. It says nothing.
- *B:* See (3).
- *C:* See (2). Six people are far too few for "no risk".
- *D:* More trees never lead to overfitting, they only make the average calmer. A difference of 0.001 is chance. Take 500, or stop where the curve gets flat.
- *F:* The customer number is different for everybody, so it offers thousands of borders. The trees have used it to learn by heart. The shuffling shows its real value: nothing. Remove it.
- *G:* The income may have a twin, for example the tax paid. Shuffle both together, or leave the income out and fit again.
- *H:* The first question isn't automatically the most important one, and a pattern isn't a cause. The tree describes who defaulted. It doesn't know what would happen if somebody got a higher salary.

(2) From $(1 - p)^6 = 0.05$ follows $p = 0.39$. So up to about 40 % is possible. The rule of thumb 3/6 = 50 % is a bit too large for so few people. (3) "Because the logarithm calms the outliers" is impossible: a tree only uses the order of the incomes, and the logarithm doesn't change it. Each question still sends the same training people to the left. Only the exact place of the border moves a little: between 2,000 and 4,000 €, it's 3,000 € without the logarithm and 2,830 € with it. A new customer with 2,900 € then lands on the other side. Such small shifts, and random choices between equally good questions, change the third decimal. It's chance, not progress.
