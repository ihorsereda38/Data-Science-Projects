# 48 — Concepts: Ten villages and their secret mushroom spots (federated learning)

Companion to [the brief](48_federated-learning-privacy-preserving.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In this project, several parties train one model together, and nobody hands over their data. That sounds like magic, but the basic idea is just a mean. The difficult part begins when the parties have very different data, and when you ask whether the whole thing is really secret. So this document is about *what the mean does*, *why it goes wrong*, and *what a package of weights gives away*. You need gradients and the learning rate from [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md) (Sections 2, 4 and 6).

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
| 1 Centralized | What would be possible if everybody shared? | ceiling, floor, two exams | 1 |
| 2 IID FedAvg | How do you learn together without sharing? | round, weighted mean | 2 |
| 3 Non-IID | What if every village knows other mushrooms? | IID, non-IID, restlessness | 3 |
| 4 Diagnosis | Where do they run off to? | client drift, directions | 4 |
| 5 Mitigation | How do you keep them together? | fewer steps, leash, momentum | 5 |
| 6 Communication | What does the post cost? | rounds, megabytes | 6 |
| 7 Privacy | Is it really secret? | clipping, noise, ε | 7 |
| 8 Report | What do you recommend? | three currencies, the weakest | 8 |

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

1. ✏️ A weight has the value 2, its gradient is 0.5, and the learning rate is 0.1. What's its value after one step? (Project 20, Section 2)
2. ✏️ Four photos push the same weight with the gradients 2, 4, 6 and 8. What's the gradient of this batch?
3. ✏️ Why does a mean of many trees give better answers than a single tree? (Project 08)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The basic idea | McMahan et al. (2017), *Communication-Efficient Learning of Deep Networks from Decentralized Data* | sections 1 to 3 |
| The leash | Li et al. (2020), *Federated Optimization in Heterogeneous Networks* | sections 1 to 3 |
| Learning with noise | Abadi et al. (2016), *Deep Learning with Differential Privacy* | sections 2 and 3 |
| What ε means | Dwork and Roth (2014), *The Algorithmic Foundations of Differential Privacy* | chapters 1 to 3 |
| Everything else | Kairouz et al. (2021), *Advances and Open Problems in Federated Learning* | chapters 3 and 4 |

---

# Part B — Concepts

**The example.** In a valley, there are ten villages, and each one has a mushroom club. Each club owns a folder of photos of its finds, and an expert has confirmed the kind of each one. Together, they'd like to have an app that recognizes ten kinds of mushrooms. But nobody gives away their folder. On every photo, you can see the spot: the old mill, the crooked bench. And good spots are secret, above all from the village next door. So Wim from the post office suggests: "Don't send me any photos. Send me what your model has learned."

(One thing in advance: never eat a mushroom because an app says so. Ask an expert.)

For my experiments, I invented the photos. Each one consists of 20 numbers, each village has 200 of them, and the model is a small network with 1,498 weights.

---

## 1. What would be possible if everybody shared?

*prepares **Milestone 1***

### 1.1 The ceiling and the floor

**The question.** Before you build anything complicated, you want to know what's at stake. What's the best you could hope for?

So imagine that all the clubs put their 2,000 photos on one table, and one computer learns from them. That's the **centralized** model. In my valley, it recognizes 80 % of new photos. This is the **ceiling**: it has seen everything, and nobody had to take anyone into consideration.

And the other end? Each village learns only from its own folder. If all ten kinds grow everywhere, this gives 55 %. That's the **floor**. A federation that ends up below it is pointless, because then it'd be better to stay at home.

Between the floor and the ceiling, there are 25 points. Only with these two numbers can you say whether 74 % is good.

### 1.2 A fair ceiling

The ceiling is only worth something if everything else is the same: the same network, the same exam, and the same care with the settings. Here's how the centralized model depends on the number of passes through all the photos:

| Passes | 1 | 5 | 10 | 20 | 50 |
|---|---|---|---|---|---|
| right | 60 % | 78 % | 80 % | 80 % | 79 % |

If you stopped after one pass, your ceiling would be at 60 %, and later your federation would look like a miracle. So let it learn until it doesn't get any better on a practice exam.

### 1.3 Who writes the exam?

In your simulation, you have all the photos in your hand. So it's easy to put together a common exam with all ten kinds. But in reality, nobody has this! Every village can only test with its own photos. So you should say in your report that your exam is a privilege of the simulation.

There are even two different exams, and they answer different questions. Look at villages where only two kinds grow:

| Model | own two kinds | all ten kinds |
|---|---|---|
| learned alone | 94 % | 19 % |
| learned together | 75 % | 75 % |

For people who only ever collect at home, learning alone is better! The common model is for those who also walk through other forests. So the very first question is: who wants to gain what?

**In BCI:** a clinic often has 10 to 20 patients, and their EEG mustn't leave the building. The floor is a decoder from this one clinic. The ceiling would be all the clinics together, and often nobody will ever be allowed to calculate it. That's why such simulations with public data are useful: they show what you'd lose.

**🔒 Milestone 1 — your ceiling.** Which model and which data do you use, and why is this size enough? How do you decide when the training stops? What does a single client reach with only its own data, in the common exam and in its own one? How large is the gap between the floor and the ceiling? How much does the ceiling vary from seed to seed?

**A reviewer would ask:** "Is the centralized model tuned as carefully as the federated one?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) The floor is 55 %, the ceiling is 80 %, and your federation reaches 74 %. Which share of the way has it covered? (b) Somebody lets the centralized model do 1 pass, and the federation does 50 rounds with 5 passes each. Result: 60 to 80 %. What's wrong with this? (c) 60 % of the photos in the common exam come from village One. What does the result tell you then? (d) A village says: "Alone, we get 94 %, and with you, we only get 75 %. We're leaving." What do you ask them? (e) In reality, nobody knows the ceiling. What can the villages still measure?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. How do you learn together without sharing?

*prepares **Milestone 2***

### 2.1 The model travels, the photos stay

**The question.** Ten villages have ten locked folders. How can one common model come out of this?

It's not the photos that go on a journey, it's the model. One **round** goes like this:

1. Wim sends the same model to every village.
2. Each village practices with its own photos, for a few passes.
3. It sends back its changed weights.
4. Wim calculates the mean. That's the new common model.

Then it starts all over again. This is called **federated averaging**, or FedAvg. Wim never sees a photo. He only sees lists of numbers.

### 2.2 Whose opinion counts how much?

Village One has 600 photos, and Two and Three have 200 each. For one of the weights, they send back 0.9, 0.5 and 0.1. The simple mean is 0.5. But then a photo from Two would count three times as much as one from One. So you weight it with the number of photos:

$$w_{\text{new}} = \sum_k \frac{n_k}{n} \cdot w_k$$

Here, $w_k$ is the weight from village k, $n_k$ is the number of its photos, and n is the number of all the photos. In the example, it's 0.6 · 0.9 + 0.2 · 0.5 + 0.2 · 0.1 = 0.66. Now every *photo* counts the same. Whether that's also fair to every *village* is another question (Section 8).

### 2.3 Why does this work at all?

Let's first look at a special case. Every village takes only *one* step, with all its photos at once. Then something nice happens: the mean of these steps is exactly the step that the centralized model would have taken.

The reason is simple. The gradient of a folder is the mean over its photos. If you take the weighted mean of these means, you get the mean over all the photos. I checked it: between the two ways, the largest difference in any weight was 0.00000000000000003. So with one step per round, you lose nothing at all.

But you'd need hundreds of rounds, and every round costs postage. So the villages take ten or fifty steps before they write again. Then it's only an approximation. Already in the second step, each village is standing in a slightly different place and calculates its gradient there. The rest of this document is about what this costs.

### 2.4 Why must they all start from the same model?

I let two models learn, each with half of the photos, and then I took the mean of their weights:

| | model A | model B | mean |
|---|---|---|---|
| same start | 76 % | 76 % | 78 % |
| different start | 76 % | 77 % | **56 %** |

Both B's are equally good. But inside a network, the cells have no fixed order. In A, cell 5 may look for red caps, and in B, it's cell 31 that does. The mean of "red cap" and "ring on the stem" is neither. With a common start, the cells keep their jobs, at least as long as the villages don't walk too far away.

### 2.5 How close does it come?

In the friendliest case, all ten kinds grow in every village. Then the federation reaches 55 % after 1 round, 70 % after 5, 77 % after 10 and 80 % after 50. That's the ceiling! So in this case, you lose nothing except time.

**In BCI:** this friendly case would be ten labs with the same cap, the same task and similar people. It hardly ever exists. But it's a good first test for your program. If you don't get close to the ceiling here, there's a mistake in the code, and not in the idea.

**🔒 Milestone 2 — your first federation.** How do you deal out the data so that all the clients really look alike? How do you check this? Which settings does a round have (clients, passes, batch size, learning rate)? Does every client start with a *copy* of the same weights? Do you weight by size? What does your curve over the rounds look like, and how far is it from the ceiling at the end? Which result would prove a bug to you?

**A reviewer would ask:** "With one step per round and all the data, do you get exactly the centralized step?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) Three villages with 500, 300 and 200 photos send back 1.0, 2.0 and 4.0 for one weight. What's the new value, and what would the simple mean be? (b) What leaves the village in a round, and what doesn't? (c) In round 10, each of the single models has about 73 %, and their mean has 77 %. How can a mean be better than every one of its parts? (d) A village was on vacation and continues with its model from three weeks ago. What could happen in the mean? (e) One step per round is exact. Why does hardly anybody do it?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 🔥 2.3 (Part D).

---

## 3. What if every village knows other mushrooms?

*prepares **Milestone 3***

### 3.1 Shuffled cards or sorted cards

**The question.** So far, every village had a bit of everything. But one is in the spruce forest, and the next one is among birches. What happens then?

In the friendly case, somebody shuffled all the photos and dealt them out like cards. This is called **IID**: *independent and identically distributed*. Every folder looks like a small copy of the whole.

In reality, the cards are sorted. That's **non-IID**, and it's the normal case: people collect what grows where they live.

![Three grids with ten villages as rows and ten kinds of mushrooms as columns. In the first one, every village has about 20 photos of every kind. In the second one, every village has 100 photos each of only two kinds. In the third one, every village has 200 photos of a single kind.](img/cards.svg)

### 3.2 The same photos, dealt differently

Nothing is missing in any of these three valleys. There are always 2,000 photos, and about 200 of each kind. Only the folders are different:

| Rounds | mixed | two kinds | one kind |
|---|---|---|---|
| 1 | 55 % | 32 % | 16 % |
| 5 | 70 % | 58 % | 42 % |
| 10 | 77 % | 64 % | 52 % |
| 20 | 79 % | 69 % | 58 % |
| 50 | 80 % | 74 % | 65 % |
| 100 | 80 % | 77 % | 70 % |

Two things stand out. It's much slower: what the mixed valley reaches after 5 rounds takes the "two kinds" valley more than 20. And even after 100 rounds, there's still a gap.

### 3.3 A restless model

In reality, not everybody answers in every round. Somebody is on vacation, somebody else has no power. So now only 3 of the 10 villages take part in each round, drawn at random:

![A line chart over 60 rounds with 3 of 10 villages per round. The mixed valley climbs quickly and then stays calmly at 80 percent. With two kinds per village, the curve jumps up and down between about 43 and 70 percent until the end.](img/restless.svg)

With mixed folders, this changes nothing. But with sorted ones, the model lurches from round to round by 5 points on average, and once even by 18. The reason: if only villages with boletes answer today, the model forgets the chanterelles. Tomorrow it's the other way around.

So be careful when reporting. The *best* round of this curve has 70 %, but the mean over the last 20 rounds is only 62 %. Whoever reports the best round is reporting luck. (You know this from [project 17](../17_gradient-boosting-tabular-competition/CONCEPTS.md), Section 9.)

### 3.4 How do you deal the cards on purpose?

- **Sort and cut.** Sort all the photos by kind, cut the pile into 20 pieces, and give each village two. Simple and very harsh.
- **With a knob.** For each village, draw at random how its kinds are mixed (with a "Dirichlet distribution"). One number decides how uneven it gets, from "almost the same" to "almost only one kind". This way, you can show how the loss grows step by step.

Villages can also differ in other ways: in the *number* of photos, in the *look* (one photographs with a flash, the other one in the fog), or even in the *names* (what one calls a "cep" is a "penny bun" for the other). Your milestone is about the kinds. But say that it's only one of several differences.

**In BCI:** here, it's mainly the look. All the people imagine the same movements, but each head has other folds, other hair, and a cap that sits differently. So the same thought looks different in each person ([project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), Section 7). On top of that, each lab has its own amplifier.

**🔒 Milestone 3 — the sorted valley.** How exactly do you deal out the data, and how many classes does each client get? Show it as a picture before you train. Is everything else the same as in milestone 2? How large is the gap after the same number of rounds, and how large is it at the end? Does your curve jump, and how do you measure this? Over which rounds do you take the mean for your report, and did you decide this beforehand?

**A reviewer would ask:** "Is this the last round, the best round, or a mean?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) You sort 2,000 photos by kind, cut the pile into 20 pieces of 100 and give each village two. How many kinds can a village have? (b) Look at the table: about how many times as many rounds does "two kinds" need to reach 70 %? (c) Somebody says: "In the sorted valley, there simply isn't enough data." Why is this wrong? (d) In a federation, all the villages with boletes only answer on weekends. What do you expect from the curve over the week? (e) Which kind of difference is it: one village has 20 photos and another one 2,000; one village always photographs in the evening light; two villages use different names for the same mushroom?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Where do they run off to?

*prepares **Milestone 4***

### 4.1 Two villages pull on one weight

**The question.** The sorted valley has the same photos, the same model and the same mean. So where does the loss come from?

Let's make it as small as possible: two villages and one single weight. For village A, 0 would be best, and for village B, 10. B's photos are much clearer, so it pulls four times as hard. The best compromise is the weighted one: (1 · 0 + 4 · 10)/5 = 8. That's where the centralized model would end up.

Now they practice, each one for itself, until they're satisfied. A sends back 0, and B sends back 10. Wim takes the mean: 5. In the next round, both start at 5, walk to 0 and 10 again, and the mean is 5 again. *More rounds don't help.* The federation is stuck in the wrong place.

![A line from 0 to 10. Village A pulls to 0 and village B pulls to 10. Both start at the same point in the middle. The mean of their end points is 5, but the best common value is 8.](img/drift.svg)

Why? Whoever has arrived stops pulling. B pulls four times as hard, but it only counts where it *arrives*, and no longer how hard it pulled. With few steps, you can still see the strength:

| Steps per round | 1 | 2 | 5 | 10 | 20 | 100 |
|---|---|---|---|---|---|---|
| ends at | 8.0 | 7.7 | 6.9 | 6.0 | 5.3 | 5.0 |

This is **client drift**: each one runs to its own goal, and the mean of the goals isn't the common goal.

### 4.2 Look at a single village

Wim can test each model that comes back before he takes the mean. Round 10, in the common exam:

| | mixed | two kinds | one kind |
|---|---|---|---|
| common, before | 76 % | 63 % | 51 % |
| single village | 73 % | **21 %** | **10 %** |
| mean of all ten | 77 % | 64 % | 52 % |

("Single village" is a model that comes back after practicing.) It hasn't become stupid. On its own photos, it reaches 97 to 100 %. But within five passes, it has forgotten the other eight kinds, because nobody asked about them. The mean then has to repair it, round after round. Most of the work cancels itself out.

### 4.3 In which direction do they run?

You can also measure this directly. Subtract the old weights from the ones that came back. That's the **step** of a village: a long list with 1,498 numbers, so an arrow. Do two arrows point in the same direction? The cosine tells you:

$$\cos = \frac{a \cdot b}{\Vert a \Vert \cdot \Vert b \Vert}$$

On top, there's the product of the two arrows (multiply number by number and add up), and below, there are their lengths. 1 means "the same direction", 0 means "nothing to do with each other", and below 0, they work against each other. In the first round, it's 0.68 in the mixed valley, and 0.01 with two kinds.

The length also tells you something. In round 10, the mean step is 34 % as long as a single one in the mixed valley, and only 19 % and 12 % in the other two. So almost everything that the villages walk is lost in the mean.

### 4.4 Where in the network can you see it?

Best in the last layer. There, each kind has its own number (the bias) that says: "when in doubt, choose me more often". Here's what a village with the kinds 5 and 7 did with these ten numbers:

−0.03, −0.02, −0.03, −0.03, −0.03, **+0.09**, −0.03, **+0.14**, −0.03, −0.03

"When in doubt, say 5 or 7, and never anything else." At home, that's the cheapest way to get better. For everybody else, it's poison. (Remember this list. It'll play another role in Section 7.)

**In BCI:** if one lab has recorded more left trials than right ones, its decoder learns "when in doubt, left". In the mean, this cancels out if another lab has the opposite. But if two labs differ in their amplifiers, already the *first* layer runs in different directions.

**🔒 Milestone 4 — your diagnosis.** Which number do you use to show the drift: the exam result of the single models, the distance, the cosine, or several of them? How do you compare them with the friendly case, which also has some drift? In which layer is it strongest? How does it change over the rounds and with the number of passes? Can you explain your accuracy gap with it, or do you only see that both occur together?

**A reviewer would ask:** "How large is this number in the IID case?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Village A would like the weight at 2, and village B at 8, and both pull equally hard. Where's the best compromise, and where does the federation end up with very many steps? So when does drift do harm? (b) Calculate the cosine between the steps (1, 2, 0) and (2, −1, 0), and between (1, 1) and (2, 2). (c) A village's model has 21 % in the common exam and 98 % at home. Is it a bad model? (d) If ten villages walked in completely random directions, the mean step would be about 1/√10 = 32 % as long as a single one. What does it mean that you measure 19 %? (e) With only one step per round, is there any drift?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 💻 4.2 and 🔥 4.3 (Part D).

---

## 5. How do you keep them together?

*prepares **Milestone 5***

### 5.1 Shorter walks

**The question.** If the villages walk too far away, why not simply let them write more often?

That's the easiest remedy: fewer passes per round. Here's the valley with two kinds per village:

| Passes | 5 rounds | 20 rounds | 60 rounds |
|---|---|---|---|
| 1 | 52 % | 63 % | 72 % |
| 2 | 55 % | 66 % | 74 % |
| 5 | 58 % | 69 % | 75 % |
| 10 | 60 % | 70 % | 75 % |

At first glance, the long walks win. But they also practice ten times as much! Compare the same amount of *practice*: 60 passes are 60 rounds with one pass (72 %), or 12 rounds with five (about 65 %). Now the short walks win clearly. And from 5 to 10 passes, almost nothing is gained any more: the additional practice cancels out in the mean.

So "better" depends on what's expensive: the practicing or the post. That's Section 6.

### 5.2 The leash

The second idea is called **FedProx**. Every village may practice as long as it likes, but it pays a price for going far away from the common model:

$$\text{loss} + \frac{\mu}{2} \cdot \Vert w - w_{\text{start}} \Vert^2$$

On the left, there's the usual loss on the village's own photos. On the right, there's the squared distance from the model that Wim sent. μ is the strength of the leash: 0 means no leash, and with a huge μ, nobody moves. You know this from [project 12](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md): there, the weights were pulled towards zero, and here, they're pulled towards the common model.

In the example with the two villages (best value: 8), this works exactly as hoped:

| μ | 0 | 1 | 3 | 10 | 30 |
|---|---|---|---|---|---|
| ends at | 5.0 | 6.2 | 7.0 | 7.6 | 7.9 |
| after about … rounds | 1 | 4 | 9 | 21 | 56 |

The tighter the leash, the closer you get to the 8, but the longer it takes.

And in the mushroom valley? There it was a disappointment. Without a leash, I had 75 % after 60 rounds. With μ = 0.01 it was the same, with 0.1 it was 74 %, with 1 only 70 %, and with 3 just 65 %. The leash only cost time.

I don't want to hide this from you, because it can happen to you as well. In my valley, all the kinds are equally frequent and all the villages are equally large. So the wrong goals largely cancel each other out, and speed matters more than the perfect end point. In other data, it's different. If your remedy doesn't help, this is a result: show that you tuned it fairly, and explain why.

### 5.3 Wim pushes along

The third idea doesn't change anything in the villages, only for Wim. He remembers the steps of the last rounds:

$$v_{\text{new}} = \beta \cdot v_{\text{old}} + \text{mean step}$$

And then he moves the model by v and not by the mean step alone. What the villages agree on over several rounds adds up. What goes back and forth cancels out. This is **momentum** (project 20, Section 6), just at the post office. With β = 0.8, the valley with two kinds got to 69 % after 10 rounds (instead of 64 %), 76 % after 30 (instead of 72 %) and 77 % after 60 (instead of 75 %).

But in the *mixed* valley, it did harm: 78 instead of 80 %. So no remedy is good everywhere.

### 5.4 A few common photos

Perhaps the villages don't mind sharing a handful of photos, for example some from the museum. Then everybody mixes them into their practice and no longer forgets the other kinds so quickly. In my valley, 20 or 50 such photos hardly helped (75 to 76 %). In larger experiments, it has helped a lot more. But it's no longer "nobody shares anything", and you have to say so.

**In BCI:** before you put anybody on a leash, take a look at the cause. If people differ in the *look* of their signals, you can first bring each one's data to the same place ([project B06](../B06_riemannian-geometry-bci/CONCEPTS.md)). This removes the difference itself, and not only its consequences. And nobody has to share anything for it.

**🔒 Milestone 5 — your remedy.** Which one do you choose, and which finding from milestone 4 speaks for it? Which values of its knob do you test, and on which practice exam? Do you compare it with plain FedAvg after the same number of rounds, or after the same amount of practice, or both? How many seeds do you need, given how much the curve jumps? If it doesn't help: what was the reason?

**A reviewer would ask:** "Did plain FedAvg get the same amount of tuning?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Village B wants the weight at 10 and pulls with strength 4. It starts at 5, and the leash has μ = 4. It stops where both pull equally hard: 4 · (10 − w) = 4 · (w − 5). Where's that? (b) What happens with μ = 0, and what with an enormous μ? (c) After 10 rounds, it's 64 % without a leash and 60 % with one, and after 60 rounds, it's 75 and 74 %. What do you write in your report? (d) β = 0.5. In one direction, the mean steps are 1, 1, 1, and in another one 1, −1, 1. What's v after three rounds in each case? What do you notice? (e) "Fewer passes per round are better" and "more passes per round are better": how can both be true in the same table?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. What does the post cost?

*prepares **Milestone 6***

### 6.1 Counting

**The question.** "Federated learning needs a lot of communication." How much is a lot?

You can simply count it. My model has 1,498 weights with 4 bytes each, so about 6 kilobytes. In every round, it travels to ten villages and back again. That's 20 packages, so 120 kilobytes. After 60 rounds, it's 7.2 megabytes. As a formula:

$$\text{post} = 2 \cdot K \cdot R \cdot 4 \cdot \text{weights}$$

K is the number of villages per round, R is the number of rounds, and the result is in bytes. The 2 stands for there and back.

### 6.2 Fewer rounds, more practice

How many rounds does it take to get to 70 %? In the valley with two kinds:

| Passes | rounds | post | practice |
|---|---|---|---|
| 1 | 42 | 5.0 MB | 42 |
| 2 | 30 | 3.6 MB | 60 |
| 5 | 22 | 2.6 MB | 110 |
| 10 | 18 | 2.2 MB | 180 |

("Practice" is the number of passes that each village has made by then.) Long walks save post, but less and less, and the computers have to work more than four times as much for it.

In the mixed valley, the same table looks different: 22, 12, 6 and 4 rounds. There, ten passes save five sixths of the post, and here, not even 60 %. So it's the drift that eats up the profit.

There's no "right" line in this table. If post is expensive and the computers are bored at night, take the last one. If ten old laptops are supposed to do it, take the first one.

### 6.3 Is it cheaper than sending the photos?

Let's be honest: no, not in my valley. All the photos together are 2,000 · 20 numbers · 4 bytes = 160 kilobytes. You could send them *once*, and the federation needs 2.6 megabytes (with five passes) to get to 70 %. That's 16 times as much!

With real photos, it's more balanced. 200 photos with 3 megabytes each are 600 megabytes per village. A network with 1.2 million weights has 4.8 megabytes, and after 100 rounds, there and back, that's 960 megabytes per village.

So saving post usually isn't the reason for a federation. The reason is that the photos *mustn't* leave the village.

### 6.4 Smaller packages

- **Round the numbers.** 1 byte per number instead of 4 is often enough. That's a quarter of the post.
- **Only send the important things.** Send the largest changes, and keep the rest for next time.
- **Fewer villages per round.** That saves post, but it makes the model restless (Section 3.3).
- **Only train a small part.** With LoRA (project 43), only the narrow strips travel, and not the giant.

**In BCI:** one hour of EEG with 64 channels, 250 values per second and 2 bytes per value is 115 megabytes. A small EEG network often only has a few thousand weights, so about 10 kilobytes per package. Here, the federation is cheaper than sending the recordings, and the recordings stay in the clinic as well.

**🔒 Milestone 6 — your bill.** How many weights does your model have, and how many bytes are these? How many rounds do you need for the same goal, for at least three different numbers of passes? Which goal do you choose, so that all of them reach it? What does the curve "accuracy over megabytes" look like, compared with "accuracy over rounds"? Is your federation cheaper than sending the data once? Which setting would you recommend, and for whom?

**A reviewer would ask:** "Did you count both directions?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) 1.2 million weights, 20 clinics, 100 rounds. How many gigabytes does the post carry in total? (b) Why do you compare the rounds "up to 70 %" and not the accuracy after 60 rounds? (c) You send 1 byte per number instead of 4, but you need 20 % more rounds for it. Is it worth it? (d) Only 3 of 10 villages take part per round, and you need 2.5 times as many rounds. What does the post cost compared with before? (e) Look at the table: from 1 to 2 passes per round, how much post do you save, and how much more do you practice? And from 5 to 10?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Is it really secret?

*prepares **Milestone 7***

### 7.1 The package talks

**The question.** No photo has left the village. So is everything fine?

I played the curious postman. A village practices one step with a single photo, and I only get its package. From it, I could calculate the photo *exactly*, number by number.

It takes only one division. Every cell of the first layer has one weight per input number and a bias. When learning from one photo, the gradient of the bias is some number, and the gradients of the weights are *the same number times the photo*. So divide one by the other, and you've got the photo.

With two photos at once, it still works for both of them. With five, I got three quarters of the photos exactly. With 20, none exactly any more, but my best guess was still quite similar (a correlation of 0.71).

And do you remember the list from Section 4.4? "When in doubt, say 5 or 7." It tells me which mushrooms grow in the village. I tried it with 60 villages and was right 60 times. For a mushroom club, that's exactly the secret!

So "the data stay at home" is a good beginning, but it's no protection.

### 7.2 An embarrassing question

How can you learn something about *many* without learning anything about the *individual*? There's an old trick for this.

The ranger wants to know how many people pick mushrooms in the nature reserve, where it's forbidden. Nobody would admit it. So everybody secretly flips a coin. Heads: tell the truth. Tails: flip again, and say "yes" for heads and "no" for tails.

Now a "yes" is harmless. Perhaps it was only the coin. But the ranger can still calculate the share p. Half of the people tell the truth, and a quarter says "yes" by chance:

$$\text{share of yes} = 0.5 \cdot p + 0.25$$

If 35 % say "yes", then p = 20 %. With 100 people, this is inaccurate (±10 points). With 10,000, it's accurate to ±1 point. So the noise protects the individual, and in the crowd, it averages out. That's the whole idea of **differential privacy**.

### 7.3 What does ε measure?

How good is this protection? Somebody who did it says "yes" in 75 % of the cases. Somebody who didn't says it in 25 %. So a "yes" is three times as likely for one as for the other. You can't conclude more than this factor of 3 from the answer. The logarithm of this factor is **ε** (epsilon): ln 3 = 1.1.

For our villages, the promise goes like this: *whether your photo is in the folder or not, every possible result is almost equally likely.*

$$P(\text{with}) \le e^{\varepsilon} \cdot P(\text{without})$$

"With" and "without" refer to your photo. ε = 0 would be perfect protection, but then nobody would learn anything at all. With ε = 1, the factor is 2.7. With ε = 5, it's already 148, and with ε = 38, it's a number with 17 digits, so the promise is worth nothing.

(Usually, there's a second number, δ: a tiny probability with which the promise may fail. It should be clearly smaller than 1 divided by the number of photos.)

### 7.4 First shorten, then add noise

In the training, this becomes two actions in *every* step:

1. **Clipping.** Each *single photo* may push only with a limited force. If its gradient is longer than C, it's shortened to the length C.
2. **Noise.** Random numbers are added to the sum of these gradients. Their spread is σ · C.

Why does the clipping have to come first? The noise has to hide the largest possible influence of a photo. Without a limit, a strange photo could push a thousand times as hard as the others, and no noise would hide it. That's also why you have to shorten every photo *on its own*. If you only shorten the mean of the batch, a single photo can still determine its direction completely.

Against the trick from Section 7.1, very little is enough. At σ = 0.03, my guess only looked a little like the photo (a correlation of 0.41), and at 0.1, there was nothing left. But ε doesn't ask about *this* trick. It also covers all the cleverer ones that nobody has thought of yet.

### 7.5 The bill adds up

Every step reveals a little, and the training has many steps. So ε grows with each one. Don't calculate this by hand: libraries such as Opacus keep the books for you. You only have to know what it depends on: more steps mean a larger ε, more noise a smaller one, and the smaller the share of the photos that you draw per step, the smaller it is.

Here's the mixed valley with 200 photos per village, after 600 steps:

| Noise σ | ε | right |
|---|---|---|
| 0 | no promise | 80 % |
| 0.7 | 38 | 74 % |
| 1 | 16 | 70 % |
| 2 | 5 | 62 % |
| 4 | 2 | 51 % |
| 8 | 0.9 | 38 % |

Protection costs accuracy, and not a little. Compare it with the floor from Section 1: alone, a village reaches 55 %. So with an ε of 2, it would be better off staying at home, where it's perfectly protected!

![A line chart with the privacy budget epsilon on a logarithmic axis and the accuracy. With 200 photos per village, the accuracy rises from 38 percent at 0.9 to 74 percent at 38. With 2,000 photos per village, it's already 53 percent at 0.19 and 79 percent at 11. A dashed line at 55 percent shows what a village with 200 photos reaches alone.](img/privacy.svg)

But look at the second curve. With ten times as many photos, the same protection is much cheaper. A single photo matters less then, and less noise is enough to hide it. So privacy is mainly a question of quantity. (To be fair: a village with 2,000 photos gets 81 % all on its own. So whoever could protect themselves cheaply hardly needs the others.)

### 7.6 What it doesn't protect

- **Only the photo is protected, and not the village.** That chanterelles grow here is something that 100 photos say together. The noise for *one* photo doesn't hide this. If you want to protect whole villages, you have to clip and add noise per *village*. For that, you need hundreds of villages and not ten.
- **Who adds the noise?** If every village does it itself, nobody has to trust Wim. If Wim does it, less noise is enough, but he sees the raw packages.
- **Masks.** Two villages agree on a secret number. One adds it, the other one subtracts it. Wim only sees nonsense, but in the sum, it disappears. This is called **secure aggregation**. It hides the single packages, but not what the *sum* gives away. So it complements the noise and doesn't replace it.

**In BCI:** EEG is similar to a fingerprint: you can often recognize a person by it, even months later. And an illness can show in it, too. So leaving out the name isn't enough ([project 15](../15_neural-dataset-construction-bids/CONCEPTS.md), Section 5). If you promise people that "your data stay in the clinic", you should know what the weights give away.

**🔒 Milestone 7 — your price list.** What do you protect: a single example or a whole client? Who adds the noise? How do you choose C, and how do you check that *every* example is clipped on its own? How many steps does each example take part in, and what ε does your library calculate from this? Which three or more values do you test? Did you tune the learning rate again for every noise level? At which ε does your federation fall below the floor from milestone 1?

**A reviewer would ask:** "What exactly does your ε promise, and to whom?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) In the survey with the coins, 41 % of 1,000 people say "yes". How large is the true share? (b) The gradients of three photos have the lengths 0.5, 2 and 10, and C = 1. By what factor is each one shortened? (c) Somebody shortens the *mean* of the batch instead of each single photo. Why is the promise worthless then? (d) ε = 5. How large is the factor, and what does it mean in words? (e) A team trains with ε = 2, doesn't like the result, trains a second time with ε = 2, and only releases the second model. They write "ε = 2". What do you say?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2, 🔥 7.3 and 🔥 7.4 (Part D).

---

## 8. What do you recommend?

*prepares **Milestone 8***

### 8.1 Three currencies

**The question.** The clubs are meeting in the inn tonight. They want to know: shall we do it, and how?

You pay with three currencies: accuracy, privacy and post. Here's everything in one table, for the valley with two kinds per village:

| Way | all kinds | weakest kind |
|---|---|---|
| all photos on one table | 80 % | 71 % |
| federation, plain | 75 % | 62 % |
| with momentum | 77 % | 64 % |
| with noise, ε = 16 | 64 % | 43 % |
| with noise, ε = 5 | 59 % | 36 % |
| with noise, ε = 2 | 51 % | 23 % |
| everybody alone | 19 % | 0 % |

Here, even the strictest protection is far better than staying alone, because nobody knows more than two kinds. In the mixed valley, it was the other way around (Section 7.5). So the same ε is a good deal in one valley and a bad one in the next.

### 8.2 The mean hides the weakest

Look at the last column. The noise costs 16 points on average (from 75 to 59), but 26 points for the weakest kind. What's rare or difficult drowns first.

It gets even clearer with a small village. In village Ten, a mushroom grows that nobody else has. But it only has 20 photos of it, and the nine others have 200 each. Ten takes part in all the rounds, practices, and pays its postage. In the end, the common model recognizes the nine other kinds in 82 % of the cases, and Ten's mushroom in **0 %**. Its photos have a weight of 20 out of 1,820, so they're simply outvoted.

If every *village* counts the same, it's 7 %. And even with 200 photos, it's only 18 %, because in every round, nine villages teach the model: "this kind doesn't exist". In the overall mean, you don't see any of this.

So always report the weakest village and the weakest kind as well. In [project 30](../30_fairness-bias-ethics-ml-audit/CONCEPTS.md), you'll find more about it.

### 8.3 A copy for everybody

Perhaps it doesn't have to be *one* model for everybody. After the last round, each village takes the common model and practices a few more passes, just for itself. Nobody has to send anything for this:

| Model | own two kinds | all ten kinds |
|---|---|---|
| common | 75 % | 75 % |
| common, then own practice | 95 % | 46 % |
| alone from the beginning | 94 % | 19 % |

At home, the own copy is as good as learning alone, and it still knows something about foreign forests. This is called **personalization**.

### 8.4 From the table to the recommendation

A table isn't a recommendation yet. Say it as a sentence with a condition: "If you mainly collect at home, then …", "If you want to sell the app to tourists, then …". Name the price in all three currencies, and say what you don't know. In your simulation, nobody was on vacation, nobody had other names for the mushrooms, and nobody cheated.

**In BCI:** a common model from many people plus five minutes of personal calibration is exactly what many labs are working on. The report has the same columns: how good is it on average, how good for the weakest person, what did it cost in calibration time, and what does it reveal about the people who donated their data?

**🔒 Milestone 8 — the meeting in the inn.** Are all the rows in your table measured with the same exam, the same number of seeds and the same amount of tuning? Does each one have a spread? How do the weakest client and the weakest class do? Which picture shows accuracy, privacy and post at the same time? For whom do you recommend which way? Which row surprised you, and have you checked it?

**A reviewer would ask:** "Who loses out in your federation?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Which way do you recommend for an app for tourists, for a club that only collects at home, and for ten clinics with patient data? (b) A report says: "On average, 74 %." Which two numbers do you ask for? (c) Why does the noise hit the weakest kind harder than the mean? (d) Village Ten asks whether it should stay in the federation. What do you tell it?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What do you need the floor and the ceiling for? (§1)
2. Describe one round of FedAvg. What travels, and what stays? (§2)
3. Why is the mean exact with one step per round, and not with ten? (§2)
4. Why do all the villages have to start with the same model? (§2)
5. What's the difference between IID and non-IID? Give an example for each. (§3)
6. Explain client drift with two villages that pull on one weight. (§4)
7. Name two ways to measure the drift. (§4)
8. What does the leash of FedProx do, and what does it cost? (§5)
9. Why do long walks save less post with sorted data? (§6)
10. How can you read a photo from a package of weights? (§7)
11. What does ε promise, and what doesn't it promise? (§7)
12. Why isn't the mean accuracy enough in the final report? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Who gains?** Each of four villages has tested itself with its *own* exam. Alone: A 88 %, B 51 %, C 70 %, D 62 %. With the common model: A 84 %, B 80 %, C 78 %, D 61 %. The villages have 900, 40, 300 and 260 photos.

1. What does each village gain? What's the mean gain, and what is it if every *photo* counts the same?
2. Which villages have a reason to leave?
3. If A leaves, 60 % of all the photos are gone. What happens to the gain of B and C?
4. So what could the others offer A?
5. D is undecided, because 62 and 61 % are almost the same. Its exam has only 50 photos. What do you advise?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Two cells change places.** A tiny network has two inputs, two cells and one output. Model A: cell 1 looks at input 1, cell 2 looks at input 2, and the output is "cell 1 minus cell 2". Model B: cell 1 looks at input *2*, cell 2 looks at input *1*, and the output is "cell 2 minus cell 1". All the inputs are positive.

1. What do both models calculate for the inputs 3 and 1?
2. Write down the weights of both models as tables, and take the mean. What does the mean model calculate, for any input?
3. My network has 48 cells. In how many orders can you arrange them without changing what the network calculates?
4. Why does this problem become smaller if all of them begin with the same model?
5. You could also take the mean of the *answers* of both models instead of their weights. What does this give for 3 and 1? Why isn't it a good solution for the villages?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **How sorted is sorted?** There are four kinds, and overall, each one makes up 25 % of the photos. Village A has 25, 25, 25, 25 %, village B 55, 25, 10, 10 %, and village C 100, 0, 0, 0 %. The distance of a village from the valley: add up the absolute differences of the shares, and divide by 2.

1. Calculate the distance for A, B and C.
2. What does this number mean? (How many of its photos would the village have to exchange?)
3. What's the largest possible distance with ten equally frequent kinds?
4. Two federations with ten kinds have the same mean distance. In one of them, all the villages have a distance of 0.4. In the other one, eight have 0.3 and two have 0.8. In which one do you expect more problems?
5. Which kinds of differences between villages can this number not see at all?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **Two villages on one line.** Simulate Section 4.1. The loss of village A is 0.5 · w², and the loss of village B is 2 · (w − 10)². So their gradients are w and 4 · (w − 10). The learning rate is 0.1, and the start is 0.

1. Let both take 1, 5 and 50 steps per round, and do 200 rounds. Where do they end up?
2. Draw the path of w over the rounds for 1 and for 50 steps. Which one is faster, and which one is right?
3. Reduce the learning rate to 0.01, with 50 steps. Where does it end up now? Why?
4. Let the learning rate become smaller from round to round, for example 0.1/(1 + 0.1 · round). What happens with 50 steps?
5. Now give both villages the same strength. What do you notice about the end point?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **How long is the leash?** A village pulls its weight towards c with strength a. So its loss is a/2 · (w − c)². It starts at s, and the leash adds μ/2 · (w − s)².

1. Calculate where it stops if it practices for as long as it likes.
2. Show that it has then covered the share a/(a + μ) of the way from s to c.
3. Village A has a = 1 and village B has a = 4. Which shares do they cover with μ = 1, and which with μ = 30?
4. What does this say about the strength with which they're heard in the mean? Compare the ratio of the two shares with the ratio of 4 to 1.
5. With μ = 30, both only move a little per round. So what else do you have to change?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **A thin letter.** A model has 1 million weights with 4 bytes each. A village only sends the 1 % of the changes that are largest, and for each one its position in the list (4 bytes).

1. How large is the package now, compared with before?
2. The village's upload manages 1 megabyte per second, and its download 10. How long do the way there and the way back take, before and after? (Wim still sends the complete model.)
3. Practicing takes 20 seconds per round. By how much does the whole round get faster?
4. What happens to the 99 % that aren't sent, if you simply throw them away? What would be better?
5. Does sending only 1 % also protect the photos?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Masks.** Three villages want Wim to learn only the sum of their numbers: A has 5, B has 8 and C has 2. A and B agree on the secret number 17, A and C on 30, and B and C on 6. In each pair, the first one adds the number, and the second one subtracts it.

1. Which three numbers does Wim get?
2. What's their sum, and why?
3. What does Wim learn about A's number?
4. C's power fails after the others have sent their numbers. What's the sum now, and what does this mean in practice?
5. A and B work together and want to know C's number. Wim announces the sum. Is C protected? Would noise help?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **How much does village Ten count?** Nine villages have 200 photos each, and village Ten has 20 photos of a kind that nobody else has.

1. Which weight does Ten get if every photo counts the same? And if every village counts the same?
2. Suggest a weighting in between, and calculate Ten's weight for it.
3. Even with the same weight for everybody, the kind was only recognized in 7 % of the cases. Why doesn't the weight alone help?
4. Name two other measures that could help Ten.
5. The nine other villages say: "For us, all this only costs accuracy." Give them one argument that isn't about being nice.

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **When is the mean exact?** Village k has the loss a/2 · (w − c)², with its own values $a_k$ and $c_k$, and the share $p_k$ of the photos. All of them start at w, and the learning rate is η.

1. Show that after one step each, the weighted mean is exactly one step of the centralized model.
2. Calculate where village k is after *two* steps. Write the result as "w plus something".
3. Now compare the mean with two centralized steps. Which term is different?
4. Show that the difference disappears if all the $a_k$ are the same, even if the $c_k$ are completely different.
5. So what does this say about the sorted valley: is it the different *goals* that do harm, or is it something else?

<details>
<summary>Hint</summary>

One step brings the distance to the goal from w − c to (1 − ηa)(w − c). Use this twice.

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **Where does it end up?** As in Exercise 2.3, but now each village takes K steps per round, and there are very many rounds.

1. Show that the round brings the weight of village k to $c_k + q_k (w - c_k)$. What is $q_k$?
2. The federation has come to rest if the mean is equal to w. Solve this for w.
3. Check your formula with A (a = 1, c = 0), B (a = 4, c = 10), equal shares, η = 0.1 and K = 5.
4. What comes out for K = 1, and what for very large K? Explain both in words.
5. What happens for a fixed K if the learning rate gets closer and closer to 0? Which rule for practice follows from this?

<details>
<summary>Hint</summary>

For 5: for a very small η, 1 − (1 − ηa) to the power of K is approximately K · η · a.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **The curious postman.** The first layer calculates $z_j = \sum_i W_{ij} x_i + b_j$ for each cell j, and the cell outputs z if it's positive, and otherwise 0.

1. Let $d_j$ be the gradient of the loss with respect to $z_j$. Show that the gradient of $W_{ij}$ is $d_j x_i$, and that the gradient of $b_j$ is $d_j$.
2. From a step with *one* photo, Wim reads for cell 1: weights (0.6, −0.2, 0.4), bias 0.2. What does the photo look like? What does he see for a cell that outputs 0?
3. Now there are two photos in the batch. When can Wim still read one of them exactly?
4. Somebody says: "We clip the gradient, so you can't read anything any more." Is this right?
5. A village takes ten steps with changing batches and only sends the final weights. What does this do to the trick? Is the village safe now?

<details>
<summary>Hint</summary>

For 3: each cell only adds up the photos for which it's awake. Think of a cell that only one of the two photos wakes up.

</details>

**🔥 Exercise 7.4** · *Milestone 7 · extra hard* — **The price of a coin.** In the survey, you now tell the truth with probability q. Otherwise, a fair coin decides.

1. How likely is a "yes" from somebody who did it, and from somebody who didn't? Calculate ε as a function of q.
2. Which q do you need for ε = 0.5, 1 and 2?
3. The share of "yes" is y. How do you calculate the true share p from it? By what factor is the spread of y magnified?
4. How many times as many people do you have to ask at ε = 0.5 as at ε = 2 for the same accuracy?
5. Somebody is asked the same question five times and flips new coins every time. Which ε applies to the five answers together? What does this have to do with the 600 steps of the training?

<details>
<summary>Hint</summary>

For 5: the five answers are independent. Multiply the largest possible factors.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Twelve hospitals have trained a model together that detects seizures in the EEG. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "No EEG has left any hospital. So the patients' data are completely protected."
>
> **B.** "Our federation reaches 84 %, but the centralized model only 82 %. (It was trained for one pass.)"
>
> **C.** "We report the best of 200 rounds: 88 %."
>
> **D.** "With noise (ε = 3 per recording, δ = 0.00001, calculated over all the steps), the mean falls from 84 to 79 %. In the weakest hospital, it falls from 71 to 58 %. Hospitals with fewer than 100 recordings are still better off than alone."
>
> **E.** "To protect the data, we clip the mean gradient of each batch and add noise. This gives ε = 1."
>
> **F.** "The leash with μ = 0.1 is better than FedAvg: 81 to 79 %. We tested six values of μ. For FedAvg, we took the standard settings."
>
> **G.** "With 10 passes per round instead of 1, we need only half as many rounds. So it's twice as efficient."
>
> **H.** "Every hospital trained with its own random start, so that the models are more diverse, and then we took the mean of the weights."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: which two things could somebody read from a package in the worst case?
4. For G: which two numbers would you have to put next to each other?

<details>
<summary>Hint</summary>

For G, think of both bills: the post and the practice.

</details>
