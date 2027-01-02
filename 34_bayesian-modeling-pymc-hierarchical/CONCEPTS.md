# 34 — Concepts: How good is somebody after five throws? (Bayes)

Companion to [the brief](34_bayesian-modeling-pymc-hierarchical.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Up to now, your statistics answered the question: "How surprising would these data be if nothing were going on?" Here, you ask directly: "What do I know now, after seeing the data?" The answer is no longer one number, but a whole curve. And in the end, you get a method that handles something you'll meet in every BCI study: many groups, some of which have only very few data. You need p-values and peeking from [project 13](../13_hypothesis-testing-ab-and-neural-data/CONCEPTS.md), lines with intervals from [project 04](../04_linear-regression-house-prices/CONCEPTS.md), and Ridge from [project 12](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md).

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
| 1 Warm-up | What do you know after five throws? | prior, likelihood, posterior | 1 |
| 2 A/B test | Which dart is better? | the curve of a difference, draws | 2 |
| 3 Statements | What may you say, and when may you look? | two promises, expected loss | 3 |
| 4 Regression | What if you already know something about the line? | precision, choosing priors, two intervals | 4 |
| 5 Diagnostics | How do you get draws without a formula? | a walk, R-hat, ESS, divergences | 5 |
| 6 Two extremes | One number for all, or one for each? | no pooling, complete pooling | 6 |
| 7 Partial pooling | Can the others help? | a prior made of the group | 7 |
| 8 Shrinkage | Is that fair? | total error, single cases | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Someone has 20 hits in 100 throws. What's the standard error of this share? (Project 13, Section 1)
2. ✏️ Explain in one sentence what p = 0.03 means. (Project 13)
3. ✏️ What does Ridge do to the coefficients, and what happens if α is very large? (Project 12, Section 3)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The whole way of thinking, very readable | McElreath, *Statistical Rethinking*, 2nd edition (his lectures are free on YouTube) | chapters 2–4, 9 and 13 |
| With Python and PyMC | Martin, Kumar & Lao, *Bayesian Modeling and Computation in Python* (free online) | chapters 1–4 |
| Groups, in depth | Gelman et al., *Bayesian Data Analysis*, 3rd edition (free PDF) | chapter 5 |
| The argument about looking early (only after Milestone 3!) | Rouder (2014), *Optional stopping: No problem for Bayesians*, and de Heide & Grünwald (2021), *Why optional stopping can be a problem for Bayesians* | both |

---

# Part B — Concepts

**The example.** Jonas runs a darts club with 12 members. He's only interested in one thing: does a dart hit the green ring in the middle? In the whole club, about 20 % of the throws do. Some members have been throwing for years, others came yesterday. Jonas has to decide who goes to the championship, which darts he buys, and whether practice does any good.

---

## 1. What do you know after five throws?

*prepares **Milestone 1***

### 1.1 Three out of five

**The question.** Boris is new. He throws five times and hits three times. How good is he?

The simple answer is 3/5 = 60 %. But you don't really believe that, do you? Nobody in the club has 60 %. Most are around 20 %. So Boris was probably lucky, and perhaps he's also better than average.

Look at what you've just done: you used something that *isn't* in the five throws. You have previous knowledge about darts players. Bayesian statistics is the method for doing this properly: **write down what you knew before, and calculate how the data change it.**

### 1.2 Three drawers

Let's make it easy, and allow only three kinds of players: weak (hits 10 %), normal (20 %) and strong (40 %). From experience, half of all new members are weak, 40 % normal, and 10 % strong. That's the **prior**: what you believe *before* the data.

Now Boris throws: three hits, two misses. How likely is this for each kind? A weak player hits three times with 0.1 · 0.1 · 0.1, and misses twice with 0.9 · 0.9. Together that's 0.0008. This number is called the **likelihood**: how well does this drawer explain what you've seen?

| Player | Before | Likelihood | Product | After |
|---|---|---|---|---|
| weak | 50 % | 0.0008 | 0.00041 | 9 % |
| normal | 40 % | 0.0051 | 0.00205 | 43 % |
| strong | 10 % | 0.0230 | 0.00230 | 48 % |

Multiply, and then divide by the sum of the products (0.00476), so that it adds up to 100 %. That's the **posterior**: what you believe *after* the data. "Strong" has risen from 10 % to 48 %. But "normal" is still almost as likely, because there are so many more normal players.

In a formula, with θ for what you want to know (here: the kind of player):

$$P(\theta \mid \text{data}) \propto P(\text{data} \mid \theta) \cdot P(\theta)$$

In words: posterior is proportional to likelihood times prior. The sign ∝ means "up to the division by the sum". That's **Bayes' rule**, and really the only formula in this project. Everything else is the question of how to calculate it.

### 1.3 From three drawers to a curve

Why should there only be 10, 20 and 40 %? Every rate p from 0 to 1 is possible. So instead of three numbers, the prior becomes a *curve*: high where you think p is likely, and low elsewhere.

There's a family of curves that fits perfectly here, the **Beta distribution**:

$$\text{Beta}(a, b): \quad p^{a-1} (1 - p)^{b-1}$$

It looks abstract, but you can read a and b like a diary: "As if I had already seen a hits and b misses." Jonas chooses Beta(2, 8): his previous knowledge is worth as much as ten throws with two hits. Its mean is 2/10 = 20 %.

Now the data. k hits and n − k misses have the likelihood $p^k (1 - p)^{n - k}$. Multiply the two, and the exponents simply add up:

$$p^{a + k - 1} (1 - p)^{b + n - k - 1}$$

This is a Beta curve again! So the whole calculation is *counting*:

**Beta(a, b) and then k hits in n throws gives Beta(a + k, b + n − k).**

For Boris: Beta(2, 8) plus 3 hits and 2 misses gives Beta(5, 10). Its mean is 5/15 = 33 %.

![Three curves of Boris' true hit rate. Before the throws, the curve is broad with its peak at 13 percent. After 5 throws, the peak is at 31 percent. After 50 throws with 30 hits, the curve is narrow with its peak at 53 percent.](img/learn.svg)

The green curve shows what you know after five throws: probably better than average, but it could be anything between 13 % and 58 %. (That's where 95 % of the area is. It's called a 95 % **credible interval**.) If he really has 30 hits after 50 throws, the curve becomes narrow, and the previous knowledge hardly plays a role any more.

### 1.4 How strong is your previous knowledge?

The mean of the posterior is a compromise:

$$\frac{a + k}{a + b + n}$$

At the top are all hits, remembered and real, and at the bottom all throws. Whoever remembers a lot is hard to convince. The same five throws of Boris with three different priors:

| Prior | Worth | Mean afterwards | 95 % interval |
|---|---|---|---|
| Beta(1, 1): "everything is equally likely" | 2 throws | 57 % | 22 to 88 % |
| Beta(2, 8) | 10 throws | 33 % | 13 to 58 % |
| Beta(20, 80) | 100 throws | 22 % | 15 to 30 % |

Is that arbitrary? It's *open*. Everybody can see which assumption you've made, and can try out another one. And that's exactly what you should do: if the result hangs on the prior, say so. With 1,000 throws, all three would say nearly the same.

And never give anything the probability zero! If Jonas says "over 50 % is impossible", then not even a thousand hits in a row can convince him. Zero times something is zero.

**In BCI:** a new person had 7 of 10 trials right. Is that 70 %? From 50 earlier people, you know that most are between 55 and 80 %. That's your prior. Without it, you'd have to measure for a very long time before you could say something sensible about the one person in front of you.

**🔒 Milestone 1 — your warm-up.** Which prior do you choose, and how many remembered observations is it worth? What comes out on paper? PyMC only gives you random draws: by how much may their mean differ from your exact result without anything being wrong? (Think of the standard error.) Do you only compare the means, or also the edges of the curve? What happens with a second, very different prior?

**A reviewer would ask:** "How much of this result comes from your prior?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — A vending machine sometimes swallows a coin. From experience, this happens in 10 % of cases, and your knowledge is worth 10 coins: Beta(1, 9). Today, 2 of 6 coins were swallowed. (a) What's the posterior? (b) Calculate the means of the prior, of the data alone and of the posterior. (c) Write the posterior mean as "weight · data + (1 − weight) · prior". How large is the weight, and how can you read it from the numbers 6 and 10? (d) What comes out with Beta(10, 90)? (e) Somebody says: "More than 50 % is impossible", and gives this zero probability. Then 95 of 100 coins disappear. What does their posterior say?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Which dart is better?

*prepares **Milestone 2***

### 2.1 Ask the question directly

**The question.** Jonas has tried out two kinds of darts. With light ones, 60 of 500 throws hit (12 %), with heavy ones 78 of 500 (15.6 %). Should he buy the heavy ones?

In project 13, you would have asked: "How surprising would this difference be if both were equally good?" The answer was a p-value, here 0.10. But this isn't what Jonas wants to know. He wants to know: *how sure can I be that the heavy ones are better, and by how much?*

### 2.2 Subtracting curves

With Section 1, you can draw a curve for each kind of dart. (Flat prior, so light: Beta(61, 441), heavy: Beta(79, 423).) But how do you get the curve of the *difference*?

You could calculate an integral. But there's an almost childishly simple way: **draw and count.**

1. Draw a random rate from the curve of the light darts, for example 12.9 %.
2. Draw one from the curve of the heavy ones, for example 15.1 %.
3. Write down the difference: +2.2 points.
4. Repeat this 10,000 times.

Then you have 10,000 possible worlds, each as frequent as it's believable. And now you can answer *every* question by counting:

| Question | Count | Answer |
|---|---|---|
| Is heavy better? | share of differences above 0 | 95 % |
| By how much? | mean of the differences | 3.6 points |
| How uncertain is that? | the middle 95 % | −0.7 to 7.9 points |
| Is it at least 2 points? | share above 2 | 77 % |

That's the real strength of this method. You don't need a new test for each new question. "How likely is it that heavy darts are at least 20 % better in relative terms?" Divide the two instead of subtracting them, and count again.

How exact is this counting? With N draws, a share has the error $\sqrt{p(1-p)/N}$. With 10,000 draws and 95 %, that's 0.2 points. So write "95 %", not "95.13 %".

### 2.3 Don't compare intervals

It's tempting to take a shortcut: light is between 9 and 15 %, heavy between 13 and 19 %. "They overlap, so there's no difference." That's wrong! Both would have to be at their unfavorable ends *at the same time*, and that rarely happens. Always look at the curve of the difference.

**In BCI:** "With which probability is the new decoder better than the old one for this patient?" That's a sentence you can discuss with a doctor. You can't do that with "p = 0.10".

**🔒 Milestone 2 — your A/B test.** Which prior for both groups, and why the same one? What does the curve of the difference look like? How many draws do you need so that your second digit is right? Which question would your boss ask that you can't answer with a p-value? What changes if you take a more skeptical prior?

**A reviewer would ask:** "Is the difference large enough to matter?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Ten draws of the difference "B minus A" (in points): −3, −1, 1, 1, 2, 2, 3, 3, 4, 8. (a) What's the probability that B is better? (b) And that it's better by at least 2 points? (c) What's the mean difference? (d) How large is the error of your answer to (a) with only 10 draws, and with 4,000? (e) Somebody calculates the interval of the difference as "upper end of B minus lower end of A". Is it too wide or too narrow, and why?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 (Part D).

---

## 3. What may you say, and when may you look?

*prepares **Milestone 3***

### 3.1 Two sentences that sound alike

**The question.** "p = 0.05" and "95 % probability that B is better". Isn't that the same?

Compare the two sentences word by word:

- **p-value:** "*If* both were equally good, such a large difference would rarely occur by chance." It's about the *data*, in an imagined world.
- **Posterior:** "*Since* I've seen these data (and with my prior), I believe with 95 % that B is better." It's about the *darts*, in this world.

The direction is different. "If it rains, the street is wet" isn't the same as "if the street is wet, it's raining". (Someone may have washed their car.) To turn the direction around, you need the prior. Without one, there's no probability for a hypothesis. That's the price of the nicer sentence.

### 3.2 What does a mistake cost?

Is 95 % enough to buy the heavy darts? That depends on what happens if you're wrong. Take the 10,000 worlds again, and ask in each of them: how much do I lose if I switch?

- In the worlds where heavy is better, I lose nothing.
- In the others, I lose the difference.

On average, that's only 0.05 points. And if I *don't* switch, I lose 3.6 points on average. This number is called the **expected loss**. It takes into account not only how *often* you're wrong, but also how *badly*. Maybe it's only 80 % sure that B is better, but if it's worse, then only by a hair. Then you should switch.

### 3.3 Two promises

Now it gets exciting. On the internet, you often read: "With Bayes, you may look at the result every day, and stop as soon as you're sure enough." In project 13, you saw what peeking does to the p-value. Is that no longer true here?

To judge this, you have to keep two promises apart:

1. **"I'm honest."** Among all the times when I say "95 % sure", I'm right in 95 % of the cases. To check this, you need many different worlds: some in which B is better, and others in which it's worse, as frequent as your prior says.
2. **"I rarely raise a false alarm."** *If* A and B are equally good, I claim a winner in at most 5 % of the cases. To check this, you only need *one* kind of world: the one without a difference.

The p-value makes the second promise (if you look only once). The posterior makes the first one. So: does "95 % sure" also keep the *second* promise? If you look once? And if you look 30 times?

I'm not telling you the answer. It's your milestone, and you can find it out with a simulation that isn't longer than the one from project 13. But write down your guess *before* you run it!

**In BCI:** a system decides "the person wants to click" as soon as it's 95 % sure, and it checks 20 times per second. That's peeking, all day long! Which of the two promises does a user need here? And what does the system do while the person is resting, and wants nothing at all?

**🔒 Milestone 3 — your sentences and your simulation.** Which statement about the size of the difference do you make, and which smallest useful difference do you choose? What's your guess for the false alarms with daily looks? How do you build the world in which A and B are equally good? How many repetitions do you need so that your result is exact to about 1 point? How does the curve over the days look, compared with the one from project 13? And which of the two promises has been tested with this?

**A reviewer would ask:** "95 % of what?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) A test gives p = 0.04, and the posterior says P(B better) = 97 %. Which of these sentences are correct? (1) "With 96 %, B is better, because p = 0.04." (2) "If both were equally good, there would be a difference at least this large in 4 % of the cases." (3) "With my prior and these data, B is better with 97 %." (4) "B is 97 % better." (b) Take the ten draws from Exercise 2.1. What's the expected loss if you switch to B, and what if you stay with A? (c) Switching costs as much as 1 point. What do you do? (d) Which of the two promises from Section 3.3 is more important when approving a medicine, and which one when choosing a button color? Give a reason.

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D, and only *after* the milestone).

---

## 4. What if you already know something about the line?

*prepares **Milestone 4***

### 4.1 Does practice help?

**The question.** Jonas asks eight members how many hours per week they practice, and counts their hits per 100 throws. The line from project 04 says: each hour brings 3.3 more hits. But with eight people? The standard error is 1.1. So what do you really know?

In the Bayesian view, the slope itself gets a curve: many values are possible, and some are more believable than others.

Jonas also knows something beforehand. An hour more per week can't work miracles. His prior for the slope: a normal distribution around 0 with a standard deviation of 2. So he's saying: "Probably between −4 and +4, and I don't know in advance whether it helps or harms."

### 4.2 Two pieces of knowledge, one compromise

Now there are two sources: the prior says 0 ± 2, and the data say 3.3 ± 1.1. How do you put them together?

Weight them by how *exact* they are. As a measure, you take the **precision**, that's 1 divided by the squared standard deviation:

| Source | Value | Standard deviation | Precision |
|---|---|---|---|
| prior | 0 | 2 | 0.25 |
| data | 3.34 | 1.07 | 0.87 |
| together | **2.6** | **0.95** | 1.12 |

The precisions add up. And the value is the mean weighted by precision: (0.25 · 0 + 0.87 · 3.34)/1.12 = 2.6. That's all. (You can derive it in Exercise 4.3.)

So the result is pulled a bit towards zero. Do you recognize this? It's what Ridge does! In fact, it's *exactly* the same: a normal prior around zero and the penalty of Ridge give the same coefficients. So whoever used Ridge had a prior all along, just without saying it. And a very wide prior changes nothing: with a standard deviation of 100, you get the 3.34 from project 04 again.

### 4.3 How do you choose a prior?

Ask it for an example, *before* you look at the data: draw a slope and an intercept from your priors, and draw the line. Does it look like something that could exist?

Let's say you take "very wide, so that it's fair": both with a standard deviation of 100. Then your prior seriously claims that five more hours of practice could bring 500 more hits per 100 throws. Or 500 fewer. That isn't neutral, it's nonsense! This test is called a **prior predictive check**, and it often finds such mistakes.

Three rules that help:

- **Think in the units of the problem.** "An hour more" is something you can imagine. If you change the unit (minutes instead of hours), the prior has to change as well.
- **Center the columns.** Subtract the mean of x. Then the intercept is "the hits of an average member", and you can say something sensible about it.
- **Try two or three priors.** If the result stays the same, mention it in one sentence. If not, that's an important result.

### 4.4 Two intervals with the same numbers

With a wide prior, the 95 % credible interval is almost identical to the 95 % confidence interval from project 04. But they say different things:

- **Confidence interval:** "My *method* catches the true value in 95 % of all experiments." It's like a ring that you throw at a fixed peg. This one ring either hit or it didn't.
- **Credible interval:** "After these data, and with this prior, the value lies in here with 95 %."

Most people read a confidence interval as if it were the second one. That's wrong, strictly speaking. But with a lot of data and a wide prior, it does no harm.

💡 Be careful when comparing: new versions of ArviZ show 89 % intervals by default, and older ones 94 %. Set both to the same number before you compare them with project 04.

**In BCI:** a decoder for a new person begins with the weights that fit most of the others, and with a statement about how much people differ. Then ten minutes of calibration are enough, because the data only have to *correct* the prior, and not invent everything anew.

**🔒 Milestone 4 — your regression.** What does a prior predictive check say about your first idea? Which units do your columns have? Where do the Bayesian and the classical results differ, and is that because of the prior, of the amount of data, or of the noise? Do you compare intervals with the same percentage? How would you explain the difference between them to somebody who bought a house?

**A reviewer would ask:** "What would have come out with a prior that's twice as wide?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) The prior for a slope is 0 ± 1, and the data say 3 ± 0.5. Calculate the precisions, the combined value and its standard deviation. (b) The same with less data: 3 ± 1. (c) What comes out with a very wide prior? (d) Somebody looks at the data, sees 3, and then chooses the prior 3 ± 0.1, "because it fits so well". What's wrong with that? (e) A 95 % confidence interval is 2 to 4. Is the sentence "the true value lies between 2 and 4 with a probability of 95 %" correct? What would be correct?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. How do you get draws without a formula?

*prepares **Milestone 5***

### 5.1 The sum that nobody can calculate

**The question.** In Section 1, everything worked out with counting. But with a regression, or with 12 members at once, there's no ready-made curve. What does PyMC do then?

The problem isn't "prior times likelihood". You can calculate that for every point. The problem is the *division by the sum* over all possibilities. With one unknown, you try out 100 values. With ten unknowns, that's 100 to the power of 10, so a one with 20 zeros. Nobody can do that.

But we don't need the sum at all! It's enough to have *draws* from the curve, as in Section 2. And you can get them with a walk.

### 5.2 A walk in the fog

Imagine that the curve is a mountain range, and you're standing in thick fog. You have a device that shows you the height at any place. The rules:

1. Suggest a random step to somewhere nearby.
2. Is it higher there? Go.
3. Is it lower? Then go only with the probability "new height divided by old height". Otherwise, stay.
4. Write down where you are. Back to 1.

Let's say you're at a hit rate of 30 %, and the suggestion is 50 %. The height there is 0.37 times as large. So you go there in 37 % of the cases. In the other direction, you'd always go.

After many steps, you've been in high places often, and in low places rarely, *exactly in proportion to the height*. Your notes are the draws! And now look at rule 3: only the *ratio* of two heights appears there. The terrible sum cancels out. That's the whole trick. The method is called **Metropolis**, and the whole family **MCMC** (Markov chain Monte Carlo).

### 5.3 How large should the steps be?

I tried it out with Boris' curve, with four walkers and 1,000 steps each:

| Step size | Steps accepted | The 4,000 draws are worth |
|---|---|---|
| tiny | 98 % | 7 independent ones |
| suitable | 49 % | about 970 |
| huge | 5 % | about 120 |

With tiny steps, you almost always accept, but you hardly move. With huge ones, you nearly always land in a valley, and stay where you are. So neighboring draws are similar, and the number of draws alone means nothing. What counts is the **effective sample size** (ESS): how many *independent* draws are they worth? You know this idea from [project 14](../14_time-series-spectral-analysis-neural-signals/CONCEPTS.md), Section 8.1.

PyMC uses something cleverer, called **NUTS**. It doesn't step blindly, but rolls a ball across the landscape (turned upside down), and uses the slope for this. So it makes long moves that nevertheless lead to sensible places. In the beginning, it tunes its step size (*tuning*), and these draws are thrown away.

### 5.4 How do you notice that something went wrong?

The dangerous thing is: you *always* get numbers, even if the walker never got out of a side valley. That's why you send out several walkers, from different starting points. Each one is called a **chain**:

![Two line charts with four chains over 300 steps. On the left, "healthy": all four chains quickly mix in the same range between 10 and 60 percent. On the right, "sick": each chain slowly creeps around at a level of its own, between 10 and 85 percent.](img/chains.svg)

On the left, all four tell the same story. On the right, each one tells its own, and you can't believe any of them. Three warning signs put this into numbers:

- **R-hat.** It compares how much the chains differ from *each other* with how much each one fluctuates *within itself*. If all of them tell the same story, it's 1.00. On the right, it's above 4. From 1.01 on, you should take a closer look.
- **ESS.** At least about 400 altogether. For the outer edges of an interval, you need more than for the mean.
- **Divergences.** PyMC says: "There were 9 divergences." This means that the ball flew off the track, because the landscape was extremely steep or narrow somewhere. So perhaps there's a region that was never properly visited. A few out of 4,000 aren't a catastrophe, but they're never simply "okay".

What can you do? Look at the trace first. Then: give sensible priors, standardize columns, take smaller steps (`target_accept=0.95`), or write the model differently (Section 7.4). "Simply more draws" only helps with a small ESS, not with a broken model.

And remember what these signs *don't* say: they only check whether the walk worked. Whether your *model* is right is a completely different question.

**In BCI:** nobody wants to wait two minutes for a walker while a wheelchair is moving. That's why online decoders use either formulas that can be calculated exactly (such as the Kalman filter), or approximations. MCMC is the tool for the analysis afterwards.

**🔒 Milestone 5 — your diagnosis.** What do your trace plots look like, and how would they look if something were wrong? Could you deliberately produce a sick chain in order to see it once? How large are R-hat and ESS for *each* parameter, and which one has the worst value? Why this one? What do you do with divergences?

**A reviewer would ask:** "What exactly would you have seen if the sampler had failed?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) A walker is standing at a place with the height 6. The suggestion has the height 3. With which probability does it go? And from a height of 2 to 6? (b) 98 % of all steps were accepted. Is that good? (c) R-hat is 1.35. In the trace plot, two chains run around the value 1 and two around 5. Somebody says: "Then we'll just take ten times as many draws." What do you say? (d) 4,000 draws with an ESS of 100, and the posterior has a standard deviation of 5. How exactly do you know its mean? (e) R-hat 1.00, ESS 3,900, no divergences. Is the model right?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 💻 5.2 and 🔥 5.3 (Part D).

---

## 6. One number for all, or one for each?

*prepares **Milestone 6***

### 6.1 Who goes to the championship?

**The question.** Jonas makes a list of all 12 members. Here are six of them:

| Member | Hits | Throws | Rate |
|---|---|---|---|
| Boris | 3 | 5 | 60 % |
| Dario | 4 | 10 | 40 % |
| Kosta | 99 | 300 | 33 % |
| Lotte | 56 | 400 | 14 % |
| Clara | 1 | 8 | 12 % |
| Alma | 0 | 5 | 0 % |

Should Boris go, because he has the best rate? And should Jonas tell Alma that she'll *never* hit?

Of course not. Nevertheless, this is exactly what the table says if you evaluate each member separately. This is called **no pooling**: everybody only counts for themselves. The standard error shows the problem: with 5 throws it's 18 points, and with 400 only 2.

The opposite is **complete pooling**: throw everything into one pot. 246 hits in 1,228 throws, so everybody has 20 %. This is a very exact number. But it also claims that Kosta and Lotte are equally good, and with 300 and 400 throws each, they clearly aren't.

So one extreme believes every coincidence, and the other one sees no differences at all.

### 6.2 The first and the last ones are always the small ones

The table has a pattern that you'll see everywhere. At the top *and* at the bottom are the members with few throws. That isn't chance. It's a law: few data fluctuate more, and the extremes go to whoever fluctuates the most.

I simulated 200,000 such clubs. Four of the 12 members have 10 throws at most. In 60 % of the clubs, one of these four was at the top of the list. But in only 33 % of them was the *really* best member among these four, exactly as you'd expect for 4 of 12.

The same thing happens with the "best schools in the country" (small ones), the "villages with the most cancer" (small ones) and the "villages with the least cancer" (also small ones!). So whenever you see a ranking, first ask for the number behind each entry.

**In BCI:** "Person 7 reached 95 %!" With how many trials? If the people in your study did different numbers of trials, those with the fewest will be at the top and at the bottom of your table.

**🔒 Milestone 6 — your two extremes.** How many data does each of your groups have, and how different are these numbers? (If all have the same number, you may have to remove some on purpose. Why?) Which groups are at the top and at the bottom without pooling? How large is the standard error of the smallest and the largest group? For which question would complete pooling be completely sufficient?

**A reviewer would ask:** "How many observations does your best group have?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Three teams: 2 of 4, 30 of 100 and 180 of 600 penalties scored. (a) Calculate the rates, and their standard errors with p = 0.3 for all. (b) What does complete pooling say? (c) What can you honestly say about the first team? (d) A newspaper prints a ranking of 500 hospitals by their rate of complications. Which hospitals do you expect at the top and at the bottom? (e) Name a question for which one number for everybody is the right answer.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Can the others help?

*prepares **Milestone 7***

### 7.1 The club as previous knowledge

**The question.** In Section 1, Jonas had a prior for Boris: "Most have about 20 %." Where did he get that from? From the other members! So can't you let the computer do this by itself?

That's the idea of the **hierarchical model**. It has three floors:

1. **The club** has a mean (μ) and a spread (τ): how different are the members from each other?
2. **Each member** has their own rate, drawn from this club.
3. **Each throw** hits with the rate of the member.

You don't tell the model μ and τ. It finds them from all the data at once. And while it learns about Kosta and Lotte, it learns what's *usual* in this club. This then helps with Boris, about whom it knows nearly nothing. People say: the groups **borrow strength** from each other. It's the third way between the two extremes, and it's called **partial pooling**.

### 7.2 How much does it believe Boris?

This follows from Section 4.2: two sources, weighted by precision. The first source is his own throws. They have the variance σ²/n, here with σ² = 0.16 (that's 0.4², the variance of a single throw). The second source is the club, with the variance τ². So the weight of his own throws is:

$$\lambda = \frac{\tau^2}{\tau^2 + \sigma^2 / n}$$

And the estimate is λ times his own rate plus (1 − λ) times the mean of the club. Suppose the members differ by τ = 8 points (0.08):

| Member | Throws | λ | Own rate | Estimate |
|---|---|---|---|---|
| Boris | 5 | 17 % | 60 % | 27 % |
| Dario | 10 | 29 % | 40 % | 26 % |
| Alma | 5 | 17 % | 0 % | 17 % |
| Kosta | 300 | 92 % | 33 % | 32 % |
| Lotte | 400 | 94 % | 14 % | 14 % |

That's exactly what your common sense would have said! Boris is probably good, but he still has to prove it. Alma will hit sooner or later. And with Kosta and Lotte, their own throws count almost alone.

### 7.3 Who decides how much is mixed?

τ decides. And both extremes are included:

- **τ = 0:** the members don't differ at all. Then λ = 0, and everybody gets the same. That's complete pooling.
- **τ very large:** the members have nothing in common. Then λ = 1, and everybody stands alone. That's no pooling.

And where does τ come from? The model compares: how different are the members' rates, and how much of that would be explained by *chance* alone? What's left over are real differences. (You can do this by hand in Exercise 7.3.)

I also had PyMC calculate Jonas's club, without telling it τ. It found a spread of about 11 points, but very uncertain: anything from 5 to 20 is possible, because there are only 12 members. That's why it gives Boris 31 % instead of 27 %, with an interval from 11 to 60 %. With only three or four groups, τ can hardly be determined, and then its prior is decisive. So look closely at it.

### 7.4 When PyMC complains: the funnel

Hierarchical models are known for divergences. The reason can be imagined well. If τ is large, the members may be anywhere. If τ is small, they must all lie very close to the mean. So the landscape looks like a funnel: wide at the top, and extremely narrow at the bottom. The ball has one step size for both. Either it crawls through the wide part, or it flies out of the narrow one.

The remedy is a trick when writing it down. Instead of "each member is a draw from μ ± τ", you write: "each member is μ + τ · z, and z is a draw from 0 ± 1." (This is called *non-centered*.) It's the same model! But the walker now moves in z, where there's no funnel.

I tried both with PyMC. With the six members who have few throws, the normal version had 115 divergences. But with all 12 members, it had none, and the version with the trick had 9. So the trick is best when the groups have *few* data. If there are divergences, try the other version.

**In BCI:** that's your future daily bread. Twenty people with a different number of trials: how good is the decoder on average (μ), how different are people (τ), and what can you expect for person 21, who's just coming in through the door? A hierarchical model answers all three at once.

**🔒 Milestone 7 — your model.** What are the floors of your model, in words? Which priors do μ and τ get, and what do they say in the units of your problem? How large is τ, and how uncertain? Which groups move the most, and does this match the formula for λ? Were there divergences, and what did you do about them?

**A reviewer would ask:** "Why is it all right to treat your groups as members of the same family?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — In a club, the mean is 20 %, τ is 10 points (0.1), and σ² = 0.16. (a) Calculate λ for 4, 16 and 144 throws. (b) Three members all have a rate of 50 %, with 4, 16 and 144 throws. Which estimates do they get? (c) Explain to one of them why the same rate leads to three different estimates. (d) From how many throws on do the own throws count more than the club? Give the general formula. (e) A study has only three groups. What's the problem with τ, and what does this mean for your report?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Is that fair?

*prepares **Milestone 8***

### 8.1 The picture

**The question.** Boris hit three out of five, and you're giving him 27 %. He complains: "You're punishing me for the others being so bad!" Is he right?

Look at all 12 at once. On the left are the rates from their own throws, on the right those with the help of the club. Large dots have many throws:

![Lines from the members' own hit rates on the left to the estimates with the club on the right. Members with few throws are pulled strongly towards the club's mean of 20 percent: Boris from 60 to 27, Dario from 40 to 26, Alma from 0 to 17. Members with many throws such as Kosta and Lotte hardly move.](img/shrink.svg)

Everything moves towards the middle. This is called **shrinkage**. But not everybody is pulled equally: the orange ones (10 throws at most) a lot, and the large blue ones hardly at all. And the order changes: Kosta is now at the top.

### 8.2 Does it really make things better?

In a simulation, you know the truth. I invented 200,000 clubs, and compared the three ways with the members' true rates. The average error in points:

| | 5 throws | 50 throws | 400 throws | all |
|---|---|---|---|---|
| no pooling | 17.6 | 5.5 | 2.0 | 9.9 |
| complete pooling | 8.8 | 8.6 | 6.1 | 8.2 |
| partial pooling | 7.3 | 4.6 | 1.9 | 5.2 |

Partial pooling wins in every column. With few throws, it's almost as careful as complete pooling, and with many, as exact as no pooling. That's no magic: it uses strictly more information than each of the other two.

### 8.3 And Boris?

Now the honest part. This table shows *averages*. For a single member, the estimate with the club was closer to the truth in only about 57 % of the cases. So in 43 %, it was worse! And there's one group for which it's systematically wrong: the truly exceptional beginners. Whoever really has 40 % and has only thrown five times is estimated too low, by 16 points on average.

So both are right. For the *club*, shrinkage is the best choice. For *Boris*, it's a fair bet, but he's judged by what others have done. In darts, that doesn't matter. But what if it's about a loan, a school grade or a diagnosis? You know this question from [project 30](../30_fairness-bias-ethics-ml-audit/CONCEPTS.md).

Jonas's answer is a good one, by the way: "You're not getting 27 % as a grade, but as my best guess. Throw 50 more times, and your own throws will count for more than two thirds."

And one last warning: it all stands and falls with "they're members of the same family". If the club consists of beginners *and* professionals, then there's no sensible common mean. The beginners would be pulled up, and the professionals down. Then tell the model about it, for example with one mean for each kind.

**In BCI:** for about one in five people, a motor imagery decoder works very badly. If they're thrown into one family with all the others, the model estimates them too high, and somebody gets promises that the device doesn't keep. So look at whether your people really form *one* group.

**🔒 Milestone 8 — your plot.** How do you show all three estimates *and* the amount of data in one picture? Which group moves the most, and which the least? Is there a group for which you don't believe the shrinkage? Is anything in the order different? What would you say to somebody who leads the group that was pulled down the most?

**A reviewer would ask:** "Who loses out through this method?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) In the picture, Boris falls from first place to second. Who overtakes him, and why is this sensible? (b) Lotte's estimate hardly moves, although she's 6 points below the mean. Why? (c) A member has thrown 1,000 times. How far do the three ways differ for them? (d) "The estimate with the club is better for everybody." Correct this sentence.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Explain prior, likelihood and posterior with an example of your own. (§1)
2. Why is a Beta prior so practical for hits and misses? (§1)
3. How do you get the curve of a difference without an integral? (§2)
4. What's the difference between "p = 0.05" and "95 % probability that B is better"? (§3)
5. Which two promises can a method make, and how would you test each of them? (§3)
6. How are two uncertain pieces of knowledge combined? (§4)
7. What do a normal prior and Ridge have in common? (§4)
8. Why does the walker only need ratios of heights? (§5)
9. What does R-hat compare? (§5)
10. Why are small groups at the top *and* at the bottom of every ranking? (§6)
11. What do the two extremes τ = 0 and "τ very large" mean? (§7)
12. For whom is shrinkage a disadvantage? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Yesterday's answer is today's prior.** Jonas starts with Beta(2, 8). On Monday, Boris hits 1 of 10, and on Tuesday 5 of 10.

1. What's the posterior after Monday, and after Tuesday?
2. Swap the days. What comes out?
3. Calculate everything in one go with 6 of 20. What do you notice?
4. What's the probability that his next throw hits? And for the next *two* throws, is it simply this number squared? (The mean of p² under Beta(a, b) is $\frac{a (a+1)}{(a+b)(a+b+1)}$.) Explain the difference.
5. In truth, Boris gets better with practice. Which assumption of the model is then wrong?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Count instead of calculating.** Light darts: Beta(61, 441). Heavy darts: Beta(79, 423).

1. Estimate the probability that heavy is better with 100, 1,000 and 10,000 draws, 20 times each. How much does the answer fluctuate?
2. Compare this with the formula from Section 2.2.
3. Now look at the *ratio* heavy/light. What are its median and its 95 % interval?
4. How likely is an improvement of at least 20 % in relative terms?
5. Repeat it with the prior Beta(20, 80) for both. What changes, and why in this direction?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The rare catastrophe.** Two new kinds of darts are compared with the old one. For each, there are ten equally likely worlds.

1. Kind A: in nine worlds 0.1 points better, in one world 10 points worse. What's the probability that it's better? What's the expected loss if you switch, and if you don't?
2. Kind B: in five worlds 4 points better, in five worlds 0.2 points worse. The same questions.
3. Which one do you take? Which one would the rule "at least 90 % sure" have taken?
4. Describe a real situation that resembles kind A.
5. Who decides how bad a loss is: the statistician or the person who's affected?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Ask the prior.** The hits per 100 throws are modeled as a line: a + b · (hours − mean). The hours minus their mean lie between −2 and 2.

1. Both a and b have the prior 0 ± 100. In which range do most of the lines lie at the edge (hours − mean = 2)?
2. Which values of this are impossible?
3. Suggest better priors for a and b. Give a reason in the units of the problem.
4. Somebody measures in minutes instead of hours and keeps the prior 0 ± 2 for the slope. What are they now claiming?
5. The noise also needs a prior. Which values can it never have, and which size is sensible here?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **Build a walker.** Write the walk from Section 5.2 for Boris' curve. As the height, use p⁴ · (1 − p)⁹, without any division. Start four walkers at 5, 30, 60 and 90 %, with 1,200 steps each, and throw away the first 200.

1. Use normally distributed steps with the sizes 0.005, 0.02, 0.25 and 3. Which share is accepted?
2. Plot the chains. Which ones look healthy?
3. Compare the mean with the exact value 5/15.
4. What happens with suggestions below 0 or above 1?
5. Now take a landscape with two narrow peaks at 20 % and 60 %. What do the four walkers do? Would you have noticed it with a single one?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **The healthy villages.** In a country, everybody has the same risk of 2 % for a certain disease, everywhere.

1. How large is the standard error of the rate in places with 50, 500 and 5,000 inhabitants?
2. What's the probability that there isn't a single case in a place with 50 inhabitants? And with 500?
3. A newspaper writes: "The ten healthiest places are all small villages. It's the clean air!" What do you reply?
4. What do you expect for the ten *sickest* places?
5. How could the newspaper draw the map so that it doesn't deceive anyone?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The thirteenth member.** Tomorrow, somebody new is coming. The club has the mean 20 % and τ = 8 points, estimated from 12 members.

1. What would you guess for the new member's rate, and in which range does it lie with about 95 %?
2. How exactly do you know the *mean* of the club? (Assume that the 12 rates are known exactly.)
3. Why are these two ranges so different? Which one belongs to which question?
4. What does "no pooling" say about the new member, and what does "complete pooling" say?
5. A company writes: "Our BCI reaches 80 % ± 1 %." Which question would you ask before you buy it for your mother?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Two families in one club.** Six beginners (true rate about 10 %) and six professionals (about 40 %) have thrown 40 times each. In a simulation, the average error was 6.4 points without pooling, 6.2 points with one common mean, and 3.6 points with one mean for each family.

1. In which direction are the professionals pulled with one common mean?
2. Why does the common mean help so little here?
3. How large does τ become in the model with one mean, and what follows from this for λ?
4. How would you have noticed from the data that there are two families?
5. Give an example from BCI in which a common mean would be dangerous.

## Extra hard

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **Two languages, one number.** Do Milestone 3 first! With many data, the curve of the difference is a normal distribution around the measured difference D with the standard error s.

1. With a flat prior, show that $P(\text{B better}) = \Phi(D/s)$. (Φ is the area under the normal curve up to this point.)
2. Calculate the one-sided p-value for the same data. How are the two numbers related?
3. Translate the rule "stop as soon as P(B better) is above 95 %" into the language of p-values. Explain your simulation with it.
4. Now a skeptical prior for the difference: 0 ± τ. Show that $P(\text{B better}) = \Phi(\sqrt{w} \cdot D/s)$ with $w = \frac{\tau^2}{\tau^2 + s^2}$. What does this do at the beginning, when there are few data?
5. In a simulation, I drew the *true* differences from the prior, looked daily, and stopped at 95 %. At the moment of stopping, the model was on average 97 % sure, and B was really better in 97 % of these cases. Which promise is this, and why does it hold although I looked every day?

<details>
<summary>Hint</summary>

For 5: does the posterior contain anywhere the reason why you stopped?

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **The square, once again.** The prior for a slope is a normal distribution around 0 with the standard deviation t. The data say "b with the standard error s".

1. Write down the product of the two curves, without the constants in front. Put the exponents together.
2. Complete the square. Show that it's a normal distribution again, and that the precisions add up.
3. Now many coefficients w. Show: the maximum of the posterior is the minimum of $\Vert y - Xw \Vert^2 + \alpha \Vert w \Vert^2$ with $\alpha = \sigma^2 / t^2$.
4. Which prior leads to Lasso instead of Ridge?
5. What does a Bayesian know in addition to somebody who uses Ridge?

<details>
<summary>Hint</summary>

Look at minus the logarithm of the posterior. Products become sums, and the exponents come down.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **Why does the walk arrive?** Three places A, B, C have the heights 1, 2 and 5. In each step, one of the two other places is suggested, with 50 % each. Then the rules from Section 5.2 apply.

1. Fill in a table with the probabilities of going from each place to each other one, or of staying.
2. 800 walkers are distributed as 100, 200 and 500. How many go from A to C in one step, and how many from C to A? And between the other pairs?
3. So what does the distribution look like after one step? After a thousand?
4. Show in general: if two places have the heights h and H, then the same number of walkers goes back and forth between them.
5. Somebody simplifies the rules to "always go up, never down". What does their walker find, and why isn't that the posterior?

<details>
<summary>Hint</summary>

For 4, assume that h is the smaller one. Which of the two directions is then always accepted?

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Where does τ come from?** Six members have thrown 50 times each. Their rates: 10, 14, 18, 24, 26 and 28 %. Take σ² = 0.16 for a single throw.

1. Calculate the mean and the variance of the six rates (divide by 5).
2. Which variance would you get if all were equally good, and only chance were at work?
3. What's left over for τ²? How large are τ and λ?
4. Calculate the six estimates with partial pooling.
5. In another club, the variance in (1) is *smaller* than the one in (2). What comes out for τ? Is it then proven that all are equally good? What does a Bayesian model do better here?

<details>
<summary>Hint</summary>

Variances of independent sources add up: observed = real differences + chance.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** An association has compared the pass rates of 30 driving schools. Exactly one of these statements from the invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The new theory course has p = 0.03. So it's better than the old one with a probability of 97 %."
>
> **B.** "R-hat was 1.4, but the mean looked plausible. So we used the result."
>
> **C.** "School 12 has the best pass rate of all: 4 of 4. We recommend it."
>
> **D.** "We estimated all 30 schools together. School 12 is at 74 % (55 to 89 %), and the average of all schools is 68 %. So we can't say yet whether it's better than the others."
>
> **E.** "First we looked at the results, and then we chose a prior that fits them well. This made the intervals pleasingly narrow."
>
> **F.** "Our interval is narrower than the one from the classical method. So our model is more correct."
>
> **G.** "With Bayes, you may look at any time. So we stopped as soon as it was 95 % certain that the course helps. Our rate of false alarms is therefore 5 %."
>
> **H.** "We evaluated each school on its own. Two of the 30 are significantly below the average (p below 0.05). These two have to improve."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For H: how many such schools do you expect if all 30 are equally good?
4. For D: what would the estimate be closer to if school 12 had had 400 students, and 74 % of them had passed?

<details>
<summary>Hint</summary>

For G, go back to the two promises in Section 3.3. Which one is being claimed here?

</details>
