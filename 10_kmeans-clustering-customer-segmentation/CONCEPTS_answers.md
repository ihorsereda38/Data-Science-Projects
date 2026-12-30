# 10 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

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

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) About X. For Y, 21 days are nothing. Divide the recency by the usual distance between two visits: X is at 3, and Y only at 0.23. (2) X: $e^{-3} = 5$ %. Y: $e^{-0.23} = 79$ %. (3) 5 % of 200, so 10 customers. They haven't left. They're just having one of their longer breaks. (4) Nearly all customers like Y get it for no reason, and also some of the ten. Better: compare every customer with their own rhythm, for example "more than four times the usual distance". For X, this happens by chance with only $e^{-4} = 2$ %. For somebody with a single visit, there's no rhythm yet. For them, take the average of similar customers. (5) No. The probability of such a break is $e^{-5} = 0.7$ %, and there are 600 breaks per minute. So you expect about four of them. Rare things happen all the time if you look often enough.

**2.2** (1) $2(m + 1)$ in the same group, and $2(m + 1) + 9$ in different groups. Each useless column adds 2 to both. (2) $\sqrt{11/2} = 2.35$, $\sqrt{29/20} = 1.20$ and $\sqrt{137/128} = 1.03$. With 63 useless columns, a "stranger" is only 3 % farther away than a member of the own group. (3) The nearest neighbour is chosen mostly by the useless columns. In my simulation, it came from the own group in 91 % of the cases without useless columns, and in 76 % with 63 of them. (4) A centre is the mean of 150 customers. In a useless column, their random values cancel out, so both centres are close to 0 there. Such a column adds nearly the same amount to both distances, and in the comparison, it disappears. So averages survive many useless columns, and single neighbours don't. (5) Use what you know about the brain. For hand movements, start with the electrodes over the motor area. Every electrode that you leave out for a good reason makes the others easier to hear.

**3.3** (1) Each piece has the length $1/K$, so each customer pays $1/(12 K^2)$ on average. (2) A small square has the sides $1/k$. Both columns together give the variance $2/(12 k^2) = 1/(6K)$. (3) Each column has a tenth of the inertia. In a halved column, the pieces are half as long, so only a quarter of its part is left. It loses three quarters of a tenth: 92.5 % of the inertia is left. With two halved columns, it's 85 %. (My simulation gave 92 and 84 %.) (4) With ten columns, *every* curve falls slowly, because a few groups can improve only a few columns. Real groups in one or two columns would be hidden behind the inertia of the eight others. The colleague must compare it with the curve of customers without groups who have the same ten columns. The question is only whether their own curve falls faster than this one.

**3.4** (1) There are $K^K$ ways to choose the groups of the $K$ centres, and $K!$ of them use every group once. That gives $K!/K^K$: 22 %, 3.8 % and 0.04 %. (2) The two centres cut their group in half. Somewhere else, one centre has to stand between two groups. To repair this, a centre would have to jump over the empty space, and no single step does that. (3) In my simulation, 8 % of the single runs found the best solution. So eleven of twelve were wrong, without any warning! (With 5 groups it was 33 %, with 3 groups 79 %.) (4) The formula asks for a perfect start. But k-means can repair some bad ones: a centre that gets customers from two groups is pulled towards the empty one and can slowly wander over. (5) $104/108 = 96$ %. The same happens for each further centre. In my simulation, all runs with k-means++ found the best solution. With random starts, you'd need about 55 attempts to be 99 % sure.

