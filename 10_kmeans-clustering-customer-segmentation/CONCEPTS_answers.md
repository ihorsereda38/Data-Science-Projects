# 10 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The mean, $c = 3$. The derivative is $-2 \cdot ((1-c) + (2-c) + (6-c))$, and it's zero for $3c = 9$.
2. $2 \sigma^2$.
3. Equal factors become equal steps, and a few extreme incomes no longer push everybody else together.

## 1. RFM

**1.1**
(a) R = 5 days, F = 2, M = 30 €.
(b) R = 5 days, F = 4, M = 30 €. The two rows of 17 June cancel out in the money, but they're counted as two visits. So you wouldn't notice the mistake in M.
(c) R = 179 days, F = 1, M = 300 €. The new customer also has F = 1. Only R separates the two: 1 day against 179.

## 2. Distances

**2.1**
(a) P and Q: $(50/20)^2 + (20/300)^2 = 6.25$. P and R: $(2/20)^2 + (300/300)^2 = 1.01$. Now R is similar to P, as you'd expect.
(b) By $\sqrt{2} = 1.41$, because the difference gets squared. If you multiply by 2, money counts four times as much.
(c) $0.01 + 2 = 2.01$.

## 3. The algorithm

**3.1**
(a) Assign: 1 goes to the first centre, all others to the second one. Move: the centres are 1 and 6.5. Assign: 2 changes to the first centre. Move: the centres are 1.5 and 8. Nobody changes any more. The groups are 1, 2 and 6, 7, 11. Inertia: $0.25 + 0.25 + 4 + 1 + 9 = 14.5$.
(b) Assign: 1, 2, 6, 7 and 11. Move: the centres are 4 and 11. Customer 7 is 3 away from the first and 4 from the second centre and stays. Finished. Inertia: $9 + 4 + 4 + 9 + 0 = 26$.
(c) If these are the two starts, the first result, because its inertia is smaller. With `n_init=1`, you could have been stuck with 26.

**3.2** Every customer has their own centre. Nothing has been summarised, so you know as much as before.

## 4. Silhouette

**4.1**
(a) Customer 2: $a = 1$. The group 6, 7 is 4.5 away on average, and 11 is 9 away, so $b = 4.5$ and $s = 3.5/4.5 = 0.78$. Customer 6: $a = 1$, $b = 4.5$ (the group 1, 2; customer 11 is 5 away), so 0.78. Customer 7: $a = 1$, $b = 4$ (this time it's 11), so 0.75.
(b) There are no others in the own group, so $a$ doesn't exist. By agreement, the value is 0: neither good nor bad.
(c) Customer 6: $a = (1 + 5)/2 = 3$ and $b = 4.5$, so 0.33. Customer 11: $a = (5 + 4)/2 = 4.5$ and $b = (10 + 9)/2 = 9.5$, so 0.53.

## 5. Choosing K

**5.1**
(a) They're identical. In both, the first two people are together, the third and the fourth, and the fifth is alone. Only the numbers have changed.
(b) For 8 of 10. In solution 1, two pairs are together: 1–2 and 3–4. In solution 3, there are also 3–5 and 4–5. Only for these last two pairs, the solutions disagree.

## 6. Profiles

**6.1**
(a) G1: −0.88 for the visits and −0.8 for € per visit. G2: +1.0 and −0.8. G3: −0.75 and +2.8.
(b) G1: $1.5 \cdot 4 = 6$ €. G2: $9 \cdot 4 = 36$ €. G3: $2 \cdot 22 = 44$ €.
(c) For example "rare and small", "frequent and small", "rare and large". Names like "fans" or "rich people" claim more than the table shows.
(d) "The groups were made with this column, so a difference had to come out. The test says nothing about whether the groups are real." Offer a fair check, for example the visits of the next month.

## 7. PCA

**7.1**
(a) $5 \cdot 2 + 2 \cdot 1 = 12$ and $2 \cdot 2 + 2 \cdot 1 = 6$. That's (12, 6), six times (2, 1), so the eigenvalue is 6. For (1, −2): $5 - 4 = 1$ and $2 - 4 = -2$. The vector stays the same, so the eigenvalue is 1.
(b) $6/7 = 86$ %.
(c) The vector (2, 1) has the length $\sqrt{5} = 2.24$. So the position is $(3 \cdot 2 + 1 \cdot 1)/2.24 = 3.13$.

## 8. Actions

**8.1** First, these customers already pay the most without any discount, so the shop would mostly lose money. Special about them is that they come *rarely*. Second, there's no goal and no comparison, so nobody will ever know whether it helped. Better: "A random half of G3 gets a voucher that's valid for three weeks. The goal is more visits. After three months, we compare the number of visits in both halves."

## 9. BCI bridge

**9.1**
(a) $u$: $\sqrt{14/4} = 1.87$. $v$ is −2 times $u$, so it's twice as strong: 3.74.
(b) $u$ and $v$: $81 + 9 + 36 + 0 = 126$. $u$ and $z$: $9 + 16 + 1 + 4 = 30$.
(c) $u$ and $v$: $-28/\sqrt{14 \cdot 56} = -1$. $u$ and $z$: $-1/14 = -0.07$.
(d) K-means says $z$, because 30 is smaller than 126. But $v$ is exactly the same pattern, only stronger and reversed, while $z$ has nothing in common with $u$. What follows from this for the algorithm is your bridge step.
