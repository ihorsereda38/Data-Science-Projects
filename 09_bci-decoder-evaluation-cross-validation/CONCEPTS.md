# 09 — Concepts: Evaluating BCI Decoders

Companion to [the brief](09_bci-decoder-evaluation-cross-validation.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This is the longest of the first ten documents, and probably the most useful one for your PhD. It hardly contains anything about brains. It's about one question: *when may you believe a number like "78 % accuracy"?* You need the ideas in every later project, so take your time with Sections 2, 3 and 6. All numbers here are invented or simulated, never from your dataset.

You need [project 06](../06_logistic-regression-customer-churn/CONCEPTS.md) (AUC, out-of-fold, calibration), [project 07, Sections 1 and 7](../07_feature-engineering-loan-approval/CONCEPTS.md) (same splits, honest error bars) and [project 08, Section 6](../08_decision-trees-random-forests-loan-default/CONCEPTS.md) (shared errors).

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
| 1 Protocol | What exactly do I promise? | claim, split, metric, unit | 1 |
| 2 Leakage | Did the test trials help in training? | neighbours, two kinds of leaks | 2 |
| 3 Chance | Could a coin have done this? | binomial limit, permutation test | 3 |
| 4 Decoders | What does each decoder believe? | LDA, shrinkage, SVM, k-NN | 4 |
| 5 Comparison | Is A better than B for people in general? | signed ranks, pseudo-replication | 5 |
| 6 Nested CV | How much too good is the winner? | best of many, two loops | 6 |
| 7 Three regimes | Why does it get worse on another day? | shift, stretching, new direction | 7 |
| 8 Learning curve | How many minutes of calibration? | features per trial | 8 |
| 9 Probabilities | Does it know when it doesn't know? | Brier score, adding evidence | 9 |
| 10 Memo | What do I recommend, and for whom? | number plus its conditions | 10 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9** |
| 10 | §10 | – | 10.1 | **Milestone 10**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ You toss a coin four times. How probable is it to get at least three heads?
2. ✏️ In project 07, both models had to use the same splits. Why?
3. ✏️ A 2 × 2 matrix has 1 on the diagonal and 0.5 beside it. What is its inverse?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The wrong and the right way to cross-validate | Hastie et al., *The Elements of Statistical Learning* (free online) | Ch. 7.10.2 |
| LDA and SVM | James et al., *An Introduction to Statistical Learning* (free: statlearning.com) | Ch. 4.4 and 9 |
| LDA with shrinkage for EEG | Blankertz et al. 2011, *NeuroImage* 56 | the sections on LDA and shrinkage |
| How uncertain CV is | Varoquaux 2018, *NeuroImage* 180 | whole article, it's short |

---

# Part B — Concepts

**The example.** An invented lab builds a BCI. Eight people take part. On the screen, an arrow points to the left or to the right, and the person imagines moving this hand. From the EEG, the decoder must say which hand it was. Some words you'll see all the time:

| Word | Meaning |
|---|---|
| Trial | one arrow and a few seconds of imagination |
| Run | one recording without a break, here 20 trials |
| Session | one day with the cap on, here 5 runs, so 100 trials |
| Decoder | the classifier that turns features into "left" or "right" |

---

## 1. Which promise do you make?

*prepares **Milestone 1***

**The question.** Somebody says: "My system is right in 90 % of the cases." In *which* cases?

### 1.1 New in the test must mean new in reality

Leave the brain for a moment. An app recognises plants. Its developers took photos in 20 gardens, of 10 plants in each garden, and 5 photos of each plant: 1,000 photos. They could promise three different things:

| Promise | What's new in reality | So the test part contains |
|---|---|---|
| "It recognises plants you've photographed before." | the photo | other photos of known plants |
| "It recognises new plants in your garden." | the plant | whole plants, with all their photos |
| "It works in *your* garden, too." | the garden | whole gardens |

If you divide the 1,000 photos at random, almost every test photo has brothers and sisters in the training part: the same plant, the same light, the same day. The result answers the first promise only. That's not wrong. It's wrong to print the number under the third promise.

So here's the rule: **whatever is new in reality must be completely missing in the training data.** The things you keep together are called a **group**.

### 1.2 Which number?

Suppose 90 % of the plants are harmless, and 10 % are poisonous. An app that always says "harmless" has an **accuracy** of 90 %. Impressive and deadly.

The **balanced accuracy** asks for each class separately, "how many of these did you recognise?", and takes the mean. For the lazy app: 100 % of the harmless ones, 0 % of the poisonous ones, so 50 %. The **AUC** ([project 06, Section 4.4](../06_logistic-regression-customer-churn/CONCEPTS.md)) also stays at 0.5 for a system that knows nothing. With both, "worth nothing" always has the same value, no matter how the classes are divided.

### 1.3 What do you count?

How many pieces of evidence does the third promise have? Not 1,000. If garden 7 lies in the shade, all of its 50 photos are difficult *together*. For the question "does it work in new gardens?", you've made 20 observations. You know this from [project 02, Section 7.3](../02_descriptive-statistics-world-happiness/CONCEPTS.md): asking one person a hundred times isn't asking a hundred people.

In your statistics, count the thing that's **new in your promise**.

### 1.4 Why write it down first?

After you've seen the results, you'll find good reasons for the split, the metric and the test that look best. You won't even notice it. So researchers write their plan down before, with a date. It's called **pre-registration**, and your commit does the same job.

**🔒 Milestone 1 — translate it into your world.** Take the three promises of the brief. For each one: what is new in reality? What must be kept together? Which number do you report, and what does it show for a decoder that knows nothing? What do you count in the statistics? Then add one line: which result would make you say "it doesn't work"?

**A reviewer would ask:** "Were training and test trials recorded in the same run?" If the answer isn't in your text, the reviewer assumes the worst.

**✏️ Exercise 1.1** · *Milestone 1 · core* — A program looks for a disease in X-rays. There are 3 hospitals with 200 patients each, and 5 pictures of every patient. 5 % of the patients are ill. (a) The promise is: "helps with new patients in these three hospitals." What must be kept together? (b) The promise is: "works in any hospital." How many independent observations are there, and what can you honestly say? (c) Which accuracy and which balanced accuracy does "always healthy" reach?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Neighbours and other leaks

*prepares **Milestone 2***

### 2.1 First: how exact is an accuracy at all?

If a decoder is right in 70 % of 100 trials, this number is itself a sample. Its standard error is

$$\sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0.7 \cdot 0.3}{100}} = 0.046$$

So with 100 trials, 70 % means "somewhere between 61 and 79 %". Keep this in mind before you explain a difference of two points.

### 2.2 When neighbours become a problem

Trials of the same run are like photos of the same plant. The gel dries slowly, the person gets tired, the cable lies in a certain way. So the signal *drifts*: trial 7 looks similar to trial 8, no matter what the person imagined.

![Five runs with 20 trials each. Left: the test trials are scattered over all runs, with training trials directly beside them. Right: one whole run is the test part.](img/splits.svg)

On the left side of the picture, almost every test trial (orange) has a training trial as its direct neighbour. Is that a leak? Only if **both** of these are true:

1. The neighbour *looks* like me.
2. The neighbour's *answer* says something about my answer.

I simulated a person whose brain signal contains **no information at all** about left and right, only noise and slow drifts. The arrows came in blocks of five, for example five times left, then five times right. The decoder asked the three most similar training trials (k-NN):

