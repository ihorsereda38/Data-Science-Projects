# 49 — Concepts: Vera's 800 bikes (a platform that looks after its own model)

Companion to [the brief](49_end-to-end-mlops-platform.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In this project, you connect parts that you already know: the pipeline from project 24, and the shelf, the counter and the diary from project 39. Hardly any part is new. What's new is that they form a circle, and that nobody is standing next to it any more. So this document is about *what one part hands over to the next*, *what can go wrong without an error message*, and *when the machine may decide on its own*. You need [project 24](../24_etl-pipeline-airflow/CONCEPTS.md) (Sections 2, 3 and 5) and [project 39](../39_mlops-foundations-cicd-deployment/CONCEPTS.md) (Sections 1, 2, 3 and 8). The brief also mentions project 45, but this document doesn't need it.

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
| 1 Architecture | What does the whole machine look like? | circle, contracts | 1 |
| 2 Feature store | Do both kitchens use the same recipe? | skew, time travel, "as of" | 2 |
| 3 Training | Who's allowed onto the shelf? | exam in the future, hurdles | 3 |
| 4 Serving | What does Vera get on Monday morning? | looking up, freshness, papers | 4 |
| 5 Drift | Is it still the same city? | PSI, KS, false alarms | 5 |
| 6 Performance | Was the list right? | ripe labels, own influence | 6 |
| 7 Retraining | Who presses the button? | diagnosis, old against new | 7 |
| 8 Simulation | Does it work when nobody's looking? | a year in minutes, timeline | 8 |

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

1. ✏️ What's the shelf (the model registry) from project 39 for, and what does the sign "champion" on it mean?
2. ✏️ A pipeline runs twice for the same Monday. What has to be true afterwards?
3. ✏️ You do 20 tests at the 5 % level, and there's no effect anywhere. How many alarms do you expect? How likely is at least one?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Why platforms get complicated | Sculley et al. (2015), *Hidden Technical Debt in Machine Learning Systems* | all of it (9 pages) |
| Rules from practice | Zinkevich, *Rules of Machine Learning* (Google) | rules 29 to 37 |
| The whole circle | Huyen (2022), *Designing Machine Learning Systems* | chapters 7 to 9 |
| Drift | Gama et al. (2014), *A Survey on Concept Drift Adaptation* | the first three sections |

---

# Part B — Concepts

**The example.** Vera runs the workshop for a city's 800 rental bikes. They roll over cobblestones, they stand in the rain, and at some point the brakes are worn out. Within two weeks, 11 to 12 % of them break down. Each time, somebody is standing next to a broken bike in the middle of the city.

Her mechanics can check 40 bikes per week. But which ones? Every Monday at six, a model writes the list. It knows five things about each bike: the kilometers of the last week, the kilometers since the last repair, how much it was shaken, its age, and whether it has a motor.

I built this city on my computer. Every bike there wears out with each kilometer, and on cobblestones even faster. So I could measure almost all the numbers in this document there.

Two measures will come up again and again:

- **Hits:** how many of the 40 bikes on the list really break down in the next 14 days (if nobody repairs them).
- **Order:** I pick one bike that breaks down and one that doesn't. How often does the model give the first one the higher risk? 50 % is guessing, and 100 % is perfect. (In project 06, this was called ROC-AUC.)

---

## 1. What does the whole machine look like?

*prepares **Milestone 1***

### 1.1 A good model isn't enough

**The question.** The model is finished, and the list is good. Why does Vera need a machine around it?

On the first Monday, you do it by hand: fetch the trips, calculate the values, ask the model, print the list. It works! In the fourth week, you're on vacation. In the tenth one, somebody renames a column. In the eleventh one, 320 bikes suddenly have a motor. The list still comes every Monday. But is it still right?

So a platform isn't there to make the model better. It's there so that the list *stays* right, although nobody is looking.

### 1.2 Six stations and a circle

![Flow diagram: trips and repairs go to station 1, recipes; from there to 2, training, 3, exam, 4, shelf, and 5, counter; the counter also gets the values of today directly from the recipes, gives out Vera's list and writes to 6, diary; an orange line labelled alarm leads from the diary back to the training](img/circle.svg)

1. **Recipes.** They turn trips and repairs into the five values per bike. (This is the *feature store*.)
2. **Training.** It learns from old values and from what happened afterwards.
3. **Exam.** It decides whether a new model is good enough.
4. **Shelf.** All the versions stand here, and one of them has the sign "champion". (This is the *registry* from project 39.)
5. **Counter.** It takes the champion and today's values, and gives an answer.
6. **Diary.** It writes down every answer, waits for the truth, and raises the alarm.

You've already built almost all of this. The new thing is the orange line, from the diary back to the training. It turns a chain into a circle.

### 1.3 A contract at every arrow

Most mistakes don't happen inside the stations, but between them. One station gives meters, and the next one expects kilometers. So answer four questions for each arrow:

- **What** exactly is handed over? (Which columns, in which unit, for which day?)
- **Who** starts it? (A clock, or the station before it?)
- **How old** may it be?
- **What happens if it doesn't come?**

The last one is the most important. Suppose the recipe station crashes on Sunday night. What does Vera see on Monday? There are three honest possibilities: last week's list with a big date on it, a simple rule ("the most kilometers since the last repair"), or the sentence "There's no list today". The worst possibility is the old list *without* a date. Then everything looks normal.

### 1.4 How much machine do you need?

| Level | What runs on its own? |
|---|---|
| 0 | nothing, you do it by hand |
| 1 | the list, every Monday |
| 2 | also the training and the exam, every week |
| 3 | also an alarm if something changes |
| 4 | and the alarm starts the training |

Your milestones go up to level 4. But each level brings more parts that can break. In my city, level 2 was just as good as level 4 in the end (Section 8).

So first build a *thin thread* through all the stations: one feature, one simple model, one answer, one line in the diary. Once it runs through, make the stations better, one by one. Whoever builds the perfect feature store first often never gets to the circle.

**In BCI:** the circle is the same: amplifier, filter (the recipe), decoder, cursor, diary. And here too, something changes one day: a new cap, another room, a tired person. Only the question "What happens if nothing comes?" becomes a question of safety. If an electrode falls off, a wheelchair has to stop. It mustn't keep going with the last value.

**🔒 Milestone 1 — your drawing.** Which stations does your platform have, and what's the contract at each arrow? Where is everything stored (table, file, registry)? Who starts what, and when? What happens at each arrow if nothing comes? Which arrow closes the circle? Which parts do you take over from projects 24 and 39, and which ones are new? What's the thinnest thread that you can finish on the first day?

**A reviewer would ask:** "Show me in your drawing what happens if the first station fails on Sunday night."

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) For the station "exam", write down what goes in, what comes out, who starts it, and what happens if it fails. (b) The recipe station delivers values for 650 instead of 800 bikes. Which contract should notice this, and how? (c) Two arrows arrive at the counter. What does each one bring, and how often does it bring something new? (d) A village with 30 bikes wants the same platform. What do you advise? (e) Why is an old list without a date worse than no list at all?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Do both kitchens use the same recipe?

*prepares **Milestone 2*** · 🔁 *Answer review question Q04 first, if it's still open.*

### 2.1 Two kitchens

**The question.** In your notebook, the order is 83 %. In service, it's only 69 %. Nobody has touched the model. What happened?

The five values are cooked twice. For the *training*, your notebook calculates them from the big archive. In *service*, a small program calculates them on Monday morning from the newest data. These are two kitchens with two cooks, and often with two recipes. I built in four small differences, one at a time:

| In service | order | forecast |
|---|---|---|
| same recipe | 83 % | 11 % |
| meters instead of km | 83 % | 57 % |
| counter never reset | 69 % | 47 % |
| repairs a week late | 79 % | 14 % |
| sensor missing = 0 | 80 % | 11 % |

"Forecast" is the mean risk that the model gives, and 11 to 12 % would be right. In the third row, the kilometers since the repair simply keep counting. In the last one, 30 % of the shaking sensors are missing.

There's no error message in any of these rows! The list comes, and it looks normal. This is called **train-serve skew**. Look at the second row: the order is perfect, and the forecast is nonsense. Can you explain this? (You need the same idea for Q04.)

### 2.2 One pot, two windows

The solution sounds trivial: each value is cooked in *one* place only. That's the **feature store**. It has two windows:

- **The window for the training** (*offline*): "Which values did bike 12 have on 3 May?" For this, the store keeps the whole history, with a date on every value.
- **The window for the service** (*online*): "Which values does bike 12 have *now*?" For this, one row per bike is enough, always with the newest values.

Both windows serve the same dish from the same pot. You don't need a large program for this. One function, a table with the history and a table with the newest values will do.

There's an even simpler trick. In service, write down in the diary which values the model was given. Later, train with exactly these. Then there's no second kitchen at all. The disadvantage: a new feature has no past, so you have to wait for months until you can train with it.

### 2.3 Time travel

**The question.** A model has 94 % in the notebook. In service, it has 45 %, so it's *worse* than guessing. How is this possible?

![Kilometers since the last repair of bike 12 over four weeks: the line rises to 384 km on the day of the forecast, falls to zero six days later when the bike breaks down and is repaired, and is at 78 km when the table is built](img/asof.svg)

On Monday, bike 12 gets its forecast. Six days later, it breaks down and is repaired. Two weeks after that, you build your training table. In the column "broke down", you write *yes*. For the kilometers since the last repair, you look into the newest table: 78.

But on the Monday of the forecast, it was 384! The 78 only exist *because* the bike broke down. So the model learns: "few kilometers since the repair means that it breaks down". I trained a model like that. The weight of this feature was −1.7 instead of +1.8. So the model had learned the most important rule exactly the wrong way round.

That's why each training row needs the value **as of** the day of the forecast: the last one that was known *before* it. This is called a *point-in-time join*, and it's the main reason why every value in the history needs a date. You know this kind of mistake as a leak from [project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md) (Section 2).

### 2.4 When did you know it?

There are even two dates. The repair *happened* on Tuesday, but the workshop only *entered* it a week later. On the Monday in between, the model couldn't know about it. So if your training table uses the day of the repair, the training knows more than the service ever will. That's the row "repairs a week late" above: 79 % instead of 83 %.

So ask for each value: "When did we find out?", and not only "When did it happen?"

### 2.5 Prove it

"We use the same function" isn't a proof yet. Take 200 bikes, ask both windows for the same bike at the same moment, and compare the numbers. (Allow a tiny difference, because computers round.)

But random bikes only find frequent mistakes. So add some strange ones on purpose: a bike on the day of its repair, a brand-new one without a past, one that nobody rode for a week, one without a sensor, and the night when the clocks change.

**In BCI:** the classic skew is a filter. In the notebook, you use `filtfilt`, which runs forward and backward and so looks into the future. Online, that's impossible ([B01](../B01_signals-dsp-fundamentals/CONCEPTS.md), Section 9). The features still have the same name, but they're different ones. The second classic is "subtract the mean of the whole recording". In minute 3, you don't know the mean of minute 50 yet.

**🔒 Milestone 2 — your feature store.** What's the recipe of each feature: in which unit, over which period, with or without today? Where's the history, and where are the newest values? How do you ask for "as of"? Which date counts, and why? Which cases do you compare, how many, and which strange ones? Which difference do you still accept? What does your test say if you build in a mistake on purpose?

**A reviewer would ask:** "Show me this test failing once."

**✏️ Exercise 2.1** · *Milestone 2 · core* — The kilometer counter of bike 57 says 5,300 on 1 May, 5,312 on 3 May, 5,350 on 9 May (it breaks down and is repaired) and 5,358 on 12 May. Before that, it was last repaired at 4,900. (a) What are its "kilometers since the repair" as of 3 May, and as of 12 May? (b) Your training row says "forecast on 3 May, broke down within 14 days: yes". Which value belongs in it? What would the model learn from the other one? (c) In the notebook, "last week" means the seven full days before the forecast. In service, somebody takes the last seven calendar days *including today*, on Monday at 6 a.m. By how much is the value too small? (d) The order in service is as good as in the notebook. Can there still be a skew? (e) In your comparison, all the bikes differ by 0.0000001, and one differs by 38. What do you do?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. Who's allowed onto the shelf?

*prepares **Milestone 3***

### 3.1 A training without you

**The question.** So far, you've looked at every new model yourself before you used it. What if the training runs on Monday at five, and you're still asleep?

Then you have to write down in advance what you'd have looked at. As a chain of tasks (project 24), this could be:

1. fetch the values, as of each Monday,
2. check them: are they complete and in the usual range?
3. train,
4. hold the exam,
5. put the model on the shelf, or don't.

Each task gets the date as its input. So if the chain runs twice for the same Monday, the same thing comes out, and there's still one version and not two. And each version on the shelf has its papers: which weeks, which recipe, which settings, which result.

### 3.2 The exam lies in the future

You could mix all the rows and put a fifth of them aside for the exam. But then bike 12 is in the training with week 10 and in the exam with week 11. Its values are almost the same, and it's even the *same breakdown*. I tried this with a random forest:

| How it was tested | order |
|---|---|
| all weeks mixed | 83 % |
| later weeks, with a gap | 80 % |
| afterwards in service | 80 % |

The mixed exam promises three points that never come. So train with old weeks, and test with later ones.

And why the gap? A forecast looks 14 days ahead. Suppose that the training ends with the forecasts of Monday, 24 May, and the exam begins with those of 31 May. Then both contain the breakdowns from 31 May to 6 June. So there have to be at least 14 days between the last Monday in the training and the first one in the exam.

### 3.3 Three hurdles

- **The simple rule.** Take the 40 bikes with the most kilometers since the last repair. This gives 11 hits. Random bikes give 5, and the model gives 21. A model that doesn't clearly beat the simple rule has no business on the shelf.
- **A minimum.** For example, an order of at least 80 %. This protects you if the champion itself has become bad. Then it isn't difficult to be better.
- **The champion.** The new model has to be better than the current one.

### 3.4 A coin in disguise

The third hurdle has a catch. I trained models on different months in which nothing had changed. So none of them was really better than the others. Still, in every exam, one of the two was ahead by a hair:

| Hurdle | passes by luck |
|---|---|
| better | 61 % |
| 0.5 points better | 5 % |
| 1 point better | 1 % |

So "take it if it's better" is hardly more than flipping a coin. You'd get a new champion in more than every other week, and you'd gain nothing. So ask for a *margin*. You can measure how large it has to be: let equally good models compete, and look at how much they differ by chance.

One thing is important here: both have to write the *same* exam. From one week to the next, the order of the same model varied by about ±2.4 points, because some weeks are simply harder. But in the same week, two equally good models differed by only about ±0.2 points. So never compare this week's new model with last week's old one. (That's the idea of pairs from project 09, Section 5.)

**In BCI:** the exam for a decoder is a later session, and never mixed trials from the same one. And the minimum isn't an abstract number. Below a certain accuracy (70 % is often named), the person gets more frustration than help from it.

**🔒 Milestone 3 — your training with a gate.** Which tasks does your DAG have, and what does each one hand over? What is checked before the training? Which weeks are for the training and which ones for the exam, and how large does the gap have to be for your label? Which hurdles do you set, and where do their numbers come from? How much do two equally good models differ with your data? What's on the shelf if the DAG runs twice for the same day? Where do you write down the rejected ones?

**A reviewer would ask:** "How often would a model pass your gate that isn't better at all?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) The label looks 14 days ahead, and the exam begins with the forecasts of Monday, 31 May. Which is the last Monday that may be in the training? (b) The mixed exam gives 90 %, and the one with later weeks gives 84 %. Which number do you tell Vera, and where do the 6 points come from? (c) The minimum is 80 %, and the margin is 1 point. The champion has 83.0 %. One candidate has 83.6 and another one 84.2 %. Who passes? (d) The champion has fallen to 77 %, and the candidate has 79 %. What does your gate say? What should happen then? (e) The simple rule has an order of 73 %, and your model has 74 %. Do you need the model?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. What does Vera get on Monday morning?

*prepares **Milestone 4***

### 4.1 The counter doesn't cook

**The question.** At six, Vera taps on her tablet. Where do the five values come from now?

The counter could calculate them itself: add up all the trips of bike 12 in the last seven days. I tried this in a small database with 3 million trips:

| For one bike | time |
|---|---|
| add up, without an index | 93 ms |
| add up, with an index | 0.02 ms |
| look up the ready value | 0.002 ms |

(An index works like the one at the end of a book: the database doesn't have to read every page.) With an index, both ways are fast enough. So speed isn't the main reason here. The main reason is Section 2: if the counter cooks for itself, there's a second kitchen again. So it only looks things up.

### 4.2 How old is this value?

A store always answers, even if the value is from last winter. So every value needs a date, and every feature needs a *best-before* period. For the kilometers of the last week, it's perhaps two days. For the age of the bike, it hardly matters.

And if a value is too old, or missing? You have to decide this *before* it happens:

- Use a typical value, for example the mean of all the bikes. In my city, the order fell from 83 to 80 % when 30 % of the shaking values were replaced like this.
- Use the simple rule for this bike.
- Say "I don't know".

Whatever you choose: count how often it happens. If it's 1 % in May and 30 % in June, this is your first sign that something is broken.

### 4.3 An answer has papers

"Bike 12: 31 %" isn't a complete answer. The diary also needs the time, the version of the model, the five values that it was given, their dates, and which of them were replaced. Two weeks later, somebody asks: "Why wasn't bike 12 on the list?" Without these papers, nobody can say. And without them, you can't check later whether the forecast was right (Section 6).

### 4.4 A new model while the shop is open

The counter doesn't have a file name in its code. It asks the shelf: "Who's the champion?" So you can move the sign without touching the counter (project 39, Section 2).

But there's a trap. If the new model needs a sixth value, for example "days in the rain", the store must already have it. So first comes the recipe, then the history, then the training, and only then the sign. And if you have to go back to the old model, its old values must still be there, too.

**In BCI:** the clock is stricter here. A decoder often answers 10 or 20 times per second, so the recipe has to run along all the time ([project 16](../16_eeg-bci-monitoring-dashboard/CONCEPTS.md), Section 5). But the questions remain the same. How old is the newest window? What happens if channel C3 is only noise? And which decoder gave this answer?

**🔒 Milestone 4 — your counter.** Where does your service get each value from, and does it still calculate anything itself? What's the best-before period of each feature? What does it answer if a value is missing, if it doesn't know the ID, or if the store doesn't respond? What's in the diary for each answer? How does it find out about a new champion? How do you show that the same case gets the same values here as in the training?

**A reviewer would ask:** "Take one answer from last week. Which model was it, and which values did it see?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) The shaking sensor of bike 12 last reported 9 days ago, and the limit is 2 days. Name two decent reactions and a bad one. (b) "Why was bike 12 on the list three weeks ago?" Which entries do you need to answer this? (c) The new model needs "days in the rain". Put these in order: move the sign, fill the history, train, write the recipe. What happens if you start with the sign? (d) The share of replaced values rises from 1 to 30 %. You don't know the order yet. What do you do today? (e) Without an index, one bike takes 93 ms. Is this too slow for a list of 800 bikes once a week? And for an app that 50 people per second ask about a bike?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 💻 4.2 (Part D).

---

## 5. Is it still the same city?

*prepares **Milestone 5*** · 🔁 *Answer review questions Q06 and Q07 first, if they're still open.*

### 5.1 Before the truth arrives

**The question.** In week 11, two things happen at once: 320 bikes are replaced by e-bikes, and from now on, the first half hour is free for everybody. You'll only know in two weeks whether the forecasts are still right. Can you notice something earlier?

Yes. You can't check the *answers* yet, but you can check the *questions*. If the bikes look different from those in the training, be careful. This is called **data drift**.

So you have two piles of numbers: the kilometers per week in the training, and the ones today. How different are they?

### 5.2 PSI: how many have moved?

Sort the values from the training into four boxes, so that each box contains 25 % of them. Then sort today's bikes into the same boxes:

| Box | then | now | part |
|---|---|---|---|
| few km | 25 % | 10 % | 0.137 |
| some | 25 % | 20 % | 0.011 |
| more | 25 % | 30 % | 0.009 |
| many km | 25 % | 40 % | 0.071 |

For each box, you ask two things. *How many* have moved? That's now − then. And how many *times* as many are there? That's now/then. Multiplied, this gives the part of this box:

$$(\text{now} - \text{then}) \cdot \ln \frac{\text{now}}{\text{then}}$$

The logarithm is there so that both directions count the same: twice as many is +0.69, and half as many is −0.69. And if a box gets emptier, both factors are negative, so the part is still positive. This way, two moves can never cancel each other out.

The sum of all the parts is the **PSI** (*population stability index*). Here, it's 0.23. It comes from banks that wanted to know whether their customers were still the same. Their rule of thumb: below 0.1, it's calm. Above 0.2, something has happened. In between, keep an eye on it. That's a habit, and not a law of nature.

### 5.3 KS: the largest gap

The second method doesn't need any boxes. For each number of kilometers, ask: "Which share of the bikes has less than that?" Once then, and once now. At the borders of our boxes, this was 25, 50 and 75 %, and now it's 10, 30 and 60 %. The largest gap is 20 points. This is the **KS statistic** (from Kolmogorov and Smirnov).

It comes with a p-value: how likely is such a gap if nothing has changed? That sounds better than a rule of thumb. But in my city, KS rang almost all the time. I mean in the quiet weeks *before* the e-bikes! For the kilometers per week, it rang in 72 % of these weeks, and for the age in all of them.

Why? You can find out with Q06 and Q07. My training has 16,000 rows, from 800 bikes in 20 weeks. Are these 16,000 independent values? And what does a tiny p-value say about the *size* of a change?

KS answers the question "Is there any difference?" PSI answers "How large is it?" Here, you need the second answer.

### 5.4 How loud is nothing?

Even if nothing changes, the PSI isn't 0. By chance, the boxes never contain exactly the same again. I drew twice from the same pile and used ten boxes:

| Bikes today | mean PSI |
|---|---|
| 100 | 0.09 |
| 800 | 0.012 |
| 5,000 | 0.002 |

You can also calculate this in your head: (boxes − 1) divided by the number of bikes. For 100 bikes, it's 9/100 = 0.09. So with 100 bikes, the limit of 0.1 rings in about four of ten weeks, without any reason.

And now a whole year, with all 800 bikes:

![PSI over 46 weeks with the alarm limit at 0.2: kilometers since the repair jumps to 0.5 in week 12 after the e-bikes arrive and calms down within three weeks; kilometers per week rises above the limit before week 11 and again after week 32; age rises all year, up to more than 1.5](img/alarms.svg)

The e-bikes come in week 11, and the blue line shows them right away: new bikes have few kilometers since the last repair. But look at the other two. The PSI of the **age** rises all year, because all the bikes get older. And the PSI of the **kilometers per week** rises in fall, because people ride less, and again in spring, because they ride more. Nobody has to fix anything there.

(There's something nice in week 12: the orange line suddenly looks calm. People ride less because of the fall, and more because of the free half hours. Two changes that hide each other!)

So for each feature, think about a fair comparison. The same season last year? The last four weeks? Or no alarm at all, because it always rises?

### 5.5 Does an alarm mean harm?

Now the most important experiment. I took a quiet city without seasons and built in three changes, one at a time. The alarm is from the first two weeks, and the rest from the four weeks after that:

| Change | PSI | order | forecast | truth |
|---|---|---|---|---|
| free half hours | **0.73** | 83 % | 15 % | 15 % |
| cheap brake pads | 0.03 | 80 % | 7 % | **24 %** |
| e-bikes | **0.38** | 71 % | 8 % | 15 % |

- **Free half hours:** the alarm is very loud, and the model is *fine*! People ride more. But a kilometer still wears out the bike as it did before, and the model knows what many kilometers mean.
- **Cheap brake pads** (they wear out three times as fast): the alarm is silent, and the forecasts are three times too low! The bikes ride as they always did. Only the *rule* between kilometers and breakdowns has changed.
- **E-bikes:** both at the same time.

If only the inputs change, it's called **covariate shift**. If the rule changes, it's called **concept drift**. A drift alarm only sees the inputs. So it's like a smoke detector: it rings when you burn the toast, and it stays silent when the basement is under water.

### 5.6 How many alarms can you stand?

Five features, 52 weeks, and 5 % false alarms each: that's 13 false alarms per year. After the fifth one, nobody looks any more. So take fewer features (the most important ones), a higher limit, or only ring after two weeks in a row. You can also watch the distribution of the *forecasts*. That's one alarm instead of five, and it only rings if the model itself sees a difference.

And decide beforehand who gets the alarm, and what this person does then. An alarm that leads to nothing is just noise.

**In BCI:** EEG drifts within an hour. The gel dries out, and the person gets tired ([project 14](../14_time-series-spectral-analysis-neural-signals/CONCEPTS.md), Section 8). With 64 channels and an alarm for each one, you'd never have any peace. It's better to compare what the decoder really uses, for example the covariance matrix ([B06](../B06_riemannian-geometry-bci/CONCEPTS.md), Section 7).

**🔒 Milestone 5 — your alarm.** Which features do you watch, and which ones don't you? What do you compare with: the weeks of the training, the last month, the same season? How many boxes do you use? How large is your PSI if nothing has changed? Where's your limit, and how many false alarms per year does this give? Why PSI, why KS, or why both? Which change would your alarm *not* notice?

**A reviewer would ask:** "How often did your alarm ring *before* the change?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Then, the three boxes had 50, 30 and 20 %, and now they have 40, 30 and 30 %. Calculate the PSI and the largest gap. Is this an alarm? (b) You only have 90 bikes and use ten boxes. The PSI is 0.12. What do you say? (c) You check six features every week at 5 %. How many false alarms per year do you expect? (d) "The alarm is silent, so the model is right." Give a counterexample from Section 5.5. (e) The PSI of the age has been at 1.2 for weeks. Should the machine train again?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 💻 5.2 and 🔥 5.3 (Part D).

---

## 6. Was the list right?

*prepares **Milestone 6***

### 6.1 The truth has to ripen

**The question.** It's Thursday. Vera asks: "How good was Monday's list?"

You don't know yet! The forecast was "breaks down within 14 days". Some bikes have already broken down, and for them, the answer is *yes*. But for all the others, it isn't *no*. It's *not yet*.

| Days later | broken down |
|---|---|
| 1 | 0.8 % |
| 3 | 2.5 % |
| 7 | 5.8 % |
| 14 | 11.5 % |

The model had forecast 11.2 % on average, and that was right. But if you count everything else as a *no* on Thursday, it looks as if the model exaggerates more than four times. So a forecast has three states: yes, no and **open**. And only **ripe** weeks count, where the 14 days are over.

(Only counting the known answers doesn't work either. On Thursday, these are only the broken bikes, because a *yes* can come early, and a *no* only comes at the very end. You'd see 100 % breakdowns.)

### 6.2 Attaching the truth later

So the diary has to remember. On Monday, it gets one row per bike: date, risk, version. Two weeks later, a second job comes along and writes the truth next to it. To find the right row, it needs the bike *and* the date of the forecast, because bike 12 gets a new forecast every Monday.

So your curve always ends two weeks ago. Write this on it: "as of 17 May". Otherwise, somebody will think that it shows today.

### 6.3 Bad luck, or a bad model?

In quiet weeks, the order was 83 % on average, but it varied by about ±2.4 points from week to week. With the e-bikes, it fell to 72 %. Where do you put the limit?

| Limit | false alarms | notices 72 % |
|---|---|---|
| 80 % | 4 per year | always |
| 77 % | 1 in 4 years | in 98 % |

Here, 77 % is a good limit. But that's only because the order fell so far. If it gets worse by half a point per month, you'll notice it very late this way. Then the mean of four weeks is better, because it only varies half as much. In return, it reacts more slowly.

And don't only watch the order, also watch the *height*. With the cheap brake pads, the order was still 80 %, but the forecast said 7 %, and the truth was 24 %. Whoever orders spare parts with this forecast soon has empty shelves.

### 6.4 You change what you measure

Now it gets tricky. Bike 12 is on the list. A mechanic changes the brake pads, and nothing breaks. Was the forecast wrong?

Nobody knows. The list has changed the truth! And that's what it's there for: when the workshop repaired 120 bikes from the list every two weeks, the breakdowns fell from 41 to 16 per week. But the diary now says: "high risk, didn't break down". If you train with this, the next model learns that the worst bikes never break down. After three trainings like that, its mean forecast for a normal city was 4 % instead of 12 %. The machine had talked itself into believing that everything was fine.

There are three ways out:

- **Leave them out.** Don't train with the bikes that were repaired because of the list. In my city, this was enough (10 % instead of 12 %). But then nobody checks any more whether the worst ones are really the worst.
- **Ask the mechanic.** "Was the brake pad really worn out?" That's the best truth there is, and it costs one tick.
- **Draw lots.** Leave a few bikes from the list in service by chance, and see what happens. That's the cleanest method, but it costs breakdowns (18 instead of 16 per week). On my computer, I'm allowed to do that. In a real city, I'm not: these are brakes!

You know this problem from [project 26](../26_causal-inference-propensity-score-matching/CONCEPTS.md) (Section 1): you never see what would have happened without the repair.

**In BCI:** the label is often the hardest part here. You don't know what the person *wanted*. There are only clues: they delete a letter right away, or you see an error signal in the EEG (the brain's "oops!"). Or you ask for a known task for a minute every now and then. And the person reacts to the decoder, so here too, the help changes what you measure.

**🔒 Milestone 6 — your late truth.** How long does your label take to ripen, and how do you build this into the simulation? How do you make sure that no job sees a label before its time? What do you do with open rows? Which numbers do you follow (order, height, hits), over how many weeks? Where does the baseline come from, and how much does it vary if nothing happens? Does somebody in your story act on the forecasts, and what does this do to the labels?

**A reviewer would ask:** "On which day could you have known this number at the earliest?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Today is Monday, 31 May, 6 a.m. Which Monday's forecasts are the newest ripe ones? (b) After seven days, 5.8 % of the bikes have broken down, and the forecast was 11.2 %. A colleague wants to correct the model. What do you say? (c) The order varies by ±2.4 points around 83 % (normally distributed). How often per year does a limit of 80 % ring for nothing? What if you take the mean of four weeks, which only varies by ±1.2? What does this cost you? (d) All 40 bikes on the list were repaired, and one of them broke down anyway. "Only 2.5 % hits!" What's wrong with this? (e) The order is good, but the forecasts are three times too low. For which of Vera's tasks is this bad, and for which one isn't it?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Who presses the button?

*prepares **Milestone 7***

### 7.1 An alarm isn't a diagnosis

**The question.** The alarm rings. Should the machine train again right away?

Let's try it. Half of the shaking sensors fail, and from then on, they always report the same tiny number. The PSI jumps to 1.1. The machine trains with the five newest weeks:

| Model | sensors broken | repaired |
|---|---|---|
| old | 66 % | **84 %** |
| new | **75 %** | 77 % |

The new one passes the exam, and even by a wide margin: 75 against 66 %! That's because the exam also comes from the broken weeks. It has learned that shaking hardly matters. Then somebody repairs the sensors, and now you're stuck with the worse model.

So there has to be a question between the alarm and the training: *what kind* of alarm is this?

- **The data are broken.** A sensor, a unit, a missing file. → Repair the data, and don't train!
- **The world has changed.** E-bikes, other brake pads. → Train, as soon as there are labels.
- **It's just fall again.** → Do nothing, or choose a better comparison.

A machine can recognize a part of the first group on its own: values that never change, impossible numbers, or a jump on all the bikes within one hour. That's the guard from project 24 (Section 3), and it belongs *before* the training. For the rest, you need a human. So often, the machine trains and holds the exam alone, but a person moves the sign.

### 7.2 Old against new

The champion and the new model write the same exam, with the newest ripe weeks. And *neither* of them may have seen these weeks in the training. Otherwise, it's unfair. After that, the hurdles from Section 3 decide.

### 7.3 Why the cure takes so long

In week 11, the e-bikes arrive. Here's the diary from one of my cities (only the most important lines):

| Week | old | new | decision |
|---|---|---|---|
| 12 | 80 % | 80 % | rejected |
| 14 | 71 % | 70 % | rejected |
| 16 | 72 % | 82 % | **new champion** |
| 22 | 82 % | 84 % | **new champion** |

The alarm came right away, and the cure only came after five weeks. Is the gate too strict? No! In weeks 12 and 14, the new model really wasn't better. It hadn't seen any e-bikes either.

Count along. The first forecasts for e-bikes are from week 11. Only in week 13 do you know whether they were right. Then the exam takes the newest ripe week, and there has to be a gap of two weeks before it. So week 15 is the first one in which e-bikes appear in the training at all.

So you need an **emergency plan** for the time in between. In my city, the old model put almost no e-bikes on the list, although they broke down twice as often as the others. But *within* the e-bikes, its order was still good (82 %), and within the other bikes as well (84 %). So the emergency plan was two lists, with 20 e-bikes and 20 others. This immediately gave 26 hits instead of 18, without any new training. That's what an early alarm is good for, even if there's no cure yet.

### 7.4 Not a revolution every week

- **A break.** After a training, wait for at least two weeks. Otherwise, the same alarm keeps ringing, because the world doesn't change back.
- **A new normal.** When a new champion comes, compare with *its* training weeks from now on.
- **A way back.** The old version stays on the shelf. One action has to be enough to put the sign back.
- **Everything goes into the diary**, including the rejected models and the reasons.

**In BCI:** a decoder that retrains itself during use is a moving target. The person learns to handle the decoder, and the decoder learns to handle the person. If both change at the same time, they can miss each other. So it's often changed only during breaks and in small steps, and the old version is one button away.

**🔒 Milestone 7 — your trigger.** Which alarms may start a training, and which ones may not? How does your machine distinguish broken data from a changed world? In which weeks do old and new write the exam, and has neither of them seen these? How large is the margin, and how long is the break? What happens between the alarm and the cure? What's written down if the new model is rejected? Who can stop the machine, and how?

**A reviewer would ask:** "What does your platform do if a sensor fails?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) The old model has 72.0 %, the new one 72.4 %, and the margin is 1 point. What happens, and what goes into the diary? (b) The champion was trained with the forecasts up to 24 May. The exam uses those of 10 and 17 May. What's wrong? (c) On Monday, 6 September, all the bikes get a new kind of tire. The label looks 14 days ahead, the exam takes the newest ripe week, and the gap is 14 days. On which Monday does a training contain the new tires for the first time? (d) Every fall, the alarm rings because of the kilometers: eight trainings, eight rejections. Is this bad? What would you change? (e) Half of the sensors report exactly 0.05. What should happen before the training?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Does it work when nobody's looking?

*prepares **Milestone 8***

### 8.1 A year in a few minutes

**The question.** How do you test a machine that's supposed to run for a year?

You let it live through a year in fast motion. This only works if no station looks at the clock of the computer. Each one gets "today" as an input (project 24, Section 2). Then a loop says: "Today is Monday of week 1. Today is Monday of week 2 …", and 46 weeks only take a few seconds.

The most important rule: on a simulated Monday, no station may see anything that comes later. This applies to the labels as well! Otherwise, your machine reacts to broken e-bikes in week 11, although the truth only comes out in week 13.

### 8.2 The timeline

At the end, there's a list: what happened when, who decided it, and based on which number? In my ten cities, the automatic platform trained about 15 times in 46 weeks, and moved the sign two or three times. Most of the other alarms came from the seasons.

This sounds like wasted effort, but it's a good sign: the gate said no. In a year in which *nothing* happened, it trained 12 times and never moved the sign.

### 8.3 Was it worth it?

A timeline shows that the machine works. It doesn't show that you needed it. So compare it with simpler plans, in the same world:

![Order per week for three plans: all three are at 83 percent until week 11 and fall to about 72 percent after the e-bikes arrive; every week is back at 83 percent in week 16, automatic in week 18, and never again stays at 70 percent](img/year.svg)

| Plan | weeks 15–18 | from week 19 | changes |
|---|---|---|---|
| never again | 72 % | 70 % | 0 |
| every 8 weeks | 75 % | 84 % | 5 |
| automatic | 76 % | 83 % | 2 to 3 |
| every week + exam | 77 % | 83 % | 3 to 4 |
| every week, no exam | **83 %** | 84 % | 46 |

Two things stand out. In weeks 12 to 14, all the plans are equally bad, because nobody has labels yet. And after that, the *simplest* plan wins: train every Monday and take whatever comes out! It's faster because it doesn't have to save the newest weeks for an exam.

So were Sections 3 to 7 a waste of time? No. In my city, a training takes less than a second, and the data are never broken. But think of the sensors in Section 7.1: without an exam and a guard, they'd be in the model a few weeks later. So the exam is an insurance. Its price is six points, in the four weeks after a change. Whether that's worth it depends:

- If training is cheap, do it every week, with a guard for the data, and think about whether you can afford the insurance.
- If training is expensive, or if somebody has to approve every change, train rarely: at fixed times, or after an alarm. But first get rid of the alarms from the seasons. Mine led to 15 trainings, and "every 8 weeks" only needed 5.
- If almost nothing ever changes, train rarely.

### 8.4 What the simulation doesn't tell you

You built the change yourself, so you know the day. In reality, changes come slowly, several at once, and from a direction that nobody thought of. So also test the unpleasant cases:

- the silent change (the brake pads),
- broken data (the sensors),
- a year without any change: how often does the sign move for nothing?
- a station that fails,
- and a diary in which nothing has been written for three weeks. Is everything fine, or is the alarm itself dead? So let it report every Monday: "I'm alive, and I've checked 800 bikes."

**In BCI:** this is exactly how you test a decoder that adapts, before somebody uses it: you play back recordings from several days as if they were live. The rules are the same. Don't look into the future, and compare with "never adapt" and with "calibrate every morning".

**🔒 Milestone 8 — your report.** Does each station only get what was known on that day? When does the change come, when the alarm, when the first label, and when the new champion? Is every decision in the timeline, with its numbers and its reason? How good are "never" and "at fixed times" in the same world? What does your platform do in a quiet year? Which change didn't it notice? What would you still not let it decide on its own?

**A reviewer would ask:** "Would a simple weekly job have been enough?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Each training costs €2,000, and an authority has to approve every new model. Which plan do you choose? (b) "15 trainings and only 3 new champions. Your alarm is useless!" What do you answer? (c) Why may no station ask the computer for today's date? (d) The drift alarm rings in week 11, and the alarm for the order in week 14. Why do you need both?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why isn't a good model enough? Which four questions belong to every arrow? (§1)
2. What's train-serve skew? Give two examples. (§2)
3. What does "as of" mean, and what does a model learn without it? (§2)
4. Why does the exam lie in the future, and why is there a gap? (§3)
5. Why isn't "better than the champion" enough? (§3)
6. Which papers does an answer need? (§4)
7. Explain the PSI with two boxes. How large is it if nothing has changed? (§5)
8. Name a change with an alarm but without harm, and one with harm but without an alarm. (§5)
9. When is a label ripe, and what goes wrong if you don't wait? (§6)
10. How does the list change its own truth? (§6)
11. Why does the cure take longer than the alarm, and when mustn't the machine train at all? (§7)
12. How do you find out whether the automatic machine was worth it? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Is it worth it?** The mechanics check 40 bikes per week. With random bikes, this gives 4.6 hits, with the simple rule 10.8, and with the model 21.4. Assume that each hit prevents a breakdown and saves €60, and that each check costs €15. Building the platform costs €7,500, and running it costs €100 per week.

1. How much does the workshop gain per week in each of the three cases?
2. After how many weeks has the platform paid off, compared with the simple rule?
3. A village has 80 bikes and checks 4 per week. What's the result there?
4. Which costs and gains are missing in this calculation?
5. So when is a simple rule on a piece of paper the better platform?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **How many bikes do you have to compare?** A mistake in the recipe concerns a share p of all the bikes. You compare n random ones.

1. How likely is it that at least one of them is affected? Calculate it for p = 1 % and n = 200.
2. How many bikes do you need for 95 %? Compare this with the rule of thumb 3/p.
3. The mistake only concerns one of the 800 bikes. What do you do?
4. Which bikes would you choose on purpose?
5. Your test has been green for a year. Name two bad reasons for this. How do you find out?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The lucky newcomer.** Every week, a new model comes along that's in truth exactly as good as the champion. It passes by luck, with the probabilities from Section 3.4.

1. How many pointless changes per year do you get without a margin, with 0.5 points, and with 1 point?
2. How likely is at least one in a year with 0.5 points, and with 1 point?
3. Why isn't a pointless change harmless?
4. A newcomer is really better, but only by 0.4 points. Is this progress lost with a margin of 1 point? Think of several such small steps in a row.
5. You could also make the luck smaller, instead of the margin larger. How, and what does it cost?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **Adding up or looking up.** Invent a million trips (bike, day, kilometers) and put them into an SQLite table.

1. Add up the last seven days of one bike, and measure the time (the median of several attempts).
2. Create an index on bike and day. What changes, and why?
3. Build a second table with the ready value for each bike, and look it up there.
4. How long does it take to fill this table for all 800 bikes? When is it worth it?
5. Somebody enters a trip from the day before yesterday. What happens to the ready value? Who corrects it?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **An alarm for nothing.** Draw 16,000 numbers from a normal distribution for "then", and n numbers from the same one for "now".

1. Calculate the PSI with ten boxes for n = 100, 800 and 5,000, several hundred times each. How large is it on average?
2. Compare this with 9 · (1/n + 1/16,000).
3. How often is it above 0.1 in each case?
4. Now shift "now" by 0.1 standard deviations. What do the PSI and the KS test say for n = 5,000?
5. Which of the two do you listen to, and what does this depend on?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Half ripe.** From old weeks, you know how many of the later breakdowns have already happened: 22 % after 3 days, 50 % after 7 days, and 100 % after 14 days. This week, 40 of the 800 bikes have broken down after 3 days.

1. How many breakdowns do you expect after 14 days?
2. The forecast was 11 %. Is this a reason for an alarm? (By chance, the number 40 varies by about ±√40.)
3. Which assumption is hidden in this calculation?
4. Give an example in which it's wrong.
5. What do you gain with such an early estimate, and what do you risk?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The doctor's table.** In each case: what's the most likely cause, what's the first step, and should the machine train?

1. Since Tuesday, the kilometers per week have been a thousand times as large for *all* the bikes. The order is fine, and the mean forecast is 57 %.
2. No PSI is above 0.05. The order is 80 %, the forecast 7 %, and the truth 24 %.
3. The PSI of the kilometers per week has been at 0.7 for a month. The order is 83 %, and the forecast and the truth are both 15 %.
4. The PSI of the shaking is 1.1. 400 bikes report exactly the same number.
5. There hasn't been an alarm for five weeks. The last entry in the diary is five weeks old, too.

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Read the diary.** The label looks 14 days ahead, and the margin is 1 point. There's a mistake in each entry. Find it.

1. "Monday, 7 June, 6:00. Values calculated, as of 7 June, 18:00."
2. "Monday, 7 June, 6:05. Trained with all the forecasts up to 31 May."
3. "Monday, 7 June, 6:10. Exam passed with 83.1 instead of 82.9 %. New champion."
4. "Monday, 14 June, 6:00. Alarm: kilometers per week, compared with January to March."
5. "Monday, 14 June, 6:05. The store doesn't respond. Last week's list was shown."

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Two clocks.** Bike 30 rides 5 km every day. It was repaired on 1 April, and this was entered on the same day. It was repaired again on 4 May, but this was only entered on 9 May.

1. Which "kilometers since the repair" did the model see on 6 May? Which value was true?
2. Which of the two belongs in the training row for 6 May? Why is the true one the wrong one here?
3. Which two dates does every row in the history need? Describe in words which row you choose for a forecast at the time t.
4. On 12 May, it turns out that it was bike 31 that was repaired on 4 May. How do you correct this, without forgetting what the model knew on 10 May?
5. From June on, the workshop enters every repair right away. The recipe is still the same. Why can the model get worse anyway?
6. What are the two clocks in an online BCI with a filter?
<details>
<summary>Hint</summary>

Ask two questions about every entry: since when is it true, and since when do we know it? In service, the model only ever sees what was known at that moment.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **Inside the PSI.** Box i had the share e(i) then, and it has f(i) now.

1. Show that no part can be negative, and that the PSI stays the same if you swap "then" and "now".
2. Let the changes be small: f = e + d in every box. Show that the PSI is approximately the sum of d²/e.
3. Nothing has changed, but "now" only consists of n random bikes. How large is d² on average? What follows for the mean PSI with k boxes?
4. For ten boxes: from which n on is the mean PSI without any change at most 0.02?
5. Invent two features whose PSI is exactly 0, although the city has completely changed.
6. How could you notice a change like the one in question 5?
<details>
<summary>Hint</summary>

For question 2: for small x, ln(1 + x) is approximately x. For question 3: the share of n random bikes that end up in a box has the variance e(1 − e)/n. For question 5: leave each feature as it is, and change how the two go together.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **What would have happened?** There are 120 bikes on the list. 102 are repaired, and 18, drawn by lot, stay in service. In the next 14 days, 1 of the 102, 8 of the 18, and 41 of the other 680 bikes break down.

1. A colleague calculates "hits on the list: 9 of 120". What are they measuring with this?
2. What's your estimate of the real hit rate, and how uncertain is it?
3. How many of the 800 bikes would have broken down without the list? What does the simple sum say?
4. How many breakdowns did the repairs prevent? How many repairs did one prevented breakdown take?
5. What did the lottery cost? How could you learn almost as much with less risk?
6. When is such a lottery forbidden?
<details>
<summary>Hint</summary>

The 18 bikes were chosen by chance, so they speak for all 120. Use them to calculate what would have happened to the other 102.

</details>

**🔥 Exercise 7.3** · *Milestones 3, 7 · extra hard* — **What does the exam cost?** A label needs L weeks to ripen. The world changes in week 0. The exam uses the E newest ripe weeks. Between the last week in the training and the first one in the exam, there are L weeks. And you want to have at least g weeks of the new world in the training.

1. In which week can you train at the earliest, if you don't hold an exam and use every ripe week?
2. And in which one with an exam?
3. So how many weeks does the exam cost? Calculate it for L = 2, E = 1 and g = 1, and compare it with Section 7.3.
4. What if the label needs 8 weeks?
5. An idea: after passing the exam, train once more with *all* the ripe weeks. What do you gain? Which sentence can't you say about the released model any more?
6. Another idea: hold the exam only with bikes that don't appear in the training at all. Do you still need the gap?
<details>
<summary>Hint</summary>

Draw a line with the weeks. The forecasts of week j are ripe in week j + L. Then mark, from right to left: the exam, the gap, and the training.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A team describes its platform. Exactly one of these statements is fine.

> **A** "Training and service call the same function. So there can't be any skew, and we saved ourselves the comparison."
>
> **B** "We check 30 features every day with a KS test at 5 %. It rang on 79 % of the days. So our world is constantly changing."
>
> **C** "The world changed on 3 May. On 4 May, we trained with the new data, and the new model already has 91 % on it. Our labels need 14 days."
>
> **D** "Since the new champion arrived, the hits have risen from 48 to 57 %. So it's better than the old one."
>
> **E** "In the newest week, only 3 % of the bikes broke down, and the forecast was 11 %. So we've lowered the forecasts."
>
> **F** "A new model has to be one point better than the old one, in the same ripe weeks that neither of them has seen. Two of twelve passed. All twelve are in the diary, with the reason."
>
> **G** "Since we've been repairing the bikes on the list, hardly any of them breaks down. The hit rate has fallen from 53 to 4 %. So the model has become bad."
>
> **H** "There hasn't been a single alarm for a year. That shows how stable everything is."

1. Which one is fine? What would you still ask the team?
2. What's wrong with each of the others?
3. For D: how do you find out whether the new one is really better?
4. For H: how do you test whether the alarm still works?
<details>
<summary>Hint</summary>

For each statement, ask two things: could they already know this on that day? And would the same number also have come out if nothing were wrong?

</details>
