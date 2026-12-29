# 08 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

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