| Split | Accuracy |
|---|---|
| trials shuffled | 70 % |
| whole runs kept together | 50 % |

The 70 % look like a success. But the decoder doesn't recognise the imagined hand. It recognises *the time*: "this looks like trial 7, and trial 7 was left." In a new run, this is worth nothing, and the second line of the table shows exactly that.

Here, condition 2 was true because of the blocks. A simple decoder fell for it much less: LDA (Section 4) reached only 52 % in the same simulation. A straight line can't learn "trial 7" by heart.

### 2.3 Leaks through preparation

A second way for test trials to get into training: through a number that was calculated from *all* trials. The mean for scaling, the list of the best columns, a spatial filter. There are two kinds, and the difference is large:

- The step has seen the **signals** of the test trials, but not their answers.
- The step has also seen their **answers**.

Here's how bad the second kind can be. I simulated 100 trials with 1,000 columns of pure noise. Then I picked the ten columns that separated left and right best, and cross-validated a decoder with these ten:

| The ten columns were chosen | Accuracy |
|---|---|
| with all 100 trials, before the CV | 79 % |
| in each round, from the training part only | 51 % |

Among 1,000 useless columns, there are always ten that fit these 100 answers by luck. In the first line, the test trials helped to pick them. So they already know the solution, although the cross-validation itself was done correctly.

The remedy is always the same: **every step that learns something from data belongs inside the training part.** That's what `Pipeline` is for.

### 2.4 Compare one thing at a time

If you compare ten shuffled parts with three runs, the first decoder learns from 90 % of the trials and the second one from 67 %. More training data alone makes it better (Section 8). Use the same number of parts, so that only one thing is different.

**🔒 Milestone 2 — predict first, with the two conditions.** Look at the order of the arrows in one run of your data. Does the answer of trial 7 tell you anything about the answer of trial 8? So what do you expect for shuffled against run-grouped? Next: what does a scaler learn, signals or answers? What do you expect for this gap? And what would you say if the shuffled version came out *lower*? (Think of 2.1 before you explain it.) Why do you need several random seeds for one of the two splits, and not for the other?

**A reviewer would ask:** "Was the feature selection done inside the cross-validation?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Is it a leak? If yes: has the step seen only the signals, or also the answers? (a) A fixed filter, 8–30 Hz, on every run. (b) Removing all trials with more than 100 µV. The limit was fixed before. (c) Subtracting the mean of all trials of the session. (d) Looking at the results and then removing five "bad" trials that were decoded wrongly. (e) Choosing the best frequency band for each person by the accuracy over all trials.

**✏️ Exercise 2.2** · *Milestone 2 · quick* — A person has 40 trials, and the decoder is right in 75 % of them. Calculate the range of $\pm 1.96$ standard errors.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3, 2.4 and 🔥 3.4 (Part D).

---

## 3. Better than a coin?

*prepares **Milestone 3***

### 3.1 What a coin can do

**The question.** A decoder is right in 13 of 20 trials, so 65 %. Has it learned something?

A decoder that knows nothing is a coin. So ask what coins can do. Twenty tosses have $2^{20}$ possible results, about a million, all equally probable. How many of them have exactly $k$ right answers? As many as there are ways to choose $k$ of 20 positions:

$$P(k) = \frac{1}{2^{20}} \binom{20}{k}$$

That's the **binomial distribution**. Its picture:

![Bar chart of the right answers of a coin in 20 trials. 10 is the most frequent result with 18 percent. 15 or more is reached by 2 percent of all coins.](img/chance.svg)

Exactly 10 of 20 happens in only 18 % of the cases. 12 or more, in 25 %. 14 or more, in 5.8 %. 15 or more, in 2.1 %.

Now you can set a limit: *I only believe in the decoder if fewer than 5 % of all coins are as good.* For 20 trials, that's 15 right answers, so **75 %**. Thirteen are nothing special: 13 % of all coins do it.

With more trials, coins become more predictable. The spread of a coin's accuracy is $0.5/\sqrt{n}$:

| Trials | Spread | Limit |
|---|---|---|
| 20 | 11 points | 75 % |
| 100 | 5 points | 59 % |

### 3.2 Shuffle the answers

The coin is an idealised picture. It assumes equally frequent classes and trials that are independent of each other. In cross-validation, that's only roughly true, because all trials are judged by decoders that share training data. There's a second way that needs no formula.

*What does my complete program do with data in which there's certainly nothing to find?* You can create such data: keep the signals and **shuffle the answers**. Then run everything again, including the training, and write down the accuracy. Do this 1,000 times. You get the distribution of accuracies for "nothing there", made for your data and your program. Then see where the real accuracy lies:

$$p = \frac{b + 1}{m + 1}$$

$m$ is the number of shuffles, and $b$ is the number of those that were at least as good as the real order. Why the "+1"? The real order is itself one of the possible orders, so it counts, too. And it keeps you honest: after 100 shuffles, you can't claim more than $p = 1/101$.

Two details. Shuffle the answers *within each run*, because in the experiment every run had its own mixture of left and right. And look at the mean of the shuffled results. It should be 50 %. If your program reaches 58 % with shuffled answers, it's cheating somewhere.

### 3.3 Many people, many tests

If you test 20 people who all have no control over the BCI, one of them is above the limit on average. That's what 5 % means. The probability that at least one of them is above it is $1 - 0.95^{20} = 64$ %. So "one of our participants was significantly above chance" is no result.

How many would convince you? Count again, now with people as coins that fall on "significant" in 5 % of the cases: four or more of 20 happen in only 1.6 % of the experiments.

**🔒 Milestone 3 — your own limit.** How many test trials does one person have in your data? Calculate the limit for this number, then compare it with the permutation test. For whom do the two disagree, and why? How many of your people would be above the limit by luck alone? Finally, explain in your own words what is missing in the sentence "50 % is chance".

**A reviewer would ask:** "How many test trials is this accuracy based on?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — A friend claims to predict coin tosses. In 8 tosses, 7 predictions are right. (a) How many possible results are there, and how probable are exactly 8, exactly 7 and exactly 6 right ones by guessing? (b) What's the limit for 8 tosses at 5 %? Does your friend pass? (c) Now you hear that five friends have tried, and you were told only about the best one. How probable is it that at least one of five guessers reaches 7 or more?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — (a) 999 shuffles, and 12 of them are at least as good as the real order. What is $p$? (b) 19 shuffles, and none is as good. What is $p$, and why isn't it 0?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3, 🔥 3.4 and 🔥 5.3 (Part D).

---

## 4. What does a decoder believe?

*prepares **Milestone 4***

### 4.1 LDA: how an ignorant electrode helps

**The question.** Two electrodes, C3 (left side) and C4 (right side). When our invented person imagines the *right* hand, the rhythm at C3 gets weaker by one unit. C4 doesn't change at all. Should the decoder ignore C4?

Imagine a trial with a low value at C3. There are two explanations: the person imagined the right hand, or the *whole* signal is weak in this trial, because the person is alert or the reference has moved. C3 alone can't tell. But C4 can! If C4 is low as well, it was the whole head. So "C3 minus a part of C4" is cleaner than C3 alone.

![Two overlapping, slanted clouds of points. The border that uses only C3 is vertical and cuts through both clouds. The LDA border is slanted and separates them better.](img/lda.svg)

