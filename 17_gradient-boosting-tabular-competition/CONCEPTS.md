# 17 — Concepts: When is the pizza here? (gradient boosting)

Companion to [the brief](17_gradient-boosting-tabular-competition.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

You need trees and forests from [project 08, Sections 1 to 7](../08_decision-trees-random-forests-loan-default/CONCEPTS.md), the log-loss from [project 06, Section 3](../06_logistic-regression-customer-churn/CONCEPTS.md), and for the bridge [project 09, Sections 4 to 7](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md). You do milestones 2, 6 and 7 as one paragraph each, so their sections are short.

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it first |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Baseline | How do weak rules become a strong one? | leftovers, gradient, leaf value | 1, 2 |
| 2 Features (short) | Which new column is worth it? | what trees can't ask, noise | 3 |
| 3 Early stopping | When do you stop? | valley, small steps, third piece | 4 |
| 4 Tuning | Which knobs, and in which order? | shape, brakes, chance, TPE | 5 |
| 5 Comparison | Do two libraries do the same? | levels, leaves, buckets | 6 |
| 6 Importance (short) | Who did the work? | gain and its traps | 7 |
| 7 Ensemble (short) | Do two heads know more? | different mistakes | 8 |
| 8 Submission | What does the list tell you? | luck of the winner, gaps | 9 |
| BCI bridge | What do trees find difficult? | stairs, little data | 10 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1–2 | 1.1, 2.1 | 2.2 | **Milestone 1** |
| 2 | §3 | – | 3.1 | **Milestone 2** |
| 3 | §4 | 4.1 | – | **Milestone 3** |
| 4 | §5 | 5.1 | – | **Milestone 4** |
| 5 | §6 | 6.1 | – | **Milestone 5** |
| 6 | §7 | – | 7.1 | **Milestone 6** |
| 7 | §8 | – | 8.1 | **Milestone 7** |
| 8 | §9 | 9.1 | – | **Milestone 8** |
| 9 | §10 | 10.1 | – | **BCI bridge**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A leaf of a decision tree contains the values 14, 16 and 24. What does the tree predict there, and why this number?
2. ✏️ A model says "late with 70 %", and the delivery is late. What's the derivative of the log-loss with respect to the log-odds? (It's in project 06, Section 3.)
3. ✏️ Why does a random forest not get worse when you add more trees?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Boosting, step by step | James et al., *An Introduction to Statistical Learning* | Chapter 8, "Boosting" |
| The leaf formula | The XGBoost documentation | "Introduction to Boosted Trees" |
| The mathematics | Hastie et al., *The Elements of Statistical Learning* | Chapter 10 |
| The knobs | The LightGBM documentation | "Parameters Tuning" |

---

# Part B — Concepts

**The example.** Marco delivers pizza by bike. When somebody orders, he wants to tell them how long it will take. He has a list of old deliveries with the distance, the weather, and the time in the kitchen. He tries a single decision tree, and it's too coarse: it only knows a handful of different answers. He tries a random forest, and it's better. Then somebody tells him about a method in which the trees don't vote, but *correct each other*.

---

## 1. How do many weak rules become a strong one?

*prepares **Milestone 1***

### 1.1 Learning from what's left over

**The question.** Here are six deliveries. How would you predict the time if you may only use tiny rules with a single question?

| Delivery | Distance | Rain | Minutes |
|---|---|---|---|
| 1 | 1 km | no | 14 |
| 2 | 2 km | no | 16 |
| 3 | 2 km | yes | 24 |
| 4 | 4 km | no | 26 |
| 5 | 5 km | yes | 36 |
| 6 | 5 km | no | 28 |

Begin with the simplest answer: always say the mean, **24**. Then look at what's **left over**, so the truth minus the prediction: −10, −8, 0, +2, +12 and +4. These leftovers are what you don't understand yet.

Now comes the idea of boosting: **the next tree doesn't predict the minutes, it predicts the leftovers.** Which question sorts them best? "Is it more than 3 km?" splits them into (−10, −8, 0) and (2, 12, 4). The means are −6 and +6. "Does it rain?" gives +6 and −3.

To compare them, multiply the square of each mean by the number of deliveries in it, and add up. That's exactly by how much the sum of the squared errors decreases:

- distance: $3 \cdot 36 + 3 \cdot 36 = 216$,
- rain: $2 \cdot 36 + 4 \cdot 9 = 108$.

So the distance wins. The first tree says "−6" for near and "+6" for far.

### 1.2 Only half the way

You could simply add these corrections to 24. But let's be careful and only go **half** the way: −3 and +3. So the new predictions are 21 for near and 27 for far. Again, look at the leftovers:

| Delivery | Truth | Prediction | Left over |
|---|---|---|---|
| 1 | 14 | 21 | −7 |
| 2 | 16 | 21 | −5 |
| 3 | 24 | 21 | +3 |
| 4 | 26 | 27 | −1 |
| 5 | 36 | 27 | +9 |
| 6 | 28 | 27 | +1 |

Look at the two rainy deliveries, 3 and 5: they stick out. And indeed, now the question "does it rain?" is the best one (108 against 54 for the distance). The second tree says +6 for rain and −3 for dry weather. Half of it again: the predictions become 19.5, 19.5, 24, 25.5, 30 and 25.5.

The sum of the squared leftovers was 328 at the beginning, 166 after the first tree, and 85 after the second one. No tree has understood the whole problem. The first one has discovered the distance, and the second one the rain. Together, they know both.

As a formula, with $F_m$ for the prediction after $m$ trees, $h_m$ for the new tree, and $\nu$ (say "nu") for the **learning rate**, here 0.5:

$$F_m(x) = F_{m-1}(x) + \nu \cdot h_m(x)$$

Say it in words: the new prediction is the old one plus a part of what the next tree thinks is missing.

### 1.3 Why not the whole way?