**4.2** (1) K = 2: $a = (1 + 3 + 4)/3 = 2.67$ and $b = (19 + 20 + 23 + 24)/4 = 21.5$, so $s = 0.88$. K = 4: $a = 1$ and $b = 3.5$, so $s = 0.71$. (2) It takes two groups, "rare" and "often", and never notices that both of them have two parts. (3) No. The people in a pair are only 1 visit apart, and the next pair is 3 to 5 visits away. But the silhouette always compares with the *nearest* other group. The gap between 6 and 21 is much larger than the one between 2 and 5, so the coarse division gets the better grade. (4) For example: "Some customers come up to 6 times per month, others at least 21 times. Within both, there are two smaller groups." In the analysis: divide first into two groups, and then do the whole analysis again inside each one. *In BCI:* brain states are like this, too. There's "awake" and "asleep", and inside "asleep" there are light sleep, deep sleep and dreams. "How many states does the brain have?" has no answer without saying how closely you look.

**5.2** (1) In the middle, at 7 €. That's one standard deviation below the mean of the lunch guests, so 16 % of them are on the wrong side. (Of the coffee guests, it's only 0.1 %.) (2) 9 % of the lunch guests and 2 % of the coffee guests. That's 6 % of all guests instead of 8 %. (3) The cheap lunch guests now belong to the coffee group and pull its centre up, to 4.19. The other group has lost its cheapest guests, so its centre goes up as well, to 10.86. The border follows to 7.5 €, takes even more lunch guests away, and so on. At the end it's at 7.8 €, and 23 % of the lunch guests are in the wrong group. (4) No. K-means would only find the same wrong border more exactly. The mistake is in what the method believes: that all groups are equally wide. More data don't change a belief. (5) The standard deviation of each group. If one group is much wider than its neighbour, the middle is the wrong place for the border. Here, a logarithm would help: 1 of 4 € and 3 of 10 € are about the same factor, so both groups would become similarly wide.

**5.3** (1) Both say "together" with $1/K^2$, and both say "apart" with $(1 - 1/K)^2$. For K = 2, that's 50 %. For K = 10, it's $0.01 + 0.81 = 82$ %! (2) $(0.90 - 0.82)/(1 - 0.82) = 0.44$. So the impressive 90 % are less than half of the way from chance to identical. (3) By chance, they'd agree on $0.2 \cdot 0.4 + 0.8 \cdot 0.6 = 56$ % of the pairs. So $(0.80 - 0.56)/(1 - 0.56) = 0.55$. (4) With many small groups, nearly all pairs are "apart" in every solution, and they agree about that without any effort. The plain share rises with K, even for pure chance. So you'd always end up with a large K.

**6.2** (1) $1.6/0.60 = 2.7$ standard deviations. That's more than three times "large". (2) Nothing at all. *Every* bell curve that is cut in the middle gives this number. (3) The halves are now at −0.40 and +0.40, so 0.8 apart instead of 1.6. With a correlation of 0, there would be no difference at all. (4) It shows that the division says something about tomorrow: whoever spends a lot this month will, on average, also spend more next month. That's useful for the café. But it doesn't show a gap between two kinds of customers. If you divide people into "small" and "tall", they're also still small and tall next month, and there's no gap between them either.

**7.2** (1) 10 %. In the simulation it's more, because PCA *looks for* the direction in which these 50 customers happen to scatter most. (2) I got 18 % for the first axis and 33 % for the first two, instead of 10 and 20 %. (3) 12 and 24 %. With more customers, the accidental patterns average out. What counts is the number of columns per customer, as in project 09. (4) "Random numbers with 50 customers and ten columns also give 18 %. So your axis shows nothing that chance couldn't do." Always compare the share with the share of random columns of the same size. It's the best of many again, only that PCA chooses between infinitely many directions.

**8.2** (1) The lower half is 16 € below the mean. Half of this distance remains, so $40 - 8 = 32$ €. That's exactly what happened. The voucher has done nothing. (2) $40 + 8 = 48$ €. Nobody is leaving. Some of the high spending was a special month, for example a birthday, and that doesn't repeat. This is called **regression to the mean**. (3) They're 28 € below the mean, so you expect $40 - 14 = 26$ €. That's more than twice as much as before! The more extreme the chosen group, the better a worthless voucher looks. (4) Choose the lowest fifth, and give the voucher to a *random half* of it. Both halves will come closer to the mean in the same way. Only the difference between them comes from the voucher. (5) "How much better would they have become without the training?" They were chosen because of a bad first day, and a second day is usually better after a bad one. In addition, everybody gets used to the system. You need a random half that comes back without the special training.