**Linear discriminant analysis** (LDA) finds the best mixture. It gives every feature a weight, adds up, and compares with a limit. A good set of weights $w$ pulls the two classes far apart *compared with how widely each one is spread*:

$$J(w) = \frac{(w^\top \delta)^2}{w^\top \Sigma w}$$

- $\delta$ is the difference between the two class means, one number per feature. So $w^\top \delta$ is the distance of the classes after mixing.
- $\Sigma$ is the covariance matrix: how widely each feature scatters, and which ones scatter *together*. So $w^\top \Sigma w$ is the variance after mixing.

**How is the best $w$ calculated?** Take the logarithm of $J$ and set the derivative to zero:

$$\frac{2 \delta}{w^\top \delta} - \frac{2 \Sigma w}{w^\top \Sigma w} = 0$$

The two denominators are just numbers. So $\Sigma w$ must point in the same direction as $\delta$. The length of $w$ doesn't matter, only its direction, so you can write

$$w = \Sigma^{-1} \delta$$

Read it like this: *start with the difference between the classes, then take out what is common noise.* If the features are independent and equally noisy, $\Sigma^{-1}$ changes nothing, and the weights are just the differences.

Now the example. C3 and C4 each have the variance 1 and a correlation of 0.8. The difference is −1 at C3 and 0 at C4. The formula gives the weights −2.8 for C3 and +2.2 for C4.

So C4 gets almost the same weight as C3, although it knows nothing about the hand! What does it bring? The distance between the classes, measured in spreads, is $d = \sqrt{\delta^\top \Sigma^{-1} \delta}$. For two bell-shaped classes, the accuracy is then $\Phi(d/2)$, the part of a bell curve below $d/2$:

| Used | Distance d | Accuracy |
|---|---|---|
| C3 only | 1.00 | 69 % |
| C3 and C4 | 1.67 | 80 % |

Remember this for every "brain map" of decoder weights you'll see: **a large weight means "useful in the mixture", not "this part of the brain is active".**

💡 LDA has the same form as logistic regression: a weighted sum and a limit. Only the way to the weights is different. Logistic regression searches step by step ([project 06, Section 3](../06_logistic-regression-customer-churn/CONCEPTS.md)). LDA believes that both classes are bell-shaped clouds of the same shape, and then a single calculation is enough. If this belief is roughly right, it gets along with fewer trials.

### 4.2 Shrinkage: don't believe in quiet directions

The weak point is $\Sigma$. For $p$ features, it contains $p(p+1)/2$ different numbers: 3 for two features, 210 for twenty, 2,080 for 64 electrodes. And you want to estimate them from 40 trials?

I simulated 30 features that are completely independent, all with the variance 1. In truth, every direction is equally noisy. Then I estimated $\Sigma$ from 40 trials. The estimate claimed that the quietest direction has a variance of 0.027, and the loudest one 3.2. Both are illusions. Now LDA takes the *inverse*, and 0.027 turns into 37. It believes that it has found an almost noise-free direction, and it bets everything on it.

The remedy is called **shrinkage**. Mix the estimate with a very simple picture, in which all directions are equally noisy:

$$\Sigma_\text{new} = (1 - \gamma) \Sigma + \gamma v I$$

$v$ is the average variance, and $I$ is the identity matrix. With $\gamma = 0$, you trust your data completely. With $\gamma = 1$, you ignore everything they say about common noise. It's the same thought as smoothing in [project 07, Section 4.3](../07_feature-engineering-loan-approval/CONCEPTS.md): few data, trust the average; many data, trust the data. A formula by Ledoit and Wolf calculates a good $\gamma$ directly from the trials. In a simulation with 20 features:

| Trials per class | LDA | with shrinkage | γ |
|---|---|---|---|
| 12 | 61 % | 68 % | 0.45 |
| 20 | 72 % | 73 % | 0.34 |
| 50 | 79 % | 79 % | 0.18 |
| 300 | 83 % | 83 % | 0.03 |

The perfect decoder would reach 84 % here. With few trials, shrinkage helps a lot. With many, it gets out of the way by itself.

### 4.3 The others

| Decoder | What it believes | Weak point |
|---|---|---|
| LDA | two clouds of the same shape | many numbers to estimate |
| Logistic regression | the log-odds are a weighted sum | needs rent (`C`) |
| Linear SVM | only the difficult cases count | gives no probabilities |
| k-NN | similar trials have the same answer | scaling, many features |
| Random forest | a few questions decide | slanted borders |

**The linear SVM** draws the widest possible *street* between the two classes, with the border in the middle. Trials that are far away on the right side don't count at all. Only the ones in the street or on the wrong side pay. If the answer is $y = +1$ or $-1$ and the score is $z$, the price is

$$\max(0, 1 - y z)$$

So it's zero as soon as a trial is on the right side with a score of at least 1. (The log-loss of logistic regression always wants a bit more certainty.) The street has the width $2/\lvert w \rvert$, so a wide street means small weights. That's the rent from project 06 again, and `C` is the price of mistakes compared with this rent.

**k-NN** learns nothing at all. It stores the training trials and asks the $k$ most similar ones to vote. "Similar" is a distance, so it needs scaling. And with many features, all trials are about equally far away from each other, so "similar" loses its meaning.

### 4.4 A fair table

Same folds for everybody, as in [project 07, Section 1.2](../07_feature-engineering-loan-approval/CONCEPTS.md). Scaling belongs into the pipeline of those decoders that measure distances or pay rent.

**🔒 Milestone 4 — a prediction with a reason.** How many features and how many training trials do you have? Which decoder should suffer most from that? Which of the decoders draw a straight border, and what do you expect for the differences *between those*? Write it down, then fill the table. Afterwards, compare two spreads: from decoder to decoder, and from person to person. Which one is larger, and what does that tell you about "which decoder is the best"?

**A reviewer would ask:** "Did you tune one decoder more carefully than the others?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Two features with the variance 1 and the correlation 0.5. This time, *both* change with the imagined hand: $\delta = (1, 1)$. (a) Calculate $w = \Sigma^{-1} \delta$ (the inverse is in A2). (b) Calculate $d$ from $d^2 = w^\top \delta$. (c) What would $d$ be if the two features were independent? (d) In Section 4.1, common noise was a chance for LDA. Here it does harm. What is the difference? (Useful values: $d = 1$ gives 69 %, 1.15 gives 72 %, 1.41 gives 76 %.)

**✏️ Exercise 4.2** · *Milestone 4 · quick* — You have 64 electrodes and three frequency bands, so 192 features, and 80 trials. (a) How many numbers does $\Sigma$ contain? (b) Without any calculation: what happens to LDA without shrinkage, and in which direction will $\gamma$ go?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3 and 🔥 9.4 (Part D).

---

## 5. Is A better than B, or only for these people?

*prepares **Milestone 5*** · 🔁 *Answer review question Q06 first, if it's still open.*

### 5.1 Every sign is a coin toss

**The question.** Six people tested two decoders. A was better for five of them, B for one. Is A better in general?

| Person | A − B (points) | Rank of the size |
|---|---|---|
| 1 | +4 | 4 |
| 2 | +2 | 2 |
| 3 | −1 | 1 |
| 4 | +5 | 5 |
| 5 | +3 | 3 |
| 6 | +6 | 6 |

