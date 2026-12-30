# 10 — Concepts: K-Means Clustering

Companion to [the brief](10_kmeans-clustering-customer-segmentation.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In projects 06 to 09, every row had a right answer. Here, nobody can tell you "wrong". That makes the project easy to finish and hard to do well: k-means *always* returns groups, even if there are none. So besides the algorithm, this document is about one question: do the groups say something about the customers, or only about the method? All examples come from an invented café, never from your dataset.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 RFM table | How do orders become people? | recency, frequency, money, reference day | 1 |
| 2 Scaling | What does "similar" mean? | distance, share of each feature | 2 |
| 3 Elbow | How does k-means find groups? | centres, two steps, dead ends, inertia | 3 |
| 4 Silhouette | Is everybody in the right group? | own group against the next one | 4 |
| 5 Choosing K | Would I find these groups again? | stability, shapes, use | 5 |
| 6 Profiles | What do I say about a group? | original units, names, circular tests | 6 |
| 7 PCA picture | From which side do I look at the cloud? | direction of largest variance | 7 |
| 8 Recommendation | What do we do now? | description, action, test | 8 |
| BCI bridge | What are "customers" in an EEG? | maps, field power, polarity | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | – | 5.1 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |
| 9 | §9 | 9.1 | – | **BCI bridge** |

## A2. Prerequisite check (3 min)

1. ✏️ Which number $c$ makes $(1-c)^2 + (2-c)^2 + (6-c)^2$ as small as possible?
2. ✏️ Two independent values have the variance $\sigma^2$ each. What is the variance of their difference?
3. ✏️ Why was a logarithm useful for incomes in project 07?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| K-means, step by step in the browser | Naftali Harris, *Visualizing K-Means Clustering* (free: naftaliharris.com) | choose the start centres yourself |
| Clustering and PCA | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 12.2 and 12.4 |
| Silhouette plots | scikit-learn examples, "Selecting the number of clusters with silhouette analysis" | whole page |
| Microstates (for the bridge) | Michel & Koenig 2018, *NeuroImage* 180 | the first sections |

---

# Part B — Concepts

**The example.** The invented café *Kornblume* has customer cards. For six customers, you know how often they come and how much they pay per visit:

| Customer | Visits per month | € per visit |
|---|---|---|
| A | 1 | 4 |
| B | 2 | 3 |
| C | 2 | 5 |
| D | 8 | 4 |
| E | 9 | 3 |
| F | 10 | 5 |

You see two groups at once: A, B and C come rarely, and D, E and F are regulars. Now a computer has to see that, for thousands of customers and more than two columns.

---

## 1. How do orders become people?

*prepares **Milestone 1***

### 1.1 Three questions about every customer

**The question.** The till has stored orders. But you want to group *people*. What do you want to know about a person?

A long time ago, companies sent printed catalogues by post. That was expensive, so they asked: who will probably buy again? Three questions turned out to be useful, and they gave the method its name, **RFM**:

- **Recency:** when was this person here for the last time? (days, small is good)
- **Frequency:** how often?
- **Monetary value:** how much money in total?

So you go from one row per order to **one row per customer**. You've met this change of the grain in [project 05, Section 2](../05_sql-ecommerce-business-insights/CONCEPTS.md).

An example: customer A has three orders, on 2 March (4.00 €), 9 March (3.50 €) and 20 March (4.50 €). Counted on 31 March, that's R = 11 days, F = 3, M = 12.00 €.

### 1.2 The reference day

"Days since the last visit" needs a today. If your data end in March, but you calculate in December, everybody seems to have disappeared for nine months. And if you run the notebook again tomorrow, all numbers have changed. So use a fixed day that belongs to the data: the last day in it, or the day after.

One number alone can also be misleading. Somebody with one visit may be a person who came once two years ago, or a person who discovered the café yesterday. Only recency separates the two.

### 1.3 Long tails

Seven customers have spent between 12 and 30 € this month. The eighth one orders for a whole office, 400 €. The mean is 68 €, the median 21 €. K-means works with means and squared distances, so one such customer can pull a centre to themselves or get their own group.

Is that what you want? If 400 € instead of 30 € is really "as different as thirteen instead of one", then yes. If *factors* matter, take the logarithm first ([project 07, Section 3.1](../07_feature-engineering-loan-approval/CONCEPTS.md)).

**🔒 Milestone 1 — two decisions.** Some rows have no customer number. What would this "customer" look like if you put all of them together? What does `groupby` do with such rows if you say nothing? And a cancelled order: is it a visit, is it negative money, or did it never happen? What does each answer do to F and to M? Look into your cleaning from project 03, too: which of these rows are still there?

**In BCI:** "one row per what?" is the first question there, too. Per trial, per run or per person: everything after it depends on the answer.

**✏️ Exercise 1.1** · *Milestone 1 · core* — The reference day is 30 June. Customer X: 20 € on 3 June, 35 € on 17 June, −35 € on 17 June (cancelled), 10 € on 25 June. Customer Y: 300 € on 2 January. (a) Calculate R, F and M for X if you remove the cancelled order together with its partner. (b) And if you simply count and add up all rows? (c) Calculate R, F and M for Y. What separates Y from a new customer who came for the first time yesterday?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does "similar" mean?

*prepares **Milestone 2***

### 2.1 K-means only knows distances

**The question.** Three customers over one year. Who is similar to P?

| Customer | Visits | € in total |
|---|---|---|
| P | 10 | 500 |
| Q | 60 | 520 |
| R | 12 | 800 |

You'd say R: comes about once a month and spends a lot each time. Q comes every week and has a small breakfast. The computer measures the distance as you'd do on a map, with Pythagoras. For every feature, take the difference, square it, and add everything up:

$$d^2 = \sum_j (x_j - y_j)^2$$

- P and Q: $50^2 + 20^2 = 2900$
- P and R: $2^2 + 300^2 = 90004$

So for the computer, Q is much more similar. And if you write the money in thousand €, then P and Q have the distance 2,500, and P and R only 4.09. Now R is more similar! The result depends on the *unit*, and that can't be right.

### 2.2 Who decides?

How much does each feature contribute? Take two random customers. The difference between them has the variance $2 \sigma_j^2$, if $\sigma_j$ is the standard deviation of the feature $j$ (A2, question 2). So the expected share of this feature in all distances is

$$\text{share}_j = \frac{\sigma_j^2}{\sigma_1^2 + \sigma_2^2 + \dots}$$

With a standard deviation of 20 visits and 300 €, the visits have a share of $400/90400 = 0.4$ %. They have almost no vote. You believe that you group by two features, but it's only one.

### 2.3 Scaling is a decision

**Standardising** (subtract the mean, divide by the standard deviation) gives every feature the standard deviation 1, so everybody has the same share. That's a good start. But be aware that it's also a *claim*: "all features are equally important." If you doubt it, you may change it on purpose. And if two columns say nearly the same thing, for example "money" and "number of products", this topic has two votes.

If you use a logarithm, take it first and scale afterwards. The logarithm changes the shape, scaling only changes the unit.

**🔒 Milestone 2 — your paragraph.** Calculate the shares for your own columns before scaling. Which question would k-means answer with these shares? Then write the paragraph, with your numbers in it. One more thought: what does scaling *not* repair?

**In BCI:** k-NN in project 09 also lives from distances. And in B06, you'll meet a distance that was made for covariance matrices, because the ordinary one fails there.

**✏️ Exercise 2.1** · *Milestone 2 · core* — Use P, Q and R with the standard deviations 20 visits and 300 €. (a) Calculate the squared distances between P and Q and between P and R after scaling. Who is similar to P now? (b) The owner says: "Money should count twice as much in the squared distance." By which number do you multiply the scaled column? (c) What's the new distance between P and R?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2, 🔥 2.3 and 🔥 7.3 (Part D).

---

## 3. How does k-means find groups?

*prepares **Milestone 3***

### 3.1 The goal

Every group gets a **centre**. A division is good if everybody is close to their own centre. So add up the squared distances of all customers to their centre. This sum is called **inertia**:

$$W = \sum_i \lvert x_i - c_{g(i)} \rvert^2$$

$x_i$ is a customer, $g(i)$ the group of this customer, and $c$ the centre of the group. Small is good.

Could you just try all divisions? For six customers and two groups there are 31. For 200 customers, it's a number with 60 digits. So you need a trick.

### 3.2 Two steps, again and again

1. **Assign:** every customer goes to the nearest centre.
2. **Move:** every centre goes to the mean of its customers.

Why to the *mean*? Because no other point has a smaller sum of squared distances. For one feature, set the derivative to zero: from $-2 \sum (x_i - c) = 0$ follows that $c$ is the mean (A2, question 1).

Now by hand, with the six customers, and with a deliberately bad start: both centres in the left group, on A and on B.

- **Assign.** D has the squared distance 49 to A and $36 + 1 = 37$ to B, so D goes to B. The same holds for E and F. The groups are A, C and B, D, E, F. Inertia: 156.
- **Move.** The centres go to (1.5, 4.5) and (7.25, 3.75). Inertia: 42.5.
- **Assign.** B is now closer to the first centre (2.5 against 28). The groups are A, B, C and D, E, F. Inertia: 16.9.
- **Move.** The centres go to (1.67, 4) and (9, 4). Inertia: 6.7.
- **Assign.** Nobody changes the group. Finished.

![Three small pictures of the six customers. In the first, both centres are on the left. After two moves, each centre is in the middle of one group.](img/steps.svg)

Look at the inertia: 156, 42.5, 16.9, 6.7. It can **never go up**. In the first step, everybody takes the nearest centre, so nobody's distance grows. In the second one, the mean is the best possible point. And because there's only a limited number of divisions, the algorithm has to stop at some time.

### 3.3 Dead ends

It stops when no *single step* helps any more. That doesn't mean that the result is the best one.

Four customers sit on the corners of a rectangle: (0, 0), (0, 2), (5, 0) and (5, 2). The best two groups are obvious, left and right, with an inertia of 4. But start with the centres (2.5, 0) and (2.5, 2). Each corner goes to the centre in its own row, and the means of the two rows are exactly these centres again. So nothing moves, and k-means is finished, with an inertia of 25.

In project 06, the log-loss had a single valley, so every start led to the same solution. Here, there are many valleys. Two remedies:

- **Many starts:** `n_init` repeats everything with other starting points and keeps the result with the smallest inertia.
- **Clever starts** (*k-means++*): the first centre is a random customer. The next one is also drawn by chance, but customers who are far away from all existing centres have a higher probability. So the centres rarely start in the same corner.

### 3.4 How many groups?

Couldn't the inertia choose K? No, because **more groups always make it smaller.** Take the best solution and put one additional centre on any customer. Nobody has a longer way than before, and one person has none at all. For our six customers:

| K | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Inertia | 87.3 | 6.7 | 3.7 | 2.0 | 1.0 | 0 |

So you don't look for the smallest value but for the **elbow**: the place after which one more group brings little. Here it's clearly at 2.

But be careful. I simulated 300 customers with three real groups, and 300 customers *without any groups*, spread evenly over a square:

![Two falling curves. With three real groups, the curve has a sharp bend at 3. Without any groups, it's a smooth curve that also seems to have a bend.](img/elbow.svg)

The blue curve bends as well. For evenly spread points in two dimensions, the inertia falls roughly like $1/K$: 100, 50, 33, 25 and so on. Everyone who looks for an elbow will find one there. So the useful question isn't "where is the bend?" but "does my curve fall **faster than the curve of data without groups**?"

**🔒 Milestone 3 — the curve and its rival.** Before you plot: which K do you expect from what you know about shops? After the plot: how sure are you, and would a second person choose the same K? Then create customers without groups and draw their curve into the same picture. (How could you create them so that every single column looks as in your data, but the connection between the columns is gone? You've met such a trick in project 08, Section 8.2.)

**In BCI:** groups of brain states, of sleep phases, of cells that fire: every one of these analyses returns groups. The good papers show what the same method finds in data without structure.

**✏️ Exercise 3.1** · *Milestone 3 · core* — Five customers with only one feature: 1, 2, 6, 7 and 11. Two groups. (a) Start with the centres 1 and 2, and work until nothing changes. What are the groups and the inertia? (b) Do the same with the start 7 and 11. (c) Which result would `n_init=2` return?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — Somebody presents a solution with an inertia of 0. What have they done, and why is it worthless?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3, 3.4 and 🔥 3.5 (Part D).

---

## 4. Is everybody in the right group?

*prepares **Milestone 4***

### 4.1 The silhouette of one customer

**The question.** The inertia judges all customers at once. Can you also check a single person?

Compare two distances. How far is it to the people in your own group, and how far to the people in the *next* group?

- $a$: the mean distance to the others in the own group.
- $b$: the mean distance to the members of the nearest other group.

$$s = \frac{b - a}{\max(a, b)}$$

For customer A: B and C are 1.41 away, so $a = 1.41$. D, E and F are 7.0, 8.06 and 9.06 away, so $b = 8.04$. This gives $s = 6.63/8.04 = 0.82$.

| Value | Meaning |
|---|---|
| close to 1 | clearly at home here |
| about 0 | on the border between two groups |
| below 0 | on average closer to another group |

Now force the six customers into three groups, with D alone. For E, the only colleague F is 2.24 away, but D in the "other" group just 1.41. So $s = (1.41 - 2.24)/2.24 = -0.37$. The mean over all customers falls from 0.76 to 0.31. The silhouette has noticed that you've cut through a group.

### 4.2 Don't only read the mean

The brief asks for a **silhouette plot**: all customers of a group as bars, sorted by size, one group below the other. It shows what the mean hides:

- a group in which almost everybody lies below the mean
- a group with many negative values
- one giant group and a few tiny ones. Then the mean is often high, but the division is useless: "normal customers and three extreme ones."

### 4.3 How high is high?

Here are the mean silhouettes for the two simulations from Section 3.4:

| K | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Three real groups | 0.50 | **0.70** | 0.58 | 0.45 |
| No groups at all | 0.37 | 0.40 | **0.43** | 0.41 |

In the second line, too, there's a winner, K = 4! Someone who only takes the largest value will always find "the right K". But 0.43 isn't a sign of structure. That's what an evenly filled square gives.

The silhouette also has a taste of its own. It likes round, well-separated groups, just like k-means. So it isn't an independent judge.

**🔒 Milestone 4 — two witnesses.** Put elbow and silhouette side by side. Where do they disagree, and which explanation do you have? For each K, write down the size of the smallest group and the share of negative values. And what do your customers without groups from Milestone 3 reach?

**In BCI:** the same measure is used to check whether trials of one kind lie closer together than trials of different kinds.

**✏️ Exercise 4.1** · *Milestone 4 · core* — The five customers from Exercise 3.1 are divided into three groups: 1 and 2, 6 and 7, and 11 alone. (a) Calculate $s$ for customers 2, 6 and 7. (b) What should a customer get who is alone in a group? Why can't the formula be used? (c) Now 6, 7 and 11 are one group. Calculate $s$ for 6 and for 11.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. Which K do you choose?

*prepares **Milestone 5***

### 5.1 Would you find them again?

**The question.** If you had asked other customers, would the same groups come out?

You can test it. Divide your customers into two random halves and find the groups in each half separately. Then let both solutions assign *all* customers, and compare.

The numbers of the groups don't matter: "group 0" in one solution can be "group 2" in the other. So compare **pairs**: are two people who are together in the first solution also together in the second one? The **adjusted Rand index** measures this. It's 1 for the same division, and about 0 if the two have no more in common than chance.

In my simulation with three real groups, the two halves agreed perfectly at K = 3 (1.0). Without groups, only 0.33 was left. But one surprise: without groups, K = 4 reached 0.78, because a square has four corners. So stable groups *can* still be empty of meaning. Unstable ones certainly are.

### 5.2 What k-means can't see

K-means puts the border exactly in the middle between two centres. It doesn't look at the shape or the density of a group.

![Left: two long parallel groups, which k-means cuts in the middle instead of separating them. Right: a large and a small group. The small one gets the edge of the large one.](img/shapes.svg)

On the left, you see two long groups, one above the other. K-means cuts across both, because this makes the inertia smaller. On the right, the small group has been given the edge of the large one: 15 of its 220 members are on the wrong side.

So k-means fits if groups are round, similar in size and similarly wide. If not, it still gives you an answer, without any warning.

### 5.3 Useful is also a criterion

With customers, there are often no real groups at all, only a continuous cloud: from "rarely" to "often" without a gap. Then k-means cuts the cloud into pieces, like dividing people into small, medium and tall. That can be very practical! But say it like this: "we've divided the customers into four parts", not "we've discovered four types of customers".

Then K depends on the use. Can the shop treat the groups differently? If two groups would get the same letter, you don't need both.

**🔒 Milestone 5 — three arguments for your K.** What do elbow and silhouette say? Would you find the groups again in the other half? What could the shop do with K groups that it couldn't do with K − 1? Write one sentence for somebody who'd prefer K + 1. And say whether you've *found* groups or *cut* a cloud.

**In BCI:** many microstate papers use four classes. Is that a discovery or a habit? In the bridge, you'll check it on your own data.

**✏️ Exercise 5.1** · *Milestone 5 · quick* — Five customers. Solution 1 gives the numbers 0, 0, 1, 1, 2. (a) Solution 2 gives 2, 2, 0, 0, 1. How similar are they? (b) Solution 3 gives 0, 0, 1, 1, 1. There are ten pairs of customers. For how many of them do solutions 1 and 3 agree on "together" or "apart"?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2, 5.3, 🔥 5.4 and 🔥 7.3 (Part D).

---

## 6. What do you say about a group?

*prepares **Milestone 6***

### 6.1 Back to visits and euros

The centres live in scaled units, maybe even in logarithms. "Centre at −0.8" says nothing to a shop owner. So take the labels, go back to the **original table**, and describe each group there: the median (because of the long tails), and also the size of the group and its share of all the money.

To see what is *special* about a group, compare it with everybody: (mean of the group − mean of all) divided by the standard deviation of all. "+1.2" means: this group lies 1.2 standard deviations above the average customer. In a bar chart, these values are easier to compare than visits next to euros.

### 6.2 A name is a claim

"Loyal fans" says something about feelings. Your table only says "nine visits per month, 4 € each". Perhaps these people simply work next door. A good name can be derived from the table, and it doesn't claim more.

### 6.3 The test that always works

It's tempting to add: "The groups differ significantly in their spending, $p$ is below 0.001." Try the same with pure chance. I drew 200 random numbers without any groups and cut them in the middle. The t-test between the two halves gave $p = 10^{-40}$.

Of course! You've *sorted* the customers by spending, and then you ask whether the groups differ in spending. The test can't fail. In neuroscience, this mistake has its own name, **double dipping**: choosing with the data and testing with the same data. (Kriegeskorte and others wrote a famous article about it in 2009.) You know it from project 09: whoever chooses must not judge.

A fair check uses something that k-means has never seen: another column, or the behaviour in the *next* month.

**🔒 Milestone 6 — profile and names.** One table: size, share of the money, medians in original units. One picture with the comparison to everybody. Then the names: which number in the table justifies each word? Is there a column that you didn't use for grouping and that could serve as a fair check?

**In BCI:** first you pick the electrodes that react most strongly to a movement, and then you show with the same trials how strongly they react. It's the same circle.

**✏️ Exercise 6.1** · *Milestone 6 · core* — All customers of the café: 5 visits per month on average (standard deviation 4) and 8 € per visit (standard deviation 5). Three groups: G1 with 1.5 visits and 4 €, G2 with 9 visits and 4 €, G3 with 2 visits and 22 €. (a) Calculate the comparison values of Section 6.1 for each group. (b) Which group brings the most money per customer and month? (c) Give each group a name that can be read off the table. (d) A colleague tests whether G1 and G3 differ in € per visit, and gets $p \lt 0.001$. What do you say?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. From which side do you look at the cloud?

*prepares **Milestone 7***

### 7.1 A shadow with as much shape as possible

**The question.** Your customers live in three or more dimensions, and your screen has two. What do you show?

Hold a pan in the light of a lamp. From above, its shadow is a circle with a handle. From the side, it's only a line. Both are true, but one shows more. **Principal component analysis** (PCA) looks for the view in which the shadow is as *wide* as possible, so the variance is as large as possible.

### 7.2 How the direction is calculated

A direction is a vector $w$ of length 1. The variance of the shadow in this direction is $w^\top \Sigma w$, with the covariance matrix $\Sigma$. (You've used the same expression in [project 09, Section 4.1](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md).) Now make it as large as possible, while the length stays 1. With a Lagrange multiplier $\lambda$, the derivative gives

$$\Sigma w = \lambda w$$

So the best direction is an **eigenvector** of the covariance matrix. And how large is the variance there? Multiply by $w^\top$ from the left: it's exactly $\lambda$. So take the eigenvector with the **largest eigenvalue**. For the second axis, take the next one. It's perpendicular to the first.

An example: two scaled features with a correlation of 0.8. Then $\Sigma$ has 1 on the diagonal and 0.8 beside it.

- Try the direction (1, 1), "both together": $\Sigma$ makes it (1.8, 1.8). That's the same direction, with $\lambda = 1.8$.
- Try (1, −1), "one against the other": it becomes (0.2, −0.2), so $\lambda = 0.2$.

The total variance is 2. The first direction alone contains $1.8/2 = 90$ % of it. If the features are visits and money, this axis means "how active is this customer in general?"

So you can read the axes: look at the entries of $w$. Without that, "PC1" is just a name.

### 7.3 What the shadow hides

Take five features: two pairs of twins (correlation 0.8 in each pair), and one lonely feature that separates two groups perfectly. PCA takes the two pairs first, because each of them has a variance of 1.8. The lonely feature has only 1. So the picture shows 72 % of the variance, and the two groups lie *on top of each other*.

From this follow two rules. If two groups overlap in the picture, they may still be well separated in reality. And **a large variance isn't the same as important.** Always write the share of the shown variance next to the picture.

**🔒 Milestone 7 — a picture with an honest caption.** What does each axis mean, in the words of the shop? How much of the variance does the picture show? If two groups overlap: in which feature does your profile table show a difference between them? What would you answer to somebody who says "the clusters look bad"?

**In BCI:** in B04, you'll turn the question around. *Common spatial patterns* doesn't look for the direction with the largest variance, but for the one in which the variance *differs* most between left and right.

**✏️ Exercise 7.1** · *Milestone 7 · core* — A covariance matrix has 5 and 2 on the diagonal, and 2 beside it. (a) Show that (2, 1) and (1, −2) are eigenvectors, and find their eigenvalues. (b) Which share of the variance does the first axis contain? (c) A customer lies at (3, 1), measured from the mean. Where is this customer on the first axis? (Remember the length 1.)

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. What do we do now?

*prepares **Milestone 8***

**The question.** The owner reads your table and asks: "And now?"

**A description isn't a cause.** Regulars bring more money. That doesn't mean that a voucher turns a rare guest into a regular. Perhaps regulars simply live next door. Your groups tell you *where to try something*, not what will work.

A good recommendation has three parts. Compare, with an invented library:

- *Weak:* "We should do more advertising for group 2."
- *Strong:* "Group 2 borrows many books but returns them late. A random half of this group gets a reminder two days before the date. After two months, we compare the share of late books in both halves."

The strong one refers to something that is special about *this* group in the profile. It describes an action that can be done tomorrow. And it says how you'll know whether it worked: a random half without the action, so that you compare like with like.

**🔒 Milestone 8 — one paragraph, one action per group.** Check each sentence: which number in the profile led to it? Would the same action also fit another group? (Then it isn't specific.) How would you notice that it doesn't work?

**In BCI:** "group 3 of the participants can't control the system" is a description. The interesting next step is an experiment: another task, more feedback, other electrodes, for a random half.

**✏️ Exercise 8.1** · *Milestone 8 · quick* — "The customers in G3 (Exercise 6.1) spend the most per visit. So we give them a discount of 20 %." Name two problems, and write a better version.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. The bridge follows when you've finished B02. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. BCI bridge: the brain as a customer with 64 features

*prepares the **BCI bridge***

### 9.1 A map is a point

At one moment, each of the 64 electrodes has a voltage. So every moment is a row with 64 numbers, like a customer with 64 features. Drawn on a head, it's called a **topography** or simply a map. If a person just sits there, the maps don't change smoothly all the time. One pattern stays for about a tenth of a second, then it jumps to another one. These short, stable patterns are called **microstates**, and you look for them with clustering.

### 9.2 Two preparations

**Average reference.** A voltage is always a difference between two places. If the reference electrode moves, all values change together. So subtract the mean of all electrodes at every moment. Then the values of each map add up to zero, and only the *pattern* is left.

**Global field power** (GFP). How strong is a map? Take the standard deviation over the electrodes, at a single moment. For four electrodes with 3, −1, −2 and 0:

$$\text{GFP} = \sqrt{\frac{9 + 1 + 4 + 0}{4}} = 1.87$$

If the GFP is small, there's hardly any pattern, mostly noise. At its peaks, the map is clearest. That's why you only take the moments of the peaks as "customers".

### 9.3 The same state?

![Two heads with electrodes. In the first one, the front left is orange and the back right is blue. 50 milliseconds later, the colours are exactly reversed.](img/polarity.svg)

Brain waves swing. The same group of nerve cells makes the voltage go up at one electrode and, half a wave later, down. In a 10 Hz rhythm, that takes 50 ms. So the brief says: a map and its reversed version belong to the *same* state.

**🔒 Bridge, step 3 — why standard k-means is wrong here.** Go through the algorithm with these two maps. What does the distance of Section 2 say about them? Suppose they're in the same group anyway: where does the *move* step put the centre, and what does this centre look like? Then the repair. Which number tells you how similar two patterns are, no matter how strong they are and which sign they have? And if you assign with this number, the mean is no longer the best centre. You need the direction that all maps of a group *share*, whether they point forwards or backwards. Which section of this document finds such a direction?

### 9.4 Comparing eyes open and closed

After the clustering, every moment gets the label of the most similar map. The **coverage** is the share of the time that each state gets. Two traps are waiting. The numbers of the groups are arbitrary (Section 5.1), so find out which map in one recording belongs to which one in the other *before* you compare. And with three to five people, you can describe a difference but not prove it ([project 09, Section 5.1](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)).

**✏️ Exercise 9.1** · *BCI bridge · core* — Three maps with four electrodes: $u = (3, -1, -2, 0)$, $v = (-6, 2, 4, 0)$ and $z = (0, 3, -1, -2)$. (a) Calculate the GFP of $u$ and $v$. (b) Calculate the squared distances between $u$ and $v$, and between $u$ and $z$. (c) Calculate the correlation of both pairs. (All maps have the mean 0, so it's the sum of the products, divided by the root of both sums of squares.) (d) Which map does k-means find more similar to $u$? And which one do you?

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why does "days since the last visit" need a fixed reference day? (§1)
2. A feature has a ten times larger standard deviation than all the others. What does k-means do? (§2)
3. Why does the inertia never rise from one step to the next? (§3)
4. How can k-means stop although a much better division exists? (§3)
5. Why does the elbow curve also bend for data without any groups? (§3)
6. A customer has a silhouette of −0.2. What does that mean? (§4)
7. How do you compare two solutions if the numbers of the groups are arbitrary? (§5)
8. Why is a significant difference between two clusters no proof that they exist? (§6)
9. What does an eigenvalue of the covariance matrix tell you in PCA? (§7)
10. Two groups overlap in the PCA picture. Give two possible explanations. (§7)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Is this customer gone?** Customer X comes every 7 days on average, customer Y every 90 days. Both were there for the last time 21 days ago, so both have the same recency.

1. Which of the two would you worry about? Invent a number that makes the difference visible.
2. Suppose that the visits happen at random, one every $g$ days on average. Then a break lasts longer than $t$ days with the probability $e^{-t/g}$. Calculate it for X and for Y.
3. The café has 200 customers like X. At any moment, how many of them have been away for more than 21 days, just by chance?
4. The café sends a letter to everybody who has been away for more than 21 days. Who gets it for no reason, and what would be a better rule?
5. A nerve cell fires 10 times per second on average, at random. In a recording of one minute, it's silent for half a second. Is something wrong with this cell?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Everybody is equally far away.** Two groups of customers differ only in one column. Their centres are 3 apart there, and each group scatters with a standard deviation of 1. Now somebody adds $m$ useless columns. They also have the standard deviation 1, but they have nothing to do with the groups.

1. In the first column, two customers of the same group have a squared distance of 2 on average (A2). For two customers of different groups, it's $2 + 3^2 = 11$. What do you get with $m$ useless columns?
2. Take the roots. How many times farther away are the customers of the other group, for 0, 9 and 63 useless columns?
3. What does this mean for k-NN from project 09, which asks the nearest neighbour?
4. I tried k-means with 300 customers. It put 93 % into the right group without useless columns, and 92 % with 63 of them. Why does it suffer so little? (What is a centre made of? And what happens to a useless column if you compare the distances to two centres?)
5. An EEG cap has 64 electrodes, and a movement changes only three of them. What do you do before you calculate distances?

**✏️ Exercise 3.3** · *Milestone 3 · optional* — **An elbow curve for nothing.** Some customers have no groups at all. They're spread evenly.

1. One column: they fill a line of length 1, and k-means cuts it into $K$ equal pieces. A piece of length $L$ has the variance $L^2/12$. Show that the inertia falls like $1/K^2$.
2. Two columns: they fill a square, and it's cut into $K = k^2$ small squares. Show that the inertia falls like $1/K$.
3. Ten independent columns: with K = 2, only one of them can be cut in half. Which share of the inertia is left? And with K = 4, if two columns are cut in half?
4. A colleague has ten columns. Their curve falls slowly and has no bend. They write: "So there are no groups." Why doesn't the curve prove that, and what must they compare it with?

**💻 Exercise 3.4** · *Milestone 3 · optional* — **Ten groups, one attempt.** There are $K$ groups of the same size, far apart from each other. The $K$ start centres are customers drawn at random.

1. How probable is it that every group gets exactly one start centre? Find a formula and calculate it for $K$ = 3, 5 and 10.
2. What happens if two centres start in the same group, and another group gets none?
3. Simulate it: 10 groups with 30 customers each in the plane, with a standard deviation of 1 in both directions. The centres of the groups lie on a grid, 10 apart. Do many single runs with random starts. How many of them find the best solution? Predict first.
4. Why is the result better than the formula?
5. Now k-means++ with two of these groups. The second centre is drawn with a probability proportional to the squared distance from the first one. This squared distance is 4 on average for customers of the same group, and 104 for the others. How probable is a good start?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Groups of groups.** Eight customers and their visits per month: 1, 2, 5, 6, 21, 22, 25 and 26.

1. Calculate the silhouette of the customer with 2 visits. First for K = 2 (1 to 6 and 21 to 26), then for K = 4 (four neighbouring pairs).
2. The mean over all eight customers is 0.85 for K = 2 and 0.75 for K = 4. What does the café do if it only looks for the largest value?
3. Are the four pairs "wrong"? Why does the silhouette prefer the two large groups?
4. Describe these customers in two sentences. What could you do in the analysis to see both levels?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **The tight group and the wide one.** Half of the guests only drink coffee. They pay 4 € on average, with a standard deviation of 1 €. The other half has lunch and pays 10 € on average, with a standard deviation of 3 €. Both groups form bell curves.

1. The centres are at 4 and 10. Where does k-means put the border? How many percent of the lunch guests land on the wrong side? ($\Phi(-1) = 0.16$)
2. The best border lies where both bell curves have the same height, at 6 €. How many percent of each group are wrong there? ($\Phi(-1.33) = 0.09$, $\Phi(-2) = 0.02$)
3. Now comes the *move* step. In which direction do the two centres go, and what does this do to the border?
4. Would ten times as many guests help?
5. Which number in your profile table can warn you?

**✏️ Exercise 5.3** · *Milestone 5 · optional* — **Agreement by chance.** In Exercise 5.1, two solutions agreed on 8 of 10 pairs. Is that a lot?

1. Two solutions have nothing to do with each other, and each one has $K$ equally large groups. How probable is it that they agree about a random pair, so both say "together" or both say "apart"? Calculate it for K = 2 and for K = 10.
2. A report says: "With ten groups, our two halves agree on 90 % of all pairs." Translate this into a scale on which 0 means chance and 1 means identical.
3. Do the same for solutions 1 and 3 of Exercise 5.1. Solution 1 puts 2 of the 10 pairs together, solution 3 puts 4 of them together. Your result is the adjusted Rand index.
4. Why is the plain share of pairs a bad number if you compare different K?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **A huge effect from nothing.** The spending of 200 customers forms a single bell curve. After scaling, it has the mean 0 and the standard deviation 1. You cut it in the middle.

1. The lower half has the mean −0.80, the upper half +0.80. Inside each half, the standard deviation is 0.60. How many standard deviations are the halves apart? That's Cohen's $d$ from [project 02, Section 7.4](../02_descriptive-statistics-world-happiness/CONCEPTS.md), where 0.8 already counts as large.
2. What does this number say about the question "are there two kinds of customers?"
3. Now a fair check: you compare the same two halves in the *next* month. The spending of the two months has the correlation 0.5. That means that a group keeps half of its distance from the mean. How far are the halves apart now? What would it be with a correlation of 0?
4. So the halves of a bell curve pass the fair check, although there aren't two kinds of customers. What does this check show, and what doesn't it show?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **A first axis from nothing.** 50 customers have 10 columns of random numbers, all independent and with the same variance. So in truth, no direction is special.

1. Which share of the variance should the first PCA axis contain? Which share do you expect in the simulation?
2. Simulate it a few hundred times. Note the share of the first axis, and of the first two together.
3. Do it again with 500 customers. What changes, and why?
4. A report says: "Our first axis contains 18 % of the variance of ten columns. That's nearly twice as much as a single column, so there's a hidden factor." The study had 50 customers. What do you answer?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **The voucher that always works.** The café sorts its customers by what they spent this month. The mean is 40 €. The lower half spent 24 € on average and gets a voucher. Next month, the lower half spends 32 €. The owner is happy: "A third more!"

1. The spending of two months has the correlation 0.5, so a group keeps only half of its distance from the mean. What do you expect for the lower half *without* any voucher?
2. The upper half spent 56 €. What do you expect for next month? Are the good customers leaving?
3. Next time, only the lowest fifth gets a voucher. They spent 12 € on average. What will happen, even if the voucher is worthless?
4. How must the owner give out the vouchers in order to learn something?
5. Ten people are very bad at controlling a BCI on the first day. They get a special training, and in the next session, they're 8 points better. What do you ask before you believe in the training?

**✏️ Exercise 9.2** · *BCI bridge · optional* — **One wrong label in the middle.** A brain state lasts 80 ms. The EEG has 250 samples per second, and every sample gets the label of the most similar map. Each label is wrong with a probability of 5 %, independently of the others.

1. How many samples does the state have? How probable is it that all of them get the right label?
2. Suppose that one label in the middle is wrong. How many states do you count instead of one, and how long are they on average?
3. What does the same mistake do to the coverage?
4. I simulated states that really last 80 ms. With 5 % wrong labels, the measured mean duration was 28 ms, but every coverage changed by less than one point. Which of the two numbers would you trust? What would you do before you report the other one?
5. With open eyes, there's more noise from blinks and muscles. Somebody finds: "With open eyes, the states are shorter." Which other explanation is there, and how can you test it?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Scaling hid my groups.** There are ten columns, all in the same unit. One of them contains two groups of the same size, with the centres at −1.5 and +1.5 and a standard deviation of 1 inside each group. The nine others contain no groups. Their standard deviation is 1.

1. Calculate the variance of the useful column over all customers. Which two parts does it consist of?
2. Which share does this column have in all squared distances (Section 2.2), before and after standardising?
3. How far apart are the two centres after standardising? And what has changed in the nine useless columns?
4. Simulate it with 300 customers and K = 2. How many customers land in the right group, with and without standardising?
5. So here, standardising does harm. Why do you still need it in most projects? Describe one situation for each case.
6. The best scaling would divide each column by the spread *inside* the groups. Why can't k-means do that? Which method from project 09 can?

<details>
<summary>Hint</summary>

For question 1: part of the variance is the spread inside the groups. The other part comes from the distance between each group's centre and the mean of all customers.

</details>

**🔥 Exercise 3.5** · *Milestone 3 · extra hard* — **The better move that k-means doesn't see.** K-means asks each customer: "Which centre is the nearest one?" That sounds like the right question. It isn't quite.

1. A group has $n$ members. A new customer joins who is $d$ away from its centre. Show that the inertia of the group rises by $\frac{n}{n+1} d^2$, not by $d^2$.
2. A customer who is $d$ away from the centre leaves a group with $n$ members. Show that the inertia falls by $\frac{n}{n-1} d^2$.
3. Four customers have 1, 7, 11 and 11 visits. The groups are 1, 7 and 11, 11. Show that k-means stops here.
4. Now move only the customer with 7 visits. What happens to the inertia?
5. Why doesn't k-means see this move? For which groups does it matter, and for which hardly at all?
6. Write a better rule: when should a customer change the group?

<details>
<summary>Hint</summary>

For question 1: the centre moves towards the new customer, by one part in n+1 of the way. Add up what the old members pay more than before, and what the new member pays.

</details>

**🔥 Exercise 5.4** · *Milestone 5 · extra hard* — **Are there people who can't?** In BCI papers, you often read that some people simply can't control a BCI. A lab measures the accuracy of 50 people. K-means with K = 2 finds one group at 58 % and one at 82 %. The lab writes: "There are two kinds of people."

1. Show that a *single* bell curve with the mean 70 and the standard deviation 15 gives the same two centres. (The halves of a bell curve have their means 0.8 standard deviations away from the middle.)
2. In another world, there really are two kinds of people: one half around 58, the other half around 82, each with a standard deviation of 9. Calculate the mean and the standard deviation over all people. What do you notice?
3. So the centres, the mean and the standard deviation can't tell the two worlds apart. Where would you look? How many of 50 people do you expect between 67 and 73 % in each world? ($\Phi(0.2) = 0.58$, $\Phi(1) = 0.84$, $\Phi(1.67) = 0.95$)
4. Are 50 people enough to decide between the two worlds?
5. You never see the true accuracy of a person, only the result of 60 trials. What does that do to a gap between two groups?
6. Which sentence may the lab publish?

<details>
<summary>Hint</summary>

For question 4: a count of about 8 people scatters by chance, with a standard deviation of roughly the root of 8. Compare this with the difference between the two worlds.

</details>

**🔥 Exercise 7.3** · *Milestones 2, 5, 7 · extra hard* — **The last tenth.** Half of the regulars at the café only drink coffee. The other half always takes cake, too. You have two scaled columns with a correlation of 0.8: visits and money.

1. Section 7.2 has the two axes and their variances, 1.8 and 0.2. What do the two axes mean here, in the words of the café?
2. On the second axis, the coffee people are at −0.42 and the cake people at +0.42, each with a standard deviation of 0.15. Check that this gives a variance of 0.2. How well are the two groups separated?
3. Somebody shows only the first axis and says: "It contains 90 % of the variance!" What do you see in this picture?
4. What does k-means find with K = 2? Compare two cuts. Cutting a bell curve with the variance $V$ in the middle removes $0.64 V$ of the inertia per customer. Separating two groups with the centres $\pm m$ removes $m^2$.
5. Now divide each axis by its own standard deviation. That's called *whitening*. Compare the two cuts again.
6. So should you always do this? Think of the quiet directions in [project 09, Section 4.2](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md).

<details>
<summary>Hint</summary>

For question 6: whitening makes every direction equally loud. What happens if a quiet direction contains nothing but measurement errors?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** The café has divided 800 customers with k-means. The three columns are visits per month, € per visit and days since the last visit. The report says:

- **A.** "We've standardised all columns. So we know that all three are equally important for our customers."
- **B.** "With 4 groups, the inertia is 900, and with 5 groups it's 700. That's smaller, so 5 groups are better."
- **C.** "Two groups have the best mean silhouette of all, 0.93. One group has 797 customers, the other one 3. So we take two groups."
- **D.** "Two random halves of our customers gave nearly the same four groups (adjusted Rand index 0.92). So this division can be repeated with other customers of the café. It doesn't prove that there are gaps between the groups."
- **E.** "The groups differ in their € per visit, with p below 0.001. So the groups are real."
- **F.** "In the PCA picture with 68 % of the variance, groups 2 and 3 overlap. So they belong together, and we've merged them."
- **G.** "We've started k-means twice, and the inertia was 900 both times. So this is the best possible solution."
- **H.** "The customers in group 4 hadn't come for three months. After our letter, 20 % of them came back. So the letter works."
- **I.** "Last year, customer 17 was in group 1, and now they're in group 3. So this customer has changed."

1. One statement is fine. Which one? What is wrong with the other eight?
2. How can a silhouette of 0.93 come about in C? Give possible values for $a$ and $b$.
3. In B, compare the fall from 900 to 700 with customers without any groups. (For evenly spread customers with $d$ columns, the inertia falls roughly like $K^{-2/d}$.) What does the result say?

<details>
<summary>Hint</summary>

For question 3: with d = 3, by which factor does the inertia fall from 4 to 5 groups?

</details>