**9.2** (1) 20 samples. $0.95^{20} = 36$ %. So two thirds of all states contain at least one mistake. (2) Three: the part before, the wrong sample, and the part after. Together they still last 80 ms, so 27 ms on average. (3) Nearly nothing. One of 20 samples goes to another state, and some wrong samples of other states come back. (4) The coverage. It counts samples, so one mistake costs one sample. The duration counts *borders*, and one mistake makes two new ones. Before you report durations, clean the labels, for example by removing everything shorter than 30 ms, with the same rule for all recordings. Then test your program with simulated states and see whether it finds the true 80 ms. (5) More noise means more wrong labels, so more borders and shorter states. The brain may not have changed at all. A test: add artificial noise to the recording with closed eyes until both are equally noisy, and compare again. If the difference disappears, it came from the noise.

## Extra hard

**2.3** (1) The spread inside the groups gives 1. The centres are 1.5 away from the overall mean, and that gives $1.5^2 = 2.25$. Together 3.25, so the standard deviation is 1.80. This column scatters more *because* it contains groups. (2) Before: $3.25/(3.25 + 9) = 27$ %. After: 10 %, like every other column. (3) $3/1.80 = 1.66$ instead of 3. In the useless columns, nothing has changed. So standardising has turned down the volume of exactly the one column that knows something. (4) In my simulation, 93 % were in the right group without standardising, and only 63 % with it. In almost half of the data sets, the result with standardising was hardly better than a coin toss. (5) You need it if the units differ, for example visits and euros. Then nobody can say whether a large spread comes from the unit or from groups. You don't need it if all columns have the same unit, for example the spending on ten kinds of products. Then the spread itself is information. *In BCI:* all electrodes are measured in µV. If you standardise each one, a quiet electrode with nothing but noise gets as loud as the one over the hand area. (6) K-means doesn't know the groups. They're its result, so it can't use them for scaling before. LDA can: it knows the classes of the training trials, calculates the spread *inside* the classes, and divides by it. That's the $\Sigma^{-1}$ in its formula.

**3.5** (1) The centre moves by $d/(n+1)$ towards the new customer. Each of the $n$ old members pays $d^2/(n+1)^2$ more on average, because the old centre was their mean. The new customer is still $nd/(n+1)$ away. Together: $\frac{n + n^2}{(n+1)^2} d^2 = \frac{n}{n+1} d^2$. (2) Read it backwards. Without this customer, the centre of the other $n - 1$ members is $\frac{n}{n-1} d$ away from them. Joining this group costs $\frac{n-1}{n}$ times the square of that, so $\frac{n}{n-1} d^2$. That's what the group saves when the customer leaves. (3) The centres are 4 and 11. Customer 7 is 3 away from their own centre and 4 away from the other one. The others are clear, too. Nobody changes, and the inertia is 18. (4) Leaving saves $2 \cdot 9 = 18$, and joining costs $\frac{2}{3} \cdot 16 = 10.7$. So the inertia falls from 18 to 10.7. (5) Customer 7 has pulled their own centre towards themselves. So this centre looks nearer than it would be without them. In a group of two, that's a factor of 2. In a group of 100, it's only 1.01. So it matters for small groups. *In BCI,* you often group only 20 electrodes or 12 people. (6) Change if $\frac{n_A}{n_A - 1} d_A^2$ is larger than $\frac{n_B}{n_B + 1} d_B^2$. ($A$ is the old group, $B$ the new one.) This rule comes from Hartigan and Wong. Whenever k-means still finds a better move, this rule finds one, too. But it also gets out of some dead ends in which k-means stops.