If both decoders were equally good, the sign of each difference would be a coin toss. So all $2^6 = 64$ patterns of plus and minus would be equally probable. How unusual is ours?

To compare patterns, the **Wilcoxon signed-rank test** doesn't just count the minus signs. It asks how *large* the negative differences are. Sort the differences by size (without the sign), give them ranks, and add up the ranks with a minus. Here: 1. Now count: in how many of the 64 patterns is this sum 1 or smaller? Only in two: no minus at all, or a minus only at the smallest difference. That's $2/64 = 3$ %. Since B could just as well have been the better one, count both directions: $p = 4/64 = 6$ %.

Six people, five of them better, and still no clear proof. The test shows its own limits, too: with $n$ people, the smallest possible value is $2/2^n$. With five people, that's 6 %. So **five people can never reach p below 5 %** in this test, not even if all five agree.

Why ranks instead of the differences themselves? With so few people, a single extreme person would dominate the mean. A rank limits their power.

### 5.2 "But I have 800 trials!"

Eight people with 100 trials each: why not test all 800 trials at once?

I simulated exactly this, many times. On average over all people, A and B were equally good. But each person had a personal preference for one of them, by a few points. Then I tested whether A and B differ:

| What I counted | "Significant" (allowed: 5 %) |
|---|---|
| 800 trials | 19 % |
| 8 people | 4 % |

With trials as the unit, there was a false alarm in every fifth experiment. The 100 trials of one person share this person's preference, so they aren't 100 independent opinions. That's **pseudo-replication**, and you've met it in project 02 with countries and years. Folds have the same problem, and in addition they share training data ([project 07, Section 7.2](../07_feature-engineering-loan-approval/CONCEPTS.md)).

### 5.3 What p doesn't say

A small $p$ says "probably not zero". It doesn't say "large". And a large $p$ doesn't say "equal". With ten people, you can only see differences that are large and similar for almost everybody. So always report the size of the difference, and for how many people A was better.

**🔒 Milestone 5 — the right way, the wrong way, and why.** What would "no difference" mean in words, for each of the two tests? What is $n$ in each case? What is the smallest $p$ your number of people allows? Which sentence do you write for a reader who wants to choose a decoder? Then connect it with your project 02: what were the "trials" there, and what were the "people"?

**A reviewer would ask:** "Is n the number of participants?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — Eight people, A − B in points: +3, −1, +4, +6, +2, −5, +7, +8. (a) What is the sum of the ranks with a minus? (b) In how many of the 256 patterns is this sum equal or smaller? (List them. For example, minus only at ranks 1 and 4 gives 5.) (c) Calculate $p$ for one direction and for both. (d) Which of these sentences is right? "A and B are equally good." / "A was better for six of eight people, typically by 3 to 4 points, but this can still be chance."

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2, 🔥 5.3 and 🔥 5.4 (Part D).

---

## 6. The winner is too good

*prepares **Milestone 6*** · 🔁 *Answer review question Q01 first, if it's still open.*

### 6.1 How much too good?

**The question.** You try ten values for the SVM's `C`. The best one has 77 %. Is 77 % what you'll get tomorrow?

Suppose the ten values are all *equally good*, with a true accuracy of 70 %. Each measurement has an error of about 4.6 points (Section 2.1). You then choose the largest of ten numbers that only differ by luck. The largest of $m$ such numbers lies above the truth, on average by this many standard errors:

| Tried | 2 | 5 | 10 | 50 |
|---|---|---|---|---|
| Too high by | 0.56 | 1.16 | 1.54 | 2.25 |

For ten values: $70 + 1.54 \cdot 4.6 = 77$ %. So the 77 % are *completely explained by choosing*.

In reality it's less extreme. All ten decoders were tested with the same trials, so they were lucky with the same trials. If three quarters of the error is shared, the winner is too good by only 3.5 points. But that's still the size of differences that people publish.

### 6.2 Whoever chooses must not judge

The solution has two loops:

![Four of five runs form the inner loop. In it, each of the four runs is used once for choosing C, while the others train. The fifth run judges once at the end.](img/nested.svg)

- **Outer loop:** take one run away. It will judge.
- **Inner loop:** with the four other runs, do a complete cross-validation for every value of `C`. Take the best one.
- Train with this value on all four runs, and test **once** on the run you took away.
- Do the same for every run as the judge, and take the mean.

The run that judges has influenced nothing: not the training, and not the choice.

### 6.3 What this number means

It isn't "the accuracy with `C` = 0.1". Each outer round may choose another value! It's the accuracy of the **recipe**: *choose `C` by cross-validation, then train.* That's exactly what you'd do with a new person.

If the rounds choose very different values, for example 0.01, then 100, then 1, you learn something as well: `C` doesn't matter much here, or you have too few data to find it. And which value does the final system get? Apply the recipe once more, to all the data.

It costs time: 5 outer rounds with 4 inner rounds and 10 values, plus the final training of each round, make $5 \cdot (4 \cdot 10 + 1) = 205$ trainings.

**🔒 Milestone 6 — draw your scheme before you write code.** How many outer and inner rounds do you get with your number of runs? Write into every box of your drawing whether this run trains, chooses or judges. Which two numbers do you subtract to get the "optimism"? How large do you expect it to be, using the table above and your number of trials? And if it turns out to be almost zero, was nested CV useless?

**A reviewer would ask:** "How were the hyperparameters chosen?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — One person, six runs, five values of `C`. (a) How many trainings does nested CV need? (b) All five values are equally good with a true accuracy of 65 %, measured on 60 trials. How large is the standard error, and which accuracy will the winner show on average, if the errors are independent? (c) Why is it less in reality? (d) A colleague first picks the best eight electrodes with all six runs. Then they do a perfect nested CV for `C`. Is the result honest?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Another day, another person

*prepares **Milestone 7***

### 7.1 Three ways to move a cloud

**The question.** A decoder is a fixed border in the space of the features. On the next day, it's still in the same place. What about the clouds?

They can move in three ways:

1. **Shift:** all trials get higher or lower values, left and right by the same amount.
2. **Stretching:** the values scatter more widely or less widely than before.
3. **New direction:** the *difference* between left and right looks different, for example in another frequency or at another electrode.

Let's calculate the first one. Take the LDA decoder from Section 4.1 with 80 %. A high score means "right". On the next day, all scores are higher by 0.8 spreads:

| | "Left" recognised | "Right" recognised | Mean |
|---|---|---|---|
| Day 1 | 80 % | 80 % | 80 % |
| Day 2, shifted | 51 % | 95 % | 73 % |

Look at the columns, not only at the mean. One class has become almost perfect, and the other one is a coin toss. That's the typical trace of a shift: the decoder now says "right" too often.