With full steps, Marco would be much faster. After only two trees, the sum of the squared leftovers is 4, nearly perfect! But he only has six deliveries. Perhaps number 5 wasn't slow because of the rain, but because of a flat tyre. A full step believes the leftovers completely, *including the accidents*. With small steps, each tree only changes a little. If something is a real pattern, many trees will find it again and again. An accident is only repeated by a few.

The price: with small steps, you need many more trees.

### 1.4 Not a forest

In both methods, you add up trees. But the idea is the opposite:

| | Random forest | Boosting |
|---|---|---|
| The trees | work independently | one after the other |
| Each tree is | deep, it knows a lot | small, it knows little |
| The sum repairs | the nervousness (variance) | the blind spots (bias) |
| Too many trees | don't hurt | learn the accidents by heart |

The last row is the most important one for you. In a forest, more trees are only slower. In boosting, the number of trees is a **dial between "too simple" and "learned by heart"**. Section 4 is about this dial.

**In BCI:** boosting is also used for EEG features. Before you do this, you should know what it's good at. You'll find out in Section 10.

**✏️ Exercise 1.1** · *Milestone 1 · core* — Four deliveries took 10, 20, 30 and 40 minutes. The first two are near, the last two far. Number 2 and number 4 came in the evening. (a) Calculate the mean and the four leftovers. (b) Calculate the means of the leftovers for "near/far" and for "evening or not", and how much the sum of squares decreases with each of them. Which question comes first? (c) With a learning rate of 0.5: what are the new predictions and the new leftovers? (d) Which question comes next? Calculate it, and explain the surprise. (e) Which of the two methods would suffer more from a single wrong entry of 400 minutes: a forest of deep trees or boosting with many rounds?

---

## 2. What's left over if the answer is yes or no?

*prepares **Milestone 1***

### 2.1 Surprise as a leftover

**The question.** Now Marco only wants to know: will it be *late*? The answer is 1 or 0. What's the "leftover" of a yes?

Think of project 06. The model has a score $z$ for each delivery (the log-odds), and the sigmoid turns it into a probability $p$. If the model says 70 % and the delivery is late, then the leftover is $1 - 0.7 = 0.3$: "I was right, but could be more certain." If it's on time, the leftover is $0 - 0.7 = -0.7$: "too high!"

So the leftover is $y - p$. That's not an invention. You've derived in project 06 that the slope of the log-loss is $p - y$. The leftover is this slope with the other sign, so the direction in which the loss *falls*. And for squared errors, it's the same story: the slope of $\frac{1}{2}(F - y)^2$ is $F - y$, and the other sign gives truth minus prediction.

That's where the name **gradient boosting** comes from. Each tree is a step downhill, not for the coefficients of a formula, but for the predictions themselves. And the trick works for every loss that has a slope.

### 2.2 How big should the step be?

The slope tells you the direction. But how far? In a leaf, there are four deliveries. The model says 50 % for each of them, and three of them were late. By how much should the score of this leaf change?

For this, look at the loss as a function of the change $w$. Close to the bottom, every smooth valley looks like a **parabola**. So replace the loss by the parabola that fits best at the current place. It needs two numbers from each delivery:

