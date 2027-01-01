# 26 — Concepts: What would have happened otherwise? (Causal inference)

Companion to [the brief](26_causal-inference-propensity-score-matching.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In [project 13](../13_hypothesis-testing-ab-and-neural-data/CONCEPTS.md), a coin decided who gets which version. That's why the comparison was fair. Here, there's no coin: people chose for themselves. This document explains what goes wrong then, and how far you can repair it. You need the logistic regression from [project 06](../06_logistic-regression-customer-churn/CONCEPTS.md), Sections 2 and 3, but this time for an unusual purpose.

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
| 1 Naive comparison | Why can't you simply compare? | two versions of a person, common causes | 1 |
| 2 Propensity score | How likely was this choice? | one number instead of many features | 2 |
| 3 Overlap | Is there anyone to compare with? | regions without an answer | 3 |
| 4 Matching | How do you find a twin? | nearest neighbour, caliper, balance | 4 |
| 5 Effect | What did it do for them? | ATT, ATE, uncertainty | 5 |
| 6 Other methods | Do other ways lead to the same place? | weights, regression | 6 |
| 7 Love plot | Are the groups really alike now? | SMD before and after | 7 |
| 8 Limits | What can't you know? | hidden causes, how strong | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | – | 7.1 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ 20 people need 95 minutes on average, and 80 people need 130. What's the average of all 100?
2. ✏️ Why does a coin flip make two groups comparable, even in properties that nobody has measured? (Project 13)
3. ✏️ A logistic regression gives $z = 0$. What's the probability?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The whole field, easy to read | Scott Cunningham, *Causal Inference: The Mixtape* (free online) | "Potential Outcomes", "Directed Acyclic Graphs" and "Matching" |
| Short and precise | Peter Austin (2011), *An Introduction to Propensity Score Methods* | all of it |
| Arrows and common effects | Hernán & Robins, *Causal Inference: What If* (free online) | chapters 1–3 and 6–8 |
| The original | Rosenbaum & Rubin (1983), *The central role of the propensity score* | sections 1 and 2 |

---

# Part B — Concepts

**The example.** At the bottom of a mountain, there's a small station that lends hiking sticks. Many people take a pair, others don't. At the top, at the hut, somebody writes down how long each of them needed. The owner of the station wants to know: do sticks make you faster?

---

## 1. Why can't you simply compare?

*prepares **Milestone 1***

### 1.1 The sticks that make you slow

**The question.** The owner compares the two averages. With sticks, the hikers needed 123 minutes, and without them 109. So sticks make you 14 minutes *slower*? Should he close his station?

Let's look more closely. The list also contains the age:

| | With sticks | Without sticks |
|---|---|---|
| under 50 | 20 people, 95 min | 80 people, 100 min |
| 50 and older | 80 people, 130 min | 20 people, 145 min |

Look at each row on its own. The younger people are 5 minutes faster with sticks, and the older ones even 15 minutes. So sticks help *everyone*. And still, the group with sticks is slower on average!

There's no trick here. The group with sticks consists mostly of older people, and older people need longer, with or without sticks. So the owner hasn't compared "with" and "without". He's compared old and young. You've met this effect as Simpson's paradox in project 16, Section 6.3.

### 1.2 The hiker who exists twice

What would a fair comparison look like? You'd need each hiker twice: once with sticks and once without, on the same day, with the same weather. The difference would be the effect for this person. Let's write it like this:

- $Y_1$ is the time that this person needs *with* sticks,
- $Y_0$ is the time that the *same* person needs without them.

Each person has both numbers, like two sealed envelopes. But you may only ever open one of them. Whoever took sticks shows you $Y_1$, and $Y_0$ stays closed forever. That's the basic problem of every question about causes. It isn't about having too little data. Half of the data *can't exist*.

What you actually want to know is the average of $Y_1 - Y_0$ for the people who took sticks. This is called the **average treatment effect on the treated**, or ATT. ("Treatment" comes from medicine. Here, it means the sticks.)

And what does the owner calculate with his two averages? Let's take it apart. The people with sticks needed 123 minutes. Without sticks, *the same people* would have needed (20 · 100 + 80 · 145)/100 = 136 minutes. And the others needed 109:

$$123 - 109 = (123 - 136) + (136 - 109)$$

On the left is the naive comparison: +14. On the right, the first bracket is the real effect: −13 minutes. And the second one is +27 minutes. It has nothing to do with sticks. It's the difference between the two groups that would have been there *anyway*. This is called the **bias**. In general:

**naive difference = effect + difference that was there anyway**

With a coin flip, the second part is zero on average, because both groups are then equally old, equally fit and equally tired. Without one, you have to find out where this difference comes from.

(Of course, the 136 is a trick. We could only calculate it because we assumed that within a row of the table, the two groups are comparable. This assumption will follow us until Section 8.)

### 1.3 Who belongs on the list of suspects?

Something that influences *both* the choice and the result is called a **confounder**, a common cause. Age makes you take sticks, and age makes you slow. Only such common causes create a false effect.

But not everything that has to do with the matter is a confounder:

![Three small graphs. Common cause: age points to sticks and to time. Step on the way: sticks point to breaks, and breaks to time. Common effect: sticks and fitness both point to reaching the hut.](img/arrows.svg)

- **A common cause** must be taken into account. Otherwise, you compare old with young.
- **A step on the way** mustn't be. People with sticks perhaps take fewer breaks, and *that's why* they're faster. If you compare only people with the same number of breaks, you remove exactly the effect that you're looking for.
- **A common effect** mustn't be either. If you only ask people who've reached the hut, then those without sticks are especially fit, because the others have given up. So by choosing them, you've *created* a difference.

There's a simple question that helps: **was it already fixed before the choice?** Age, backpack and weather: yes. Breaks, and arriving: no. Whatever comes afterwards doesn't belong in the adjustment.

**In BCI:** a clinic compares stroke patients who train with a BCI with others who don't. But who takes part? Often the younger and more motivated ones, and those whose stroke was not so long ago. They'd have recovered better anyway. That's the second bracket.

**🔒 Milestone 1 — your naive number.** What's your treatment, what's your outcome, and when was each of them fixed? For each suspect on your list, write two sentences: why does it influence the choice, and why does it influence the result? In which direction does it push the naive number, up or down? Is there something in your table that only happened *after* the treatment?

**A reviewer would ask:** "Imagine that the treatment did nothing at all. What would your two averages look like?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Some hikers book a guide. Beginners: 90 with a guide need 200 minutes, 10 without one need 230. Experienced hikers: 10 with a guide need 150 minutes, 90 without one need 160. (a) Calculate the naive comparison. (b) What's the effect in each of the two groups? (c) How long would the people with a guide have needed without one? Calculate the ATT from this. (d) Split the naive number into effect and bias. (e) Is "number of photos taken on the way" a confounder?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 and 🔥 1.3 (Part D).

---

## 2. How likely was this choice?

*prepares **Milestone 2***

### 2.1 Too many drawers

**The question.** With one suspect, it was easy: compare young with young, and old with old. But what if age, backpack, experience, weather and ten other things play a role?

Then you'd have to form groups in which *everything* is the same. With 10 features with 3 levels each, that's $3^{10} = 59{,}049$ drawers. Most of them are empty, and in many others, there's only one person. You can't compare anything there.

### 2.2 One number is enough

In 1983, Rosenbaum and Rubin had a surprising idea. You don't need people who are alike in everything. It's enough if they had the *same probability* of taking sticks. This probability is called the **propensity score**:

$$e(x) = P(T = 1 \mid x)$$

$T = 1$ means that somebody took sticks, and $x$ stands for all the features of this person. So a 70-year-old with a backpack of 12 kilos might have the score 0.83, and a 30-year-old with 6 kilos 0.07.

Why is that enough? Take all the people with the score 0.3. Each of them took sticks with a probability of 30 %, no matter how old they are or what they carry. So *within this group*, it was like a lottery with a 30 % chance to win! Therefore, among the old ones, 30 % have sticks, and among the young ones 30 % as well. So the people with and without sticks in this group are equally old on average, and carry the same weight. Only a coin could have done it better. (You can prove it in Exercise 2.3.)

But be careful: this holds on *average*, not for each single pair. A 30-year-old with 13 kilos and a 45-year-old with 7 kilos can have the same score. They're no twins at all. The differences only cancel each other out in a large group.

### 2.3 How do you get this number?

With a logistic regression, as in project 06. But the target is the *choice* (sticks or not), and not the result. The time at the top mustn't appear here at all.

And the aim is different from usual. Normally, you want to predict as well as possible. Here, a perfect prediction would be a catastrophe! If the model always knows for sure who takes sticks, then everybody with the score 1 has them, and nobody with the score 0 does. Then there's nobody left to compare. So don't look at the accuracy or the AUC. The only thing that counts is whether the groups are alike afterwards (Sections 4 and 7).

Which features belong in the model?

- **In:** everything that influences both the choice and the result.
- **Also in:** what only influences the result (such as the group size). It makes the estimate calmer.
- **Out:** what only influences the choice, for example whether somebody knows the man at the station. It doesn't repair anything, and it makes the scores more extreme.
- **Never in:** what only happened after the choice.

**In BCI:** if patients and healthy people were recorded on two different devices, then the device predicts the group perfectly. All the scores are 0 or 1. No method in the world can then separate the illness from the device. (Project 11, Section 8.)

**🔒 Milestone 2 — your score.** Which features go in, and which one did you leave out on purpose? For each one: confounder, only result, or only choice? What do your two distributions look like, and what would they look like if a coin had decided? Do you need squares or combinations of features, and what would tell you so?

**A reviewer would ask:** "Why is this variable in the model? Was it fixed before the treatment?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) What's the propensity score of the beginners and of the experienced hikers in Exercise 1.1? (b) A colleague is proud: her model recognizes with an AUC of 0.99 who takes sticks. Why is this bad news? (c) In or out: age, weight of the backpack, number of breaks, weather in the morning, whether the person lives next to the station? (d) Why is the target of this logistic regression "has taken sticks" and not "time"? (e) Two people have the score 0.4, but one of them is 25 and the other 60. Is this a mistake?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 and 🔥 2.3 (Part D).

---

## 3. Is there anyone to compare with?

*prepares **Milestone 3***

### 3.1 The empty region

**The question.** For a 75-year-old with a backpack of 14 kilos, how long would it have taken without sticks?

Nobody knows. In the list, practically everyone like this has sticks. So there's nobody whose envelope $Y_0$ was opened. The data is *silent* on this question.

I've let a computer draw 1,000 hikers, and calculated the score of each one:

![Two histograms of the propensity score, one pointing up and one pointing down. The 686 hikers without sticks mostly have scores below 0.4. The 314 hikers with sticks are spread between 0.05 and 0.95. Above 0.8, there's hardly anyone without sticks.](img/overlap.svg)

Between 0.1 and 0.7, there are enough people in both groups. Here, you can compare. Above 0.8, there are 19 hikers with sticks, but only 7 without them. Here, it gets thin. The region in which both groups occur is called **common support** or **overlap**.

### 3.2 What happens if you ignore it?

Every method will give you a number, even for the empty region. But where does it come from?

- **Pairs** take a partner who's far away. So a 75-year-old gets a 55-year-old as a "twin".
- **Weights** let a single person speak for 30 others.
- **A regression** simply extends its line into the empty region. If the line is a curve in reality, the answer is wrong, and nothing warns you.

So in the empty region, the answer doesn't come from the data but from the assumption.

### 3.3 The honest way out

Cut off the region in which there's nobody to compare with, and *say so*. For example: "We only look at hikers with a score between 0.1 and 0.8." With this, your question has changed! Now your answer only holds for these people. That's no shame. An exact answer to a smaller question is worth more than a guess for everybody.

Describe in simple words who's been cut off. Not "score above 0.8", but "people over 70 with heavy backpacks".

And there are two kinds of emptiness. If somebody is missing by chance, more data will help. If a *rule* is behind it ("everyone over 75 gets sticks"), no amount of data ever will.

**In BCI:** if the severely paralysed patients in a study all have implanted electrodes, and the slightly paralysed ones all have a cap, then there's no overlap. You can't say how well the cap would work for the severe cases.

**🔒 Milestone 3 — your overlap.** Where does your common region begin and end, and how did you decide this? How many people lie outside, and who are they, in plain words? Does your question change if you leave them out? Is the gap there by chance or because of a rule?

**A reviewer would ask:** "For which people does your result *not* hold?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — These are the numbers of hikers from the picture:

| Score | With sticks | Without sticks |
|---|---|---|
| 0–0.2 | 46 | 318 |
| 0.2–0.4 | 85 | 242 |
| 0.4–0.6 | 103 | 90 |
| 0.6–0.8 | 61 | 29 |
| 0.8–1 | 19 | 7 |

(a) You look for one partner for each hiker *with* sticks, and every hiker without them may only be used once. In which rows does this become a problem? (b) In the last row, hikers without sticks may be used several times. How often is each of them needed on average, and what's the disadvantage? (c) You remove everyone with a score above 0.8. For whom does your result hold? (d) At the station, everyone over 75 gets sticks for free and takes them. Would 10,000 more hikers help you with these people? (e) What would this table look like if a coin had decided about the sticks?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How do you find a twin?

*prepares **Milestone 4***

### 4.1 Pairs

**The question.** You have a score for everyone. How do you make a fair comparison out of it?

With pairs. For each person with sticks, you look for the person without sticks whose score is closest. This is called **nearest-neighbour matching**. All the others without sticks are left out. What remains is a small world in which both groups have the same scores, as if a coin had decided.

You have to make three decisions:

**May a partner be used several times?** If not, each comparison is a new person, and that's good for the calm. But if there are few partners in the upper region, the last ones get bad twins. If yes, every twin is a good one, but then a few people appear in many pairs. If one of them had a bad day, this counts ten times.

**How far away may a twin be?** With the score 0.95, the nearest partner may be at 0.78. That's no twin. So you set a largest allowed distance, the **caliper**. Often, 0.2 spreads of the *log-odds* of the score are used. (Log-odds, because the step from 0.95 to 0.99 is a large one in reality: the odds rise from 19 to 99.) Whoever doesn't find anyone within this distance stays alone and is left out.

**In which order?** If each partner may only be used once, it matters who's allowed to choose first. So mix the order by chance and write down the seed.

### 4.2 Are they really alike?

Now comes the most important step, and it's the one that's most often forgotten. You have to check whether it worked. For each feature, you compare the averages of both groups. But is a difference of 2 years a lot? And 2 kilos? So divide by the spread. Then everything has the same unit. This is the **standardized mean difference**:

$$\text{SMD} = \frac{\bar{x}_1 - \bar{x}_0}{\sqrt{(s_1^2 + s_0^2)/2}}$$

$\bar{x}_1$ and $\bar{x}_0$ are the averages of the feature with and without sticks, and $s_1$ and $s_0$ the spreads. So it's simply Cohen's d from project 02, but for a *feature*, not for the result. An example: the hikers with sticks are 52.4 years old on average, and the others 42.5. That's 0.84 spreads. After the matching, it's 0.03. As a rule of thumb, everything below 0.1 is good.

Why not simply use a p-value? Because it also depends on the number of people. After the matching, you have fewer of them, so the p-value rises, even if the groups are just as different as before. Then "no longer significant" means nothing at all.

### 4.3 Don't look at the result yet

While you're trying out features, calipers and orders, don't calculate the effect. Only look at the balance. Otherwise, you'll keep trying until you like the effect, perhaps without noticing it yourself. First build the comparison, then open the envelope. It's the same rule as with the test set.

**In BCI:** if you compare 20 patients with healthy people, look for a partner of the same age and sex for each patient. That's matching, only by hand. And it should happen *before* the recording.

**🔒 Milestone 4 — your pairs.** With or without reuse, which caliper, and why? How many of the treated people have found no partner? Who are they? What do your SMDs say before and after? If one of them is still above 0.1: what will you change, and how do you make sure that you don't look at the effect while doing so?

**A reviewer would ask:** "How many versions did you try before this one, and did you already know the effect?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Four hikers with sticks have the scores 0.80, 0.60, 0.35 and 0.95, and need 128, 112, 96 and 150 minutes. Six hikers without sticks:

| Score | Minutes |
|---|---|
| 0.10 | 88 |
| 0.30 | 99 |
| 0.38 | 104 |
| 0.55 | 118 |
| 0.62 | 121 |
| 0.78 | 139 |

(a) Find a partner for each hiker with sticks. The distance may be at most 0.05, and each partner may only be used once. (b) Calculate the effect from the pairs. (c) Compare it with the naive difference. (d) Who stays alone, and what does that mean for your answer? (e) Before the matching, the ages are 52 and 43 years, with the spreads 11 and 13. Afterwards, they're 50.5 and 50.1, with the same spreads. Calculate both SMDs.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. What did it do for them?

*prepares **Milestone 5***

### 5.1 The average of the pairs

**The question.** The pairs are found, and the groups are alike. What's the answer now?

It's simple. For each pair, calculate "with minus without", and then take the average. I've done this with the 1,000 computer hikers. The naive difference was +8.6 minutes: sticks make you slow. With 259 pairs, it's −11.9 minutes: sticks make you *faster*. The sign has turned around! And because I've built this world myself, I know the truth: for these people, it's −12.6.

How certain is it? The differences of the pairs scatter with 14.7 minutes, because two "twins" are different people after all. So the average of 259 pairs has the uncertainty $14.7/\sqrt{259} = 0.9$ minutes.

💡 This simple formula is only correct if each partner is used once. If you reuse partners, the pairs aren't independent any more, and even the bootstrap is known to fail for this method. Then use the formula of Abadie and Imbens, which some packages calculate.

### 5.2 The effect for whom?

Look at the table in Section 1.1 again. Young people gain 5 minutes, and older ones 15. So there isn't *one* effect. It depends on whom you take the average over:

| Name | Average over | Question | Result |
|---|---|---|---|
| ATT | those with sticks | Did it help them? | −13 |
| ATE | everybody | What if all took sticks? | −10 |
| ATU | those without | Would it help them, too? | −7 |

For the ATT: 20 young people with −5 and 80 older ones with −15 give (20 · (−5) + 80 · (−15))/100 = −13. All three are correct. They only answer different questions.

Matching, as in Section 4, gives the ATT, because you look for a partner for each person *with* sticks. If the owner asks, "Should I give sticks to everyone?", then it's the wrong number for him.

### 5.3 The ones without a twin

In my world, 55 of the 314 hikers with sticks found no partner. On average, they were 64 years old, and the sticks would have helped *them* the most (−16.6 minutes). So by leaving them out, my result has become a bit too small: −11.9 instead of −12.6. It's not wrong. But it's the effect for those *who have a twin*. Say it exactly like this.

**In BCI:** "the training improved the patients by 10 points." Does this hold for the patients who wanted the training, or for everyone? Before a clinic buys the device for everybody, that's the question.

**🔒 Milestone 5 — your effect.** Put the naive number and the number from the pairs next to each other. By how much do they differ, and which suspect explains most of it? For whom exactly does your number hold? How large is the uncertainty? And is the effect *important*, and not only different from zero?

**A reviewer would ask:** "Is this the effect for the treated people or for everybody? What's the difference here?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — Use the guides from Exercise 1.1. (a) Calculate ATT, ATE and ATU. (b) Which of them answers: "Was the money for the guides well spent?" And which one: "Should a guide be compulsory for everybody?" (c) 64 pairs have an average difference of −9 minutes with a spread of 12. Calculate the uncertainty and a 95 % range. (d) 30 % of the treated people found no partner. Which sentence must be in your report? (e) Can the ATT be positive and the ATU negative? Invent an example.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Do other ways lead to the same place?

*prepares **Milestone 6***

### 6.1 Weights: one person speaks for several

**The question.** Matching throws away many people. Can't you use all of them?

Yes, with weights. Look at the table in Section 1.1 again. Among the young people, only 20 of 100 took sticks. So each of these 20 speaks for 5 young people: for themselves, and for four others who didn't take any. Among the older ones, it's 80 of 100, so each one speaks for 1.25. In general, a person with sticks has the weight $1/e$, and a person without sticks $1/(1 - e)$. This is called **inverse probability weighting** (IPW). Rare cases count more.

Let's check it. With sticks: 20 young people with the weight 5 and 95 minutes, and 80 older ones with the weight 1.25 and 130 minutes:

$$\frac{100 \cdot 95 + 100 \cdot 130}{200} = 112.5$$

Without sticks, it's 80 young people with the weight 1.25 and 100 minutes, and 20 older ones with the weight 5 and 145:

$$\frac{100 \cdot 100 + 100 \cdot 145}{200} = 122.5$$

The difference is −10, and that's exactly the ATE from Section 5.2. The weights have created a world in which both groups have the same number of young and older people.

If you want to have the ATT instead, everyone with sticks gets the weight 1, and everyone without them $e/(1 - e)$. Then the people without sticks are made to look like those with sticks.

### 6.2 The danger of large weights

If somebody has the score 0.02 and took sticks anyway, they get the weight 50. Then the result depends on how this one person slept last night. So always look at the largest weights. And calculate for how many people your group *really* still counts:

$$n_{\text{eff}} = \frac{(\sum w)^2}{\sum w^2}$$

With equal weights, that's simply the number of people. In my world, the 686 hikers without sticks only count like 245 after the weighting. That's the price of a weak overlap. It appears here as noise, and with matching as people without a twin.

### 6.3 Regression: calculating what's missing

The third way opens the closed envelope with a model. From all the people *without* sticks, you learn how the time depends on age and backpack. With this model, you predict for everyone *with* sticks: how long would this person have needed without them? The difference from the real time is the effect.

This is calm and uses everything. But it trusts the model. If the time rises faster and faster with age, and you take a straight line, then the prediction for the oldest ones is wrong. And in the region without an overlap, nobody notices.

### 6.4 When do they agree?

![Dot plot of five estimates with their uncertainty. The simple comparison lies at plus 9 minutes. Pairs used once, pairs used again, weights and regression lie between minus 11.6 and minus 12.6, close to the true value of minus 12.6.](img/methods.svg)

Each of the three ways has its own weakness: pairs lose people, weights get noisy, and the regression trusts its line. If all three lead to the same place, then none of these weaknesses has decided the result. That's why one compares them.

If they don't agree, this isn't a catastrophe but a clue. First ask whether they answer the same question. Matching gives the ATT, and simple weights give the ATE. So −13 and −10 may *both* be right! Only if that isn't the reason, look at the overlap, the large weights, and the shape of the model.

And one thing must be clear: all of these methods only use what you've *measured*. If a common cause is missing in your table, they all go wrong together, and in beautiful agreement. That's the topic of Section 8.

**In BCI:** a decoder trained on healthy people can be weighted for patients in the same way: recordings that look like those of patients count more. This is the covariate shift from project 14, Section 8.2.

**🔒 Milestone 6 — your second way.** Which one do you choose, and which weakness does it have that matching doesn't have? Does it answer the same question (ATT or ATE)? What's your largest weight, and how many people does your group still count for? If the two numbers differ: list the possible reasons, and check them one after the other.

**A reviewer would ask:** "If you left out the one person with the largest weight, what would happen to your result?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Again the guides from Exercise 1.1: the score of the beginners is 0.9, and that of the experienced hikers 0.1. (a) Which weight does each of the four groups get for the ATE? (b) Calculate both weighted averages and the ATE. Compare it with Exercise 5.1. (c) Do the same with the weights for the ATT. (d) Your matching gives −28 and your weights give −20. A colleague says: "The results contradict each other, so the method is useless." What do you answer? (e) Four people have the weights 2, 2, 2 and 50. For how many people do they count?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Are the groups really alike now?

*prepares **Milestone 7***

### 7.1 One picture for all features

**The question.** You have ten features, each with an SMD before and after. How do you show this at a glance?

With a **Love plot**. (It's named after Thomas Love, a statistician. It has nothing to do with the heart.) Each feature gets a line, with one dot for before and one for after:

![Dot plot of five features. The standardized difference falls from 0.84 to 0.03 for age, from 0.50 to 0.05 for the backpack, and from 0.25 to 0.01 for hikes per year. For group size and starting time, it was below 0.1 already before. A grey band marks the region below 0.1.](img/love.svg)

Before, age was the largest suspect with 0.84 spreads. Afterwards, all the dots lie in the grey band below 0.1. You also see that the group size never was a problem.

### 7.2 What the picture doesn't show

**Only averages.** Suppose that one group consists of 50-year-olds, and the other half of 20-year-olds and half of 80-year-olds. The averages are the same, and the SMD is 0. But these are completely different people! So also compare the spreads, or look at the two histograms of the most important features.

**Only what you've measured.** A perfect Love plot says: the groups are alike in these five features. It says nothing about a sixth one that isn't in the table. With a coin flip, the sixth one would be balanced as well. That's the difference, and no picture can remove it.

### 7.3 If a dot stays outside

Then your model for the score has missed something. Add a square (age²) or a combination (age times backpack), or make the caliper narrower. Then look again. This loop is allowed, as often as you like, because you're only looking at the features here. The result is still in its envelope.

**In BCI:** the same picture belongs in every study with two groups: age, sex, medication, tiredness, time of day, signal quality. If one dot is far to the right, the reader immediately knows where the difference could also come from.

**🔒 Milestone 7 — your picture.** In which order do you put the features, so that the picture tells something? Where do you draw the line, and where does it come from? Is there a feature that has become *worse*, and why can this happen at all? For which feature do you show the whole distribution?

**A reviewer would ask:** "Which important variable is missing in this picture?"

**✏️ Exercise 7.1** · *Milestone 7 · quick* — (a) The SMDs before and after: age 0.90 and 0.04, backpack 0.50 and 0.18, group size 0.05 and 0.12. What's good, what isn't, and what do you try next? (b) A report says: "Before the matching, the ages differed significantly (p = 0.001, 1,000 people). Afterwards, they no longer did (p = 0.3, 60 people). So the groups are now balanced." What's wrong with this? (c) The mean age of both groups is 48, but one of them has a spread of 5 and the other one of 18. What does the SMD say, and what do you say?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. What can't you know?

*prepares **Milestone 8***

### 8.1 The sentence on which everything rests

**The question.** The groups are alike, and three methods agree. Is it proven now that sticks make you faster?

No. Everything up to here has rested on a silent assumption:

**among people with the same features, it was a matter of chance who took sticks.**

It's called **unconfoundedness** (or ignorability). In other words, there's no common cause that's missing in the table. It can't be tested with the data, because the data doesn't contain what would be needed for it. You can only argue for it.

Let me show you how treacherous this is. Suppose that a quarter of all people have bad knees. They take sticks more often, and they're 15 minutes slower. But nobody has asked about knees. I've built exactly such a world, in which the truth is −12.3 minutes. What do the methods say?

| Method | Result |
|---|---|
| pairs, used once | −7.2 |
| pairs, used again | −8.1 |
| weights | −8.1 |
| regression | −7.3 |

They agree wonderfully, and they're all wrong by 4 to 5 minutes. The Love plot is perfect, too. Nothing in the data gives you a hint.

### 8.2 How bad can it be?

You can't see the hidden cause. But you can calculate how strong it would have to be. In the simplest case, the error is:

**error = difference in the shares · effect on the result**

In my world, 42 % of the people with sticks have bad knees, and only 14 % of their partners. With 15 minutes for the knees, that's (0.42 − 0.14) · 15 = 4.2 minutes. That's exactly what's missing above.

Now turn the question around: *how strong would a hidden cause have to be to explain my whole result?* If the sticks really did nothing, then the 8 minutes would have to come from something else. For example, from a property that's 40 points more frequent among people with sticks, and that makes them 20 minutes faster. Does something like this exist, and could you have overlooked it? If you can't think of anything, your result is strong. Such an estimate is called a **sensitivity analysis**.

Also think about the direction. Bad knees make the sticks look *worse* than they are. So they can't be the reason for the good result. They only hide a part of it.

### 8.3 Two tests that can at least warn you

- **A result that can't be affected.** The way from the car park to the station is *before* the sticks. So they can't have any influence on the time for it. If people with sticks are still slower there, even after the matching, then the groups differ in something that you haven't measured.
- **A treatment that does nothing.** Suppose that the station also lends out hats. If people with hats seem to be faster as well, then something's wrong with your comparison.

If such a test turns out badly, you know that something's wrong. If it turns out well, it's a good sign, but no proof.

### 8.4 How do you write this honestly?

A good section about limits doesn't contain general phrases such as "correlation isn't causation". It names *names*: which cause could be missing? In which direction would it push? How strong would it have to be? And which additional data, or which experiment, would decide the question? For the sticks, by the way, there's a very simple one: a coin at the station.

**In BCI:** in studies with patients, the hidden causes are often motivation, sleep, medication, and help from the family. All of them influence who takes part *and* how somebody improves. That's why clinics insist on random assignment, even if it's expensive.

**🔒 Milestone 8 — your limits.** Name the most dangerous missing cause in your data, as concretely as possible. Who'd have known it? Which direction does it push in? How strong would it have to be to turn your result into zero, and do you find this plausible? Is there something in your table that the treatment can't have influenced, and that you could use as a test?

**A reviewer would ask:** "Convince me that you've looked for a reason why you could be wrong."

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) After the matching, 40 % of the people with sticks are ambitious athletes, but only 25 % of the others. Nobody has measured this. Ambitious people are 20 minutes faster. In which direction and by how much is the result wrong? (b) You've found an effect of −12 minutes. What would it be without this error? (c) "Four methods give almost the same result, so there's no hidden cause." What's wrong with this? (d) After the matching, the people with sticks also need 3 minutes longer for the way *before* the station. What do you conclude? (e) Which single change to the study would make this whole section superfluous?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2, 🔥 8.3 and 🔥 8.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. How can sticks help everyone and still look harmful on average? (§1)
2. What are $Y_1$ and $Y_0$, and why can you never see both? (§1)
3. Which three roles can a third variable have, and which one do you adjust for? (§1)
4. Why is one single number enough to compare people fairly? (§2)
5. Why is a perfect prediction of the treatment bad? (§2)
6. What do you do with people for whom there's no counterpart? (§3)
7. What's a caliper, and what happens to those who don't find anyone? (§4)
8. Why do you check the balance with the SMD and not with p-values? (§4)
9. What's the difference between ATT and ATE? (§5)
10. Why can a single person ruin the weighted result? (§6)
11. What does a perfect Love plot *not* prove? (§7)
12. Why can't the most important assumption be tested? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Draw the arrows.** Which role does each of these play for the question "do sticks make you faster": common cause, step on the way, common effect, only choice, or only result?

1. A forecast of rain in the morning. (Then more people take sticks, and everybody walks more slowly.)
2. How tired the arms are at the top.
3. A poster for the station that only hangs at one of the two car parks. Both car parks are equally far away.
4. Whether somebody writes in the guest book at the hut. Fast people do, and people with sticks do, because the owner asks them to.
5. Whether a dog comes along that always wants to sniff at everything.
6. For which of the five do you have to adjust? For which ones would it do harm?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **What belongs in the score?** Create 600 people with three independent features, each with the mean 0 and the spread 1. A influences both choice and result, B only the choice, C only the result. The true effect is −10.

1. Estimate the effect with weights (ATT). Use a score with only A, then with A and B, and then with A and C.
2. Repeat this 300 times with new people. Is the average right in all three cases?
3. Compare the scatter of the three versions. Which one is the calmest, and which the wildest?
4. Explain both with the picture of the overlap.

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Limits instead of a number.** For 90 % of the treated people, there's a good overlap, and the effect is −12 minutes. For the other 10 %, there's nobody to compare with.

1. Why can't you simply report −12 as the ATT for everybody?
2. Nobody believes that sticks save more than 40 minutes or cost more than 20. Between which two values does the ATT lie for sure?
3. What happens to these limits if 30 % of the people have no counterpart?
4. Which information would make the limits narrower?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **First come, first served.** Two people with sticks have the scores 0.50 and 0.52. Two people without sticks have 0.51 and 0.40. Each partner may only be used once.

1. The person with 0.50 chooses first. Which pairs are formed, and what's the sum of the distances?
2. Now the person with 0.52 chooses first. What's the sum now?
3. Partners may be used several times. What's the sum, and what's the price?
4. With a caliper of 0.05: what happens in the cases (1) and (2)?
5. Why isn't the smallest sum always the best solution for the *features*?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Three questions, three numbers.** Use the table in Section 1.1.

1. The owner lends sticks for 5 euros. He wants to advertise: "Our customers save … minutes." Which number is allowed?
2. He thinks about giving sticks to everyone for free. For how many people does something change, and by how much on average?
3. Calculate how the ATE follows from ATT and ATU.
4. Next year, mostly young people come. Which of the three numbers change, although the sticks are the same?
5. What does this mean for a study that was done in a different country?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **One person stands for fifty.** Four people with sticks have the scores 0.5, 0.5, 0.5 and 0.02, and need 110, 114, 112 and 180 minutes.

1. Calculate the four weights and the weighted average.
2. For how many people does this group really count?
3. The last person had twisted their ankle on that day. Calculate the average without them.
4. You cut off all weights at 10. What's the average now? What have you bought with this, and what have you paid?
5. Which region of the overlap picture does this person come from?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Same average, different people.** Group A consists of four 50-year-olds. Group B has the ages 20, 80, 20 and 80. Both walk without sticks. The time is $100 + 0.02 (a - 45)^2$ minutes, where $a$ is the age.

1. What's the SMD of the age?
2. Calculate the average time of both groups.
3. How large is the false "effect" if A is the group with sticks, and the sticks do nothing?
4. Which additional feature would you put into the Love plot, so that this becomes visible?
5. For which relationship between age and time would the equal average be enough?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **How strong would it have to be?** You've found −8 minutes, and a reviewer says: "There's surely something behind it that you haven't measured."

1. The hidden property makes a person k minutes faster. By how many points must its share differ between the two groups so that it explains all of the 8 minutes? Calculate this for k = 10, 20 and 40.
2. Your strongest *measured* feature differs by 30 points and has an effect of 12 minutes. What's the largest error that a hidden cause of this strength could make?
3. Compare (1) and (2). What do you answer the reviewer?
4. Why is this argument honest, but no proof?

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **The hut that hides the truth.** This time, a coin really decides: 500 people get sticks, and 500 don't. Half of each group is fit. Fit people need 100 minutes, and the others 140. Sticks save everyone 10 minutes. But not everybody gets there: fit people always do, the others in 80 % of the cases with sticks, and in only 40 % without them. Times are only measured at the hut.

1. How many people of each kind arrive?
2. What's the average time at the hut in each group, and the difference?
3. Why is it wrong, although the coin was fair?
4. Show that the right number appears again if you compare fit with fit, and unfit with unfit. What do you have to know for this?
5. In a BCI study, only people who reach 70 % in the training are evaluated. Explain the danger with this example.

<details>
<summary>Hint</summary>

Draw arrows: what influences whether somebody arrives? You only look at people with one particular value of this variable.

</details>

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Why one number is enough.** Look at all people with the same propensity score p.

1. There are $n_A$ people of type A and $n_B$ of type B among them, and both types have the score p. How many people of each type have sticks on average? Show that the share of A is the same with and without sticks.
2. Extend this to as many types as you like, and say in one sentence what's been proven.
3. Show that you mustn't use a coarser number: if a group contains two types with *different* scores, the shares are no longer the same.
4. So what happens if your model for the score is wrong? How would you notice it?
5. The theorem says nothing about a feature that isn't included in x. At which point of your proof would it fail?

<details>
<summary>Hint</summary>

For 1, multiply the number of people by the probability. For 3, try 100 people of each type with the scores 0.2 and 0.6.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **Two chances.** You want to know the average time if *everybody* took sticks. You have a model m(x) that predicts the time with sticks, and the score e(x). Combine them: for each person, calculate $m(x) + \frac{T (Y - m(x))}{e(x)}$, and take the average of all.

1. Describe in words what the second part does.
2. Show: if m is right, then the second part is zero on average, whatever you use for e.
3. Show: if e is right, the result is right on average, whatever you use for m.
4. Test it with the table in Section 1.1: take the silly model m = 120 for everyone, and the correct scores 0.2 and 0.8. Do you get 112.5?
5. This is called "doubly robust". Against what does it *not* protect you?

<details>
<summary>Hint</summary>

For 3, take one type of person with the score e. What's the average of T·(Y − m)/e over many such people?

</details>

**🔥 Exercise 8.3** · *Milestone 8 · extra hard* — **The unfair coin.** In 100 pairs, the person with sticks was the faster one 70 times.

1. Suppose that sticks do nothing, and that within each pair a fair coin decided who got them. How many standard deviations away from the expected value are the 70?
2. Now the coin is unfair: because of a hidden property, one of the two has Γ times as large odds of getting the sticks as the other. In the worst case, this is always the faster one. Show that the person with sticks is then the faster one with a probability of at most Γ/(1 + Γ).
3. Calculate for Γ = 1.5 how many standard deviations the 70 are away in this worst case.
4. At which Γ does the result disappear (less than 1.645 standard deviations)?
5. Put your result into a sentence that a person without statistics understands. Is it a strong or a weak result?

<details>
<summary>Hint</summary>

If the odds for the faster one are Γ to 1, the probability is Γ/(1 + Γ). The number of such pairs is binomially distributed.

</details>

**🔥 Exercise 8.4** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. It's about whether a tutoring course improves the results in an exam. Find it, and explain for each of the others what's wrong.

> **A.** "Participants got 8 points more than the others. So the course brings 8 points."
>
> **B.** "Our model for the propensity score reaches an AUC of 0.97. So the adjustment is especially accurate."
>
> **C.** "We also adjusted for the number of hours that people studied in the weeks *after* the course began, so that only the pure effect of the course remains."
>
> **D.** "After the matching, no feature differs significantly any more (40 pairs). So the groups are balanced."
>
> **E.** "Matching gives +5 points and weighting +3. One of the two must be wrong."
>
> **F.** "With 210 of 260 participants, we found a partner, and all SMDs are below 0.08. For them, the effect is +4.1 points (2.3 to 5.9). We didn't measure motivation. It would have to differ by 40 points between the groups and be worth 10 points in the exam to explain this."
>
> **G.** "Three methods agree, and so a hidden cause can be ruled out."
>
> **H.** "For the 12 best students, there was no comparison person. We used the regression to calculate their effect: +11 points. So the course helps the best ones the most."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For E: name a harmless reason and a worrying one.
4. For F: check the calculation with the 40 points.

<details>
<summary>Hint</summary>

For each sentence, ask: which of the two envelopes was opened, and where does the other number come from?

</details>