**5.4** (1) $70 - 0.8 \cdot 15 = 58$ and $70 + 0.8 \cdot 15 = 82$. (2) The mean is 70. The variance has two parts again: $9^2 + 12^2 = 225$, so the standard deviation is 15. It's exactly the same as in the first world! K-means also finds nearly the same centres there, 57 and 83. (3) In the middle, between the two groups. Two kinds of people would leave a gap there. One bell curve: $2 \cdot (0.58 - 0.5) = 16$ %, so 8 people. Two groups: 67 and 73 are 1 and 1.67 standard deviations away from 58, so $0.95 - 0.84 = 11$ % of the lower group are between them, and just as many of the upper one. That's 5.5 people. (4) No. The 8 people scatter by about 2.6, and the difference is only 2.5. I also tried the best possible test, one that knows both curves exactly. With 50 people, it finds the two groups in 65 % of the cases, and with 100 people in 88 %. (5) The result of 60 trials is wrong by about 6 points. So lucky people from the lower group and unlucky ones from the upper group land in the gap and fill it. More people alone don't help against that. Each person also needs more trials. (6) For example: "The accuracy differs a lot between people. Our data can't tell whether there are two kinds of people or a smooth transition." The sentence "some people simply can't" may still be true. But a cluster algorithm that *always* returns two groups isn't the proof.

**7.3** (1) The first axis: how often does somebody come? Visits and money go up together. The second axis: does somebody pay more than others who come equally often? (2) $0.42^2 + 0.15^2 = 0.20$. The centres are 0.84 apart, which is 5.6 standard deviations. So the two groups practically don't overlap. (3) A single bell curve from "rarely" to "often". The coffee people and the cake people lie on top of each other. The missing 10 % contain the whole answer. (4) Cutting the first axis removes $0.64 \cdot 1.8 = 1.15$. Separating coffee and cake removes only $0.42^2 = 0.18$. So k-means divides the regulars into "rarely" and "often". In my simulation, 51 % of the customers were in the right group for coffee and cake. That's a coin toss. It's the left picture in Section 5.2. (5) Both axes now have the variance 1. The first cut removes 0.64, the second one $0.18/0.20 = 0.88$. Now coffee and cake win, and 99.7 % were right in my simulation. (6) No. If a quiet direction contains nothing but measurement errors, whitening makes these errors as loud as everything else. With few data, the quietest directions are also the least reliable ones, as you've seen for LDA. So whether a quiet direction is a treasure or rubbish can't be read off its variance. You need knowledge about the data or a check with new data. *In BCI:* the difference between left and right hand is tiny compared with the large rhythms that fill the first axes. You'll meet whitening again in B04.

**8.3** (1) D is fine. It says how the division was checked, and it doesn't claim more than that. The others:

- *A:* Standardising *makes* the columns equally important. That's a decision of the café and not a discovery about the customers.
- *B:* The inertia falls with every additional group, so "smaller" is no argument. See (3).
- *C:* Three extreme customers make the value so high. "Everybody and three others" is no useful division. Look at the sizes of the groups, too.
- *E:* The groups were made with this column, so a difference had to come out.
- *F:* The picture is only a shadow. In the missing 32 % of the variance, the two groups can be far apart. First look at the profile table.
- *G:* Both runs may have ended in the same dead end. More starts make this less probable, but k-means never proves that no better solution exists.
- *H:* Some of these customers would have come back without a letter. The random half without a letter is missing.
- *I:* The numbers of the groups are arbitrary. Perhaps group 3 of this year is group 1 of last year. Compare the profiles and not the numbers.

(2) For example, $a = 2$ and $b = 30$: the customers are 2 apart on average, and the three extreme ones are 30 away. Then $s = 28/30 = 0.93$ for nearly everybody, and these 797 people determine the mean. (3) The factor is $(4/5)^{2/3} = 0.86$, so without any groups you'd expect about 776. The real inertia falls to 700, which is clearly more. So there *is* an argument for the fifth group, and it's better than the one in the report. But the formula is only rough for small K, so the café should simulate customers without groups.