- the slope $g = p - y$,
- the curvature $h = p(1 - p)$. (It's largest at 50 %, where the model is most uncertain.)

Add them up over the leaf and call the sums $G$ and $H$. The loss of the leaf is then, apart from a constant:

$$G w + \tfrac{1}{2} H w^2 + \tfrac{1}{2} \lambda w^2$$

The last term is a brake that you know from Ridge in [project 12](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md): large corrections cost extra, and $\lambda$ says how much. The lowest point of the parabola is where its derivative is zero, $G + (H + \lambda) w = 0$. So:

$$w = -\frac{G}{H + \lambda}$$

Now the numbers. Each delivery has $p = 0.5$. So $G = 4 \cdot 0.5 - 3 = -1$ and $H = 4 \cdot 0.25 = 1$. Without a brake, $w = 1.0$. Is this good? The exact answer would be the log-odds of "three of four", $\ln 3 = 1.10$. So one step of this method almost hits the bottom. With $\lambda = 1$, the step is 0.5.

For squared errors, $h = 1$ for everybody. Then $w$ is the sum of the leftovers divided by $n + \lambda$, and without a brake, that's simply their mean. So Section 1 was a special case.

### 2.3 Whom does the brake stop?

Look at what $\lambda = 1$ does to three leaves:

| Leaf (all start at 50 %) | without brake | with $\lambda = 1$ |
|---|---|---|
| 1 delivery, late | 2.0 | 0.4 |
| 4 deliveries, 3 late | 1.0 | 0.5 |
| 100 deliveries, 75 late | 1.0 | 0.96 |

The lonely delivery is slowed down to a fifth, and the large leaf hardly notices anything. That's exactly what you want: *believe a leaf only as much as it has evidence.*

### 2.4 Is the question worth it?

How much does the loss fall if you choose the best $w$? Put the formula for $w$ into the parabola, and you get $\frac{1}{2} G^2/(H + \lambda)$. So a question is worth as much as its two children are better than their parent:

**gain = ½ · (value of left + value of right − value of parent) − γ**

Here, the "value" of a leaf is $G^2/(H + \lambda)$, and γ (gamma) is a fee for each new question. If the gain is negative, the tree doesn't ask it. That's pruning, built into the formula.

An example: our four deliveries are split into (late, late) and (late, on time). On the left, $G = -1$ and $H = 0.5$. On the right, $G = 0$ and $H = 0.5$. With $\lambda = 1$, the values are 0.67 and 0, and the parent has 0.5. So the gain is $0.5 \cdot (0.67 + 0 - 0.5) = 0.08$.

### 2.5 Before you begin: an honest start

Two things make a baseline useful.

**Cheap rivals.** How good is "always the mean"? How good is a linear model? If your boosting is only a little better than these, then the interesting work is in the data and not in the knobs.

**The same folds for everything.** Write down once which row belongs to which fold, and save it. From now on, every experiment uses these folds. And everything that learns from the data (filling gaps, encodings with the target, selecting columns) happens *inside* the fold, as in [project 07](../07_feature-engineering-loan-approval/CONCEPTS.md).

**In BCI:** the parabola idea has a name, *Newton's method*. You've already met it in project 06, where it found the coefficients of the logistic regression.

**🔒 Milestone 1 — the baseline.** Which rivals do you compare with? What in your preparation learns from the data, and is it inside the folds? How much does the score differ between your five folds? (Write down this number. You'll need it for every later comparison.) And which score does the competition use: does your loss fit to it?

**A reviewer would ask:** "How much better is this than a model that took you five minutes?"

**✏️ Exercise 2.1** · *Milestone 1 · core* — In a leaf, there are six deliveries, and the model says 50 % for each. Five of them were late. (a) Calculate $G$ and $H$. (b) What's $w$ without a brake and with $\lambda = 1$? (c) The learning rate is 0.5. Which probability does the model give after this tree, with $\lambda = 1$? (d) A split would give (late, late, late) and (late, late, on time). Calculate the gain with $\lambda = 0$ and with $\lambda = 1$. What does the tree do in both cases? (e) Explain in one sentence why a gain can be negative at all.

**✏️ Exercise 2.2** · *Milestone 1 · quick* — (a) The model says 90 %, and the delivery is late. What are the leftover and the curvature? (b) The model says 90 %, and the delivery is on time. Which of the two has more influence on the next tree? (c) For which $p$ is the curvature almost zero, and what does this mean for a leaf full of such deliveries?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2, 2.3 and 🔥 2.4 (Part D).

---

## 3. Which new column is worth it?

*prepares **Milestone 2***

### 3.1 What a tree can't ask

**The question.** Trees find patterns on their own. So why should Marco still invent new columns?

Because a tree can only ask about *one* column at a time, and only "more or less than …?". Some things it gets for free, others are very hard work:

- **For free:** everything that doesn't change the order. The logarithm of the distance, or kilometres in metres, give exactly the same questions. So don't waste time on it.
- **Hard work:** relations between columns. "Does the order come less than 20 minutes before closing time?" depends on a *difference* of two columns. A tree has to approximate it with many small steps. If you give it the difference as a column, one question is enough.

So good new columns are differences, ratios, and things that are spread over several rows ("how many orders were there in the last ten minutes?").

### 3.2 Is it better, or is it luck?

You add a group of columns, and the error falls from 4.31 to 4.28. Is that an improvement? Compare fold by fold, as in project 07. If the five differences are −0.05, −0.02, −0.04, −0.01 and −0.03, it's small but reliable. If they're −0.20, +0.11, −0.15, +0.12 and −0.03, it's the same mean, and it means nothing.

And count your attempts. After thirty groups of columns, a few of them will look helpful by pure luck.

**In BCI:** the ratio of two band powers, or the difference between the left and the right electrode, are exactly such columns.

**🔒 Milestone 2 — your paragraph.** Which two or three columns would you try first, and why can't a tree find them on its own? How would you test them: one by one or in groups, against which folds, and how large must the difference be so that you believe it?

**A reviewer would ask:** "How many features did you try before you found these?"

**✏️ Exercise 3.1** · *Milestone 2 · quick* — Which of these can help boosted trees, and which can't? (a) The square root of the distance. (b) Distance divided by the speed limit on the way. (c) The distance in steps: 0–1, 1–2, 2–3 km … (d) The mean time of the last three deliveries. (e) The distance, standardised to mean 0 and spread 1.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** There's no extra practice for this one. Exercise 2.3 in Part D also fits here.

---

## 4. When do you stop?

*prepares **Milestone 3***

### 4.1 The valley

**The question.** Each new tree makes the training error smaller. So when is it enough?

I let boosting learn from 300 invented deliveries, and after each tree, I measured the error with 4,000 *new* ones:

![The error against the number of trees. The dashed line for the training data falls down to zero. The three solid lines for new data fall, reach a lowest point, and then stay flat or rise a little. With small steps, the lowest point is further to the right and lower.](img/valley.svg)

The dashed line is the training error. It falls to zero, because at some point, every single delivery has been learned by heart. The solid lines are the truth. They fall, reach a lowest point, and then they get a little worse. The best moment to stop is at this lowest point. That's called **early stopping**.

### 4.2 Small steps, long way

Compare the three learning rates at their lowest point:

| Step | Trees | Error on new data |
|---|---|---|
| 0.5 | 15 | 2.92 |
| 0.1 | 113 | 2.62 |
| 0.03 | 459 | 2.61 |

Two lessons. First, smaller steps are better, but at some point, the gain is no longer worth the time. Second, learning rate and number of trees belong together: a third of the step needs about four times as many trees. So it makes no sense to search for the best number of trees and *then* change the learning rate. Fix the step, and let early stopping find the number.

### 4.3 Who may say "stop"?

To find the lowest point, you need data that the trees haven't learned from. In cross-validation, there's already such a piece: the fold that's left out. So stop when the error on this fold is at its lowest, and write down this error. Done?

No! Then the same fold has two jobs. It *chooses* the best of hundreds of moments, and it also *judges*. The lowest point of a trembling curve is always a bit too low. How much is that? I tried it with 200 rows in which there was *nothing to learn*, so the truth is 50 %:

| Who says stop? | Measured accuracy |
|---|---|
| the fold that also judges | 58 % |
| a separate piece of the training data | 50 % |

Eight points out of nothing. So every fold needs **three pieces**: one for learning, one for stopping, and one for judging. The second one is cut out of the training part.

And this cut must obey the same rules as the big one. If all rows of one customer have to stay together, or if the order in time matters, this is also true for the small piece.

### 4.4 How steady is the number?

The curve trembles, so don't stop at the first small rise. Wait for a while: "if there's no new best value for 50 trees, stop and go back to the best one". This number is called **patience**.

Then look at the best numbers of all five folds. If they're 96, 110, 104, 121 and 99, everything is fine: the method knows what it's doing. If they're 12, 300, 45, 210 and 90, then the valley is flat, or the pieces are too small. The exact number doesn't mean much then, and a smaller learning rate usually helps.

Finally, for the very last model, you'll use *all* the data, and there's no piece left for stopping. So you need a rule that gives a fixed number of trees from the five folds.

**In BCI:** a session has perhaps 140 trials. Three pieces of it are tiny, and a tiny piece for stopping is unreliable. Keep this in mind for Section 10.

**🔒 Milestone 3 — your clock.** Draw your three pieces for one fold. Which rows are in which one, and does the cut follow the structure of your data? Which numbers of trees do your five folds find? What do you conclude from their spread? Which rule do you use for the final model, and why should it need a bit more or a bit fewer trees than the folds did? And once, on purpose, do it the wrong way: how much better does your score look?

**A reviewer would ask:** "On which data did you decide when to stop?"

**✏️ Exercise 4.1** · *Milestone 3 · core* — (a) With a step of 0.1, the lowest point is at 120 trees. About where do you expect it with 0.05? (b) There are 1,000 rows, five folds, and a fifth of the training part is used for stopping. How large are the three pieces? (c) The error on the stopping piece after 10, 20, … 80 trees: 3.9, 3.2, 2.9, 2.95, 2.8, 2.85, 2.9, 3.0. Where do you stop with a patience of 10 trees, and where with 30? (d) The best numbers of the five folds are 88, 95, 102, 90 and 350. What do you look at before you take the mean? (e) Why is "the fold that also judges" worse in small datasets than in large ones?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. Which knobs, and in which order?

*prepares **Milestone 4***

### 5.1 Three kinds of knobs

**The question.** The documentation lists more than a hundred parameters. Which ones matter?

Sort them by what they do:

| Kind | Knobs | Question |
|---|---|---|
| Shape | number of leaves, depth, smallest number of rows in a leaf | How complicated may one tree be? |
| Brakes | learning rate, λ, γ | How much do you believe a tree? |
| Chance | share of the rows and share of the columns per tree | How different are the trees? |

The **shape** decides which relations can be found at all. A tree with a single question only knows one column. The sum of many such trees is then just a sum of single effects: "far" plus "rain". If rain is *worse* on long distances, you need trees with at least two questions, one below the other.

The **brakes** you already know. **Chance** is borrowed from the forest: if every tree sees only 80 % of the rows and 70 % of the columns, they don't all make the same mistake.

💡 Start with the shape, because it has the largest effect. Keep the learning rate at a comfortable 0.1 while searching, and only make it smaller at the end.

### 5.2 Jump in factors, not in steps

Is the difference between a learning rate of 0.01 and 0.02 as large as the one between 0.51 and 0.52? No, the first one is a doubling. For such knobs, the *factor* counts. So search on a logarithmic scale: 0.01, 0.03, 0.1, 0.3. The same is true for λ.

### 5.3 A search that remembers

In project 08, you compared a grid with random search. Both are forgetful: try number 40 doesn't care about what the first 39 have shown. `optuna` does it better, with a method called **TPE**. The idea fits into four steps:

1. Try a few random settings.
2. Sort them: the best ones are "good", all others are "the rest".
3. For each region of a knob, ask: how often do I find it among the *good* ones, compared with the *rest*?
4. Try next where this ratio is the highest. Then go back to step 2.

An example with 20 tries for the learning rate:

| Region | good (5) | rest (15) | ratio |
|---|---|---|---|
| 0.01–0.03 | 1 | 3 | 1.1 |
| 0.03–0.1 | 3 | 3 | **2.1** |
| 0.1–0.3 | 1 | 4 | 0.8 |
| 0.3–1 | 0 | 5 | 0.4 |

(Before dividing, I added 1 to each count, so that an empty region still gets a small chance. Then each count is divided by the sum of its column.) So the next try will probably be between 0.03 and 0.1. Notice that the method doesn't know anything about boosting. It only looks at where good results came from.

### 5.4 The winner is too good

After 100 tries, the best one has a beautiful score. Part of it is luck, as in [project 08, Section 7.3](../08_decision-trees-random-forests-loan-default/CONCEPTS.md): the maximum of 100 trembling numbers is always too high. So for the final statement, you need data that the search has never seen.

And don't expect miracles. In many projects, tuning brings less than one good new column.

**In BCI:** the smaller the dataset, the more the search only finds noise. With 140 trials, a hundred tries are an invitation to fool yourself.

**🔒 Milestone 4 — your search.** Which four to six knobs do you search, in which ranges, and on which scale? What did you fix, and why? Draw the best score so far against the number of tries: when did it stop rising? Is the improvement over the baseline larger than the spread between your folds? And how do you find out how good the winner *really* is?

**A reviewer would ask:** "How many configurations did you try, and is the reported score the one that you selected by?"

**✏️ Exercise 5.1** · *Milestone 4 · core* — (a) Sort these into shape, brake and chance: smallest number of rows in a leaf, share of the columns, λ, number of leaves. (b) Your model is much better on the training data than on new data. Name one knob of each kind, and the direction in which you turn it. (c) After 20 tries, the region "31 to 63 leaves" appears 4 times among the 5 good ones and 5 times among the 15 others. "7 to 15 leaves" appears 0 and 5 times, and "15 to 31" 1 and 5 times. Calculate the three ratios with "+1". Where do you try next? (d) The baseline has an error of 4.31, and the best of 100 tries 4.22. The folds scatter by 0.15. What do you say? (e) Why is a grid with 5 values for each of 6 knobs hopeless?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. Do two libraries do the same?

*prepares **Milestone 5***

### 6.1 Level by level, or the best leaf first

**The question.** XGBoost and LightGBM both build boosted trees with the formula from Section 2. Why do they give different results?

One reason is the order in which a tree grows:

![Two trees with eight leaves each. On the left, the tree is symmetrical, with three levels. On the right, the tree is lopsided: some leaves come after two questions, others only after six.](img/grow.svg)

On the left, the tree grows **level by level**: first, all nodes of one level are split, and then the next level begins. That's the usual way of XGBoost. On the right, only the **leaf with the largest gain** is split, no matter where it is. That's LightGBM's way. With the same number of leaves, this tree usually reduces the loss more. But it can also dig very deep in one place, and there, it learns accidents by heart.

That's why the two have different main knobs. In XGBoost, you set the **depth**, and a depth of 6 allows up to $2^6 = 64$ leaves. In LightGBM, you set the **number of leaves**, by default 31. If you compare them with their default settings, you're comparing trees of different sizes.

### 6.2 Buckets instead of values

To find the best question, a program would have to try *every* value of a column as a border. With a million rows, these are up to a million borders per column and node. Both libraries use a trick today: they first sort the values into about 255 **buckets**. Then there are only 254 borders, and for each bucket, they only need the sums $G$ and $H$. Nearly nothing is lost, because whether the border is at 3.02 or 3.04 km hardly matters.

💡 Both can also deal with missing values. For each question, they try out whether the rows with a gap should go left or right, and remember the better side. So often, you don't have to fill the gaps at all.

### 6.3 A fair race

If you say "LightGBM is better", what could it be due to other than the library?

- **The folds.** Use exactly the same ones for both.
- **The effort.** If one got 100 tries of tuning and the other one its default values, you've compared effort.
- **The clock.** Time depends on the number of processor cores, on what else is running, and on the number of trees. Measure several times, with the same number of cores, and also write down the trees.

And then compare fold by fold, as always. With most datasets, you'll find that the difference between the libraries is smaller than the difference between the folds. That's a result as well.

**In BCI:** you'll make the same kind of comparison with decoders again and again. Unequal tuning effort is one of the most frequent mistakes in papers: the own method is polished, and the rival gets its default settings.

**🔒 Milestone 5 — the race.** Write down what's the same for both: folds, stopping rule, number of tries, number of cores. How did you make the size of the trees comparable? How large is the difference per fold, and is it always on the same side? How often did you measure the time? And what would you recommend to somebody, apart from the score?

**A reviewer would ask:** "Did both methods get the same tuning budget?"

**✏️ Exercise 6.1** · *Milestone 5 · core* — (a) How many leaves can a tree with depth 5 have at most? How deep can a tree with 32 leaves get at most, and how deep must it be at least? (b) A column has 200,000 different values. How many borders are there to check without buckets, and how many with 255 buckets? (c) The five folds give these errors: library X 4.20, 4.45, 4.10, 4.60, 4.30, and library L 4.18, 4.47, 4.05, 4.58, 4.27. Calculate the differences. Is L better? (d) "L is four times as fast": name three things you need to know before you believe it. (e) X has a depth of 6, L has 31 leaves, and everything else is at its default. Which one is allowed to build the more complicated tree?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 6.2 (Part D).

---

## 7. Who did the work?

*prepares **Milestone 6***

**The question.** The model uses 40 columns. Which ones are important, and which ones could Marco delete?

The libraries give you a list, sorted by **gain**: add up all gains of the questions in which a column appears. That's quick, but it has the same traps as in [project 08, Section 8](../08_decision-trees-random-forests-loan-default/CONCEPTS.md):

- A column with many different values (even a random number) offers many borders, so it wins a little gain here and there by luck.
- Two columns that say the same thing *share* the gain. Each one looks half as important.
- Gain is measured on the *training data*. So a column that the model has used for learning accidents by heart looks important as well.

That's why the list is a **suggestion** and not a judgement. The real test is: leave out the last ones, and look at the folds again. If the error stays the same, you've won, because there's less to collect, less to repair, and less that can break. And do the choosing inside the folds, otherwise the choice has already seen the test data.

**In BCI:** with 22 electrodes and several bands, neighbours say nearly the same thing. So "electrode C3 is unimportant" may only mean that CP3 did its work.

**🔒 Milestone 6 — your paragraph.** How would you find out which columns can go, and on which data would you decide? How could a useful column end up at the bottom of the list? And what would you gain if the score stays the same?

**A reviewer would ask:** "Was the feature selection inside the cross-validation?"

**✏️ Exercise 7.1** · *Milestone 6 · quick* — (a) You add a column with random numbers. It ends up in place 12 of 41. What do you think about places 13 to 41? (b) "Distance" has a gain of 50. You add "distance in miles". What will the list look like? (c) Why might a yes/no column such as "rain" look less important than it is?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** There's no extra practice for this one.

---

## 8. Do two heads know more than one?

*prepares **Milestone 7***

**The question.** Marco has two models that are equally good. Each is wrong by about 10 minutes. He takes the mean of both predictions. How wrong is he now?

It depends on *when* they're wrong. If both are always wrong in the same way, the mean is also wrong by 10. If one is sometimes too high when the other one is too low, the errors cancel out. For two equally good models whose errors have the correlation $\rho$:

$$\text{error of the mean} = 10 \cdot \sqrt{\frac{1 + \rho}{2}}$$

| Correlation of the errors | Error of the mean |
|---|---|
| 0.95 | 9.9 |
| 0.8 | 9.5 |
| 0.5 | 8.7 |
| 0 | 7.1 |

Two boosting models with different random numbers are at about 0.95, so you gain next to nothing. A boosting model and a linear model are both wrong, but in *different* places. So the best partner isn't the second-best model, but the one with **different mistakes**.

If you don't want to weight both equally, you have to *learn* the weights, and for that, you may only use predictions for rows that the model hasn't seen while learning (**out-of-fold** predictions). Otherwise the model that learns best by heart gets the largest weight.

**In BCI:** in competitions, combinations of several decoders often win. In a system that has to react within 50 ms, each additional model also costs time.

**🔒 Milestone 7 — your paragraph.** When does a mixture of your two models help, and how can you find out *before* you build it? (Which correlation would you look at?) On which predictions would you choose the weights? And when is a small improvement not worth the additional model?

**A reviewer would ask:** "How correlated are the errors of the ensemble members?"

**✏️ Exercise 8.1** · *Milestone 7 · quick* — Two models are each wrong by 6 minutes. (a) How wrong is their mean with a correlation of 0.9, and how wrong with 0.2? (b) Model C is wrong by 7 minutes, but its errors have nothing to do with the ones of model A (6 minutes). What's the error of the simple mean? (Add the variances, divide by 4, take the root.) Is it worth it? (c) Why can't you choose the weights on the training predictions?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. What does the list tell you?

*prepares **Milestone 8***

### 9.1 Two lists

**The question.** In a competition, you upload your predictions, and a minute later, you see your place on a list. Why don't you simply keep uploading until you're first?

The organisers know this trick. So they've divided the test data in secret. The **public list** only uses one part, for example 30 %. The **private list**, which decides at the end, uses the rest. Whoever adapts to the public part is surprised at the end.

How strong is this effect? Imagine 50 models that are *all equally good*: each one is right in 80 % of the cases. The public part has 300 rows, and the private part 700:

![Two columns of 50 points, joined by lines. On the public list, the points reach from 75 to 85 percent. The best one is marked at 85 percent. On the final list, it's at 80 percent, in the middle of the others.](img/luck.svg)

The best of them has 85 % on the public list, just by luck. On the final list, it's back at 80 %, like everybody else. Nobody has done anything wrong. Choosing the maximum is enough.

### 9.2 Your CV is your compass

You have a better instrument than the public list: your own cross-validation. It uses *all* the training data, and if you've done everything right, it isn't tied to 300 lucky rows. So the rule of experienced people is: **trust your CV**, and use the public list only as a check whether something is broken.

### 9.3 How to read a gap

Your CV says 81.2 %, and the public list says 79.7 %. Is this bad? Ask three questions, in this order:

1. **Can it be luck?** With 300 rows and 80 %, the score scatters by $\sqrt{0.8 \cdot 0.2/300} = 2.3$ points. So a gap of 1.5 points is nothing special.
2. **Did I fool myself?** Stopping on the judging fold, tuning with 200 tries, an encoding that has seen the target: all of these make the CV too high, never too low.
3. **Is the world different?** Perhaps the training data is from summer and the test data from winter. Then your CV is honest, but it answers a question about summer. You can test this: train a model that distinguishes training rows from test rows. If it's better than a coin, the two aren't the same.

**In BCI:** the public list is the friendly participant on whom you try out every idea. The private list is everybody else.

**🔒 Milestone 8 — the reflection.** Write down your CV score with its spread, *before* you upload. How large is the gap, and how large would it be by luck alone with this number of rows? Which of your own steps could have made the CV too optimistic? How many times did you upload, and did you change something because of the list? And what would you do differently in the next competition?

**A reviewer would ask:** "Which of your decisions were influenced by the leaderboard?"

**✏️ Exercise 9.1** · *Milestone 8 · core* — (a) The public list uses 500 rows, and your accuracy is 90 %. How much does the score scatter by luck? (b) Your CV is 91.5 %, and the list says 89.8 %. Is the gap conspicuous? (c) A friend has uploaded 80 times and always kept the best version. Their CV got worse along the way. What will happen at the end? (d) A model can tell training rows from test rows with 95 % accuracy, just by the date of the order. What does this mean for your CV? How would you cut the folds instead? (e) Your CV is *worse* than the list. Name a harmless reason and one that isn't harmless.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 9.2 and 🔥 9.3 (Part D).

---

## 10. What do trees find difficult?

*prepares the **BCI bridge***

### 10.1 A slanted border

**The question.** Boosted trees win most competitions with tables. Is there anything that a simple straight line does better?

Yes. Take this rule: a delivery is late if *distance plus waiting time in the kitchen* is larger than 10. In a picture, the border is a slanted line. A linear model finds it immediately, because that's its whole language. But a tree can only ask about one axis at a time, so it can only draw horizontal and vertical lines:

![Scatter plot with two kinds of points. The true border is a slanted dashed line. The border of the boosted trees is a staircase around it, with a small island.](img/stairs.svg)

So it builds a **staircase**. With enough data, the steps become so small that nobody sees the difference any more. But each step needs its own evidence. With little data, the staircase is coarse, and some steps exist only because of a few accidental points (like the small island).

### 10.2 How much data does a staircase need?

I invented data with eight columns and a border that really is straight, and compared boosted trees with an LDA:

| Training rows | LDA | Boosted trees |
|---|---|---|
| 50 | 80 % | 73 % |
| 200 | 83 % | 79 % |
| 1,000 | 84 % | 82 % |
| 5,000 | 84 % | 83 % |

The LDA has the right language, so it's nearly finished with 200 rows. The trees have to put it together from stairs, and they need thousands. But be fair: I invented this world so that the straight line is *true*. With the pizza and the rain ("rain is only bad for long distances"), the result would be the other way round.

### 10.3 The same numbers in another dress

One more experiment. I raised all columns to the power of $e$ (so I undid a logarithm) and trained both again with 200 rows. The trees got 79 %, exactly as before, because they only look at the order. The LDA fell from 83 % to 76 %. Its straight line no longer fitted to the bent world.

So the two have different weaknesses: trees don't care about the *scale* but suffer from slanted borders. Linear models love slanted borders, but somebody has to choose the right scale for them.

### 10.4 Outside the known world

What does the tree say about a delivery over 12 km if the longest known one was 5 km? The same as for 5 km, because there's no question beyond it. A line would simply go on. Sometimes that's better, and sometimes it's nonsense. But if the whole world shifts by a bit (a new bike, a new session), *neither* of them can help itself.

**🔒 BCI bridge — the comparison.** First write down your prediction: who wins within a session, and who across sessions? Then, after the experiment: how many trials does each decoder get for learning, and how many of them go to the stopping piece? Look at two of your band-power features in a scatter plot, before and after taking the logarithm. What kind of border would you draw? What happens to this border in the second session? For your 5 to 8 sentences, use your own numbers: which of the three reasons in the brief do they support, and for which one do you have no evidence?

**A reviewer would ask:** "Would the trees win if you had ten times as many trials? How could you check this with your data?"

**✏️ Exercise 10.1** · *BCI bridge · core* — (a) A rule says: "late if the distance is over 4 km *and* it rains". Who finds it more easily, a tree or a line? (b) Another rule: "late if 2 times the distance plus the waiting time is over 12". Who now? (c) You give the tree a new column: 2 times distance plus waiting time. What changes, and why isn't this a practical solution? (d) Somebody takes the logarithm of all columns. For which of the two models does this change something? (e) In the table, the trees gain 10 points between 50 and 5,000 rows, and the LDA 4. Where would you expect the curves to cross in a world where the true border is slightly bent?

> ➡️ **You now have everything for the BCI bridge.** Do it, then Part C. Optional practice for later: 10.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What does the second tree in boosting learn? (§1)
2. Why do you only go a part of the way with each tree? (§1)
3. What's the difference between too many trees in a forest and in boosting? (§1)
4. Where does the formula for the value of a leaf come from? (§2)
5. Which leaves does λ slow down most? (§2)
6. Why do you need three pieces for early stopping? (§4)
7. How do the learning rate and the number of trees depend on each other? (§4)
8. How does TPE decide where to try next? (§5)
9. What's the difference between growing by levels and growing by leaves? (§6)
10. When does the mean of two models help? (§8)
11. Why is the first place on the public list often a lucky one? (§9)
12. What can a tree do that a line can't, and the other way round? (§10)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The flat tyre.** Take the six deliveries from Section 1. Now you learn that number 5 took 36 minutes only because of a flat tyre. Without it, it would have been 30.

1. Calculate the prediction for number 5 after two trees, with a learning rate of 0.5 and with 1. (Section 1.2 has the first one. For the second one, do the two trees again with full steps.)
2. Which of the two is closer to 30?
3. With a full step, all leftovers are small after two trees. Why is this a warning sign with six rows?
4. Marco only has these six rows. What would you tell him?

**💻 Exercise 2.3** · *Milestone 1 · optional* — **Your own boosting.** Write boosting for squared errors with trees that ask a single question. Only use `numpy`, no library for trees.

1. Test it with the six deliveries. Do you get the numbers from Section 1?
2. Create 300 invented deliveries with a formula that you know (distance, rain, noise), and plot the training error and the error on new data against the number of trees.
3. Add "rain is only bad over 3 km" to your formula. What can your trees with one question not learn?
4. Compare with the library (same number of trees, same learning rate, depth 1). Where do small differences come from?

**💻 Exercise 4.2** · *Milestone 3 · optional* — **Three steps.** Create data with a known truth and reproduce the table in Section 4.2.

1. At which number of trees is the lowest point for 0.5, 0.1 and 0.03? Multiply each of them by its learning rate. What do you notice?
2. Repeat this with 100 and with 3,000 rows. How do the valley and its position change?
3. Now choose the stopping point with only 30 rows, 20 times with different random rows. How much does the number of trees scatter? How much does the real error suffer from this?

**✏️ Exercise 5.2** · *Milestone 4 · optional* — **Forty tries.** You have time for 40 trainings of the model with five folds each.

1. A grid with 4 values for each of 5 knobs: how many settings is that, and how many trainings?
2. You use random search instead. How likely is it that at least one of 40 tries is among the best 5 % of all settings?
3. And how likely is it if only *two* of the five knobs matter, for the grid and for random search? Compare how many different values of an important knob each method tries.
4. Plan your 40 tries: how many random ones at the beginning, which knobs, and when do you stop?

**✏️ Exercise 6.2** · *Milestone 5 · optional* — **Deep in one place.** A tree grows with the best leaf first and has 8 leaves.

1. How deep can it get at most? How many rows are left in the deepest leaf if each question splits off 10 % of the rows, and the large part is split again? Start with 1,000 rows.
2. And how many are left if each question cuts off everything except 10 %, and the *small* part is split again?
3. Which knob prevents the second case?
4. Construct a small example in which growing by levels finds a better tree than "best leaf first", with the same number of leaves.

**✏️ Exercise 8.2** · *Milestone 7 · optional* — **Who gets how much?** Model A is wrong by $a$, model B by $b$ (as standard deviations), and their errors have the correlation $\rho$. The mixture is $w$ times A plus $(1 - w)$ times B.

1. Write down the variance of the error of the mixture.
2. Find the best $w$ for $\rho = 0$. Say in words how the weight depends on the quality.
3. Calculate $w$ and the error for $a = 6$, $b = 9$ and $\rho = 0$.
4. Somebody has learned the weights on the *training* predictions, and model B is a very deep tree. What will happen?

**💻 Exercise 9.2** · *Milestone 8 · optional* — **Fifty equal models.** Simulate 50 models that are all right in 80 % of the cases.

1. Reproduce the picture: what's the mean of the best public score, and how good is this model on the private list?
2. How does this change with 5 models, and with 500?
3. Real models aren't independent: most of them are right and wrong in the same rows. Simulate this. (Each model agrees with a common basic model in 90 % of the rows.) Is the effect smaller?
4. Now one of the 50 is *really* better, with 82 %. How often is it on top of the public list?

**💻 Exercise 10.2** · *BCI bridge · optional* — **The staircase.** Create two classes with a straight border in two columns, then in eight.

1. Draw the border that boosted trees find with 100, 1,000 and 10,000 rows.
2. Reproduce the table in Section 10.2. From how many rows on are the trees as good as the LDA?
3. Turn the world by 45 degrees, so that the border is parallel to an axis. What happens to both models?
4. Invent a world in which the trees win with 200 rows.

## Extra hard

**🔥 Exercise 2.4** · *Milestone 1 · extra hard* — **The loss of a grumpy customer.** For Marco, an error of 30 minutes isn't nine times as bad as one of 10 minutes, but three times. So he chooses the absolute error $\lvert y - F \rvert$ instead of the squared one.

1. What's the slope of this loss? So what's the "leftover" that the next tree learns?
2. Show with an example that the next tree no longer sees whether a delivery was 1 minute or 100 minutes late.
3. What's the curvature? Why does the formula $w = -G/(H + \lambda)$ fail here?
4. Which value should a leaf get instead, so that the sum of the absolute errors in it becomes as small as possible? Prove it.
5. One delivery took 400 minutes because Marco fell asleep. Compare the effect on a leaf with ten deliveries for both losses.
6. Huber's loss is a mixture: squared for small errors, absolute for large ones. Which problem does this solve?

<details>
<summary>Hint</summary>

For 4, move the value a little to the right and count how many deliveries get better and how many get worse.

</details>

**🔥 Exercise 4.3** · *Milestone 3 · extra hard* — **Stopping is a brake.** Look at a single leaf with $n$ deliveries whose leftovers have the mean $\bar{y}$. Imagine that every tree puts exactly these deliveries into one leaf again, without $\lambda$.

1. Show that after $m$ trees with the learning rate $\nu$, the prediction is $\bar{y} (1 - (1 - \nu)^m)$.
2. What does one single tree with a full step and the brake $\lambda$ predict?
3. Set both equal. Which $\lambda$ corresponds to $m$ trees?
4. Calculate for $\nu = 0.1$ and $\lambda = 5$: how many trees correspond to it for a leaf with $n = 20$, and with $n = 100$?
5. So do early stopping and $\lambda$ do the same thing? Where's the difference between small and large leaves?
6. Compare with Ridge in project 12. Which sentence can you now say about "stopping early" in general?

<details>
<summary>Hint</summary>

Write down what's still missing after each tree, not what's already there.

</details>

**🔥 Exercise 5.3** · *Milestone 4 · extra hard* — **The rule that no first question finds.** A delivery is late if *exactly one* of two things is true: Marco's brother is working, or it's the weekend. All four combinations are equally frequent.

1. Calculate the gain of the first question "brother?" and of "weekend?", starting at 50 %, with $\lambda = 0$.
2. So what does a tree do with $\gamma \gt 0$?
3. Show that *no* sum of trees with a single question can ever describe this rule.
4. Which depth is necessary? What's the general connection between the depth of the trees and the relations that can be found?
5. In real data, the four combinations are never exactly equally frequent. Explain why boosting often finds the rule anyway.
6. What does this mean for the knob "smallest gain", and for a search that begins with very small trees?

<details>
<summary>Hint</summary>

For 3, a sum of single effects has the form a(brother) + b(weekend). Add up the values at opposite corners.

</details>

**🔥 Exercise 8.3** · *Milestone 7 · extra hard* — **When does a worse model help?** A is the better model, with the error $a$, and B is the worse one, with $b \gt a$. The correlation of their errors is $\rho$. You may choose the best weights.

1. Write the variance of the mixture as a function of the weight $v$ of model B. Calculate its derivative at $v = 0$.
2. Show: B helps with a small positive weight exactly if $\rho \lt a/b$.
3. Check with $a = 10$, $b = 12$: does B help with a correlation of 0.8? And with 0.9?
4. For $\rho \gt a/b$, the best weight of B is *negative*. What does this mean, and why would you never do it in practice?
5. Now the simple mean with equal weights. Up to which $\rho$ is it better than A alone for $a = 10$, $b = 12$?
6. Translate the result into a rule for choosing a partner for your LightGBM.

<details>
<summary>Hint</summary>

At v = 0, only the first derivative matters. If it's negative, a little bit of B helps.

</details>

**🔥 Exercise 9.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented competition report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Early stopping used the fold on which we also report the score. The number of trees was different in each fold (35 to 410), so we adapted optimally to the data."
>
> **B.** "We replaced the income by its logarithm. This improved the boosted trees from 0.812 to 0.813, since the distribution is now more symmetrical."
>
> **C.** "LightGBM (after 200 tries of tuning) clearly beats XGBoost (default values). So leaf-wise growth is superior."
>
> **D.** "After 60 uploads, we reached place 14 of the public list. Our CV had become slightly worse in the meantime, but the list is the real test."
>
> **E.** "Our CV score is 0.846, with a spread of 0.012 between the folds. On the public list (300 rows), we got 0.829. A score scatters by about 0.021 with so few rows, so the gap can be luck. We uploaded twice and didn't change anything because of the list."
>
> **F.** "The mean of five LightGBM models with different random numbers lowers the error from 4.21 to 4.20. So ensembles are essential."
>
> **G.** "The column 'customer number' has the second-largest gain. So loyal customers behave differently."
>
> **H.** "We doubled the number of trees and kept the learning rate. Since the training error fell to 0.002, the model is now much better."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For B: why can't the logarithm have been the reason? Where could the difference come from?
4. For G: which quick experiment would you do?

<details>
<summary>Hint</summary>

Three of them confuse a better number on data that was used for choosing with a better model.

</details>
