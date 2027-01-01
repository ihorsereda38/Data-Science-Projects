# 30 — Concepts: Fair to whom?

Companion to [the brief](30_fairness-bias-ethics-ml-audit.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In all projects so far, you've asked: how good is my model? Here, you ask: *for whom* is it good, and who pays for its mistakes? The calculations are simple. You'll be finished with them quickly, and then a question remains that no formula can answer. You need the four fields of hits and false alarms ([project 06](../06_logistic-regression-customer-churn/CONCEPTS.md), Section 5) and the idea of a hidden cause ([project 26](../26_causal-inference-propensity-score-matching/CONCEPTS.md), Section 1).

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
| 1 The gap | Who is suspected by mistake? | false alarms per group, uncertainty, labels | 1 |
| 2 Definitions | What could "fair" mean? | demographic parity, equalized odds, predictive parity | 2 |
| 3 Impossibility | Why not everything at once? | base rates, areas | 3 |
| 4 Proxies | Is it enough to leave out the group? | features that give it away | 4 |
| 5 Before training | Can you repair the data? | reweighing | 5 |
| 6 During training | Can the model learn to be fair? | a price for unfairness | 6 |
| 7 After training | Can you move the thresholds? | thresholds per group, Pareto frontier | 7 |
| 8 Memo | Who decides what's fair? | costs, feedback loops, reasons | 8 |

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

1. ✏️ 50 people are really ill, and 200 are healthy. A test raises the alarm for 40 of the ill and 20 of the healthy. Calculate the hit rate (TPR), the false alarm rate (FPR) and the precision.
2. ✏️ What does it mean if a risk score is *calibrated*? (Project 09, Section 9)
3. ✏️ In a test with 25 people, you measure a rate of 20 %. How uncertain is it, roughly?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Everything in this project | Barocas, Hardt & Narayanan, *Fairness and Machine Learning* (free online) | chapters 1–3 |
| Milestone 3, for comparison *after* your own attempt | Chouldechova (2017), *Fair Prediction with Disparate Impact* | section 2 |
| Who doesn't appear in EEG studies | Louis et al. (2022), [*Hair me out*](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9774030/) (free online) | all |
| How to build fairness into training | Fairlearn documentation (free online) | user guide, "Mitigation" |

---

# Part B — Concepts

**The example.** Rosa runs a tool library: whoever lives in the town can borrow drills, saws and ladders for free. But about a quarter of the loans end badly. The tool comes back broken or weeks too late. So a model is supposed to estimate the risk in advance. Whoever is *flagged* has to leave a deposit of 50 €. There are two districts: **Hill** and **River**. In River, problems occur more often. And one day, somebody from River comes to the counter and asks: "Why do we always have to pay?"

---

## 1. Who is suspected by mistake?

*prepares **Milestone 1***

### 1.1 Look at the harmless ones

**The question.** Rosa's model doesn't know the district at all. It only knows the kind of tool, the length of the loan, earlier problems, the distance to the library, and the years as a member. Can it be unfair, then?

To find out, she looks back at a year of loans. She only takes the people who *returned everything without a problem*. None of them deserved a flag. So how often did they get one anyway?

![Two bar charts of the risk scores of harmless people, with a dashed threshold at 0.35. In Hill, most scores are low, and 8 percent are flagged by mistake. In River, the scores are spread further to the right, and 33 percent are flagged by mistake.](img/gap.svg)

In Hill, 8 % were suspected by mistake. In River, 33 %. So an honest person from River has to leave a deposit four times as often as an honest person from Hill. And the model has never seen the word "River"!

This number is the **false positive rate** (FPR), separately for each group. Its counterpart is the **false negative rate**: how many of the real problems were overlooked? In River 33 %, in Hill 72 %. So there's a second unfairness, in the opposite direction: whoever breaks a drill in Hill usually gets away with it.

### 1.2 One number for everybody hides it

The accuracy of the model is about 73 %. That's in the report, and it sounds all right. But an average over all people doesn't tell you *who* gets the mistakes. So the first step of each fairness check is always the same: calculate every number separately for each group.

With this, the groups become smaller, and the numbers more uncertain. If you have only 40 harmless people in a group, and 8 of them were flagged, then the rate is 20 %, give or take 6. So always write down the number of people and an interval. Otherwise, you're comparing noise.

### 1.3 Is the label even true?

Now it gets uncomfortable. The model learns from "a problem was recorded". But that isn't the same as "there was a problem"!

Suppose that the people at the counter check tools from River more thoroughly, because "there's always something wrong with them". Then they find more damage there. This goes into the data, the model learns it, more people from River are flagged, they're checked even more thoroughly … So the gap in the data could partly have been *made*.

This is called **label bias**. And the nasty thing is: you can't see it in your table. All your numbers, even the false positive rate, are calculated with the recorded label. You can only find out by asking how the data came about.

**In BCI:** a motor imagery decoder with an average accuracy of 80 % may reach 95 % with one person and 55 % with another. [An often quoted estimate](https://link.springer.com/article/10.1007/s10548-009-0121-6) says that 15 to 30 percent of people can't control such a BCI at all. This used to be called "BCI illiteracy", as if it were the fault of the people. Today, many say "BCI inefficiency", and ask what's wrong with the system. So report the results per person, not only the average.

**🔒 Milestone 1 — your gap.** Which decision does a positive prediction stand for, and whom does it harm? How large are the false positive rates per group, with intervals? What exactly does the label in your dataset measure, and what doesn't it measure? Who made the decisions that led to this label? Does your gap have the same direction and size as in the original report, and what could be the reason if not?

**A reviewer would ask:** "Is the gap a property of your model, of the data, or of the world?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — In another town, the model decides about 500 people per district. North: 100 had a problem, and 60 of them were flagged. Of the 400 without a problem, 40 were flagged. South: 200 had a problem, and 150 of them were flagged. Of the 300 without a problem, 90 were flagged. (a) Calculate the false positive rate for both. (b) And the false negative rate. (c) Who suffers from which mistake? (d) Calculate the accuracy of both districts. What would a report conclude that only shows this number? (e) A third district has only 20 harmless people, and 5 of them were flagged. Is this district treated worse than North? Calculate the uncertainty ($\sqrt{p(1-p)/n}$).

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 and 🔥 1.3 (Part D).

---

## 2. What could "fair" mean?

*prepares **Milestone 2***

### 2.1 Three people, three questions

**The question.** The gap has been found. Now everybody says that the model should be "fair". But if you ask three people, you get three different answers:

- **An honest person from River:** "I've done nothing wrong. My risk of being flagged should be just as high as for an honest person from Hill." So the false alarm rate should be the same, and the hit rate too. This is called **equalized odds**.
- **Rosa, at the counter:** "If the model flags somebody, then this should mean the same, no matter where they're from." So among the flagged people, the share of real problems should be the same. This is called **predictive parity** (the same precision).
- **The mayor:** "Both districts should have to pay deposits equally often." So the share of flagged people should be the same. This is called **demographic parity**.

None of them is stupid, and none is biased. They just look at the same table from different sides.

### 2.2 The same table, three ways

Here are the numbers for 1,000 people per district:

| | Hill | River |
|---|---|---|
| had a problem | 200 | 360 |
| … and were flagged | 55 | 240 |
| had no problem | 800 | 640 |
| … and were flagged | 60 | 210 |

Now each of the three gets their number:

| Question | Hill | River |
|---|---|---|
| Hit rate (TPR) | 55/200 = 28 % | 240/360 = 67 % |
| False alarm rate (FPR) | 60/800 = 8 % | 210/640 = 33 % |
| Precision | 55/115 = 48 % | 240/450 = 53 % |
| Flagged share | 115/1000 = 12 % | 450/1000 = 45 % |

Look at this! Rosa is satisfied: a flag means about the same in both districts. The honest person from River is angry, and so is the mayor. And *all three are right*, with the same model on the same day.

If you look closely, they differ in what they divide by. Equalized odds begins with the truth ("among all the harmless people …"). Predictive parity begins with the decision ("among all the flagged people …"). Demographic parity doesn't look at the truth at all.

### 2.3 How do you measure a gap?

Usually as a **difference**: 45 % − 12 % = 33 percentage points. Or as a **ratio**: 12/45 = 0.27. Both are common, but they can look very different. With 1 % and 3 %, the difference is tiny (2 points), and the ratio is dramatic (three times as often). So give both, or explain your choice.

💡 *For the library:* read what exactly it calls "difference". Fairlearn's `equalized_odds_difference` takes the larger one of the two gaps (TPR and FPR). And in the training methods, `difference_bound` limits the distance of each group from the *overall average*, not the distance between the groups. So with two groups, the gap can be up to twice as large as the number that you've set.

**In BCI:** the same three questions exist for a speller that helps people with paralysis. "How often does it overlook what I want?", "if it reacts, can I rely on it?", and "does everybody get equally many letters per minute?" Three people can prefer three different decoders.

**🔒 Milestone 2 — your table.** What are your three (or four) numbers per group, with the number of people and an interval? Which of them are close together, and which aren't? How do you show that no threshold makes all three equal at the same time? (One threshold is only one try. What would be a convincing search?) Which two useless models satisfy demographic parity perfectly?

**A reviewer would ask:** "Who would each of your definitions please, and who would complain?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Use the numbers from Exercise 1.1 (North: 100 problems, 60 flagged; 400 without, 40 flagged. South: 200 problems, 150 flagged; 300 without, 90 flagged). (a) Calculate the flagged share and the precision for both districts. (b) Which of the three definitions is violated, and by how many percentage points each time? (c) How many people in South would have to be flagged for demographic parity, if North stays as it is? (d) A model flags every tenth person by rolling dice. Which of the definitions does it satisfy? (e) What does this tell you about the sentence "our model satisfies demographic parity"?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 💻 2.3 (Part D).

---

## 3. Why not everything at once?

*prepares **Milestone 3***

### 3.1 The dream model

**The question.** Rosa's first model is unfair. So she orders a better one, with the same hit rate and the same false alarm rate for both districts. Are all three people satisfied now?

Let's draw it. The width of a column shows how many people belong to it. The filled part shows who is flagged:

![Two squares for Hill and River, each divided into people with a problem and people without one. In Hill, 20 percent have a problem; in River, 40 percent. In both, 70 percent of the people with a problem and 20 percent of those without are filled as flagged.](img/areas.svg)

In both districts, 70 % of the real problems are found, and 20 % of the harmless people are suspected. So the honest person from River is satisfied: equalized odds holds exactly.

And the mayor? The flagged share is the *filled area*. Let p be the share of people with a problem (the **base rate**). Then:

$$\text{flagged} = p \cdot \text{TPR} + (1 - p) \cdot \text{FPR}$$

Hill: $0.2 \cdot 0.7 + 0.8 \cdot 0.2 = 0.30$. River: $0.4 \cdot 0.7 + 0.6 \cdot 0.2 = 0.40$. So River is still flagged more often. The mayor continues to complain.

### 3.2 It isn't Rosa's fault

Could a cleverer model satisfy both? Let's rearrange the formula:

$$\text{flagged} = \text{FPR} + p \cdot (\text{TPR} - \text{FPR})$$

TPR and FPR are the same for both districts. So the difference between the two flagged shares is:

$$(p_R - p_H) \cdot (\text{TPR} - \text{FPR})$$

A product is only zero if one of the factors is zero. So there are just two ways out:

1. **The base rates are the same.** Then there's no conflict at all.
2. **TPR = FPR.** Then the model flags harmless people just as often as the others. In other words: it's rolling dice.

So as soon as the districts really differ and the model is good for anything, *both can't be satisfied*. That isn't a programming error, and more data doesn't help either. It's like asking for a triangle with four corners.

### 3.3 The same kind of question for Rosa

With the mayor, it's proven. And Rosa? She wanted a flag to mean the same in both districts. In the picture, this can be seen too, and you can find the reason on your own. That's your milestone.

You already know a related phenomenon from project 18: the same test has a different precision if the thing it's looking for is rarer.

**In BCI:** a decoder detects with the same hit rate and false alarm rate for everyone that somebody wants to click. Person A wants to click often, and person B rarely. Then the clicks of person B are wrong more often, although the decoder "treats both the same".

**🔒 Milestone 3 — your proof.** Go step by step, first with letters, then with your own numbers.
1. Take a group of n people with the base rate p. How many true alarms and how many false alarms are there, expressed by n, p, TPR and FPR?
2. Write down the precision with these. What cancels out?
3. Now hold TPR and FPR fixed and change only p. In which direction does the precision move, and why? (Where do you see this in the picture with the areas?)
4. In which special cases does the conflict disappear? What do they mean in reality?
5. Put in the numbers of your two groups. Does your formula give the precision that you measured?
6. Now turn it around: what must happen to the false positive rate if you force the precision and the hit rate to be the same?

**A reviewer would ask:** "Would your proof still hold if the model were perfect?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — In two towns, a model has a TPR of 80 % and an FPR of 10 %. The base rates are 10 % and 50 %. (a) Calculate the flagged share of both towns with the formula. (b) Check the difference with the product from Section 3.2. (c) Somebody improves the model to a TPR of 90 % and an FPR of 5 %. Does the gap in the flagged share become smaller? (d) What does this mean for the hope that "a better model will also be fairer"? (e) Which model has the smallest gap of all, and why does nobody want it?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 🔥 3.2 (Part D).

---

## 4. Is it enough to leave out the group?

*prepares **Milestone 4***

### 4.1 The features give it away

**The question.** "Our model can't discriminate, because it doesn't even know the district." You hear this sentence often. What's wrong with it?

Rosa does a test. She takes the same five features and trains a *second* model, which doesn't predict the risk but the district. If the features said nothing about it, this model could only guess. But:

| Features | Can it tell the district? (AUC) |
|---|---|
| pure guessing | 0.50 |
| earlier problems only | 0.66 |
| distance to the library only | 0.84 |
| all five together | 0.90 |

So the district was deleted from the table, and it's still in there. It's hidden in the distance, in the kind of tools, and in the earlier problems. Such a feature is called a **proxy** (a stand-in).

### 4.2 Delete the distance, then?

The distance gives away the most. So Rosa leaves it out. What happens to the gap in the flagged share? It was 34 percentage points, and it's now … 34 percentage points. Nothing has changed at all!

Why? Because the model had hardly used the distance. It says a lot about the district, but little about the risk. The gap comes from features which the model *needs*: people from River borrow power tools more often, for longer, and they have more recorded problems from the past.

So there are two different questions:

1. **Can** the group be read from the features? (That's what the test measures.)
2. **Does** the model use this, and does the gap come from there? (For this, you have to leave out features and compare.)

The first one is a warning. Only the second one tells you what to do.

### 4.3 Good reason or excuse?

Now the hardest part. Power tools break more often than folding rules. So is it fair if whoever borrows a drill pays a deposit more often? Many would say yes, that has nothing to do with the district. And earlier problems? Also yes, *if* they were recorded fairly. But if River was checked more thoroughly (Section 1.3), then the feature "earlier problems" carries the old injustice into the new model.

No test in the world can make this decision for you. For each feature, you have to ask: why is it connected with the risk? And why is it connected with the group?

### 4.4 You need the group to check

There's a bitter consequence. Whoever throws away the information about the group, for data protection or with the best intentions, can *never again* find out whether the model is unfair. "We don't collect this" isn't fairness. It's looking away. So often the best solution is: the model doesn't get to see it, but the person who does the checking does.

**In BCI:** EEG caps were mostly built for thin, straight hair. With thick or tightly curled hair, electrodes often don't work well, and [people are excluded from studies because of it](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9774030/), often without this being mentioned anywhere. So the decoder is unfair before the training has even begun, because some people aren't in the data at all. And nobody notices, because hair type isn't in the table.

**🔒 Milestone 4 — your proxies.** How well can the group be predicted from your features, compared with guessing? Which features contribute the most to this? Which ones does your risk model really use? What happens to the gap *and* to the quality if you leave out the strongest proxy? For which feature is it debatable whether it's a good reason, and what would you need to know about it?

**A reviewer would ask:** "You've shown that the group *can* be predicted. Have you also shown that it matters?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) A model predicts the group from the features with 75 % accuracy. In the data, 70 % belong to group A. Is that a strong sign of proxies? What would be a better measure? (b) Feature X predicts the group with an AUC of 0.95, but leaving it out changes neither the predictions nor the gap. What does this mean? (c) Without feature Y, the gap falls from 20 to 8 points, and the AUC of the risk model falls from 0.80 to 0.62. What has been bought here, and what was the price? (d) A company writes: "To be fair, we've deleted all information about sex from our database." What do you reply? (e) Name a feature in the tool library that's a good reason in your opinion, and one that's an excuse. Explain the difference.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. Can you repair the data?

*prepares **Milestone 5*** · 🔁 *Answer review question Q04 first, if it's still open.*

### 5.1 A world in which the district doesn't matter

**The question.** Suppose that Rosa is convinced that the many recorded problems in River come from unfair checks. How can she train a model as if both districts were equally reliable, without inventing data?

By giving each loan a **weight**. Some count more in the training, some less. In total, there are 2,000 loans, 600 of them with a problem. That's 30 %. If the district didn't matter, then both districts would have 30 % problems: 300 each.

But in Hill, there are only 200. So these few should count more, namely 300/200 = 1.5 times. In River, there are 400, so they count 300/400 = 0.75 times. The same for the loans without a problem:

| | expected | there are | weight |
|---|---|---|---|
| Hill, problem | 300 | 200 | 1.50 |
| Hill, no problem | 700 | 800 | 0.88 |
| River, problem | 300 | 400 | 0.75 |
| River, no problem | 700 | 600 | 1.17 |

So the formula is simply "how many should there be, divided by how many there are". Written with shares, for group g and label y:

$$w(g, y) = \frac{P(g) \cdot P(y)}{P(g, y)}$$

In the numerator stands what you'd expect if group and label had nothing to do with each other. That's **reweighing**. You know the trick from project 26, Section 6: there, weights made two groups comparable.

### 5.2 What does it do, and what doesn't it?

In the weighted data, both districts have exactly 30 % problems. So do they get flagged equally often now? Rosa tries it out (with a threshold of 0.5). The gap in the flagged share falls from 19 to 13 percentage points, and the accuracy from 76.0 to 75.7 %. So it's better and hardly costs anything, but the gap isn't gone!

Why? Because the weights only remove the connection between *district* and *problem*. The connection between *power tools* and *problem* remains. And in River, more power tools are still being borrowed.

### 5.3 The scores now mean something else

The model now lives in an invented world, where both districts have the same risk. So its scores no longer fit the recorded data: on average, it predicts 33 % for River (36 % were recorded), and 22 % for Hill (19 % recorded).

Is this a mistake? That depends on what you believe:

- If the *records* are distorted, then the new scores could be closer to the truth than the old ones.
- If the records are right, you've made the model worse on purpose, to achieve something that's more important to you.

Both can be justified. But you have to say which one you mean.

**In BCI:** one person has 400 clean trials, another one only 80, because they got tired. Without weights, the decoder learns almost only from the first. With weights 1/400 and 1/80, each person counts the same. The idea is the same: who should have how much influence?

**🔒 Milestone 5 — your weights.** What are the four (or more) weights in your data, and which group gets which? How do you check that they do what they should? How do *all* your fairness numbers change, not only the one that you wanted to improve? What does it cost in accuracy, and is the difference larger than the noise? Which assumption about the world is behind it?

**A reviewer would ask:** "After the weighting, whom does your model still treat worse?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — A table has 600 people from group A, 300 of them with a positive label, and 400 people from group B, 100 of them with a positive label. (a) Calculate the overall share of positive labels. (b) How many positive ones would you expect in each group? (c) Calculate all four weights. (d) Check: how large is the weighted share of positive labels in each group? What's the sum of all weights? (e) After the training, the flagged share is still different. Name a reason. (f) Somebody uses the weights when testing as well, "so that it matches". Why is that a problem?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Can the model learn to be fair?

*prepares **Milestone 6***

### 6.1 A price for unfairness

**The question.** A model learns by making its mistakes as small as possible. Nobody has told it that the gap between the districts matters. So it doesn't care. How do you tell it?

With money. Imagine an argument between two people:

- **The learner** only wants few mistakes.
- **The referee** only looks at the gap. If River is flagged too often, they set a *price*: each flag in River now costs a small fine. And each flag in Hill earns a small bonus.

Then it goes round by round:

1. The learner trains a model with the current prices.
2. The referee looks at the gap. If it's still too large, they raise the price.
3. Back to 1.

At some point, the price is just high enough that the gap is as large as allowed. Mathematically, the learner minimizes this sum:

$$\text{mistakes} + \lambda \cdot \text{gap}$$

λ ("lambda") is the price. Do you recognize it? That's how Ridge in project 12 works: error plus α times the size of the coefficients. There, you paid for large numbers. Here, you pay for unfairness. This idea is behind `ExponentiatedGradient` in Fairlearn. The name only says *how* the referee changes the price: by multiplying, not by adding.

### 6.2 The learner doesn't need to know about it

The nice thing: the learner can be any normal model. A fine for a flag in River is nothing but a changed *weight* for the loans from River. So each round is a completely normal training with other weights. In Section 5, you calculated the weights once in advance. Here, they're adjusted until the result is right.

### 6.3 What comes out

Rosa allows different gaps, and gets a different model each time:

| Gap in the flagged share | Accuracy |
|---|---|
| 19 points (no rule) | 76.0 % |
| 9 points | 75.2 % |
| 6 points | 74.7 % |
| 3 points | 74.0 % |
| 1 point | 73.5 % |

So each step towards equality costs a bit of accuracy, and the last steps cost the most. For comparison: whoever *never* flags anybody has a gap of zero, and an accuracy of 72.4 %. So with a gap of one point, hardly anything is left of the model's usefulness.

### 6.4 The strange dice

There's something you should know. The result is often not *one* model, but a mixture: "with 65 % probability, ask model A, and with 35 % model B". In Rosa's case, 4 to 5 % of the people are decided by dice. So the same person could be flagged today, and not tomorrow. Mathematically, that's fine. But try explaining it at the counter!

**In BCI:** you can also pay for something else than the gap between two groups: for the result of the *worst* person. Then the decoder learns to let nobody down, and accepts that the best ones lose a little.

**🔒 Milestone 6 — your fair training.** Which definition do you build in, and why this one? What gap do you allow, and what does this number mean exactly in your library? What happens to the definitions that you *didn't* build in? How do accuracy and gap compare with Milestone 5? Is the gap on the test data as small as on the training data? How many people are decided by dice?

**A reviewer would ask:** "What did the model do to close the gap: fewer flags in one group, or more in the other?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A model makes 240 mistakes per 1,000 people with a gap of 20 points. Another one makes 252 mistakes with a gap of 8 points, and a third one 275 with a gap of 1 point. The learner minimizes mistakes + λ · gap (in points). (a) Which model wins for λ = 0, λ = 2 and λ = 5? (b) From which price on is the second one better than the first? (c) And from which on is the third one better than the second? (d) Why does it get more and more expensive to reduce the gap further? (e) What would a price of λ = 1,000 do, and which simple model would come out?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Can you move the thresholds?

*prepares **Milestone 7*** · 🔁 *Answer review question Q01 first, if it's still open.*

### 7.1 Two doors of different height

**The question.** The model is finished, and nobody is allowed to train it again. Can Rosa still make it fairer?

Yes, with the threshold. So far, everyone with a score above 0.5 was flagged. She could use *two* thresholds: a lower one for Hill and a higher one for River. If she chooses 0.37 and 0.63, the same share is flagged in both districts. The accuracy falls from 76.0 to 74.7 %.

Depending on which definition you want to satisfy, you look for different pairs:

- **Demographic parity:** the flagged share should be equal.
- **Equal hit rate:** in each group, go down with the threshold until 70 % of the problems are found, for example.
- **Equalized odds:** hit rate *and* false alarm rate should be equal. With a threshold, you can only turn one knob per group. So that usually doesn't work, unless you roll dice again (Exercise 7.3).

Of course, the thresholds are looked for on data that you don't use for the final check. Otherwise, you're deceiving yourself.

### 7.2 All ways in one picture

Now you have three tools: weights before the training, a price during it, and thresholds after it. Each setting gives one point: how large is the gap, and how good is the model?

![Scatter plot of the gap in the flagged share against the accuracy. The model without changes has a gap of 19 points and 76.0 percent. A line for own thresholds runs from there down to 74.7 percent at a gap of zero. The line for training lies below it and ends at 73.5 percent. The point for weights lies on the line for training, at a gap of 13 points. Flagging nobody has a gap of zero and 72.4 percent.](img/tradeoff.svg)

Top left would be perfect: no gap, and high accuracy. But nobody gets there. What you can do is to throw out the bad ones. A point is **dominated** if there's another one that's at least as good in both respects, and better in one. Nobody needs such a point. What's left is the **Pareto frontier**: the points where you can only improve one thing by making the other one worse.

The frontier doesn't tell you which point to take! It only shows what your choice costs.

### 7.3 Is this comparison fair?

In the picture, the thresholds win everywhere. But look closely: they use *more information*. Whoever wants to apply two thresholds has to ask at the counter: "Are you from Hill or from River?" The other two methods only need the district during training, and never again after that.

And that's not just a technical detail. Two people with exactly the same score are treated differently, only because of their district. For attributes such as origin or sex, that's forbidden for many decisions, in many countries. So it may be that the "best" method is the only one that you aren't allowed to use.

Also think about the noise. With 2,000 people in the test, the accuracy has an uncertainty of about ±1 percentage point. But in the picture, everything happens between 73.5 and 76. So without intervals, you can hardly say who's better.

**In BCI:** here, own thresholds are totally normal! Each person gets their own threshold, because their signals look different. Nobody finds this unfair, because it's done *for* the person, and with their knowledge. So it depends on what the decision is about, and who benefits.

**🔒 Milestone 7 — your frontier.** Which measure do you put on the x-axis, and is it the one from your memo? On which data did you choose the thresholds? Which points are dominated? Which of your methods need to know the group at the time of the decision? Are the differences between the methods larger than the noise?

**A reviewer would ask:** "Which point would you choose, and what would those on the losing side say about it?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Group A has five people with the scores 0.9, 0.7, 0.6, 0.3, 0.2. The first, second and fourth really had a problem. Group B has the scores 0.8, 0.5, 0.4, 0.3, 0.1. The first and the third really had a problem. (a) With the threshold 0.55, how many are flagged in each group? (b) Choose a threshold for B so that the flagged shares are equal. (c) Calculate the accuracy of B before and after. (d) Which threshold for B gives a hit rate of 100 %, and what's the false alarm rate then? (e) Five models have these values (gap, accuracy): P (15, 82), Q (10, 80), R (12, 79), S (4, 77), T (4, 74). Which ones are dominated, and by which?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2, 🔥 7.3 and 🔥 7.4 (Part D).

---

## 8. Who decides what's fair?

*prepares **Milestone 8***

### 8.1 The calculation ends here

**The question.** You now have three definitions, a proof that they don't go together, and a picture with the prices. Which one do you take?

Mathematics can't tell you this. It can only tell you what each choice costs. The decision itself is a **value judgment**, and somebody has to stand up for it. But "it's a matter of opinion" isn't an answer either. There are good and bad reasons. These questions help:

1. **What does each mistake mean for the person?** With Rosa, a false alarm costs 50 € for two weeks. That's annoying, but it can be undone. In other areas, it costs somebody their freedom, a job or a treatment.
2. **Who pays?** With a false alarm, it's the single person. With a miss, it's Rosa or everybody together. Is it fair that the weaker side carries the risk?
3. **How reliable is the label?** If it's distorted, then every definition that compares with the "truth" (equalized odds, predictive parity) carries the distortion along. Then demographic parity has something going for it.
4. **Can people defend themselves?** Do they find out about the decision, can they see the reason, is there somebody who can correct it?
5. **What happens without the model?** Maybe it has been replacing people who were even more unfair. Or maybe nobody needs it.

### 8.2 The circle

A model doesn't only observe the world. It changes it. Suppose that Rosa refuses flagged people completely. Then she *never learns* whether they would have brought back the drill! The table only contains loans that took place. So the model can't notice its mistake with these people. It remains convinced of it forever. That's called a **feedback loop**.

One way out is to deliberately lend something to a few flagged people every month, just to learn something. It costs a few drills, and it's the only way to see whether the suspicion is still justified.

### 8.3 What belongs in such a memo

A good memo is short, and it doesn't hide anything. It says which definition has priority, why, and for which use. It says *in numbers* what gets worse because of this, and for whom. It names what you don't know. And it says what would make you change your mind.

A bad memo says: "Our model is fair."

**In BCI:** these questions are coming towards you personally. Brain data can contain more than somebody wants to reveal, and you can't change your brain like a password. In 2021, [Chile put the protection of brain activity into its constitution](https://carey.cl/en/law-no-21383-constitutional-reform-to-establish-the-scientific-and-technological-development-at-the-service-of-the-people-is-published), as the first country. And if a speller works for 8 out of 10 people with paralysis: what do you owe the other two?

**🔒 Milestone 8 — your memo.** Which definition do you put first for this particular use, and which reasons can you give that would also convince somebody who's on the losing side? What exactly do you give up, in numbers? Which mistake do you consider to be worse, and why? What speaks *against* your choice? Under which conditions should the model not be used at all? Who should have been asked, and wasn't?

**A reviewer would ask:** "Would you defend this decision in front of the person who was wrongly flagged?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) A false alarm costs a borrower about 5 € (the deposit is missing for two weeks). A miss costs the library 40 €. How many false alarms are "as bad" as one miss? Who carries these costs? (b) A hospital uses a model to decide who gets an *additional* check-up. Here, being flagged is good. Which mistake is the worse one now? (c) Why doesn't "the model was calculated objectively" answer the question of whether it's fair? (d) Rosa refuses all flagged people from now on. Which numbers from Section 2 can she no longer calculate after a year?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 💻 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why can a model be unfair that doesn't know the group at all? (§1, §4)
2. What's the difference between "a problem was recorded" and "there was a problem"? (§1)
3. Name three definitions of fairness, and for each of them a person who would ask for it. (§2)
4. What does each of the three definitions divide by? (§2)
5. Why can't demographic parity and equalized odds both be satisfied if the base rates differ? (§3)
6. Would a better model solve this conflict? (§3)
7. What's a proxy, and how do you find one? (§4)
8. Why do you need the information about the group, even if the model shouldn't use it? (§4)
9. What does reweighing do, and why does a gap often remain? (§5)
10. What does the referee do while the learner trains? (§6)
11. What is a dominated point? (§7)
12. Why can't the choice of the definition be calculated? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Who looks more closely?** In both districts, there really is a problem with 30 % of 1,000 loans. In Hill, half of the problems are noticed, and in River all of them.

1. Which base rates does Rosa find in her table?
2. She trains a model with the recorded label. What will it learn about River?
3. A model flags exactly the 300 real problems in each district, and nobody else. So it's perfect. Which false positive rate does Rosa calculate for Hill *with her records*?
4. So which district seems to be treated worse, although everything is right?
5. How could Rosa find out that the checks are unequal?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Who wants what?** Assign each sentence to one of the definitions (demographic parity, equalized odds, predictive parity) or to none of them, and explain.

1. "Half of the applicants are women, so half of the invitations should go to women."
2. "If the alarm goes off, then this should be a fire equally often in every building."
3. "Of those who would have passed the exam, equally many should be admitted from each school."
4. "The accuracy should be the same for all groups."
5. "Two people with the same data should get the same result."

**💻 Exercise 2.3** · *Milestone 2 · optional* — **A gap out of nothing.** A model is perfectly fair: in both groups, every harmless person is flagged with a probability of 20 %.

1. Simulate groups of 100 harmless people each, and calculate the gap between the two rates. Repeat this 10,000 times. How large is the spread?
2. How often is the gap 10 percentage points or more?
3. Which gap is only exceeded in 5 % of the cases, for 50, 100 and 1,000 people per group?
4. A report finds "a gap of 9 points" with 60 harmless people per group. What do you write in the margin?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Reason or excuse?** A sports club wants to predict who will quit within a year, and offers these people less training time. For each feature, answer two questions: why could it be connected with quitting? And with which group of people?

1. The distance between home and the club
2. The number of missed training sessions in the last three months
3. The first name
4. Whether somebody has a bicycle
5. The average grade at school

Then sort them from "I'd keep it" to "I'd leave it out". Where are you unsure, and what would you have to know?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Three groups.** A has 500 people (100 positive), B has 300 (120 positive), C has 200 (80 positive).

1. Calculate the base rates of the groups and of everybody together.
2. Calculate all six weights.
3. Two groups have the same weights. Why?
4. Show in general that the weighted number of people in each group stays the same.
5. In which case are all the weights equal to 1?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **The referee learns.** With the price λ, the gap is 0.15 − 0.5 · λ. 0.05 are allowed. After each round, the referee changes the price by η · (gap − 0.05), starting with λ = 0.

1. Calculate three rounds with η = 1.
2. Towards which price does it move? By how much does the distance to it shrink in each round?
3. What happens with η = 2?
4. And with η = 5? Calculate four rounds. (If the price becomes negative, it's set to 0.)
5. From which project do you know this behavior, and under which name?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Clean up the picture.** Eight models were tested with 1,000 people (gap in points, accuracy in %): A (20, 81), B (16, 81), C (12, 80), D (12, 78), E (7, 79), F (5, 74), G (3, 75), H (0, 70).

1. Which ones are dominated, and by which one?
2. Draw the frontier.
3. How much accuracy does each step along the frontier cost per percentage point of the gap? Where does it become expensive?
4. The accuracy has an uncertainty of about ±1.3 points. Which neighbors on the frontier can't be told apart?
5. H flags nobody. What does this tell you about G?

**💻 Exercise 8.2** · *Milestone 8 · optional* — **The library that doesn't learn.** Two districts both have a true risk of 30 %. At the beginning, there are 10 old loans per district (simulate the number of problems). In each week, a district gets 5 new loans, but only as long as its *estimated* risk is at most 40 %. The estimate is always: all problems so far divided by all loans so far.

1. Simulate 100 weeks, 10,000 times. In how many cases is a certain district excluded at the end?
2. In how many cases is at least one of the two excluded?
3. Why doesn't an excluded district ever come back?
4. Now give one loan per week to an excluded district anyway. How often is it still excluded at the end?
5. What does this cost, and who should pay for it?

## Extra hard

**🔥 Exercise 1.3** · *Milestones 1, 2 · extra hard* — **Fair in every room, unfair in the house.** In both districts, there are 1,000 borrowers. In Hill, 800 borrow ladders and 200 drills. In River, 200 borrow ladders and 800 drills. For ladders, 10 % are flagged in both districts. For drills, 50 %.

1. Calculate the flagged share of both districts.
2. So is the model unfair? Give one argument for each side.
3. What does the answer depend on? Use the three shapes from project 26, Section 1: common cause, step on the way, common effect.
4. Construct numbers for the opposite case: the flagged shares of both districts are equal, but for *each* kind of tool, River is flagged more often.
5. What follows from this for a report that only contains one number per group?

<details>
<summary>Hint</summary>

For 4, one district must mostly borrow the tool with few flags. Start with ladders 10 and 20 %, drills 50 and 60 %, and look for the right mixture.

</details>

**🔥 Exercise 3.2** · *Milestone 3 · extra hard* — **The fourth wish.** Somebody adds another definition: the *accuracy* should be the same in both groups. TPR and FPR are the same, and the base rates are different.

1. Write the accuracy of a group with p, TPR and FPR.
2. For which relation between TPR and FPR is it the same for all base rates?
3. What does this relation mean in words?
4. Rosa's dream model has TPR = 70 % and FPR = 20 %. Which district has the higher accuracy? Calculate both.
5. Can a model have the same TPR, the same FPR, the same accuracy *and* the same flagged share in both groups, if the base rates differ?

<details>
<summary>Hint</summary>

Write the accuracy as a constant plus p times something. When is this something zero?

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **Blind, and worse.** There are 800 people from Hill and 200 from River. In each district, half of the people borrow often and the other half rarely. In Hill, 10 % of the rare borrowers have a problem, and 50 % of the frequent ones. In River, it's the other way round: 50 % of the rare ones, and 10 % of the frequent ones (they're craftspeople).

1. A blind model only knows "often" or "rarely". Which risk does it estimate for the two? Whom does it flag with a threshold of 30 %?
2. Calculate the TPR and FPR for both districts.
3. Now the model also gets the district. Whom does it flag? Calculate TPR and FPR again.
4. Which model is fairer? Who would say something against it, and with which argument?
5. Why does the blind model get it wrong for River, and not for Hill?

<details>
<summary>Hint</summary>

Make a table with four rows (district times frequency): number of people, number of problems. Everything else can be read from it.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Rolling dice for justice.** In group A, two thresholds are possible: a strict one (FPR 10 %, TPR 50 %) and a loose one (FPR 30 %, TPR 80 %). In group B, the model is worse: its only sensible threshold gives FPR 20 % and TPR 60 %.

1. In A, a coin decides for each person whether the strict or the loose threshold applies. Which FPR and TPR result?
2. So is A now just like B? If not, which group is better off?
3. How can you bring A to *exactly* (20 %, 60 %), without changing B? (You may also flag people purely at random.)
4. Now equalized odds is satisfied. Who has gained something from this, and who has lost something?
5. Suggest something better, even if it takes longer.

<details>
<summary>Hint</summary>

Flagging at random with probability q gives FPR = TPR = q. A mixture of two methods lies on the line between their points.

</details>

**🔥 Exercise 7.4** · *Milestones 7, 8 · extra hard* — **What does equality cost?** A calibrated model gives each person their true risk s. A false alarm costs 50 €, and a miss costs 80 €.

1. What does flagging cost on average for a person with the risk s? And not flagging?
2. From which s on is flagging cheaper? Does this depend on the group?
3. To flag fewer people from River, their threshold is raised to 0.5. 100 people have a score between the two thresholds, 0.45 on average. What does this cost in total?
4. Show that *every* deviation from the common threshold costs something, no matter in which direction.
5. Somebody concludes: "So the common threshold is the right one, and everything else is a waste." Which two assumptions are behind this?

<details>
<summary>Hint</summary>

Compare the two average costs for the same s. For 5, ask who set the 50 and the 80 euros, and where "calibrated" comes from.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about a model for scholarships is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The model doesn't know the sex of the applicants. So it can't put anyone at a disadvantage because of it."
>
> **B.** "The rate of wrongly rejected people is 24 % in group 1 (n = 410) and 31 % in group 2 (n = 95). The difference of 7 points has a 95 % interval from −3 to 17. So we can't say yet whether there's a gap, and we'll collect more data about group 2."
>
> **C.** "All three definitions of fairness were violated. We'll train a larger network that satisfies all of them."
>
> **D.** "With reweighing, the gap in the admission rate fell from 18 to 5 points. So the method doesn't have any disadvantages."
>
> **E.** "The accuracy is 88 % in both groups. So both groups are treated equally."
>
> **F.** "We tried 40 pairs of thresholds on the test data and chose the one with the smallest gap. On the test data, the gap is only 0.3 points."
>
> **G.** "From the postal code, the group can be predicted with an AUC of 0.91. So the postal code is the cause of the gap in our model."
>
> **H.** "We chose equalized odds because the theory proves that it's the right definition."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For E: construct two groups with the same accuracy, where the mistakes are completely different.
4. For D: which three numbers are missing?

<details>
<summary>Hint</summary>

Ask for each one: what was measured, for whom, on which data, and does the conclusion really follow from it?

</details>