And the most important point: **no information was lost.** The two clouds are as far apart as on day 1. Only the border is in the wrong place. If you subtract the mean of the new day from all its trials, the cloud is back where it was, and you're back at 80 %. You don't even need to know which trials were left or right. (But you've assumed that both happen equally often. Exercise 7.1 shows what happens otherwise.)

For a change of the third kind, this doesn't help. The old weights look for a difference that no longer exists. Only new trials with known answers can teach the decoder the new one.

### 7.2 Another person

Now train with seven people and test with the eighth. The training data become seven times larger, but none of them comes from this person. What counts more, *many* data or *matching* data?

An extreme example: for person 1, the right-hand imagination makes a feature go down by one unit. For person 2, the same feature goes *up* by one unit. For each of them, there's a good decoder. But if you pool both, the difference is zero, and the common decoder is a coin.

### 7.3 A fair comparison of three numbers

Between the three regimes, more than one thing changes: how new the test data are, and also how many trials the decoder learned from. Write both next to each result. And draw one line per person through the three regimes, not only the three means. Then you see whether everybody loses a little, or a few people lose everything.

**🔒 Milestone 7 — find the causes.** Collect what can be different between two days, and between two people (your notes from B02 help: cap, skin, alertness, the frequency of the rhythm, the shape of the brain …). Assign each cause to shift, stretching or new direction. Which of them could be repaired without new labelled trials? Then look at your results: does the *kind* of errors fit your explanation, for example one class that has become much worse than the other?

**A reviewer would ask:** "Is this within one session, or on a new day?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — A decoder says "right" if its score is above 0. On day 1, the scores have the mean −1 for left and +1 for right, both with a spread of 1. On day 2, all scores are higher by 1. (a) Which share of each class is recognised on day 1 and on day 2? (b) You subtract the mean of all scores of day 2, with equally many left and right trials. What happens? (c) On another day, also shifted by 1, 80 % of the trials are "right". Calculate the mean of all scores. Where do the two classes end up after subtracting it, and which shares are recognised? (Share of a bell curve below 0.4: 66 %, below 1: 84 %, below 1.6: 95 %, below 2: 98 %.)

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. How many minutes of calibration?

*prepares **Milestone 8***

### 8.1 Why more trials help, as a formula

**The question.** Before a BCI works, the person must give examples: imagine left, imagine right, again and again. That's boring and takes time. How much is enough?

You can calculate it for a simple case. There are $p$ independent features, all with the noise 1, and the classes have the true distance $d$. The decoder doesn't know the two class means. It estimates them from $n$ trials per class. So its weights are

$$w = \delta + \text{error}$$

How large is the error? The mean of $n$ trials has the variance $1/n$ in each feature. The difference between two means has $2/n$. And there are $p$ features, so all errors together amount to $2p/n$. Now use this in the distance after mixing:

- The useful part, $w^\top \delta$, stays about $d^2$. Errors in random directions cancel out there.
- The spread is the length of $w$. It grows, because every feature adds its error: about $\sqrt{d^2 + 2p/n}$.

Half the distance divided by the spread goes into $\Phi$, as in Section 4.1:

$$\text{accuracy} \approx \Phi\left(\frac{d^2}{2 \sqrt{d^2 + 2p/n}}\right)$$

For ten features and $d = 1.5$:

| Trials per class | 2p/n | Accuracy |
|---|---|---|
| 5 | 4 | 67 % |
| 10 | 2 | 71 % |
| 20 | 1 | 73 % |
| 40 | 0.5 | 75 % |
| 80 | 0.25 | 76 % |
| infinitely many | 0 | 77 % |

(I checked it with a simulation. The formula is right to within one point.)

Three things to read from it:

- **The curve gets flat.** From 5 to 10 trials, you win four points. From 40 to 80, only one.
- **What counts is features per trial**, $p/n$. With 40 features instead of 10 and 20 trials per class, you get 67 % instead of 73 %. Fewer and better features make the calibration shorter.
- **There's a ceiling** that no number of trials can break. For this person and these features, it's 77 %.

### 8.2 Reading a real curve honestly

- **The same test part for all sizes**, for example the last runs. The training trials come from the runs before, because calibration comes first in reality, too.
- **Several random selections** for each size, then the mean. A single small training set may just be lucky.
- **One curve per person.** The mean hides that some people never reach the goal.
- **Use the smooth course.** "It first touches 70 % at 12 trials" can be luck if it's below again at 16.

Then translate: if a trial takes 9 seconds including its pause, then 20 trials per class are 40 trials, so 6 minutes. Putting on the cap comes on top.

**🔒 Milestone 8 — from trials to minutes.** How long does one trial take in your dataset, from arrow to arrow? How many people reach 70 % at all, and what do you tell the others? Your two decoders have different numbers of values to estimate: which curve should start higher, and which one could win in the end? At the end, one sentence for a user, with minutes in it.

**A reviewer would ask:** "Is the calibration time realistic for patients?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — A person has $d = 1$ with $p = 8$ features. (a) Calculate the accuracy for 8 and for 32 trials per class. (b) What's the ceiling? (c) How many minutes of calibration does this person need for 70 %? (d) What would you change? (Useful values: $\Phi(0.29) = 0.61$, $\Phi(0.41) = 0.66$, $\Phi(0.5) = 0.69$.)

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2, 8.3 and 🔥 7.3 (Part D).

---

## 9. Does it know when it doesn't know?

*prepares **Milestone 9***

### 9.1 Honest probabilities

A decoder doesn't only say "left", it says "left, 80 %". Is that true? Collect all trials with a prediction around 80 %. If about 80 % of them are right, the decoder is **calibrated** ([project 06, Section 7.2](../06_logistic-regression-customer-churn/CONCEPTS.md)). The calibration curve does this for several groups: predicted probability on the horizontal axis, real share on the vertical one, and honest decoders lie on the diagonal.

But remember the number of trials: with 20 trials in a group, the real share is only known to ±20 points. So use few groups, perhaps five, and don't interpret every bend.

### 9.2 The Brier score

One number for "how good are the probabilities": the mean squared distance between the probability $p$ and what happened, $y = 1$ or $0$:

$$\text{Brier} = \frac{1}{n} \sum (p_i - y_i)^2$$

| Said | Happened | Price |
|---|---|---|
| 0.9 | yes | 0.01 |
| 0.8 | yes | 0.04 |
| 0.6 | no | 0.36 |
| 0.3 | no | 0.09 |

The mean is 0.125. Whoever always says 0.5 pays 0.25 each time, and that's the value to beat.

Now compare two decoders that are both right in 70 % of the trials. The first one says 0.7 each time and pays 0.21 on average. The second one says 0.9 each time and pays 0.25, as much as somebody who knows nothing. Their decisions are the same, and so is their accuracy. The Brier score only punishes the false confidence.

💡 Who exaggerates? LDA often does if there are many features and few trials, because it overestimates the distance between the clouds. A forest is rather too careful, because an average of many trees rarely reaches 0 or 1. An SVM gives no probabilities at all, only a score. You can teach it: fit a small logistic regression with this score as its only column, using out-of-fold scores (**Platt scaling**).

### 9.3 Adding evidence

Probabilities can do something that plain answers can't: they can be added up. Here's an example from medicine. Before any test, a person is ill with 50 %. Three independent tests each say: "70 % ill." How sure are you now?

The odds tell you how many times more probable this result is for an ill person than for a healthy one: $0.7/0.3 = 2.33$. (That's true because each test starts from 50:50.) Independent results multiply, so three of them give $2.33^3 = 12.7$. With logarithms, multiplying becomes adding. That's why log-odds are so practical:

$$3 \cdot \ln \frac{0.7}{0.3} = 3 \cdot 0.85 = 2.54$$

Back to a probability: 93 %. Three weak hints have become one strong one.

But now suppose that each test exaggerates and says 90 % although 70 % would be right. Then the sum is $3 \cdot 2.20 = 6.59$, and you believe 99.9 %. The error doesn't average out. **It adds up.** The same happens if the three tests aren't independent and all repeat the same mistake.

**🔒 Milestone 9 — what a BCI needs this for.** Think of a wheelchair, or of a program for writing with your thoughts. What should it do with a trial at 55 %? What does a wrong action cost, compared with waiting for one more trial? And what happens in Section 9.3 if your decoder exaggerates? With these three answers, you can write the paragraph. Then your curves: how many trials are in each group? Is the better calibrated decoder also the one with the higher accuracy?

**A reviewer would ask:** "Are these probabilities from test data?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — Two decoders, five trials. The truth is 1, 1, 0, 0, 1. Decoder A says 0.9, 0.8, 0.9, 0.2, 0.9. Decoder B says 0.6, 0.6, 0.4, 0.4, 0.6. (a) Accuracy of both (limit 0.5)? (b) Brier score of both? (c) Which single trial decides the comparison? (d) Three independent trials of a good decoder say 0.8, 0.8 and 0.3. How probable is class 1 now? ($\ln 4 = 1.39$, $\ln \frac{3}{7} = -0.85$, and log-odds of 1.93 are 87 %.)

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Optional practice for later: 9.2, 9.3 and 🔥 9.4 (Part D).

---

## 10. A recommendation somebody can use

*prepares **Milestone 10***

### 10.1 A number needs company

Back to the plant app. Compare two sentences:

- *Weak:* "Our app reaches an accuracy of 94 %."
- *Strong:* "In gardens it had never seen (20 gardens, one left out at a time), the app recognised 78 % of the plants on average. The single gardens lay between 61 and 90 %. The second-best model was one point worse, which can't be told apart from chance."

The second number is lower, and it's worth much more. It says for whom it holds, how it was measured, how much it varies, and what the alternative was.

### 10.2 Think from the user backwards

Don't start with "which decoder was the best?" Start with "what will the user do?" Perhaps the use you have in mind lies *between* two of your regimes. "A new user who can give ten minutes" isn't "a new person without any data", and it isn't "a person with a whole session" either. Which of your results is too pessimistic for this user, and which one too optimistic? Then you have a range, and that's an honest answer.

### 10.3 Limits make you credible

A good memo says where it could be wrong: only healthy people, only one kind of task, some people below the chance limit. And it says what would change the recommendation. In a PhD interview, *"I would change my mind if …"* is a very strong sentence.

💡 Accuracy isn't everything. 90 % after ten seconds of imagination can be worse for the user than 80 % after two seconds. The **information transfer rate** combines both. It's a stretch goal in your brief.

**🔒 Milestone 10 — one page, recommendation first.** One sentence with the recommendation. Then the evidence, with the regime in the *same* sentence as each number. Then the uncertainty, the people it doesn't work for, and the limits. At the end, read it as a reviewer: which sentence would you attack first?

**✏️ Exercise 10.1** · *Milestone 10 · quick* — Find at least four problems: "With 10-fold cross-validation over all 1,000 trials of our ten students, the SVM reached 82 % (the best of 12 settings). So our BCI is ready for patients."

> ➡️ **Checkpoint: you now have everything for Milestone 10.** Do it, then Part C. Optional practice for later: 🔥 10.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What does "group" mean in cross-validation, and how do you find the right group for a promise? (§1)
2. Under which two conditions does a neighbour in the training data become a leak? (§2)
3. Why is choosing features with all trials so much worse than scaling with all trials? (§2)
4. Why is the chance limit higher for 20 trials than for 100? (§3)
5. Why does the permutation test have a "+1" above and below? (§3)
6. How can an electrode without any information about the task improve a decoder? (§4)
7. Why are 800 trials from eight people not 800 observations? (§5)
8. What exactly does the result of a nested cross-validation describe? (§6)
9. On a new day, one class is recognised in 95 % and the other in 51 % of the cases. What probably happened? (§7)
10. Why can a longer calibration be useless for some people? (§8)
11. Two decoders have the same accuracy. Why can one of them still be dangerous? (§9)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **What five ill people are worth.** A program looks for a disease in X-rays. The test contains 95 healthy people and 5 ill ones. In truth, the program recognises 70 % of both groups.

1. The standard error of a share is $\sqrt{p(1 - p)/n}$ (Section 2.1). Calculate it for the healthy and for the ill people.
2. The balanced accuracy is the mean of the two shares. So its variance is a quarter of the sum of both variances. How large is its standard error?
3. Show: $n_1$ healthy and $n_2$ ill people give the same precision as $4 n_1 n_2/(n_1 + n_2)$ people from two equal groups. How many are your 100 people worth?
4. You may examine 100 more people. Whom do you choose, and what is the whole test worth then?
5. In some BCIs, letters flash on a screen, and only every sixth flash contains the letter that the person wants. What are 600 flashes worth?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **What does the neighbour know?** A decoder has learned nothing about hands. For each test trial, it finds the trial right before it in the training data and copies its answer.

1. The arrows come in blocks of five: five times left, five times right, and so on. How often is the decoder right?
2. What do you get for blocks of 20, and for a completely random order?
3. Now the arrows alternate: left, right, left, right. What is the result? Is there no leak in this case?
4. In another lab, the 50 left trials come first, and then the 50 right ones. The signal drifts slowly during the session. Why can't any split save this recording?

**💻 Exercise 2.4** · *Milestone 2 · optional* — **3,100 examples from 100 trials.** A decoder needs many examples. So somebody cuts each trial of 4 seconds into windows of 1 second. Each window starts 0.1 seconds after the one before.

1. How many windows does a trial give? How much of its data does a window share with the next one?
2. Take 100 trials of pure noise with 8 channels, and give them random answers, 50 times left and 50 times right. Every window gets the answer of its trial. The features are the logarithms of the variance, one per channel. Predict: what will k-NN with $k = 3$ reach if you shuffle all windows for the cross-validation? And what if the windows of a trial stay together?
3. Simulate both. Then do the same with LDA.
4. Which two conditions from Section 2.2 are true here?
5. So is it forbidden to cut trials into windows? And how many observations do you have when you calculate the limit for a coin?

**✏️ Exercise 3.3** · *Milestone 3 · optional* — **How many trials does a proof need?** For many trials, the results of a coin form nearly a bell curve. Only 5 % of a bell curve lie more than 1.64 spreads above its middle.

1. Use the spread from Section 3.1. Show that the limit lies about $82/\sqrt{n}$ points above 50 %.
2. Compare this with the table in Section 3.1. Where does it fit, and where doesn't it? Why?
3. For one person, the decoder is really right in 60 % of all cases. For which number of trials does the limit lie exactly at 60 %?
4. The person does this number of trials. How probable is it, roughly, that the result is above the limit?
5. With 160 trials, this probability is 81 %. So what may you write about a person who stays below the limit after 60 trials, and what may you not write?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **The voltage knows nothing.** When a person imagines the right hand, the rhythm at C3 gets weaker. The voltage still swings around zero, only less widely. Take a single voltage value $x$: its mean is always 0. Its spread is 1 for "right" and 2 for "left".

1. What is $\delta$ here? Which weight does LDA give to $x$, and which accuracy do you expect?
2. A better rule asks how far $x$ is away from zero. The border lies where both bell curves have the same height. Calculate it. (In the middle, the wide curve is half as high as the narrow one.)
3. Now the decoder gets 20 such values and calculates the mean of their squares. That's the **power**. What is its mean for "right" and for "left"?
4. The power scatters with a spread of 0.32 for "right" and 1.26 for "left". Which belief of LDA is wrong here (Section 4.3)? LDA puts the border in the middle between the two means. Which class suffers?
5. Take the logarithm of the power. Why do both classes have the same spread now?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Seven small wins and one disaster.** Eight people tested two decoders. A − B in points: +0.5, +1, +1.5, +2, +2.5, +3, +3.5 and −22.

1. Calculate the mean and the median. Which decoder does each of them recommend?
2. Calculate $p$ with the signed ranks, for both directions. (In 25 of the 256 patterns, the ranks with a minus add up to 8 or less.)
3. Replace −22 by −4. What changes in the mean, in the median and in $p$?
4. So what doesn't the test tell you? Which question does the mean answer, and which one does the median answer?
5. With decoder A, person 8 falls from 75 to 53 %. What do you do before you recommend anything?

**✏️ Exercise 6.2** · *Milestone 6 · optional* · 🔁 — **Did the better one win?** Two settings are tested with the same 100 trials. In truth, the first one is right in 70 % of all cases and the second one in 72 %. In 20 % of the trials, only one of the two is right.

1. The difference between the two measured accuracies has a standard error of $\sqrt{0.2/100}$. How many points is that?
2. How probable is it that the better setting wins? ($\Phi(0.45) = 0.67$)
3. Which *true* accuracy does the winner have on average? How much better is that than choosing one of the two blindly?
4. On average, the winner *shows* 73.0 %. How much too good is it?
5. With 1,600 trials, the better one wins in 96 % of the cases, and the winner is only 0.1 points too good. Why do both problems disappear together?
6. Somebody says: "The winner is always too good, so searching for settings is useless." What do you answer?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Three people, three problems.** On day 1, the decoder recognises 84 % of each class for all three people. The scores have the means −1 (left) and +1 (right) and a spread of 1, and the border is at 0. This is day 2:

| | "Left" recognised | "Right" recognised |
|---|---|---|
| Person 1 | 50 % | 98 % |
| Person 2 | 66 % | 66 % |
| Person 3 | 16 % | 16 % |

1. What has happened to the two clouds of each person? Draw them.
2. For each person, you subtract the mean of all scores of day 2. There are equally many left and right trials. What does the table look like now?
3. The AUC doesn't depend on the border. For whom is it the same as on day 1? For whom does it fall below 0.5?
4. Does the signal of person 3 contain less information than on day 1?
5. Which two numbers should always stand next to each other when you report a new day? What does each combination tell you?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Slower, but right.** For one person, the classes have the distance $d = 1$. Even with endless calibration, the decoder stays at $\Phi(0.5) = 69$ %. So the BCI asks for the same hand $k$ times and takes the mean of the $k$ scores.

1. The mean of $k$ independent scores scatters less, by the factor $\sqrt{k}$. What happens to the distance, measured in spreads?
2. How many trials does one decision need to be right in 90 % of the cases? ($\Phi(1.28) = 0.90$)
3. One trial takes 9 seconds. How long does a decision take? Name one use for which that's good enough, and one for which it isn't.
4. Now the errors of the trials have the correlation 0.2, because the person is tired and the cap sits badly. From [project 08, Section 6.2](../08_decision-trees-random-forests-loan-default/CONCEPTS.md), you know the variance of such a mean: $0.2 + 0.8/k$. Which accuracy can this person never exceed, however long you wait? ($\Phi(1.12) = 0.87$)

**💻 Exercise 8.3** · *Milestone 8 · optional* — **The curve that touches 70 %.** The person from Exercise 8.1 has $d = 1$ and 8 independent features. So the best possible accuracy is 69 %. This person can never reach 70 %.

1. Simulate the person: 60 test trials, and ten training sizes from 4 to 40 trials per class, with one random selection for each size. The weights are the difference between the two class means, and the border lies in the middle. Draw the curve.
2. Do it for 500 such people. How many of the curves touch 70 % at least once? Predict first.
3. Now draw 20 selections for each size and take the mean. How many curves touch 70 % now? Why is it still not zero?
4. Which rule do you write into your plan *before* you look at a curve?

**✏️ Exercise 9.2** · *Milestone 9 · optional* — **Three parts of a Brier score.** In 50 trials, a decoder says: "right, 80 %." In 35 of them, it really was "right". In 50 other trials it says: "right, 40 %." In 10 of them, it was "right".

1. Calculate the Brier score for all 100 trials.
2. What would the decoder have paid with the honest number in each group? And what if it had always said the overall share of "right"?
3. In a group, the share $q$ of the trials is "right". Show: whoever says $p$ pays $(p - q)^2 + q(1 - q)$ on average.
4. So the score has three parts: the price of knowing nothing, the discount for dividing the trials into two groups, and the penalty for dishonest numbers. Find all three and check that they add up to your result.
5. Somebody prefers the mean *distance* between $p$ and what happened, because it's easier to explain. A trial is "right" with 70 %. Which $p$ is the cheapest one with this score? What would a decoder learn from that?

**✏️ Exercise 9.3** · *Milestone 9 · optional* — **Two answers ahead.** A decoder is right in 70 % of the trials, each time independently. It only says "left" or "right", without a probability. The BCI goes on asking until one side is two answers ahead.

1. Look at the first two trials. How probable is it that both are right, that both are wrong, and that they disagree?
2. If they disagree, everything starts again. So how probable is a right decision in the end?
3. How many trials does a decision need on average?
4. A majority of 3 fixed trials is right in 78 % of the cases, and a majority of 5 in 84 %. Why is the flexible rule better?
5. Now the BCI waits until one side is *three* answers ahead. Use Section 9.3: each answer multiplies the odds by 0.7/0.3 or divides them by it. How sure is the decision? Why doesn't it matter whether it took 3 or 15 trials?

## Extra hard

**🔥 Exercise 3.4** · *Milestones 2, 3 · extra hard* — **The decoder that is always wrong.** A very simple decoder ignores the signals. It always gives the answer that is more frequent in its training data. If both are equally frequent, it tosses a coin. There are 20 trials, 10 left and 10 right.

1. Each trial is tested once, and the other 19 are the training data (*leave-one-out*). Which accuracy does the decoder reach?
2. Now there are five random parts with 4 trials each. A test part contains $k$ left trials. How many of its 4 answers are right on average, for $k$ from 0 to 4?
3. The values of $k$ from 0 to 4 happen in 4, 25, 42, 25 and 4 % of the cases. Which accuracy do you expect?
4. Which kind of parts gives exactly 50 %?
5. A colleague uses leave-one-out and finds 38 % for one person. They write: "In this person, the brain does the opposite." Which other explanation is there, and how can you test it?

<details>
<summary>Hint</summary>

Take one left trial out of the 20. Which answer has the majority among the others?

</details>

**🔥 Exercise 5.3** · *Milestones 3, 5 · extra hard* — **Eight people, and none of them passes.** In lab 1, each of eight people has 100 trials, and each one is decoded correctly in 58 of them. The limit for 100 trials is 59.

1. So nobody passes. Now put all 800 trials together. What does a coin reach on average, how large is its spread, and how many spreads is lab 1 above it?
2. In lab 2, seven people have exactly 50 right answers and one person has 100. Do the same calculation.
3. In Section 5.2, it was wrong to count trials. But here you want to refute this sentence: "Nobody can control the BCI, so every trial of every person is a coin toss." Suppose that it's true. Are the 800 trials independent then?
4. Which conclusion is allowed in both labs: "The BCI works for people in general", or "At least one person isn't a coin"?
5. Which calculation speaks about people in general, and tells the two labs apart?

<details>
<summary>Hint</summary>

For question 3: a test always asks what would happen if the sentence were true. What does the sentence say about two trials of the same person?

</details>

**🔥 Exercise 5.4** · *Milestone 5 · extra hard* — **Forty hours in the lab.** You want to know how well a BCI works *for people in general*, and you have 40 hours. Every person costs 30 minutes for the cap and the explanations. After that, a trial takes 9 seconds. The true accuracies of different people scatter with a spread of 10 points. A single trial scatters with about 50 points, because it's either right or wrong.

1. A person does $n$ trials. Explain why the measured accuracy scatters around the mean of all people with the variance $100 + 2500/n$.
2. How many people $N$ can you invite if each of them does $n$ trials?
3. The mean of all measured accuracies has the variance $(100 + 2500/n)/N$. Which $n$ makes it as small as possible? Calculate $n$, $N$, the time per person and the standard error.
4. Compare your plan with 10 people who do 1,400 trials each.
5. What would be the best plan if the cap took no time at all? Explain in words why this strange plan is right.
6. Your supervisor asks something else: "For *which* people does it work?" Why is your plan bad for this question?

<details>
<summary>Hint</summary>

Measure all times in trials. How many trials fit into 30 minutes, and how many into 40 hours?

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* · 🔁 — **The winner of the competition.** 100 teams send a decoder to a competition. Each one is tested with 200 new trials. The true accuracies of the teams have the mean 75 % and a spread of only 2 points.

1. How large is the standard error of one result? With which spread do the 100 *results* scatter?
2. On average, the best of 100 values lies 2.5 spreads above the mean. Which accuracy does the winner show?
3. Which share of the variance of the results is real skill? Explain why only this share of the winner's lead over the mean is real. How good is the winner in truth, on average?
4. How many test trials do the organisers need if 80 % of the lead should be real?
5. For ten years, hundreds of papers have used the same public test trials, and each new paper has to beat the last one. What does that do to the "best result so far"?

<details>
<summary>Hint</summary>

For question 3: each result consists of skill and luck. If the winner takes part in a second competition, the skill comes along, but the luck doesn't. It's the same idea as shrinkage in project 07.

</details>

**🔥 Exercise 7.3** · *Milestones 7, 8 · extra hard* — **What are a thousand strangers worth?** For each person, the difference between the two classes is $\delta = c + u$. The common part $c$ is the same for all people, with $\lvert c \rvert^2 = 1$. The personal part $u$ points in a random direction, with $\lvert u \rvert^2 = 1.25$ on average. So $\lvert \delta \rvert^2$ is 2.25 on average. There are 10 independent features, all with the noise 1.

1. A decoder learns from a thousand strangers. What remains of the personal parts in the mean? Which accuracy does this decoder reach for a new person?
2. A second decoder learns only from the person's own trials. What is its ceiling?
3. From how many own trials per class does the second decoder beat the first one? Use the formula in Section 8.1 with $d^2 = 2.25$.
4. Now mix both. The own trials give an estimate $\hat\delta$ with the error variance $2/n$ in each feature. Start at $c$ and go a share $a$ of the way towards it: $w = c + a(\hat\delta - c)$. In each feature, the personal part has the variance 0.125. Which $a$ is sensible? Calculate it for $n = 7$.
5. Show that this mixture reaches the accuracy $\Phi(\frac{1}{2} \sqrt{1 + 1.25 a})$. Compare all three decoders for 7 and for 80 trials per class.
6. For which people does the decoder of the strangers do harm?

<details>
<summary>Hint</summary>

For question 4: the personal part is what you're looking for, and the error of the measurement is what disturbs you. A sensible share is "signal divided by signal plus noise", feature by feature.

</details>

**🔥 Exercise 9.4** · *Milestones 4, 9 · extra hard* — **How LDA fools itself.** There are 20 independent features with the noise 1. In truth, the classes have the squared distance $d^2 = 1$. The decoder estimates the two class means from 20 trials per class. So its weights are $w = \delta + \text{error}$, as in Section 8.1.

1. The decoder believes that $w$ is the truth. So it believes that the squared distance is $\lvert w \rvert^2$. Show that this is 3 on average.
2. Which accuracy does the decoder expect of itself, and which one does it reach? ($\Phi(0.87) = 0.81$, $\Phi(0.29) = 0.61$)
3. A score $z$ is bell-shaped in both classes, with the means $\pm M/2$ and the variance $V$. Show that the honest log-odds are $z \cdot M/V$.
4. The decoder uses $z$ itself as its log-odds. For which $M$ and $V$ would that be honest? Which $M$ and $V$ does it really have in new trials? By which factor does it exaggerate?
5. The decoder says "90 %". In how many percent of these trials is it right?
6. Which share of the log-odds can you believe in general? Write it with $d$, $p$ and $n$. Which method from Section 9.2 finds this share without any theory?

<details>
<summary>Hint</summary>

For question 3: divide the two bell curves by each other and take the logarithm. The squares of z cancel, and only a straight line remains.

</details>

**🔥 Exercise 10.2** · *Milestones 1–10 · extra hard* — **Check the report.** A lab has compared the decoders A and B with 12 people. Each person came on two days and did 120 trials per day. The report says:

- **A.** "For person 4, the decoder was right in 68 of 120 trials. That's 57 %, so more than 50 %. Person 4 can control the BCI."
- **B.** "With shuffled answers, our program reaches 56 % on average. With the real answers, it reaches 64 %. So the decoder is 8 points better than chance."
- **C.** "We compared the decoders on all 2,880 trials. With p = 0.001, decoder A is better for people in general."
- **D.** "All 12 people were better with decoder A, by 1 to 4 points. The signed-rank test gives p = 0.0005. So the difference probably isn't chance, but it's small."
- **E.** "For each person, we tried 20 time windows. The best one reached 71 % on average in the cross-validation. That's the accuracy of our system."
- **F.** "Within one day, we reach 75 %. So patients can use the system at home every day."
- **G.** "On day 2, 'left' is recognised in 45 % and 'right' in 93 % of the trials. So the signal for the left hand has disappeared overnight."
- **H.** "Electrode C4 has the largest weight. So the brain is most active there."
- **I.** "On average, our decoder says 50 % for 'right', and half of the trials were 'right'. So its probabilities are honest."

1. One statement is fine. Which one? What is wrong with the other eight?
2. How is the p in D calculated? What would it be if the person with the smallest difference had been better with B?
3. In G, both clouds are bell-shaped with the same spread. How far apart are they, and which accuracy would a better border reach? ($\Phi(-0.13) = 0.45$, $\Phi(1.48) = 0.93$, $\Phi(0.68) = 0.75$)

<details>
<summary>Hint</summary>

For question 3: calculate for each cloud how many spreads its centre is away from the border, and on which side.

</details>
