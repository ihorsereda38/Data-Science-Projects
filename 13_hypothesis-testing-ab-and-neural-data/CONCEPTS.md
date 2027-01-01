# 13 — Concepts: Real or chance? (A/B tests and statistics on neural data)

Companion to [the brief](13_hypothesis-testing-ab-and-neural-data.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

You already know what a p-value is, how a t-test works, and what Cohen's d measures. It's all in [project 02, Section 7](../02_descriptive-statistics-world-happiness/CONCEPTS.md), so read that again first if it has become hazy. Here it's about everything *around* the test: how many data you need, how you can fool yourself, and what to do if you have thousands of tests at once. For Part B, you need the waves from [B02, Sections 7 and 9](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md).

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
| 1 Plan | How many visitors do you need? | power, smallest useful effect | 1 |
| 2 Test | What do the numbers say, all together? | z-test, interval, effect size | 2 |
| 3 Peeking | What if you look every day? | optional stopping | 3 |
| 4 Many metrics | What if you test twenty things? | Bonferroni, false discovery rate | 4 |
| 5 Waves per person | What does the brain add for a rare event? | difference wave, fair measure | 5 |
| 6 Unit | Who counts: trials or people? | two sources of variance | 6 |
| 7 Sign flips | Can you test without a formula? | permutation by person | 7 |
| 8 All places, all times | How do you test 3,200 points at once? | maximum, clusters | 8 |
| 9 Limits | What may you say afterwards? | the edge of a cluster, double dipping | 9 |
| 10 Next study | More people or more trials? | power by simulation | 10 |
| 11 Paper | What belongs in the text? | methods, results | 11 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | 8.2 | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9** |
| 10 | §10 | 10.1 | – | **Milestone 10** |
| 11 | §11 | – | 11.1 | **Milestone 11**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Which world does a p-value assume? (Project 02, Section 7.1)
2. ✏️ 20 % of 400 visitors buy something. What's the standard error of this share? (Project 01 and project 09, Section 2)
3. ✏️ A single epoch has noise of 20 µV. How much is left in the average of 100 epochs?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| A/B tests in practice | Kohavi, Tang, Xu, *Trustworthy Online Controlled Experiments* | Ch. 2, 3 and 17 |
| Statistics for waves | Luck, *An Introduction to the Event-Related Potential Technique* | Ch. 9 and 10 |
| The cluster test, by its inventors | Maris & Oostenveld (2007) | Sections 2 and 3 |
| The same in code | MNE documentation | Tutorial "Background information on statistics" |

---

# Part B — Concepts

**The example.** Two invented places. In the **shop**, people buy concert tickets online. Of 100 visitors, 20 buy one. A new page is meant to change that. In the **lab**, 12 people listen to tones. Nine of ten tones are low, and every tenth one is high. Does the brain answer the rare tone differently from the frequent one?

The two questions look very different, but they're the same: *You see a difference. Is it real, or would chance have done the same?*

---

## 1. How many visitors do you need?

*prepares **Milestone 1***

### 1.1 Two worlds, one limit

**The question.** The shop would like to raise its 20 % to 25 %. How many visitors must see each page so that the test has a fair chance of noticing it?

You'll measure a difference between the two pages. It wobbles. So imagine two worlds. In the first one, the new page changes nothing, and the measured difference lies somewhere around zero. In the second one, the page really brings 5 points, and the measured difference lies around 5.

![Two bell curves. The left one belongs to the world without an effect, the right one to the world with an effect, 2.8 standard errors further right. To the right of the limit 1.96, there are 80 percent of the right curve and a small orange corner of the left one.](img/plan.svg)

You draw a limit: only beyond it do you say "there's something". Two mistakes are possible.

- **False alarm.** Nothing is there, but you land beyond the limit (orange). With the limit at 1.96 standard errors, this happens in 5 % of the cases, counting both sides. That's **α**.
- **Missed.** Something is there, but you land before the limit. The blue area is the share that you *do* find. It's called **power**. Usually, people plan for 80 %.

Now you can read from the picture how far apart the two worlds must be. From the left centre to the limit, it's 1.96 steps. From the limit to the right centre, it must be 0.84 steps, because 80 % of a bell curve lie to the right of "centre minus 0.84". Together, that's 2.8:

**The effect must be 2.8 times as large as its standard error.**

### 1.2 From this sentence to a number of visitors

A share $p$ among $n$ visitors has the variance $p(1-p)/n$. For a difference of two shares, the variances add up. So:

$$\frac{p_2 - p_1}{\sqrt{\frac{p_1 (1 - p_1) + p_2 (1 - p_2)}{n}}} = 2.8$$

Solve for $n$, the number of visitors *per page*:

$$n = 2.8^2 \cdot \frac{p_1 (1 - p_1) + p_2 (1 - p_2)}{(p_2 - p_1)^2}$$

($2.8^2$ is 7.85 if you calculate with more digits.) For the shop: $7.85 \cdot (0.16 + 0.1875) / 0.05^2 = 1091$ visitors per page.

Look at the denominator. The difference is *squared*. If you'd like to notice 2.5 points instead of 5, you need about four times as many visitors: 4,199. That's the most expensive sentence of this project: **half the effect costs four times the data.**

### 1.3 Which effect do you plan for?

You don't know the real effect. If you did, you wouldn't need a test. So don't ask "how large will it be?" but "how large must it be at least, so that it's worth the trouble?" This is the **minimum detectable effect** (MDE). It's a decision, and not a fact: how much does the new page cost, and how much does one point bring?

And why must it be written down *before* the data? Because afterwards, you'd find a good reason for almost every choice: another metric, another group of visitors, one more week. A plan that existed before is the only protection, above all against yourself.

**In BCI:** the formula is the same, only the letters change. Instead of visitors, you have people, and every one of them costs an hour of preparation. That's why studies with ten people are so common, and why small effects are so often missed in them.

**🔒 Milestone 1 — your plan.** Which single number decides about success, and why this one? How did you choose the smallest useful effect, in one sentence without statistics? How many days would the experiment take with a realistic number of visitors? Draw the curve, and mark the point that you've chosen. What will you do if the result is "not significant"? Decide it now.

**A reviewer would ask:** "Where can I see that this was decided before the data?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Another shop has a share of 10 %. (a) How many visitors per page does it need to notice a rise to 13 % (α 5 %, power 80 %)? (b) And for a rise to 11.5 %? Compare. (c) 200 visitors come per day, for both pages together. How long does (a) take? (d) The boss wants a result after 8 days. Which rise could be noticed then, roughly? (Put the same variance into the formula as in (a).) (e) For a power of 90 %, the 0.84 becomes 1.28. By which factor does $n$ grow?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Which of these belong in the plan, and which are only decided when the data are there? (a) the main metric, (b) the limit for p, (c) the end of the experiment, (d) which visitors are left out (robots, staff), (e) whether the effect is called "large".

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 (Part D).

---

## 2. What do the numbers say, all together?

*prepares **Milestone 2*** · 🔁 *Answer review question Q07 first, if it's still open.*

### 2.1 The z-test

**The question.** The experiment is over. On the old page, 220 of 1,100 visitors bought a ticket (20 %), on the new one 264 of 1,100 (24 %). Is that more than chance?

As always: difference divided by its typical wobble. There's one detail. The test asks what would happen *if both pages were equal*. Then there'd be only one share, and the best guess for it is the share of all visitors together: $484/2200 = 0.22$. So for the wobble, you use this common share:

$$z = \frac{p_2 - p_1}{\sqrt{p (1 - p) \left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$$

For the shop, $z = 0.04/0.0177 = 2.27$. In a world with two equal pages, chance would reach 2.27 or more (in one of the two directions) in 2.4 % of the cases. So $p = 0.024$.

**Why z and not t?** With shares, the spread follows from the share itself. You don't have to estimate it separately, so the correction for few data isn't needed.

### 2.2 The interval tells you more

Without the assumption "both equal", you take each share with its own variance. The 95 % interval is the difference plus/minus 1.96 standard errors: $4.0 \pm 3.5$ points, so **from 0.5 to 7.5 points**.

Now read this like the owner of the shop. "Significant" sounded like a clear victory. The interval says: the new page could bring 7.5 points, which would be fantastic. But it could also bring half a point, which wouldn't even pay for the designer. So you know that it's probably not harmful, and hardly more. That's why a p-value never goes alone.

What exactly does "95 %" mean? It's a promise of the *method*: if you did a hundred such experiments and calculated the interval each time, about 95 of them would contain the true value. For a single one, you don't know whether it's among the 95.

### 2.3 How large is it?

Three ways to say the same thing:

| Way | Shop | When? |
|---|---|---|
| difference in points | +4.0 points | always, everybody understands it |
| relative | +20 % | with the starting value, otherwise it exaggerates |
| Cohen's h | 0.10 | to compare different studies |

From 1 % to 2 % is "+100 %" and also "+1 point". Both are true. Whoever mentions only one of them wants something from you.

Cohen's h is the brother of d for shares: $h = 2 \arcsin\sqrt{p_2} - 2 \arcsin\sqrt{p_1}$. The strange arcsine has a reason: after this conversion, a share has the same wobble everywhere, $1/n$, no matter whether it's 3 % or 50 %. So the same h is equally hard to find everywhere. 0.2 counts as small.

### 2.4 The same test with another name

The **chi-squared test** looks at the table with four fields: bought or not, old or new. In each field, it compares the number with the one you'd expect if both pages were equal (22 % buyers everywhere). Then it adds up (observed − expected)² / expected. For the shop, that's 5.13. And $2.265^2 = 5.13$. It's the same test! (Some programs subtract a small correction first. Then the two numbers differ a little. Look for the word "Yates" or "correction".)

**🔒 Milestone 2 — three numbers and a sentence.** You know the truth here, because you've simulated it. Does your interval contain it? Would it also have been possible to miss the effect, and how probable was that? Then write your sentence on what the p-value is. Check it with this question: does your sentence contain the world in which it's true?

**A reviewer would ask:** "Is the lower end of the interval still worth it?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Old page: 90 of 600 buy (15 %). New page: 120 of 600 (20 %). (a) Calculate the common share, the standard error and $z$. (b) Is it significant at 5 %? What would chi-squared be? (c) Calculate the 95 % interval. (d) Write the result in one sentence for somebody without statistics. Don't use the word "significant".

**✏️ Exercise 2.2** · *Milestone 2 · quick* — A change pays off from +2 points on. Four experiments have these intervals (points): **W** 3 to 9, **X** 0.1 to 0.3, **Y** −4 to 12, **Z** −0.2 to 0.3. (a) Which ones are significant? (b) For which ones can you decide something? (c) Y and Z are both "not significant". What's the difference?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 2.4 (Part D).

---

## 3. What if you look every day?

*prepares **Milestone 3***

### 3.1 A race against a line

**The question.** The experiment should run for 30 days. But the boss opens the statistics every morning. On day 8, $p = 0.03$. "We have it! Stop!" What's wrong with that?

Follow $z$ over the days. At the beginning, there are few data, and it jumps wildly. In these seven experiments, the two pages are *equal*:

![Seven curves of z over 30 days, all without any effect. Two of them cross the dashed line of significance within the first two weeks and come back later. At the end, none is beyond the line.](img/peek.svg)

At the end of the 30 days, none of them is beyond the line. Everything's in order. But two crossed it on the way. Whoever looks daily and stops at the first "significant" catches exactly these moments. It's like a game of dice in which you may roll again until you like the number, and nobody hears about the other rolls.

### 3.2 How bad are two looks?

Two looks, one in the middle and one at the end. If they were independent, the chance of at least one false alarm would be $1 - 0.95^2 = 9.75$ %. But the second look contains the first half of the data again. So they're similar, and it's a little less: 8.3 %. That's still far more than 5 %, after only *one* additional look.

And with many more? You'll simulate that yourself. Just think about the direction first. Does the rate approach a limit, for example 20 %, or does it go on rising?

There's a second, quieter damage. Whoever stops at a favourable moment doesn't only get a wrong "yes". They also get a *too large effect*, because a favourable moment is one at which chance helped.

### 3.3 Honest ways of looking

- **Don't look,** or look only for technical errors (is the page broken?), not at the result.
- **Pay for every look.** If you plan two looks, don't use $p \lt 0.05$ each time but $p \lt 0.029$. With five looks, it's 0.016. Then the whole experiment has 5 % again. The number of looks must be fixed in advance.

**In BCI:** this happens in every lab, only with people instead of days. "After 10 people, we had $p = 0.08$, so we measured four more." That's a second look. If the four additional people had also been measured at $p = 0.01$, it would have been a plan. They weren't.

**🔒 Milestone 3 — predict, then simulate.** Write down two guesses: the false-alarm rate with 5 looks and with 30 looks. Then simulate. At which moment are most of the false alarms, early or late, and why? What does your curve do if you imagine it with endless looks? Name one situation in your own projects in which you did something similar without noticing.

**A reviewer would ask:** "How was the number of participants determined?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Why is the rate for two looks between 5 % and 9.75 %? When would it be exactly 5 %, and when 9.75 %? (b) A colleague looks only once, on the last day. If $p$ lies between 0.05 and 0.10 then, they add a week, otherwise not. Is their false-alarm rate still 5 %? (c) Two looks were planned, with 0.029 each. At the first look, $p = 0.04$. What do you do? (d) Three groups publish: "stopped after 31, 47 and 52 people, when the result was significant". What would you like to ask them?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. What if you test twenty things?

*prepares **Milestone 4***

### 4.1 One false alarm is enough

**The question.** The shop doesn't only look at the tickets. It also tests the time on the page, the number of clicks, returns, newsletter sign-ups and 16 other metrics. One of them has $p = 0.03$. Is that a discovery?

You know the calculation from [project 09, Section 3.3](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md): with 20 independent tests and no effect anywhere, at least one false alarm happens in 64 % of all cases. This probability of *at least one* false alarm in the whole family is called the **family-wise error rate** (FWER).

### 4.2 Bonferroni: nobody may slip through

Divide the limit by the number of tests. With 20 tests, each of them must have $p \lt 0.05/20 = 0.0025$.

**Why does that work?** The probability that one *or* the other happens is never larger than the sum of the two. So 20 tests with 0.0025 each have together at most $20 \cdot 0.0025 = 5$ %. This doesn't need any assumption. The tests may depend on each other as they like.

The price: real effects also have to jump over this high bar. With 20 tests, that's bearable. With 3,200, almost nothing will get over it (Section 8).

### 4.3 Benjamini–Hochberg: a few may, if most are right

Sometimes the question is a different one. "I'm looking for good candidates. If 1 of 20 is wrong, I can live with it." Then you control the *share of false ones among the discoveries*, the **false discovery rate** (FDR).

The recipe: sort the $m$ p-values from small to large. Compare the $k$-th one with

$$\frac{k}{m} \cdot 0.05$$

Find the largest $k$ whose p-value is below its limit. Then everything up to this $k$ counts as a discovery.

![Eight sorted p-values as dots. Only the first lies below the horizontal line of Bonferroni. The first four lie below the rising line of Benjamini and Hochberg.](img/bh.svg)

In the picture, there are 8 tests. Bonferroni's limit is 0.00625 for all, and one dot lies below it. The other line rises: 0.00625, 0.0125, 0.01875, 0.025. Four dots lie below it, and the fifth one (0.035, limit 0.031) doesn't.

**Why this line?** Suppose you draw the limit at some value $t$. How many false ones slip through? If nothing is there, a p-value lies below $t$ with the probability $t$. So among $m$ tests, there are at most about $m \cdot t$ false ones. You can count how many lie below $t$ altogether: $k$. So the share of false ones is at most about $m t / k$. This should be at most 5 %. Solve for $t$, and you get $t = 0.05 \cdot k / m$. That's the line! It rises because *many discoveries can carry a few false ones*.

### 4.4 Which one?

| | Bonferroni | Benjamini–Hochberg |
|---|---|---|
| promises | in 95 % of all studies, *no* false one | on average, at most 5 % false ones *among the discoveries* |
| fits if | every single "yes" has consequences | you're looking for candidates and will check them |

And the cheapest solution: **fewer tests**. One main metric, fixed in advance, needs no correction at all. The others are then called "exploratory", and everybody knows what to think of them.

**🔒 Milestone 4 — what does each one protect?** In your simulation, nothing is real. How often does each method make at least one false discovery? You'll notice something strange if you compare the two: explain it. Then make five of the twenty effects real and look again. In which column of your table do you now see the difference?

**A reviewer would ask:** "How many tests did you do that aren't in the table?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Ten metrics have these p-values: 0.0004, 0.004, 0.011, 0.019, 0.021, 0.032, 0.07, 0.24, 0.51, 0.90. (a) Which ones survive without a correction, and which with Bonferroni? (b) Do Benjamini–Hochberg with 5 %. (c) How many false ones do you have to expect among the discoveries in (b)? (d) Somebody deletes the last three metrics from the table, "because nothing was there anyway". What changes, and why is this cheating?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Which promise fits, FWER or FDR? (a) A medical device may only be sold if none of five side effects is more frequent. (b) You have 2,000 features and would like to choose 50 for a closer look. (c) A paper's headline will name the one brain area that was found.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. What does the brain add for a rare tone?

*prepares **Milestone 5***

### 5.1 Subtract what's the same

**The question.** In the lab, a person hears 360 low and 40 high tones. Each tone triggers waves. Which part of them has to do with the tone being *rare*?

Think of an epoch as a sum: an offset, plus the answer that every tone triggers, plus something extra if it's rare, plus noise. Now average the rare ones, average the frequent ones, and subtract:

- The offset is taken care of by the baseline.
- The ordinary answer to a tone is in both averages. It cancels.
- What remains is the extra, plus a rest of noise.

That's the **difference wave**. It isolates what you're asking about, in the same way as the control group does in the shop. But it only removes what's *really* the same. If the high tone is also louder, the difference wave contains the loudness as well. Good experiments swap the roles of the tones for half of the people.

### 5.2 Fair, although the numbers are so different

The average of 40 tones is much noisier than the average of 360. With 20 µV per epoch:

$$\frac{20}{\sqrt{40}} = 3.2 \quad \text{and} \quad \frac{20}{\sqrt{360}} = 1.1$$

In the difference, the variances add up: $\sqrt{3.2^2 + 1.1^2} = 3.3$ µV. Two conclusions.

**First: the rare tones decide how good it gets.** More frequent ones help hardly at all. But throwing them away "to make it fair" doesn't help either. It makes the noise larger.

**Second: don't use the highest peak.** The highest point of a noisy curve is always too high, and the noisier the curve, the more ([B02, Section 9.2](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)). So the rare tones would have a "larger peak" even if both tones triggered exactly the same. The **mean over a fixed window** doesn't have this problem. It's right on average, no matter how many tones there are.

### 5.3 One vote per person

For the **grand average**, you first calculate the difference wave of each person and then the mean over the people. So each person has one vote, no matter how many epochs were left.

Look at it with suspicion. If the wave comes after 320 ms in one person and after 420 ms in another one, the grand average shows a low, wide hill that *nobody* has. So always draw the single curves as well.

A word about the baseline: it's subtracted from everything. If something already happens in these 200 ms, such as the answer to the tone before, it ends up with the opposite sign in the whole epoch.

**In BCI:** a decoder always works with a *single* person. A beautiful grand average is no help if the wave of this person comes 100 ms later.

**🔒 Milestone 5 — look at people.** Before you draw: how large will the noise be in the average of your target and your non-target epochs? For how many of the people is the mean in your window positive? Where's the earliest and where's the latest peak? Does the grand average look like any of the single curves? And where in the figure can a reader see how reliable it is?

**A reviewer would ask:** "Does the grand average show the typical person, or nobody?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — One person, averages at one electrode in µV:

| Time (ms) | −100 | 0 | 200 | 300 | 400 | 500 |
|---|---|---|---|---|---|---|
| rare | 1 | 1 | 2 | 6 | 5 | 3 |
| frequent | −1 | −1 | 1 | 0 | −1 | −1 |

(a) Subtract the baseline (−100 and 0 ms) from each row, then calculate the difference wave. (b) What's the mean from 300 to 500 ms? (c) There were 36 rare and 324 frequent tones, and a single epoch has noise of 18 µV. How large is the noise in one point of the difference wave? (d) How large would it be if you only used 36 of the frequent ones? (e) Would you call this wave "real" from this one person alone?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. Who counts: trials or people?

*prepares **Milestone 6*** · 🔁 *Answer review question Q06 first, if it's still open.*

### 6.1 One number per person

**The question.** These are the 12 people of the lab. For each of them, the difference "rare minus frequent", averaged over the fixed window, in µV:

3.2 · 0.6 · 4.1 · 1.9 · −0.8 · 2.4 · 5.0 · 1.1 · 2.9 · −0.3 · 3.6 · 0.3

Do *people* answer rare tones with an extra wave?

Each person is now one number. The mean is 2.0, and the standard deviation is 1.84. If there were no extra wave, the true mean would be zero. So:

$$t = \frac{\bar x}{s / \sqrt{N}} = \frac{2.0}{1.84 / \sqrt{12}} = 3.8$$

For 12 people (11 degrees of freedom), that's $p = 0.003$. This is called a **one-sample t-test**. (It's the same as a paired test between "rare" and "frequent".)

The effect size is even simpler: mean divided by standard deviation.

$$d = \frac{\bar x}{s} = \frac{2.0}{1.84} = 1.1$$

And the interval: $2.0 \pm 2.20 \cdot 0.53$, so from 0.8 to 3.2 µV. (2.20 is the factor for 11 degrees of freedom.) So $t = d \cdot \sqrt{N}$. Once more, the test mixes two things, the size of the effect and the number of people.

### 6.2 Two kinds of wobble

Why do the 12 numbers differ from each other? There are two reasons.

1. **People are different.** Even with endlessly many tones, one person would have 4 µV and another one 1 µV. Call this spread $\sigma_b$ (between people).
2. **Every measurement is noisy.** With $n$ tones and the noise $\sigma_w$ per tone (within a person), the mean of a person still wobbles by $\sigma_w / \sqrt n$.

Together, the variance of one person's number is

$$\sigma_b^2 + \frac{\sigma_w^2}{n}$$

For the mean over $N$ people, it's divided by $N$. Now look at the two knobs. If you record more tones, only the *second* part shrinks. The first one stays. Only more *people* help against it.

And here's the trap. If you put all tones of all people into one big t-test, it believes that there's only *one* kind of wobble. It doesn't know that 40 tones belong to the same head. In [project 09, Section 5.2](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), you saw that this gives far too many false alarms.

### 6.3 Every test has its own question

The pooled test isn't calculated wrongly. It answers something else: "Would *these same 12 heads* show the wave again if I played them more tones?" That's a question about 12 people. Your question is about *people*, also about the one who'll use your speller next year. The random draw that counts is the draw of the people.

So the rule is: **$n$ is the number of things that were drawn at random from the group you'd like to talk about.**

**🔒 Milestone 6 — two p-values, one answer.** Predict first: which p-value will be smaller, and by roughly how many powers of ten? After you've calculated both, estimate $\sigma_b$ and $\sigma_w$ from your data. Which of the two dominates with your number of trials? Then write your explanation for somebody who says: "But more data are always better!" Finally, compare it with your project 02: what were the trials there, and what were the people?

**A reviewer would ask:** "Is n in this test the number of participants?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Five people have the differences 2.0, 3.5, 1.0, 4.0 and 2.0 µV. (a) Calculate the mean, the standard deviation (with $N - 1$), $t$ and $d$. (b) The factor for 4 degrees of freedom is 2.78. What's the 95 % interval? (c) Another lab finds the same $d$ with 20 people. How large is its $t$? (d) $\sigma_b = 1$ µV and $\sigma_w = 10$ µV. How large is the spread of one person's number with 25, 100 and 400 tones? What does this mean for a lab that would like to record 2,000 tones per person?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — What's $n$? (a) "This patient's brain answers the rare tone." (400 tones, one person) (b) "People answer the rare tone." (400 tones each, 12 people) (c) "Cap B has less noise than cap A." (20 people, each with both caps, but only one cap of each type) (d) "Decoder B is better than decoder A for new users." (54 people, 200 trials each)

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 6.4 (Part D).

---

## 7. Can you test without a formula?

*prepares **Milestone 7***

### 7.1 Swap the names of the tones

**The question.** The t-test assumes that the mean of the 12 numbers wobbles like a bell curve. With only 12 people, who knows? Is there a way without this assumption?

Suppose the brain didn't care whether a tone is rare. Then "rare" and "frequent" would only be two names. For person 1, you could swap them. Their difference would then be −3.2 instead of +3.2, and this result would have been just as probable. The same holds for every person, independently of the others.

So in this world, each person tosses a coin for their sign. With 12 people, there are $2^{12} = 4096$ patterns of plus and minus, all equally probable. Calculate the mean for each pattern. That's what chance can do *with exactly these numbers*. Now see where the real mean lies.

Here, 22 of the 4,096 patterns have a mean that's at least as far from zero as 2.0. So

$$p = \frac{22}{4096} = 0.005$$

The t-test said 0.003. So the two agree quite well.

With 30 people, there are a billion patterns. Then you draw some thousands at random and count with the "+1" from [project 09, Section 3.2](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md).

### 7.2 Whoever flips, flips the whole person

What exactly is flipped? Not single trials and not single time points. It's the *person* who is the coin. If you have a whole curve per person, all its points get the same sign. This keeps everything together that belongs together: neighbouring time points, neighbouring electrodes. In the next section, this small detail is the key to everything.

### 7.3 What it assumes, and what it can't do

- It doesn't need a bell curve. But it needs **symmetry**: without an effect, +3 and −3 must be equally probable. For a difference of two conditions, this is true if the names really don't matter.
- It has a **smallest possible p**. With $N$ people, even the clearest result (all positive) is reached by 2 of the $2^N$ patterns.
- It can test **any number you like**: the mean, the median, the largest value of a curve. You don't need a new formula for each one. You only need the computer's patience.

**🔒 Milestone 7 — both tests, one dataset.** What's the smallest p-value that your number of people allows? How many of your patterns do you draw, and by how much does $p$ change if you draw again? Put the t-distribution over your histogram: where do they differ? Then invent ten numbers for which the two tests disagree strongly. What did you have to do? That's where your answer to "which one would you trust, and when?" begins.

**A reviewer would ask:** "What was permuted, and why is that allowed?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Seven people: 2, 3, −1, 4, 1.5, 2.5 and −0.5 µV. (a) What's the sum? What's the largest sum that any pattern of signs can reach? (b) If you flip a value $v$ from plus to minus, by how much does the sum fall? So which sets of values may be negative so that the sum is at least as large as the real one? Count them. (c) Calculate $p$ for one direction and for both. (d) What's the smallest two-sided $p$ for 7, for 6 and for 5 people? What does this mean for a study with five people?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. How do you test 3,200 points at once?

*prepares **Milestone 8***

### 8.1 Blobs from nothing

**The question.** You don't only have one electrode and one window. You have 16 electrodes with 200 time points each. Why not test everywhere? Where's the effect?

That's $16 \cdot 200 = 3200$ tests. Without any effect, 5 % of them are "significant": 160 points. But they don't lie scattered like raindrops. Neighbouring time points are similar, and neighbouring electrodes are, too. So if one point is above the limit by chance, its neighbours usually are as well. **Chance produces blobs.** And blobs look like discoveries!

I simulated this: 12 people, nothing but smooth noise. On average, there were 156 significant points per experiment. But it varied enormously. In one of twenty experiments, there were fewer than 36, and in another one of twenty more than 324. So even "300 significant points instead of 160" proves nothing.

### 8.2 The two corrections you know

**Bonferroni:** $0.05/3200 = 0.000016$. With 12 people, $t$ must be larger than 7.3 for that, which means a $d$ of 2.1. Hardly any effect in the brain is that clear. Bonferroni pretends that there are 3,200 separate chances for a false alarm. In truth, there are far fewer, because neighbours say almost the same.

**FDR** is much more generous. But its promise is about the *share* of false points. If 1,000 points are discovered, up to 50 may be false, and nobody knows which. The small blob far away from the others may be one of them.

### 8.3 Let the blob speak

Real effects are large and connected. So don't ask "is this point extreme?" but "**is a blob of this size unusual?**" That's the **cluster test**:

1. Calculate $t$ at every point, over the people.
2. Draw a limit, for example $\lvert t \rvert \gt 2.2$. It only serves to form blobs.
3. Connect neighbouring points beyond the limit: neighbours in time, and neighbouring electrodes. Positive and negative ones separately. Each connected group is a cluster.
4. Add up the $t$ values of each cluster. This is its **mass**. It's large if the cluster is wide or if it's high.
5. Now flip whole people (Section 7.2), and do steps 1 to 4 again. Write down only the mass of the **largest** cluster. Repeat this a few thousand times.
6. Compare your real clusters with this list. $p$ is the share of flips whose largest cluster was at least as heavy.

![Left: a curve of t over time with a large orange cluster between 230 and 450 milliseconds and a tiny gray one after 700. Right: the largest mass by chance. The gray cluster lies in the middle of the histogram, the orange one far outside.](img/cluster.svg)

In the picture, the orange cluster has a mass of 157. Chance nearly never gets that far ($p = 0.0015$). The small gray one has 17. Chance does this all the time ($p = 0.45$).

### 8.4 Why only the largest one?

This is the elegant part. Suppose that in 95 % of the worlds without an effect, the largest accidental blob is lighter than 67. Then in 95 % of these worlds, *all* blobs are lighter than 67, because the others are even smaller! So if you use 67 as the limit, you have a false alarm *anywhere on the whole map* in only 5 % of the cases. 3,200 tests have become a single one. And no formula had to know how similar the neighbours are. The flipping of whole people brought this along by itself.

The limit in step 2 is your choice. It doesn't change the 5 %. But it decides what you find: with a low limit, wide and weak effects, and with a high one, short and strong ones. So fix it in advance.

**In BCI:** a decoder can use effects that no cluster test finds, because it combines many points. And vice versa: a significant cluster doesn't mean that a single trial can be decoded.

**🔒 Milestone 8 — four masks, side by side.** Before you look: how many points do you expect by chance, and how much does this number vary if you flip whole people? Draw the four masks with the same axes. Which points does FDR have that the cluster test doesn't have, and vice versa? What did you define as neighbours, and what happens if you forget the electrodes and only use time? For each of the four: write down what its "5 %" refers to.

**A reviewer would ask:** "Were the cluster threshold and the neighbours fixed in advance?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — $t$ values of three electrodes in a row (Fz and Cz are neighbours, Cz and Pz are neighbours, Fz and Pz aren't):

| | 200 ms | 250 | 300 | 350 | 400 | 450 |
|---|---|---|---|---|---|---|
| Fz | 0.3 | 2.4 | 0.9 | 1.0 | 0.2 | 2.3 |
| Cz | 0.8 | 2.5 | 2.9 | 1.7 | 0.4 | 0.1 |
| Pz | −0.2 | 1.1 | 3.3 | 3.8 | 2.6 | 0.9 |

(a) The limit is 2.2. Which clusters are there, and what are their masses? (Points are neighbours if they have the same electrode and follow each other in time, or if they have the same time and neighbouring electrodes.) (b) In 999 random flips, the largest mass was at least 17.5 in 11 cases and at least 2.3 in 640 cases. Calculate both p-values. (c) What happens to the clusters if the limit is 2.7? (d) Somebody flips single time points instead of whole people. What do the accidental blobs look like then, and in which direction is $p$ wrong?

**✏️ Exercise 8.2** · *Milestone 8 · quick* — 32 electrodes, 250 time points, nothing is there. (a) How many points are "significant" on average? (b) Which limit does Bonferroni use? (c) A poster shows a map with "over 500 significant points (uncorrected)". What do you think?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.3 and 🔥 8.4 (Part D).

---

## 9. What may you say afterwards?

*prepares **Milestone 9***

### 9.1 What exactly was tested?

**The question.** The orange cluster runs from 230 to 450 ms. May you write: "The effect starts at 230 ms"?

Go back to what was flipped. The world of the test was: *the names "rare" and "frequent" don't matter at all, at no electrode and at no time.* If $p$ is small, this world doesn't fit. That's one sentence about the whole map. No test was done for "nothing was there before 230 ms".

And where does the 230 come from? It's the place where the curve happened to cross your limit. I simulated an effect that truly begins at 200 ms and slowly rises. Then I looked where the cluster began:

| People | Typical start of the cluster | Eight of ten studies lie between |
|---|---|---|
| 12 | 300 ms | 250 and 370 |
| 24 | 270 ms | 240 and 310 |
| 48 | 255 ms | 235 and 280 |
| 96 | 250 ms | 225 and 260 |

The brain was the same in all four rows. What does the start of a cluster depend on, then?

### 9.2 Double dipping

Here's another experiment with *pure noise*: 12 people, no effect at all. I looked at the grand average, found the 100-ms window in which it was largest, and did a clean t-test in exactly this window. Result: "significant" in 27 % of the experiments instead of 5 %.

Every single step was correct. But the window was chosen *because* chance was largest there. Then the same chance was presented to the test as evidence. This is called **double dipping** or circular analysis: the data are used twice, first for the question and then for the answer. You know the idea as "the winner is too good" ([project 09, Section 6](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)).

It also happens with real effects. Then the effect exists, but its size is exaggerated.

### 9.3 Ways out

- **Fix the window in advance,** from earlier papers.
- **Split:** half of the people choose the window, the other half tests it. It's honest, but it costs half of your people.
- **Test everywhere, with a correction** (Section 8). Then you don't have to choose anything.

What isn't a way out: first a cluster test, and then a $d$ that's calculated inside the cluster that was found. The $p$ was honest. This $d$ isn't.

**🔒 Milestone 9 — two paragraphs.** *First:* what does a significant cluster establish, and what doesn't it? Use the table above, and explain what the start of a cluster depends on. Which sentence about time and place would you still dare to write? *Second:* for your own window from the peak: how much larger is $d$ than with the window from the literature? Which part of it is real, and which is chosen? Could you tell them apart with the same data?

**A reviewer would ask:** "Was this window chosen independently of the data that were tested?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — Which of these analyses are circular? Explain each in one sentence. (a) The electrode with the largest difference in the grand average is used for a t-test on the same people. (b) The window 300–500 ms was taken from a paper of 2015. (c) Six people choose the window, and the other six test it. (d) A cluster test over the whole map gives $p = 0.01$. Then the mean amplitude inside the cluster is used for the effect size, and the paper says "d = 1.9". (e) For a decoder, the 20 best features are chosen with all trials, and then cross-validation is done with these 20.

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Optional practice for later: 9.2 and 9.3 (Part D).

---

## 10. More people or more trials?

*prepares **Milestone 10***

### 10.1 Power by trying it out

**The question.** You plan the next study. How many people do you need for 80 % power?

There's a formula for a simple t-test. But you can also simply *play* the study, and this way works for every test, however complicated:

1. Invent a world: a mean effect, a spread between people, and noise per trial.
2. Draw $N$ people from this world, and "measure" them.
3. Do exactly the test that you've planned. Significant?
4. Repeat this some thousand times. The share of "yes" is the power.
5. Change $N$ until it's 80 %.

As a check, you have the sentence from Section 1: the effect must be 2.8 standard errors large. For one number per person, the standard error is $s/\sqrt N$, so

$$N \approx \frac{7.85}{d^2}$$

plus about two people, because with few people, the limit is higher than 1.96. For $d = 0.5$: $31 + 2 = 33$ (exactly: 34).

### 10.2 The two knobs

From Section 6.2, you know the spread of one person's number: $\sqrt{\sigma_b^2 + \sigma_w^2/n}$. Put this into $d$. An example: the true wave is 2 µV, people differ by 2 µV, and a single tone has 20 µV of noise.

| Rare tones per person | Spread (µV) | $d$ | People needed |
|---|---|---|---|
| 10 | 6.6 | 0.30 | 89 |
| 40 | 3.7 | 0.53 | 30 |
| 160 | 2.5 | 0.78 | 15 |
| 1,000 | 2.1 | 0.95 | 11 |
| endless | 2.0 | 1.00 | 10 |

At the beginning, more tones help enormously. From some point on, hardly at all, because then the people themselves are the largest wobble. Below 10 people, you won't get there with any number of tones.

And you can see something else: $d$ isn't a law of nature. It depends on how many tones you play. So if you compare your $d$ with the one from a paper, also compare the number of trials.

### 10.3 The number you put in

Where does the effect for step 1 come from? The obvious idea is to take the $d$ that you've just measured. Be careful: it's uncertain. For the 12 people from Section 6, $d$ was 1.1. But the 95 % interval for it runs from 0.35 to 1.8. With 1.8, five people would be enough, and with 0.35, you'd need 66!

On top of that, people usually only calculate this if the first study was *significant*. And among small studies, mainly the lucky ones become significant. So their $d$ is too large on average. A cautious planner takes a value from the lower part of the interval, or the smallest effect that would still be interesting.

**🔒 Milestone 10 — plan the next study.** Write down your world: three numbers and where each of them comes from. Does your simulation agree with the rule of thumb? How many people do you need with your observed $d$, and how many with the lower end of its interval? Which sentence do you write to a boss who can pay for only ten people? Then draw the spread against the number of trials. From which number on is it no longer worth it?

**A reviewer would ask:** "Is this effect size from a study that was only published because it was significant?"

**✏️ Exercise 10.1** · *Milestone 10 · core* — The true wave is 3 µV, people differ by 3 µV, and a single trial has 18 µV of noise. (a) Calculate the spread of one person's number for 9, 36 and 324 trials. (b) Calculate $d$ for each, and the number of people (rule of thumb plus 2). (c) What's the smallest number of people that you can reach with trials alone? (d) A lab can measure either 18 people with 36 trials or 11 people with 324 trials. Compare the total number of trials. What else decides?

> ➡️ **Checkpoint: you now have everything for Milestone 10.** Optional practice for later: 10.2 and 🔥 10.3 (Part D).

---

## 11. What belongs in the text?

*prepares **Milestone 11***

### 11.1 Methods: somebody else can repeat it

**The question.** Imagine a person in another country who has your data, but not your notebook. Could they get the same numbers from your paragraph?

So write down every decision that could have been different: how many people, which filter, which reference, the epoch and the baseline, the rule for throwing out epochs and how many were lost, the window and *why this one*, the test, its two sides, the correction, the number of flips, the limit for the clusters, the neighbours.

### 11.2 Results: first the finding, then the numbers

A good sentence says what was found, in which direction and how large it is. The statistics stand in brackets behind it. An example from the shop:

> "With the new page, 24.0 % of the visitors bought a ticket, compared with 20.0 % with the old one (difference 4.0 points, 95 % CI 0.5 to 7.5, z = 2.27, p = .024, 1,100 visitors per page)."

Compare it with "*The new page was significantly better (p < .05).*" What's missing? The direction is there. But how much better, how certain, and with how many visitors?

Three habits:

- **Give the exact p** ($p = .024$, not $p \lt .05$). The only exception is $p \lt .001$.
- **Don't explain in the results.** "People *were surprised* by the tone" belongs in the discussion. In the results, there's only a wave.
- **Report what didn't work, too:** excluded people, tests without a result, and everything that you changed after looking.

### 11.3 The figure

A reader often looks at the figure first. They should see the size of the effect *and* its uncertainty: the mean curve with a band, the single people thin in the background or as dots next to it, a zero line, units, and a bar that shows where the test was significant. And the caption says what the band means. A standard deviation shows how different people are, and a confidence interval shows how well you know the mean.

**🔒 Milestone 11 — hand it to somebody.** Write both paragraphs, then go through them word by word. Is there a "proved", "no effect" or "the brain recognises"? Does every number have a unit and every test a size? Could somebody repeat the analysis? Then the hardest question: which of your decisions did you make *after* seeing the data, and does it say so in the text?

**A reviewer would ask:** "How many participants were excluded, and why?"

**✏️ Exercise 11.1** · *Milestone 11 · quick* — Find at least five problems in this paragraph: *"We measured 14 people. A t-test on all 5,600 trials proved that the brain recognises rare tones (p < .05). The effect started at exactly 268 ms. There was no effect at the electrode Oz. We used the window from 280 to 380 ms, because the difference was largest there."*

> ➡️ **Checkpoint: you now have everything for Milestone 11.** Do it, then Part C. Optional practice for later: 🔥 11.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Where does the 2.8 in the planning formula come from? (§1)
2. Why does half the effect cost four times the data? (§1)
3. Why is a p-value without an interval only half the result? (§2)
4. Why does looking daily produce false alarms, although each single test is correct? (§3)
5. What does Bonferroni promise, and what does Benjamini–Hochberg promise? (§4)
6. Why is the mean over a window fairer than the peak? (§5)
7. Which two kinds of wobble are in the number of one person, and what helps against each? (§6)
8. Why may you flip the sign of a person if there's no effect? (§7)
9. Why do significant points come in blobs, even in pure noise? (§8)
10. Why does the cluster test only remember the *largest* accidental cluster? (§8)
11. What makes an analysis circular? (§9)
12. Why does your measured $d$ make a poor basis for planning? (§10)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **Only for a few.** The boss is careful: only 10 % of the visitors should see the new page, and 90 % the old one.

1. The variance of the difference is proportional to $1/n_1 + 1/n_2$. Calculate it for 50/50 and for 10/90 with the same total number of visitors.
2. By which factor do you need more visitors?
3. What would happen if you gave 90 % of the visitors to the *old* page and the other 10 % were 1,100 people, as planned? Is the test then better or worse than with 1,100 and 1,100?
4. In which situation is 10/90 still the right choice?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **One test, two names.** Two groups with $n$ visitors each, $a$ and $b$ buyers.

1. Write down the four observed and the four expected numbers of the table if both groups are equal.
2. Show that in every field, the difference "observed minus expected" has the same size. Which one?
3. Add up the four fractions and compare the result with $z^2$.
4. The chi-squared test can't tell you which page is better. Where did this information get lost?

**💻 Exercise 2.4** · *Milestone 2 · optional* — **Where do p-values live?** Simulate 10,000 experiments with 1,100 visitors per page, first with 20 % on both pages, then with 20 % and 25 %.

1. Predict the histogram of the p-values for the first case, then draw it. Why does it look like this?
2. Predict the share below 0.05 for the second case. (You planned it in Section 1!)
3. Count in both cases how many p-values lie between 0.04 and 0.05. How much more often does this happen with a real effect?
4. What does this tell you about a single result of $p = 0.045$?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **Stopped early, seen large.** The new page really brings 2.5 points (20 → 22.5 %). The test should run for 14 days with 78 visitors per page and day.

1. Simulate 5,000 experiments in which somebody looks daily and stops at $p \lt 0.05$. How many end with "significant", and how many would it be with one look at the end?
2. What's the mean *measured* effect of the stopped experiments? Compare it with 2.5.
3. Look only at those that stopped in the first three days. What do you notice?
4. A company is proud of its 20 successful experiments with "+8 points on average". After a year, the sales have hardly risen. Explain it.

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **When there's nothing to find.** In a family of tests, no effect is real.

1. Suppose the recipe of Benjamini–Hochberg makes at least one discovery. What share of the discoveries is false?
2. And if it makes none? (Count the share as 0 then.)
3. So what's the *average* share, compared with the probability of at least one discovery? What follows for FWER and FDR in this world?
4. Now half of the effects are real and very clear. Which of the two rates is larger then, and why?

**💻 Exercise 4.4** · *Milestone 4 · optional* — **Three nets.** Simulate 100 tests: 20 real effects (with $z$ around 3) and 80 without an effect.

1. Predict how many real and how many false ones you find with $p \lt 0.05$.
2. Do the same for Bonferroni and for Benjamini–Hochberg, and count over 2,000 repeats.
3. Calculate for each method the average share of false discoveries and the probability of at least one.
4. Bonferroni missed about 14 of the 20 real effects. Somebody writes: "There are only 6 effects." What's wrong?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **The wave that nobody has.** Four people each have a triangular wave, 8 µV high and 200 ms wide. The peaks lie at 300, 350, 400 and 450 ms.

1. Calculate the grand average at 300, 350, 375, 400 and 450 ms.
2. How high and how wide is it, compared with a single wave?
3. Another group of people has the same peak for all at 375 ms, but it's only 4 µV high. Can you tell the two groups apart in the grand average? And what do you see in the single curves?
4. Which measure for one person would be less sensitive to this: the value at 375 ms, or the mean from 200 to 550 ms?

**💻 Exercise 6.3** · *Milestone 6 · optional* — **More data, more wrong.** Simulate 12 people. On average, the effect is exactly zero, but people differ by 2 µV. Each trial has 20 µV of noise.

1. Predict the false-alarm rate of the pooled test for 40, 400 and 1,000 trials per person. Does it rise or fall?
2. Simulate it, together with the test on 12 numbers.
3. In Section 6.2, you have the true variance of the mean. The pooled test believes it's only $\sigma_w^2 / (N n)$. By which factor is its $t$ too large? Check it against your simulation.
4. A lab records five times as many trials "to be on the safe side". What happens if it uses the pooled test?

**✏️ Exercise 6.4** · *Milestone 6 · optional* — **Ten times the trials, ten times the vote?** Person A has 400 trials, and person B has 40. $\sigma_b = 2$ µV and $\sigma_w = 20$ µV.

1. How large is the variance of the number of A, and how large is that of B?
2. The best weights are proportional to 1 divided by the variance. What's the ratio of the weights of A and B?
3. What would the ratio be if all people were equal ($\sigma_b = 0$)? And if the noise were zero?
4. So how wrong is the simple mean, in which both have one vote? When would you keep it anyway?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The helper who does harm.** Nine people have differences around 1 µV (between 0.7 and 1.3). Their $t$ is 16. Now a tenth person joins with 20 µV, the strongest answer that the lab has ever seen.

1. Calculate the new mean and roughly the new standard deviation. What's $t$ now?
2. The new person speaks *for* the effect. Why does the result get worse?
3. How many of the 1,024 sign patterns reach the real sum? Calculate $p$.
4. What would you do with this person before you talk about tests?

**💻 Exercise 8.3** · *Milestone 8 · optional* — **Blobs from nothing.** Simulate 12 people with 16 electrodes and 200 time points, pure noise. Smooth it along time, and a little along the electrodes.

1. Count the "significant" points in 500 experiments. What's the mean, and how wide is the distribution?
2. Do the same without smoothing. What changes, and what doesn't?
3. Draw the map of the experiment with the most points. Would you have believed it?
4. In which of the two cases is Bonferroni too strict, and why?

**💻 Exercise 9.2** · *Milestone 9 · optional* — **Where does it begin?** Build a world in which the effect truly begins at 200 ms, rises slowly and peaks at 380 ms. Each person's curve is this effect plus smooth noise.

1. Simulate 12, 24, 48 and 96 people, and write down where the largest cluster begins. Compare with the table in Section 9.1.
2. Could the cluster also begin *before* 200 ms? When does this happen?
3. Now change the limit from 2.2 to 3.1 with 24 people. What happens to the start?
4. Two labs disagree: "It starts at 250 ms" and "no, at 300 ms". Both used the same experiment. Suggest an explanation that has nothing to do with brains.

**✏️ Exercise 9.3** · *Milestone 9 · optional* — **Half for the question.** You have 20 people. Ten choose the window, and the other ten test it. The true $d$ in a well-chosen window is 0.8.

1. Roughly how large must $d$ be for 80 % power with ten people, and how large with 20? (Use the rule of thumb backwards, and don't forget the two extra people.)
2. So what does the splitting cost you?
3. After the test, somebody suggests: "Now swap the two halves and take the mean of both p-values." Is the idea circular? What's the difficulty?
4. Compare the splitting with the other two ways out of Section 9.3. When would you prefer it?

**💻 Exercise 10.2** · *Milestone 10 · optional* — **The lucky ones get printed.** The true effect is $d = 0.5$. Many labs measure 12 people each.

1. How many of the labs get a significant result? Predict it with the rule of thumb, then simulate.
2. What's the mean $d$ of the significant studies only? And what's the smallest $d$ that can be significant at all with 12 people?
3. You read one of these studies and plan your own with its $d$. How many people do you take, and what's your real power then?
4. How could you notice from ten published studies that something's wrong? (Plot $d$ against the number of people.)

## Extra hard

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **The line is always crossed.** Both pages are equal. Somebody looks at the data again and again, without an end. Show that they'll be "significant" at some point with a probability of 100 %.

1. Choose the looks cleverly: each time, there are 100 times as many data as at the look before. Show that $z_\text{new} = 0.1 \cdot z_\text{old} + 0.995 \cdot u$, where $u$ comes only from the new data.
2. Suppose the old $z$ was *not* significant. How large must $u$ be so that the new one is, no matter where the old one was? How probable is this?
3. Why are these chances independent of each other? So how probable is it that nothing happens in $k$ looks?
4. Conclude. Why does it only get *worse* if you look more often than at these moments?
5. With 100 times as many data each time, this takes practically forever. Is the danger then only theoretical? Use your simulation.
6. Which limit would have to rise with the number of looks so that the total rate stays below 5 %, and what does it cost?

<details>
<summary>Hint</summary>

Split the sum of all data into an old part and a new part. The old part is only one per cent of the data, so it can hardly influence the new z.

</details>

**🔥 Exercise 4.5** · *Milestones 4, 8 · extra hard* — **Carried by the strong.** A lab is interested in 20 tests at the front of the head. The five smallest p-values are 0.004, 0.02, 0.03, 0.04 and 0.09.

1. Do Benjamini–Hochberg with these 20. What's found?
2. Now the lab adds 80 tests from the back of the head. A picture is shown in the experiment, so the visual wave there is overwhelming: all 80 have $p \lt 0.0001$. Do it again with all 100. What's found at the front now?
3. Nothing has changed at the front of the head. Explain with the derivation in Section 4.3 why the limit there has become so generous.
4. Is the promise "at most 5 % false ones among the discoveries" broken? Calculate the worst case.
5. So what does the promise *not* say? Formulate it for a reader of the map.
6. Suggest a rule for how to choose the family of tests. Would the same trick also work with Bonferroni?

<details>
<summary>Hint</summary>

Count how many of all discoveries could be false, and then ask where on the head these false ones would sit.

</details>

**🔥 Exercise 5.3** · *Milestones 5, 9 · extra hard* — **The wave before the tone.** In a lab, every tenth tone is rare. To keep it surprising, there are never two rare tones in a row. A tone comes every 500 ms. A rare tone triggers an extra wave $D$ of 5 µV at 350 ms, and its mean from 300 to 500 ms is 3 µV.

1. Which tones can stand *before* a rare tone? What share of the frequent tones comes directly after a rare one?
2. At which time relative to the current tone does the extra wave of the *previous* tone peak?
3. Calculate the difference wave (rare − frequent) at −150 ms. It isn't zero, although the brain can't see into the future!
4. Now you subtract the baseline from −200 to 0 ms. What happens to the whole difference wave, also in your P300 window? In which direction is the result wrong?
5. Would more people or more tones help against this?
6. Suggest two repairs, one in the experiment and one in the analysis.

<details>
<summary>Hint</summary>

Write the average for the rare and for the frequent tones as a sum of two parts: the answer to the current tone and the answer to the one before it.

</details>

**🔥 Exercise 7.3** · *Milestones 6, 7 · extra hard* — **When flipping isn't allowed.** In an invented population, 90 % of the people have a difference of −1 µV, and 10 % have +9 µV.

1. What's the mean of the population? So is there an effect "on average"?
2. You measure ten people. How probable is it that all of them have −1? What does the sign-flip test say then, and what does the t-test say?
3. So how large is the false-alarm rate at least, if the question is "is the mean zero"?
4. Which assumption is broken? Draw the distribution and mirror it at zero.
5. Now another world: the brain of *every* person really doesn't care about the names "rare" and "frequent". Why is the flipping exactly right then, whatever the noise looks like?
6. So write down precisely which statement a sign-flip test rejects. Where's the difference to "the mean is zero", and when does it matter in practice?

<details>
<summary>Hint</summary>

Ask for each person: which two results would have been equally probable if the names had been swapped? In the first world, a person with −1 never had the chance to be a +1.

</details>

**🔥 Exercise 8.4** · *Milestones 7, 8 · extra hard* — **The colleague who saves time.** For a cluster test, a colleague doesn't only keep the largest mass of each flip. They keep the masses of *all* accidental clusters in one long list. "More numbers, better statistics!" A real cluster counts as significant if it's in the top 5 % of this list.

1. Suppose nothing is there, and a typical map contains five accidental clusters. How many of them are in the top 5 % on average?
2. So how large is the false-alarm rate for the whole map, roughly? What does it depend on?
3. In my simulation (one electrode, 400 time points), the colleague had a false alarm in 12 % of the cases, and the correct test in about 5 %. Does this fit?
4. Prove that the correct test keeps the 5 % for the whole map: in a world without an effect, the real labelling is just one of the many flips. What does this say about the rank of its largest cluster?
5. Where exactly did the proof use that whole people were flipped?
6. A second cluster on the same map is smaller than the first one. Why may you compare it with the same list, although the list contains the *largest* ones? Is this too strict or too generous?

<details>
<summary>Hint</summary>

If all flips are equally probable, the real one has the same chance as any other one to be among the top 5 %. Then ask what "at least one false alarm on the map" means for the largest cluster.

</details>

**🔥 Exercise 10.3** · *Milestones 6, 10 · extra hard* — **The cheapest study.** A person costs 45 minutes for the cap and the gel. Each rare tone costs 10 seconds (because nine frequent ones belong to it). $\sigma_b = 2$ µV and $\sigma_w = 20$ µV.

1. Write down the total time for $N$ people with $n$ rare tones each, and the variance of the final mean.
2. You need a certain variance. Express $N$ by $n$, and put it into the time. Which $n$ makes the time as small as possible?
3. Show that the result has the form $n = \frac{\sigma_w}{\sigma_b} \sqrt{\frac{\text{cost of a person}}{\text{cost of a tone}}}$. What does it *not* depend on?
4. Calculate $n$. How long does a person listen? Is that realistic?
5. How much more time do you need in total if you use only 40 tones per person, or 600?
6. People get tired after 15 minutes, and the noise rises. And a new kind of cap needs only 5 minutes. In which direction does each of them push the best $n$?

<details>
<summary>Hint</summary>

The total time is N times (a + b n). Multiply it by the variance: N cancels, and you get a product in n whose minimum you can find with one derivative.

</details>

**🔥 Exercise 11.2** · *Milestones 1–11 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We planned 15 people. After 15, p was .07, so we added 5. With 20 people, the effect was significant (p = .04)."
>
> **B.** "A cluster test over 32 electrodes and 250 time points (2,000 sign flips of whole participants) showed a difference between rare and frequent tones (p = .004). The cluster was most pronounced over parietal electrodes, roughly between 280 and 480 ms. The test doesn't allow statements about exact limits."
>
> **C.** "The effect starts at 268 ms, 20 ms earlier than in the older group, where the cluster began at 288 ms."
>
> **D.** "With 14 people, the difference at Oz was not significant (p = .21). So the visual cortex doesn't react to rare tones."
>
> **E.** "The t-test on all 5,600 epochs gave p < 10⁻¹². This shows how robust the effect is in the population."
>
> **F.** "We tested at the electrode with the largest difference and found d = 2.3."
>
> **G.** "We tested 40 metrics. Two were significant at p < .05, which shows that the new page has an influence."
>
> **H.** "The observed power of our study was 62 %, calculated from the observed effect. So the negative result is reliable."

1. Which statement is fine, and which two careful words make it so?
2. What's wrong with the others?
3. For C: what would a correct test of "earlier" look like?
4. For H: show that the "observed power" says nothing that $p$ doesn't already say. Then show that 62 % can't even be right for a negative result.

<details>
<summary>Hint</summary>

For H, think about what the observed power is calculated from. Can two studies with the same p have a different observed power?

</details>
