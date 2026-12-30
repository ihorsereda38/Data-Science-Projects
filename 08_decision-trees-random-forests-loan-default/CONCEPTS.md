# 08 — Concepts: Decision Trees and Random Forests

Companion to [the brief](08_decision-trees-random-forests-loan-default.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

A single tree is easy to understand and not very reliable. A forest is reliable and hard to understand. The interesting part is *why* many weak trees together become a good model. Section 6 explains it with thermometers, and the translation to trees is your milestone. All examples come from ten invented borrowers, never from your dataset.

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
| 1 Free tree | How does a tree find its questions? | Gini, greedy search, memorising | 1 |
| 2 Reading | What does the tree say about one person? | path, leaf rate, instability | 2 |
| 3 Brakes | How big may it get? | depth, leaf size, bias and variance | 3 |
| 4 Pruning | Which branch isn't worth it? | rent per leaf, weakest link | 4 |
| 5 Forest | How do you make many different trees? | bootstrap, random features | 5 |
| 6 Mechanism | Why does averaging help? | shared and own errors | 6 |
| 7 Tuning | Which settings, and how do you search? | what matters, grid or random, one test | 7 |
| 8 Importance, OOB | What was important? What does OOB measure? | two importances, out-of-bag rows | 8 |
| BCI bridge | Why is OOB too good for EEG? | trials that aren't independent | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | – | 2.1 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | – | 5.1 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | – | 7.1 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |
| 9 | §9 | 9.1 | – | **BCI bridge** |

## A2. Prerequisite check (3 min)

1. ✏️ You draw two people from a group (the first one goes back). 40 % of the group are left-handed. How probable is it that the two differ, one left-handed and one right-handed?
2. ✏️ What is the variance of the mean of $n$ independent values with the variance $\sigma^2$?
3. ✏️ In project 06, `C` made large coefficients expensive. Why is that useful at all, if it makes the training error larger?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| A tree, animated | *A visual introduction to machine learning* (free: r2d3.us) | parts 1 and 2 |
| Trees, bagging, forests | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 8.1 and 8.2 |
| Variance of an average | Hastie et al., *The Elements of Statistical Learning* (free online) | Ch. 15.2 |
| Biased importances | Strobl et al. 2007, *BMC Bioinformatics* 8:25 (free) | introduction and discussion |

---

# Part B — Concepts

**The example.** An invented credit union has lent money to ten people. Four of them (2, 4, 5 and 7) didn't pay it back:

| No. | Income (thousand €) | Late payments | Paid back |
|---|---|---|---|
| 1 | 1.5 | 0 | yes |
| 2 | 2.0 | 3 | **no** |
| 3 | 2.2 | 1 | yes |
| 4 | 2.5 | 4 | **no** |
| 5 | 3.0 | 2 | **no** |
| 6 | 3.2 | 0 | yes |
| 7 | 3.8 | 2 | **no** |
| 8 | 4.5 | 3 | yes |
| 9 | 5.0 | 0 | yes |
| 10 | 5.5 | 2 | yes |

"Late payments" counts how often somebody has paid a bill too late before. Not paying back is called a **default**.

---

## 1. A model made of questions

*prepares **Milestone 1***

A decision tree plays "twenty questions". For the ten people, two questions are enough:

![A tree with two questions. First: fewer than 2 late payments? Four people, all paid back. Otherwise: income below 4,150 euros? Four people, none paid back. The other two paid back.](img/tree.svg)

In the plane of the two features, each question is a straight cut, always parallel to an axis. The tree divides the plane into rectangles and gives each rectangle one answer:

![The ten people in the plane of income and late payments. Two cuts make three rectangles, each with only one colour.](img/regions.svg)

### 1.1 Which question comes first?

**The question.** The computer could ask "income below 2,100 €?" or "fewer than 3 late payments?" or something else. How does it choose?

A good question makes groups that are **less mixed** than before. So you need a number for "how mixed is this group?" Here's one: *draw two people from the group (the first one goes back). How probable is it that one of them defaulted and the other one didn't?* With the share $p$ of defaults:

$$G = 2 p (1 - p)$$

This is the **Gini impurity**. A pure group has 0. A group with half and half has 0.5, the maximum. Our ten people have $p = 0.4$, so $G = 2 \cdot 0.4 \cdot 0.6 = 0.48$.

A question makes two groups. Take the average of both impurities, **weighted by the number of people**. For "fewer than 2 late payments?":

- Yes: 4 people, no default. $G = 0$.
- No: 6 people, 4 defaults. $G = 2 \cdot \frac{4}{6} \cdot \frac{2}{6} = 0.444$.
- Average: $0.4 \cdot 0 + 0.6 \cdot 0.444 = 0.267$.

So this question lowers the impurity from 0.48 to 0.267, a gain of 0.213. The computer simply tries **all** borders of all features, always in the middle between two neighbouring values:

| Question | Impurity after it | Gain |
|---|---|---|
| fewer than 1 late payment? | 0.343 | 0.137 |
| fewer than 2 late payments? | 0.267 | **0.213** |
| fewer than 3 late payments? | 0.419 | 0.061 |
| income below 3,100 €? | 0.400 | 0.080 |
| income below 4,150 €? | 0.343 | 0.137 |

(In total, there are 13 possible questions: nine borders for the income and four for the late payments. None of the others is better.) The winner becomes the first question. Then the same search starts again inside each group.

💡 **Entropy** is another measure for "how mixed", from information theory. Its curve looks almost the same, with 0 for pure groups and its maximum at half and half. The trees are nearly always equally good, so don't lose time with this choice.

### 1.2 What a tree doesn't care about

A question only uses the **order** of the values. Whether the income is in €, in thousand € or as a logarithm: the same people are on the left. So scaling is unnecessary, and the logarithms from project 07 bring nothing here. A *ratio* of two columns can still help, because the tree can only cut parallel to the axes and would need a whole staircase of cuts for a slanted border.

A tree also finds interactions by itself. In our example, the income only matters for people with late payments. For a linear model, you'd have to build that by hand.

### 1.3 Greedy: one question at a time

The computer never thinks two questions ahead. Imagine that people default exactly if they have *either* a low income *or* many late payments, but not both. Then neither question alone brings any gain, although both together would explain everything. The tree doesn't see it and starts with an arbitrary question. Trying all combinations would find the solution, but there are far too many of them.

### 1.4 Learning by heart

**The question.** When does the tree stop?

If you don't stop it: when all groups are pure. And as long as no two people have exactly the same values, that's *always* possible, if necessary with one person per group. Then the training error is 0. But a group with a single person isn't knowledge, it's a memory.

I simulated 1,500 people. Paying back depended partly on their features and partly on pure chance. The free tree asked up to 20 questions in a row and ended with 284 groups:

| | People it learned from | New people |
|---|---|---|
| Free tree | AUC 1.00 | AUC 0.60 |

In project 04, each coefficient swallowed a bit of noise. This tree has swallowed *all* of it.

**🔒 Milestone 1 — predict the gap.** Before you fit the tree: which AUC do you expect on the training data, and why can you know that without running anything? Which one on the validation data? After that, look at the number of leaves. How many people are there per leaf on average?

**In BCI:** trees rarely win on EEG, because the information is spread over many similar electrodes, and slanted borders are the rule. They're still useful as a counter-check, and for tables with mixed columns (age, medication, session number).

**✏️ Exercise 1.1** · *Milestone 1 · core* — Eight people, three defaults. Question A: "income below 2,500 €?" gives a group of 3 people with 2 defaults, and one of 5 people with 1 default. Question B: "has a car?" gives 4 people with 0 defaults, and 4 people with 3 defaults. (a) Calculate the impurity of all eight. (b) Calculate the impurity after A and after B. (c) Which question comes first?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Which of these changes can change the tree? (a) income in € instead of thousand €, (b) logarithm of the income, (c) replacing the income by its rank (poorest = 1, …), (d) a new column "loan divided by income".

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3, 1.4 and 🔥 1.5 (Part D).

---

## 2. What does the tree say about one person?

*prepares **Milestone 2***

### 2.1 Following a path

Somebody has an income of 3,400 € and 2 late payments. Start at the top: fewer than 2 late payments? No, go right. Income below 4,150 €? Yes, go left. You end in the group with four people, and none of them paid back. In plain language: *"The model expects a default, because this person has paid at least two bills too late and earns less than 4,150 €. All four earlier customers of this kind defaulted."*

When you plot a tree with scikit-learn, every box shows the question, the impurity, the number of people (`samples`) and how they are divided among the classes (`value`). If the answer is "yes", go to the left.

### 2.2 Where the probability comes from

The predicted probability is simply **the share of defaults in the leaf**. In our leaf it's 4 of 4, so 100 %. Would you bet on that? It's based on four people. You know from [project 01, Section 4.2](../01_titanic-exploratory-data-analysis/CONCEPTS.md) how uncertain such a rate is.

So there are two weaknesses. Small leaves give extreme probabilities (0 % or 100 %) that are nearly always too sure. And everybody in the same rectangle gets the same number: the prediction is a staircase, not a slope. Somebody with 4,149 € and somebody with 4,151 € can get opposite answers.

### 2.3 Small change, different tree

I drew 200 slightly different samples from the same 1,500 simulated people and fitted a tree each time. In 133 cases, the first question was about feature A. In the other 67, it was about feature B. And everything below depends on the first question.

So a tree tells a clear story, but a different sample might tell another one that is just as clear. Don't read it as "the reason" for defaults. It explains **what the model does**, not why people can't pay. In Section 6, this weakness turns into the strength of the forest.

**🔒 Milestone 2 — one path in plain language.** Choose a real person from the validation data and follow the path. Write the explanation so that the person would understand it. Then add: how many people are in this leaf? What would have to be different for the opposite answer? Is this difference something the person could change?

**In BCI:** a doctor asks: "Why did the system raise the alarm?" A small tree can answer. That's the reason why trees are popular in medicine, even if other models are a bit better.

**✏️ Exercise 2.1** · *Milestone 2 · quick* — Use the tree above. (a) What does it predict for 1,800 € and 1 late payment? And for 6,000 € and 5 late payments? (b) A customer hears: "With one late payment fewer, you would have got the loan." For which people in our table is this true? (c) Is it a statement about the model or about reality?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. How big may the tree get?

*prepares **Milestone 3***

### 3.1 Three brakes

| Setting | What it forbids | Side effect |
|---|---|---|
| `max_depth` | more than d questions in a row | stops everywhere at once |
| `min_samples_leaf` | groups with fewer people | no rate from three people |
| `min_samples_split` | dividing a small group | weaker than the one above |

With every question, the number of groups can double. So a depth of $d$ allows up to $2^d$ leaves: 8 for depth 3, about 1,000 for depth 10, and a million for depth 20. That's why depth is a very coarse knob: each step doubles what the tree can say.

### 3.2 Too simple, too free

![Training AUC rises with the depth up to 1.0. The AUC for new people rises until depth 3 and then falls to 0.60.](img/depth.svg)

This is the same simulation as before. On the left, the tree is **too simple**. It misses real patterns, and both curves are low. On the right, it's **too free**. It learns the noise, and the curves drift apart. The best depth is where the orange curve has its maximum, here at 3.

There are two words for these two failures. Imagine that you could draw a hundred different training sets and fit a tree to each of them. Now look at the hundred predictions for one and the same person:

- **Variance:** how much do they differ from each other? Deep trees differ wildly.
- **Bias:** is their *average* wrong? Very shallow trees agree with each other, but on something too simple.

You can't see bias and variance in a single model. They're properties of the *method*. Keep this picture of the hundred trees in mind. You'll need it in Section 6.

💡 The orange curve is quite flat between depth 2 and 5. Differences there may be chance. Take the simplest tree that is about as good as the best one ([project 07, Section 8](../07_feature-engineering-loan-approval/CONCEPTS.md)).

**🔒 Milestone 3 — your own curve.** Which shape do you expect for the training curve and for the validation curve? Mark the best depth, and mark the region in which you couldn't tell the difference. Then vary the leaf size. In which direction do you have to turn this knob to make the tree simpler?

**In BCI:** the same curve appears for every method: number of CSP filters, size of a neural network, length of the time window. If somebody shows you only the training curve, you know nothing.

**✏️ Exercise 3.1** · *Milestone 3 · core* — A training set has 10,000 people. (a) How many leaves can the tree have at most with `max_depth=5`? And with `min_samples_leaf=100`? (b) A leaf has 100 people, 20 of them defaulted. How uncertain is this rate? Use $\pm 1.96 \sqrt{p(1-p)/n}$. (c) Do the same for a leaf with 4 people and 1 default. (d) So why does a minimum leaf size help with probabilities?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Which branch isn't worth it?

*prepares **Milestone 4***

**The question.** A depth limit cuts everything at the same height. But maybe one deep branch is very useful, and another one is useless already at depth 2. Can you decide for each branch separately?

### 4.1 Rent for leaves

You know the idea from project 06: what makes a model complicated has to pay rent. Here, every leaf pays the amount $\alpha$:

$$\text{cost} = \text{impurity} + \alpha \cdot \text{leaves}$$

First let the tree grow freely. Then go through the branches and ask each one: *how much impurity do you remove, and how many additional leaves do you need for that?* An invented tree with three branches:

| Branch | Additional leaves | Removes | Per leaf |
|---|---|---|---|
| A | 1 | 0.060 | 0.060 |
| B | 4 | 0.012 | 0.003 |
| C | 1 | 0.010 | 0.010 |

A branch stays as long as its gain *per leaf* is larger than the rent. With $\alpha = 0.005$, only B is cut off. With $\alpha = 0.02$, C goes as well.

B removes more impurity than C, but it goes first, because it needs four leaves for it. The branch with the smallest gain per leaf is called the **weakest link**. Written as a formula:

$$g = \frac{R_\text{cut} - R_\text{branch}}{\text{leaves} - 1}$$

$R_\text{cut}$ is the impurity of this part if you turn the branch into a single leaf, $R_\text{branch}$ the impurity with the branch. Both are weighted by the share of people who arrive there.

### 4.2 From the full tree to a single leaf

Raise $\alpha$ slowly from zero. Each time it reaches the $g$ of the weakest link, this branch falls off. Then you calculate everything again. So you get a **path**: a list of smaller and smaller trees, each with the $\alpha$ at which it appears. `cost_complexity_pruning_path` gives you exactly this list.

Which one is the best? The training data can't tell, because it always prefers the biggest tree. So cross-validation decides, as with `C` in logistic regression.

**🔒 Milestone 4 — two ways, one question.** Compare the tree that $\alpha$ gives you with your best tree from Milestone 3: AUC on the *same* splits, number of leaves, depth. Is the difference larger than its uncertainty? Look at both trees: does one of them have a deep branch that a depth limit would have cut?

**In BCI:** "gain per additional parameter" is a question you'll ask often. Are 64 electrodes worth it if 8 reach almost the same result? The user has to put on the cap every day.

**✏️ Exercise 4.1** · *Milestone 4 · core* — Take the tree of our ten people. (a) The second question works on 6 of the 10 people. How much impurity does it remove, weighted, and how many additional leaves does it need? (b) Now look at the *whole* tree compared with a single leaf: how much impurity does it remove, and how much is that per additional leaf? (c) Which link is weaker, so what falls off first if $\alpha$ rises? (d) The first question alone gains 0.213, less than the second one. Why isn't it superfluous?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. How do you get a hundred different trees?

*prepares **Milestone 5***

**The question.** A forest lets many trees vote. But if you fit the same algorithm to the same data a hundred times, you get a hundred identical trees. Where do the differences come from?

### 5.1 First ingredient: other people

Each tree gets its own sample: draw $n$ people from the $n$ available ones, **putting each one back** after drawing. This is a **bootstrap sample**. Some people appear twice or three times, others not at all.

How many are missing? One particular person is missed in a single draw with the probability $1 - \frac{1}{n}$. There are $n$ draws, so

$$\Big(1 - \frac{1}{n}\Big)^n \approx e^{-1} = 0.37$$

For 10 people it's 0.35, for 100 already 0.366. So **every tree has never seen about 37 % of the people.** Remember this number, Section 8 makes use of it.

### 5.2 Second ingredient: other questions

If one feature is much stronger than all others, almost every tree would begin with it, in spite of the different samples. The trees would be similar, and their errors too. So before every single question, the forest draws a few features by chance, and the tree may only choose among these (`max_features`; the usual value is the square root of the number of features).

This makes each single tree *worse*: sometimes the best question isn't available. Why that's still a good deal is the topic of Section 6.

### 5.3 The vote

For a new person, every tree gives the share of defaults in its leaf. The forest returns the average. This also repairs the staircase from Section 2.2: a hundred different staircases on top of each other are almost a slope.

What you lose is the story. Nobody can read a hundred trees.

💡 The forest's trees are usually grown freely, so its training AUC is 1.0, too. In my simulation, the forest had 1.00 on its own people and 0.74 on new ones. The training value of a forest says nothing.

**🔒 Milestone 5 — a fair race.** Forest against your best pruned tree, on the same splits, with the difference per split ([project 07, Section 1.2](../07_feature-engineering-loan-approval/CONCEPTS.md)). Write down before: how much better will the forest be? Also compare the training time and what you can explain to a customer.

**In BCI:** averaging over many weak and different judges is also what a brain signal needs: one trial is noise, a hundred trials show the response (B02).

**✏️ Exercise 5.1** · *Milestone 5 · quick* — A forest has 300 trees. (a) How many of them have never seen a particular person? (b) How probable is it that a person is missing in *both* of two particular trees? (c) What would change if you drew without putting people back?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Why does averaging help?

*prepares **Milestone 6***

**The question.** Each tree of a forest is a bad model: overfitted and unstable. Why is the average of three hundred bad models a good one?

### 6.1 Thermometers

You want to know the temperature in a garden, and you only have cheap thermometers. Each one shows the true value plus an error with the variance $\sigma^2$. If the errors are independent, the average of $B$ thermometers has the variance

$$\frac{\sigma^2}{B}$$

With a hundred of them, almost nothing is left. But now you hang all of them on the same sunny wall. All of them show too much *at the same time*. This part of the error doesn't disappear, no matter how many you buy.

### 6.2 The formula with both parts

Let $\rho$ be the correlation between the errors of two thermometers. It's 0 if they have nothing in common, and 1 if they always make the same error. To get the variance of the sum, add up all variances and all covariances: there are $B$ variances of size $\sigma^2$, and $B(B-1)$ pairs with the covariance $\rho \sigma^2$. Divide by $B^2$ for the average:

$$V = \frac{B \sigma^2 + B(B-1) \rho \sigma^2}{B^2}$$

Sort the terms, and you get

$$V = \rho \sigma^2 + \frac{1 - \rho}{B} \sigma^2$$

Now it's easy to read:

- The second part is the error that everybody makes **alone**. It disappears with more thermometers.
- The first part is the **shared** error. It's a floor you can't get below.

![Variance of an average against the number of thermometers. If half of the error is shared, the curve stops at 0.5. If hardly anything is shared, it stops at 0.1.](img/average.svg)

| Thermometers | ρ = 0.5 | ρ = 0.1 |
|---|---|---|
| 1 | 1.00 | 1.00 |
| 10 | 0.55 | 0.19 |
| 100 | 0.505 | 0.109 |
| 1,000 | 0.500 | 0.101 |

So after a while, buying more is useless. **Making them more different** is what helps: other walls, other brands. It can even pay off to take worse thermometers, if their errors have less in common (Exercise 6.1).

And one thing averaging can't do: if every thermometer shows 2 degrees too much *by construction*, the average also shows 2 degrees too much. The average has the same bias as a single one.

**🔒 Milestone 6 — the translation.** Now write the paragraph the brief asks for, with these questions. What are the thermometers, and what is the "true temperature"? Why do deep trees have a large $\sigma^2$, and which of the words *bias* and *variance* from Section 3.2 is small for them? Which of the two ingredients from Section 5 changes which letter in the formula? What do the random features cost a single tree? Then the experiment: how can you *measure* the variance of a prediction? You need one and the same person and many models. What do you change from model to model, and which two curves do you plot?

**In BCI:** averaging trials follows the same formula. Noise from the amplifier is different in each trial and disappears. A blink that comes after *every* stimulus is shared, and it stays in the average, no matter how many trials you record.

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Thermometers with $\sigma^2 = 4$ and $\rho = 0.3$. Calculate the variance of the average for 1, 10 and infinitely many. (b) How many do you need so that you're at most 10 % above the floor? (c) Type X has $\sigma^2 = 4$ and $\rho = 0.5$. Type Y is worse, $\sigma^2 = 5$, but the errors have less in common, $\rho = 0.2$. Which type do you buy if you need one? And if you can buy 500?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2, 6.3 and 🔥 6.4 (Part D).

---

## 7. Which settings, and how do you search?

*prepares **Milestone 7***

### 7.1 Four settings, two kinds

`n_estimators`, the number of trees, isn't a real choice. The formula from Section 6 shows it: more trees only make the second part smaller. It never hurts, it just takes longer, and at some point nothing changes any more. So don't search for it. Make it large enough, and check once that the curve has become flat.

The other three are real choices, because they can be too small *or* too large:

| Setting | Smaller value | Larger value |
|---|---|---|
| `max_features` | trees differ more, each one is worse | trees are better but similar |
| `min_samples_leaf` | freer trees | calmer leaves, simpler trees |
| `max_depth` | simpler trees | freer trees |

### 7.2 Grid or random?

A grid with 3, 4, 3 and 3 values means 108 combinations. With five parts, that's 540 forests.

There's a clever alternative. Suppose only one of the settings really matters, but you don't know which one. With nine attempts on a 3 × 3 grid, you test only **three** different values of each setting. With nine *random* points, you test **nine** different values of each. So with the same effort, random search looks more closely at whatever turns out to be important (Bergstra & Bengio 2012). If a setting works with factors, try values such as 1, 3, 10, 30, 100, not 1, 2, 3, 4.

### 7.3 The winner is too good

After 100 combinations, you take the best one. Its cross-validation result is a bit too optimistic, for the reason you know from the coin throwers ([project 06, Section 5.2](../06_logistic-regression-customer-churn/CONCEPTS.md)). That isn't a problem for *choosing*. But the number for your report comes from the test set, and you open it **once**, after all choices have been made.

**🔒 Milestone 7 — a search with a plan.** Which settings do you search, in which range, and why? What do you do with `n_estimators`? If the best value lies at the border of your range, what does this tell you? Before you open the test set: which AUC do you expect, higher or lower than the best one of the search?

**In BCI:** with 100 trials, a search over 540 settings finds a "winner" by chance alone. The fewer data you have, the smaller your search should be.

**✏️ Exercise 7.1** · *Milestone 7 · quick* — You'd be happy with any setting among the best 5 % of all possible ones. (a) How probable is it that 60 random attempts hit at least one of them? (b) Why doesn't the answer depend on the number of settings (3 or 8)?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. What was important, and how good is it really?

*prepares **Milestone 8***

### 8.1 The built-in importance

Every question lowers the impurity. Give this gain to the feature that was asked about, weighted by the share of people who arrived there, and add everything up. In our small tree: late payments 0.213, income 0.267. As shares: 44 % and 56 %. (The first question isn't automatically the most important one.) A forest averages this over all trees.

It's free, but it has a serious weakness. I simulated 600 people with three columns: a useful yes/no column, a coin flip, and a random number between 0 and 1. The last two have nothing to do with the result:

| Column | Built-in importance | Permutation importance |
|---|---|---|
| Useful (yes/no) | 0.07 | 0.059 |
| Coin flip | 0.01 | −0.002 |
| Random number | **0.92** | −0.001 |

The random number wins by far, although it's worthless! Why? The yes/no columns offer one possible border each. After one question, they're used up. The random number offers hundreds of borders, and among hundreds of attempts there's always one that fits the training data by luck. It's the "best of many" again. And since free trees go on until all leaves are pure, they need such borders all the time.

So the built-in importance answers: *which columns did the trees use to learn the training data by heart?*

### 8.2 Permutation importance

A more honest question: *how much worse does the model get if it can no longer use this column?* Take people the model hasn't seen, and **shuffle one column** among them. Every person now has the income of somebody else. The values are the same, but their connection with the result is destroyed. The fall in the AUC is the importance.

Two things to keep in mind:

- **Do it with validation data.** With training data, you'd measure again what was learned by heart.
- **Twins hide each other.** If you shuffle the income, the model can still use "tax paid". Both seem unimportant, although one of them is needed. (The built-in importance divides the credit between them.)

Neither of the two tells you what *causes* a default.

### 8.3 Free validation: out-of-bag

Every tree has never seen 37 % of the people (Section 5.1). For these people, its vote is honest. So for each person, ask **only the trees that don't know this person**. With 300 trees, that's about 110. This gives an honest prediction for everybody, without any split. It's the **out-of-bag** score, OOB.

It's the same idea as the out-of-fold predictions from project 06, but you get it for free while the forest is growing. And it has the same condition, which is easy to overlook: *not having seen this row* must really mean *knowing nothing about it*. If the same person appears twice in the table under two contract numbers, then one row is out of the bag, and the other one is in it.

**🔒 Milestone 8 — two importances, two estimates.** For your top five features: where do both methods agree? For each disagreement: many different values, or a twin? Then OOB against cross-validation: how large is the difference, and what do you expect? (A hint for thinking: how many rows does each tree learn from in both cases, and how many trees vote?)

**In BCI:** people like to show a head with coloured electrodes, "importance per channel". Now you know two reasons why such a picture can be wrong.

**✏️ Exercise 8.1** · *Milestone 8 · core* — A forest for flats reports the importances below. The rest belongs to other columns. Write one sentence for each line: what is going on, and what would you do?

| Column | Built-in | Permutation |
|---|---|---|
| Flat number (1–5,000) | 0.24 | 0.000 |
| Area in m² | 0.31 | 0.020 |
| Number of rooms | 0.22 | 0.015 |
| Has a balcony | 0.03 | 0.030 |

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. The bridge follows when you've finished B02. Optional practice for later: 8.2, 8.3, 🔥 8.4 and 🔥 8.5 (Part D).

---

## 9. BCI bridge: trials that know each other

*prepares the **BCI bridge***

**The question.** For the ten borrowers, "never seen" is clear: every person is a new person. What does "never seen" mean for a trial of EEG?

### 9.1 Neighbours

A run contains perhaps 20 trials within five minutes. The electrodes sit in the same place, the gel is equally wet, the person is equally tired. All of this leaves its traces in the signal. So two trials of the same run resemble each other, *even if the person imagined different movements*. And two trials from different runs differ, even if the task was the same.

A flexible model can use that: "this trial looks like number 7, and number 7 was *left*." On new runs, this knowledge is worth nothing.

### 9.2 What a forest does with it

A tree draws *trials* by chance, not runs. So take a trial that a tree has never seen. How many of its 19 neighbours from the same run has the tree seen? About 63 % of them, so twelve. Exercise 9.1 calculates how rare a truly "innocent" tree is.

**🔒 Bridge, step 3 — two sentences.** Measure the difference between the OOB score and the run-grouped cross-validation. Then explain it: which of the two answers the question "how good will it be in the next run?", and what does the other one answer? Who is allowed to be in the training data together?

### 9.3 A control that should fail

The brief asks you to add two electrodes over the forehead (Fp1, Fp2). They're far away from the motor areas, so the theory says: they shouldn't be important. That's a **negative control**, a very useful habit in research: *add something that should not work, and see whether your analysis finds it anyway.*

**🔒 Bridge, step 2 — what if it wins?** Fp1 and Fp2 sit directly above the eyes. What could make them "important", although no movement is planned there? How would you check your suspicion?

**✏️ Exercise 9.1** · *BCI bridge · core* — Use $e^{-1} = 0.37$ for the probability that a particular trial is missing in a bootstrap sample, and pretend that the trials are drawn independently. (a) A recording contains every trial twice (a copying error). A tree hasn't seen the first copy. How probable is it that it has seen the second one? (b) Now there are 20 similar trials per run. A tree hasn't seen trial 7. How probable is it that it hasn't seen *any* of the 19 others? (c) How many trees would a forest need so that you can expect a single one that knows neither trial 7 nor any of its neighbours?

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What does a Gini impurity of 0.48 say about two people drawn from the group? (§1)
2. Why can a free tree always reach a training error of 0, and why is that no success? (§1)
3. Why does the logarithm of a column change nothing for a tree? (§1)
4. What do *bias* and *variance* mean if you imagine a hundred training sets? (§3)
5. How does cost-complexity pruning decide which branch goes first? (§4)
6. Which two ingredients make the trees of a forest different? (§5)
7. An average of a thousand thermometers still has an error. Where does it come from? (§6)
8. Why don't you need to search for the best number of trees? (§7)
9. A random number has the highest built-in importance. How can that be? (§8)
10. Under which condition is the OOB score honest? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **Why not simply count mistakes?** 800 customers, 400 of them defaulted. Question A makes two groups of 400 people, with 300 and 100 defaults. Question B makes a group of 600 people with 400 defaults and a group of 200 people with none.

1. Give every group the answer of its majority. How many mistakes are left after A, and how many after B?
2. Now calculate the Gini impurity after A and after B.
3. Which question would you ask first? What does Gini see that the number of mistakes doesn't?
4. Let $q$ be the share of people in the first group, and $p_1$ and $p_2$ the rates of defaults in both groups. Show that the gain of a question is always $2q(1 - q)(p_1 - p_2)^2$. When is it zero? What does the factor $q(1 - q)$ reward?

**✏️ Exercise 1.4** · *Milestone 1 · optional* — **A staircase for a slanted border.** The customers are spread evenly over a square. To the right is the income, upwards the loan, both from 0 to 1. Everybody above the diagonal defaults.

1. The tree may only ask one question. Which one is the best, and for how many percent of the people is it right?
2. Now it cuts the square into $k$ vertical strips of equal width. Then it gives every strip its own horizontal cut, in the middle of the diagonal piece. Draw one strip, and show that all strips together are wrong for $1/(4k)$ of the people.
3. How many leaves does this tree need to be right for 99 %? And for 99.9 %?
4. Which column would solve the problem with a single question?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Four out of four.** In the tree of the ten people, one leaf says "4 of 4 defaulted", and another one says "0 of 4".

1. Suppose that the true default rate in the second group is 30 %. How probable is it that you see no default among four people?
2. Up to which true rate is "0 of 4" still possible with a probability of at least 5 %?
3. For $n$ people without a default, there's a rule of thumb: the rate may still be as high as $3/n$. Derive it. (For small $x$, $\ln(1 - x) \approx -x$, and $\ln 0.05 \approx -3$.) How many people do you need before you can say "less than 1 %"?
4. Correct both leaves with the shrinkage formula from [project 07, Section 4.3](../07_feature-engineering-loan-approval/CONCEPTS.md). The overall rate is 40 %, and $m = 10$.
5. Your BCI hasn't raised a false alarm for 20 minutes. How many false alarms per hour may it still have?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The brake that hides a group.** Of 10,000 customers, 200 defaulted. A small group of 40 customers contains 24 of these defaults.

1. Calculate the default rate of all customers, of the small group and of everybody else.
2. The tree has `min_samples_leaf=100`. So the small group must share its leaf with at least 60 others. Which rate does this leaf show?
3. The credit union refuses loans from 30 % on. What happens to the small group?
4. So you set the minimum to 10. I simulated that with customers for whom all other columns are pure noise. The tree found about two thirds of the special people, and also about seven other groups with "30 % or more". Where do these seven come from?
5. What has to decide about the right leaf size?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Stop early or cut later?** Take the example from Section 1.3 with four groups of 100 people: low or high income, few or many late payments. Everybody defaults who has *either* a low income *or* many late payments, but not both.

1. Calculate the gain of the best first question. Then calculate the gain of the second question in one half, weighted with its share of the people.
2. Somebody sets a brake: "Stop as soon as a question gains less than 0.01." Which tree do they get?
3. Now the tree grows freely and has four leaves. Calculate $g$ from Section 4.1 for one of the lower branches and for the whole tree. Up to which $\alpha$ does the tree survive?
4. Explain in one sentence why "first grow, then cut" is better than "stop when it's no longer worth it".

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **The best question isn't on the list.** Before each question, a forest draws a few columns by chance.

1. There are 16 columns, and `max_features` is 4. How probable is it that the strongest column may be used for one particular question? And at least once along a path of five questions?
2. Now there are 100 columns, only two of them are useful, and `max_features` is 10. How probable is it that at least one useful column is on the list?
3. What do the trees do with all the other questions?
4. A BCI has 320 columns, six of them useful, and `max_features` is 17 (about the square root). Calculate the same probability. Which two changes would help?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **What are a hundred thermometers worth?** A single thermometer has an error with the variance 4. For the average of 100 of them, you measure a variance of 1.24.

1. Calculate $\rho$ from the formula in Section 6.2.
2. How many *independent* thermometers would give the same variance?
3. Show that in general, $B$ thermometers are worth $B/(1 + (B - 1)\rho)$ independent ones. What happens if $B$ gets very large?
4. In an EEG session, the errors of two trials have the correlation 0.05, because the cap and the person are the same. What are 100 trials from one session worth? And 10 trials from each of 10 sessions, if different sessions have nothing in common?

**✏️ Exercise 6.3** · *Milestone 6 · optional* — **Can everybody disagree with everybody?** If the errors of two thermometers always point in opposite directions, their average is perfect. So why not buy a hundred thermometers that all disagree with each other?

1. Which $\rho$ do two such thermometers have? Put it into the formula from Section 6.2.
2. A variance can't be negative. Use this to find the smallest possible $\rho$ for $B$ thermometers.
3. Calculate this limit for 2, 3, 10 and 100. Why is it impossible for three thermometers that each pair points in opposite directions?
4. So where is the most to gain: from $\rho = 0.5$ to 0.1, or from 0 to negative values?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **Nine attempts.** Test the claim from Section 7.2 yourself. The quality of a model is a hill: $e^{-u^2/2}$, where $u$ is the distance between your first setting and its (unknown, random) best value, divided by 0.1. Both settings lie between 0 and 1, and the second one doesn't matter at all.

1. Take a 3 × 3 grid with the values 1/6, 1/2 and 5/6, and nine random points. Predict which method finds the better quality on average, and by how much.
2. Simulate it with some thousand random hills.
3. Now both settings matter: the quality is the product of two such hills. Predict and simulate again.
4. So what has to be true for random search to win?

**💻 Exercise 8.2** · *Milestone 8 · optional* — **The best of ninety-nine borders.** 100 people, 40 defaults. Column 1 is a coin flip, column 2 a random number between 0 and 1. Neither has anything to do with the defaults.

1. Calculate the gain of the coin flip, and the gain of the *best* border for the random number. Repeat it 1,000 times. What are the two averages, and how often does the random number win?
2. A real yes/no column divides the people into two halves. How far apart must the two default rates be so that it gains as much as the random number? Use the formula from Exercise 1.3.
3. Repeat 1 and 2 with a group of 20 people, 8 of them with a default. What does the result say about the lower part of a free tree?

**✏️ Exercise 8.3** · *Milestone 8 · optional* — **The same model, opposite importances.** Somebody else builds a tree for the ten people and starts with the *other* question: income below 4,150 €? Only if the answer is yes, it asks: fewer than 2 late payments?

1. Show that this tree gives everybody the same answer as the tree in Section 1, including people who aren't in the table.
2. Calculate the built-in importance of both columns for the new tree, as in Section 8.1.
3. Compare both trees. Which column is "the most important one"?
4. What would the permutation importance say about the two trees?
5. So what does the built-in importance describe, and what doesn't it describe?

**✏️ Exercise 9.2** · *BCI bridge · optional* — **Drawing whole runs.** A recording has 6 runs with 20 trials each. Instead of single trials, each tree now draws six whole *runs*, and each run is put back after drawing.

1. How probable is it that a tree has never seen a particular run?
2. How many different runs does a tree know on average?
3. A forest has 300 trees. How many of them can judge a trial without knowing any trial of the same run? Compare it with Exercise 9.1.
4. What is the price for that? Think of a recording with only 3 runs.

## Extra hard

**🔥 Exercise 1.5** · *Milestone 1 · extra hard* — **Always the best question, and still not the best tree.** Somebody claims: "If every single question is the best possible one, the whole tree is the best possible one, too."

1. Disprove it. Invent eight people with three yes/no columns A, B and C, so that A and B together explain everything with two questions in a row. But a tree that always takes the best next question needs three in a row.
2. Prove it with the Gini gains of the three possible first questions.
3. So why doesn't the computer look one question further? Suppose there are 1,000 possible borders. How many attempts does the best first question need? And how many does it need if you want to find the best question together with the best follow-up question on each side?
4. In a forest, some trees get your example right with only two questions in a row. Which of the two ingredients from Section 5 makes this possible?

<details>
<summary>Hint</summary>

Start with a pattern in which A alone and B alone are worthless. Then add a column C that agrees with the answer for six of the eight people.

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **The tree that α never chooses.** For the ten people, there are three trees: one leaf (impurity 0.48), two leaves (0.267) and three leaves (0).

1. The cost is impurity plus $\alpha$ times the number of leaves. Draw the cost of the three trees as lines over $\alpha$, all in one picture. Which tree is the cheapest for which $\alpha$?
2. Show that the tree with two leaves never wins.
3. Another tree grows freely to 8 leaves. The best trees with 1, 2, 3, 5 and 8 leaves have the impurities 0.48, 0.40, 0.36, 0.20 and 0.17. Which of them can $\alpha$ choose, and for which values?
4. Now draw the impurity against the number of leaves for these five trees. How can you see in this picture which trees will never be chosen? Explain why.
5. Somebody finds out that the tree with 3 leaves is the best one for new people. Can cost-complexity pruning find it?

<details>
<summary>Hint</summary>

For question 4: connect two of the points with a straight line. What does it mean for a third point if it lies above this line?

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **The bad thermometer.** You have two thermometers. The error of the good one has the variance 1, the error of the bad one has the variance 4.

1. The errors are independent. Calculate the variance of the ordinary average. Is it worth using the bad one?
2. Now give the bad one the weight $w$ and the good one the weight $1 - w$. Find the best $w$ and the variance that you reach.
3. Now the errors have the covariance $c$. Show that the best weight for the bad one is $w = (1 - c)/(5 - 2c)$. For which $c$ is it zero, and for which is it negative?
4. The correlation is 0.9, so $c = 1.8$. Calculate the weight and the variance. Then explain in words how a bad thermometer with a *negative* weight can help.
5. An electrode over the hand area measures the brain signal plus noise. A neighbouring electrode measures nearly the same noise, but none of this signal. Which weight should it get? What does that mean for the sentence "this electrode contains no information, so we leave it out"?

<details>
<summary>Hint</summary>

The weights must add up to 1, because otherwise the result doesn't show the temperature any more. For question 4, look at the difference "bad minus good": what does it contain, and what doesn't it contain?

</details>

**🔥 Exercise 8.4** · *Milestone 8 · extra hard* — **An importance of fifty.** A table contains the income twice, as the columns $x_1$ and $x_2$. They're exact copies, with mean 0 and variance 1. Two models calculate the same risk score: model A uses $f = x_1$, model B uses $f = 5 x_1 - 4 x_2$.

1. Show that both models say the same for every real person.
2. Shuffle $x_1$. Calculate the mean squared difference between the old and the new predictions, for A and for B.
3. Do the same for $x_2$.
4. How much worse would the predictions get if you removed $x_1$ from the table and fitted a new model?
5. After shuffling, there are people whose income in column 1 doesn't match the one in column 2. What does the number for model B really describe?
6. A paper shows a head with coloured electrodes: the permutation importance of each channel. Neighbouring electrodes record nearly the same signal. What do you believe, and what could the authors shuffle instead?

<details>
<summary>Hint</summary>

For question 2: write the difference between the new and the old prediction as a number times "shuffled value minus old value". These two values are independent, and each has the variance 1.

</details>

**🔥 Exercise 8.5** · *Milestones 1–8 · extra hard* — **Check the report.** A credit union has tested trees and forests on 2,000 customers. Every customer appears once. The report says:

- **A.** "Our free tree has an AUC of 1.00 on the training data. So it has found the rule behind the defaults."
- **B.** "With the logarithm of the income, the AUC of the tree rises from 0.681 to 0.684, because the logarithm calms the outliers."
- **C.** "One leaf contains 6 customers and no default. So a loan to such people has no risk."
- **D.** "We searched for the best number of trees between 10 and 500. The winner was 340 with an AUC of 0.781, compared with 0.780 for 500. So more than 340 trees lead to overfitting."
- **E.** "The forest has an OOB AUC of 0.775 and a cross-validated AUC of 0.780. These two numbers fit together."
- **F.** "The customer number has the highest built-in importance, 0.21, and a permutation importance of 0.000. So it's our strongest feature."
- **G.** "If we shuffle the income, the AUC falls only by 0.001. So the income has nothing to do with defaults."
- **H.** "The first question of our tree is about the income. So a higher income would protect these customers from a default."

1. One statement is fine. Which one? What is wrong with the other seven?
2. How high may the default rate in C really be?
3. Statement B can't be true. Which part of it, exactly? And how can the AUC change at all?

<details>
<summary>Hint</summary>

For question 3: between two neighbouring incomes in the training data, the border lies in the middle. Where is this middle after taking the logarithm?

</details>
