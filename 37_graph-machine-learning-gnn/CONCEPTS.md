# 37 — Concepts: Who dances with whom? (graphs and graph neural networks)

Companion to [the brief](37_graph-machine-learning-gnn.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Up to now, each row of your data stood on its own. Here, the rows are connected with each other, and the connections carry as much information as the rows themselves. You'll see that a graph neural network is hardly more than an ordinary layer with one additional step: "First ask your neighbors." But this one step brings new illnesses with it, and a new way to cheat without noticing it. You need convolutions from [project 21](../21_cnn-image-classification-cifar10/CONCEPTS.md) and the regularized logistic regression from [project 12](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md).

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
| 1 The network | What does a network look like? | degree, clustering, islands | 1 |
| 2 Features only | What do you know without the partners? | few labels, chance level, the same split | 2 |
| 3 Structure only | What do the partners tell you? | neighbors vote, opposites attract | 3 |
| 4 GCN | How do you combine both? | average over the neighbors, weights | 4 |
| 5 Aggregation | Who gets heard? | rounds, circle of influence | 5 |
| 6 Over-smoothing | Why isn't deeper better? | noise and differences | 6 |
| 7 Link prediction | Who'd fit together? | hidden pairs, leak, simple rules | 7 |
| 8 Architectures | Does every partner count the same? | GraphSAGE, attention | 8 |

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

1. ✏️ Two convolution layers with 3 × 3 filters follow each other. How many pixels of the input influence one pixel of the result? (Project 21, Section 2)
2. ✏️ You average five independent measurements, each with a spread of 2. How large is the spread of the mean?
3. ✏️ A model has an AUC of 0.8. What does this mean for a randomly chosen pair of a positive and a negative case?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| With interactive pictures | Sanchez-Lengeling et al. (2021), *A Gentle Introduction to Graph Neural Networks* (Distill, free online) | all |
| The GCN | Kipf & Welling (2017), *Semi-Supervised Classification with Graph Convolutional Networks* | sections 2 and 3 |
| The whole topic | Hamilton (2020), *Graph Representation Learning* (free online) | chapters 2 and 5 |
| Over-smoothing | Li, Han & Wu (2018), *Deeper Insights into Graph Convolutional Networks for Semi-Supervised Learning* | section 3 |
| Fair comparisons | Shchur et al. (2018), *Pitfalls of Graph Neural Network Evaluation* | all |

---

# Part B — Concepts

**The example.** Selma is organizing a dance festival with 400 guests and three halls: tango, salsa and swing. She'd like to invite everybody to the right hall. But only 24 guests have told her what they dance. She knows two things about everyone: what they ticked on the registration form about their luggage (40 items, such as "fan", "suspenders" or "flat shoes"). And who danced with whom on the opening evening: 1,150 pairs.

---

## 1. What does a network look like?

*prepares **Milestone 1***

### 1.1 Dots and lines

**The question.** "Ayla danced with Ben" belongs neither in Ayla's row nor in Ben's. So where do you put it?

In a **graph** (or network). Every guest is a dot (a *node*), and every pair that danced is a line between two dots (an *edge*).

![On the left, 375 guests as colored dots with many thin lines: a tangle in which you can only just see that the same colors lie close together. On the right, five guests: Ayla, Ben and Chris have all danced with each other, Chris also with Dina, and Dina with Emre.](img/net.svg)

For calculations, you write it as a table A with one row and one column for each guest. $A_{ij}$ is 1 if i and j have danced, and otherwise 0. With 400 guests, that's 160,000 fields, and only 2,300 of them are 1. So you usually only save the list of the pairs.

You can see the problem with pictures on the left: a complete network quickly looks like a ball of wool. So rather draw a *part* of it, for example one guest with their partners and the partners' partners.

### 1.2 Three questions for every network

**How many partners does somebody have?** This number is called the **degree**. Every line has two ends, so the average is 2 · 1,150/400 = 5.75. But careful! The median is only 4, and one guest has danced with 85 others. In many networks, there are a few such stars (*hubs*). So "on average almost six" describes hardly anybody here. Look at the whole distribution. And 23 guests haven't danced with anyone at all.

**Do my partners know each other?** Chris has three partners: Ayla, Ben and Dina. So there are three possible pairs among them, but only Ayla and Ben have danced. 1 of 3, so Chris's **clustering coefficient** is ⅓. Over the whole festival, the average is 0.23. Is this a lot? If the same number of pairs had been drawn by lot, it'd be only 5.75/399 = 0.014. So there are *groups* here.

**Can you get from everybody to everybody?** Parts without a connection between them are called **components**. At the festival, there's one large one with 375 guests, and apart from that only lonely ones and tiny groups. Remember this for Section 4: no news will ever get to an island.

### 1.3 Birds of a feather

Now comes the most important number for everything that follows: do people mostly dance with people of the same style? In 73 % of the pairs, both have the same style. By chance, it would be 0.45² + 0.30² + 0.25² = 36 % (the three numbers are the shares of the styles). So yes, clearly.

This property is called **homophily**. It decides whether the methods in this project can help at all. (You may only calculate it with the styles that you're allowed to know!)

**In BCI:** you can also draw a network over the electrodes of an EEG cap: two electrodes are connected if their signals are similar (*functional connectivity*). But the skull spreads every source over several electrodes. So neighbors are similar even if the brain areas below them have nothing to do with each other. Not every line is a real connection.

**🔒 Milestone 1 — get to know your network.** What's a node there, and what's an edge, and does the edge have a direction? What does the distribution of the degrees look like, and which axes do you need in order to see the large ones? How do you find out whether your clustering coefficient is high? How many nodes are on islands? Which part do you draw, and why this one? How strong is the homophily, and with what do you compare it?

**A reviewer would ask:** "High compared with what?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — For the five guests in the picture: (a) Write down all the degrees, and calculate the mean. How can you check it with the number of lines? (b) Calculate the clustering coefficient of Ayla, Chris and Dina. (c) Finn and Gina have only danced with each other. How many components are there now? (d) Ayla, Ben and Chris dance tango, Dina and Emre salsa. How large is the homophily, and how large would it be by chance? (e) In another network, the mean degree is 12, and the median is 2. What does it look like?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 💻 1.2 and 🔥 1.3 (Part D).

---

## 2. What do you know without the partners?

*prepares **Milestone 2***

### 2.1 Why ignore the network on purpose?

**The question.** The network is the exciting part. Why should you throw it away first?

Because otherwise, you'll never know what it's worth. If your graph network later gets 74 % right: is that thanks to the partners? Or would the luggage alone have been enough? This question can only be answered by a model that *doesn't* know the partners.

### 2.2 More columns than labels

Selma knows the style of 24 guests, and there are 40 items on the form. So there are more columns than examples. Then a model can always find a rule that fits all 24 perfectly ("whoever has a fan, but no umbrella and no flat shoes…"), and it doesn't mean anything. The remedy is the same as in project 12: strong regularization, and a simple model.

And the chance level? 45 % of the guests dance tango. So whoever always says "tango" is right in 45 % of the cases. With a regularized logistic regression on the luggage, I got **50 %** on average. So the luggage hardly tells you anything here.

### 2.3 The same exam for everybody

From now on, you'll be comparing several methods. That's only fair if all of them get *the same* known guests and *the same* exam. So divide them once at the beginning, and save the lists:

- **known** (training): here, the model sees the style.
- **practice** (validation): here, you choose settings.
- **exam** (test): only at the very end.

With only 24 known guests, luck also plays a part: which 24 are they? In my 40 attempts with different known guests, the result varied by ±4 points. So repeat everything with several divisions, and compare the methods *in pairs*, on the same division each time ([project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), Section 5).

And since the styles aren't equally frequent, accuracy alone isn't enough. Also show how well each single style is recognized.

**In BCI:** if somebody presents a decoder that uses the connections between electrodes, ask for the simple one first: how good is the power per channel, *without* any connections? Surprisingly often, this comparison is missing.

**🔒 Milestone 2 — without the network.** How many examples and how many features do you have? Which model, and how strongly do you regularize it? How large is the chance level? How do you make sure that all later methods get the same division? How well is each single class recognized?

**A reviewer would ask:** "How much of your final result would you get without the graph?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) 180 guests dance tango, 120 salsa and 100 swing. Somebody always says "tango". How large is the accuracy, and how large is the average hit rate per style? (b) A model gets all 24 known guests right. Why is this no reason to celebrate? (c) Somebody compares: model A with 54 % on division 1, and model B with 57 % on division 2. What can you conclude? (d) Somebody first picks the 10 items that differ the most between the styles, *using the styles of all 400 guests*. Then they train with the 24. What's wrong? (e) Why do you need the model without the network, even if you're sure that the network is better?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. What do the partners tell you?

*prepares **Milestone 3***

### 3.1 The neighbors vote

**The question.** Now the other way round: you forget the luggage and only look at who danced with whom. How far do you get?

"Tell me who you dance with, and I'll tell you *what* you dance." For each guest, you look at the partners whose style you know, and take the most frequent one. You don't even need any training.

But there's a catch. Selma only knows 24 styles. So most guests don't have a *single* partner who's allowed to vote. At the festival, it was only possible for 26 % of the guests. There, the vote was right in 75 % of the cases! For all the others, you can only guess "tango". In total, that's 54 %.

So always report two numbers: for how many is the method *possible* (the **coverage**), and how good is it there? A single total number hides the fact that the partners know a lot, but are rarely asked.

### 3.2 Let the rumor spread

There's a way to ask more people. Whoever has got an opinion from their partners passes it on, round after round, until nothing changes any more. The 24 known guests always keep their true style. This is called **label propagation**.

At the festival, this brought 57 % on average, so only a little more. And the result depended strongly on who the 24 known ones were (±10 points). If a star who has danced with half the festival gets a wrong opinion, it spreads everywhere.

### 3.3 Who may vote?

Only the *known* guests. This sounds obvious, but it's the most common mistake here. In the file, all the styles are usually there, including those of the exam guests. If you simply take "the partners' styles" from it, exam guests vote for each other, and the result looks wonderful. So hide the styles of the practice and exam guests before you start.

### 3.4 When opposites attract

And what if Selma doesn't want to predict the *style* but the *role*: does somebody lead or follow? In most dances, a leader dances with a follower. So the partners almost always have the *opposite* role! The vote of the neighbors would then be much worse than tossing a coin.

This is called **heterophily**. Every method that assumes "neighbors are similar" gets into trouble here. That's why you calculated this number in Section 1.

**In BCI:** if neighboring electrodes "vote" for the same class, this seems very convincing. But often, they only hear the same source. Ten witnesses who've all read the same newspaper are only one witness.

**🔒 Milestone 3 — only the network.** Who's allowed to vote, and how do you make sure of it? What do you do with a tie, and with nodes that have no known neighbor? For how many nodes is the method possible, and how good is it there? Where's it better than the features, and where's it worse? Which nodes are wrong in both methods?

**A reviewer would ask:** "Do the test nodes' labels take part in the vote?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Hugo has five partners: tango, salsa, salsa, unknown, unknown. What does the vote say? What do you do if there's only one tango and one salsa? (b) The vote is possible for 26 % and right in 75 % there. For the others, "tango" is right in 47 % of the cases. Calculate the total accuracy. (c) Ben and his partner Ayla are both exam guests. May Ayla's true style vote? And may her *luggage* be used? (d) In 95 % of the pairs, a leader dances with a follower. Somebody has one partner, whose role is known. How good is the vote, and how do you get a good method out of it with one small change? (e) Which single number from Section 1 would have warned you beforehand?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How do you combine both?

*prepares **Milestone 4***

### 4.1 First ask, then judge

**The question.** The luggage alone: 50 %. The partners alone: 54 %. Is there something better than adding both?

Selma has a simple idea. Ayla's luggage doesn't say much, because it's full of chance. But most of her partners dance the same style as she does. So if you average *their* luggage with hers, chance cancels out, and what's typical of the style remains. That's the same trick as averaging repetitions in project 18.

So she mixes: every guest gets the average of their own luggage and that of the partners. And then once more. After that comes the same logistic regression as before. Result: **74 %**!

Why is that more than both together? Because now *everyone* helps. The vote could only ask the 24 known guests. But the luggage of all 400 is known. So a partner whose style nobody knows still provides information.

### 4.2 One layer in three steps

A **graph convolutional network** (GCN) is exactly this idea, built into a neural network. Each layer does three things for every guest:

1. **Collect:** take your own numbers and those of all your partners.
2. **Average** them.
3. **Transform** the result with learned weights W and a ReLU, as in any other layer.

As a formula, for everyone at once:

$$H_{\text{new}} = \text{ReLU} \left( \hat{A} H W \right)$$

H is a table with one row per guest (at the beginning, it's the luggage). W contains the weights, and they're *the same for all guests*, just as a filter in project 21 is the same everywhere in the picture. The only new thing is Â: it says who listens to whom, and how strongly. If you leave it out, you have the ordinary network from project 20.

### 4.3 How much does each one count?

The simplest way is the ordinary mean. Let's take how much the five guests like fast music, from 0 to 10: Ayla 9, Ben 8, Chris 7, Dina 2, Emre 1. Dina listens to herself, Chris and Emre: (2 + 7 + 1)/3 = 3.33.

The GCN does it a little differently. Between i and j, the weight is

$$\hat{A}_{ij} = \frac{1}{\sqrt{d_i d_j}}$$

Here, d is the degree, and everybody also counts themselves as a partner. So Dina has d = 3, Chris 4, and Emre 2. Now Dina listens to herself with 1/3 = 0.33, to Chris with $1/\sqrt{12} = 0.29$, and to Emre with $1/\sqrt{6} = 0.41$. That gives 0.33 · 2 + 0.29 · 7 + 0.41 · 1 = 3.10.

So what's the difference? Chris counts less than Emre, because he has danced with more people. Whoever dances with everybody doesn't say much about a single partner. That's reasonable.

And why does everybody listen to themselves, too? Otherwise, Dina's own luggage would be lost after the first layer.

### 4.4 Why not an ordinary convolution?

A pixel always has exactly eight neighbors, and each has its fixed place: top left, top, top right… So a filter can learn a weight of its own for each place. Dina has two partners, and the star has 85, and there's no "top left". So all the partners get the same W, and the *order* mustn't matter. That's why it's an average.

### 4.5 Who's sitting in the room?

One more special thing: only the 24 known guests produce an error during the training. But the calculation uses the luggage and the dances of all 400, *including the exam guests*. This is called **transductive** learning. It's allowed here, because Selma really knows all the guests and only the styles are missing. But say so in your report. In another task, the new cases only arrive tomorrow. Then it would be a leak.

**In BCI:** graph networks for EEG take the electrodes as nodes. "Collecting from the neighbors" is then something very similar to a spatial filter (B04). The difference is that a CSP filter may also *subtract* neighbors, and a mean can't do that.

**🔒 Milestone 4 — your GCN.** How large are H, Â and W in both layers? How do you check your Â with a tiny network that you've calculated by hand? Which nodes produce the error, and which ones only provide features? Is your GCN better than *both* baselines, on the same division and with several seeds? How many weights does it have, compared with your first baseline?

**A reviewer would ask:** "Is the gain from the graph, or from the additional layer?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Use the five guests with 9, 8, 7, 2, 1. (a) Calculate Emre's new value with the ordinary mean, and with the GCN weights. (b) Do the same for Ayla. (c) What happens in the GCN if somebody hasn't danced with anyone? (d) 400 guests, 40 items, 16 numbers in between, 3 styles. How large are H and W in both layers, and how many weights does the GCN have (with biases)? Does this number depend on the number of guests? (e) How would you answer the reviewer's question with one more experiment?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. Who gets heard?

*prepares **Milestone 5***

### 5.1 Round after round

**The question.** Emre has only danced with Dina. Can he find out anything about Ayla?

In the first round, he hears Dina. But in the second round, Dina has already listened to Chris in the meantime. So what she tells Emre now contains a bit of Chris. And in the third round, a little of Ayla and Ben arrives as well.

![Three times the same small network. After 1 round, Emre's value consists of 50 % Dina and 50 % Emre. After 2 rounds of 17 % Chris, 42 % Dina and 42 % Emre. After 3 rounds of 4 % Ayla, 4 % Ben, 18 % Chris, 39 % Dina and 35 % Emre.](img/hops.svg)

So with k layers, a node hears everything that's at most k steps away. That's the **receptive field** from project 21.

### 5.2 It grows much faster than in a picture

In a picture, the field grows slowly: 3 × 3, 5 × 5, 7 × 7. In a network, every new partner brings *all* their partners. At the festival, a typical guest hears

| Rounds | People heard (median, with oneself) |
|---|---|
| 1 | 5 |
| 2 | 57 |
| 3 | 267 |
| 4 | 367 |

After four rounds, practically everybody hears everybody. So two or three layers are already a lot here.

### 5.3 How do you trace it?

Write down the row of Â that belongs to your node. In it, you can see who contributes how much after one layer. (For two layers, you do it once more for each of these neighbors.)

And there's a wonderful test for your program: change the features of a node that's *three* steps away, and run a network with *two* layers. The result for your node mustn't change at all, not even in the last decimal place. If it does, something is wrong, for example a normalization over all the nodes that you've forgotten.

**In BCI:** if the electrodes are the nodes, then the number of layers decides whether the left side of the head can learn anything from the right one. With connections only to the nearest neighbors on the cap, this takes many layers. A few long connections change everything.

**🔒 Milestone 5 — one node, traced by hand.** Which node do you take, and why is it interesting? Which neighbors contribute, and with which weights? Do your numbers match those of the library? How many nodes does it hear with two layers, and how many with three? And then, in your own words: what do you gain and what do you lose with every further layer?

**A reviewer would ask:** "Which node has the largest influence on this prediction?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — Ordinary mean, the five guests. (a) Whom does Ayla hear after 1, 2 and 3 rounds? (b) Calculate the weights with which Ayla, Ben, Chris and Dina contribute to Ayla's value after two rounds. (c) Emre's value changes from 1 to 100. What changes for Ayla after two rounds, and what after three? (Emre's share is 2.8 % then.) (d) Every guest has 10 partners, and none of them overlap. How many people does somebody hear after 1, 2 and 3 rounds (with themselves)? (e) You train with small batches of 32 guests. Why does this hardly save any work in a network with three layers?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Why isn't deeper better?

*prepares **Milestone 6***

### 6.1 In the end, everyone has the same taste

**The question.** In project 21, deeper networks were better. So why not simply take 16 layers?

Let's let the five guests talk about fast music, round after round. In each round, everybody takes the mean of themselves and their partners:

| Round | Ayla | Ben | Chris | Dina | Emre |
|---|---|---|---|---|---|
| 0 | 9 | 8 | 7 | 2 | 1 |
| 1 | 8.0 | 8.0 | 6.5 | 3.3 | 1.5 |
| 3 | 7.2 | 7.2 | 6.3 | 4.2 | 3.1 |
| 10 | 6.1 | 6.1 | 5.9 | 5.5 | 5.3 |
| forever | 5.8 | 5.8 | 5.8 | 5.8 | 5.8 |

At the beginning, you could see two groups at a glance. In the end, everybody has the same taste, and nobody can tell who danced tango. This is called **over-smoothing**.

### 6.2 So why does a little mixing help?

Because *two* things become smaller at the same time: the **noise** within a style (that's good) and the **difference** between the styles (that's bad). What counts is the relation between them.

![Two charts over 24 rounds of mixing. On the left, the difference between the styles falls from 3.9 to almost 0, and the noise within a style falls quickly at first, and then hardly at all. On the right, difference divided by noise: it rises from 1.6 to 2.7 after two rounds, and then falls below 0.5.](img/smooth.svg)

In the first rounds, the noise falls faster than the difference. That's pure gain. Later, there's hardly any noise left to remove, but the difference goes on shrinking. So there's a best number of rounds, and it's often small. In my festival, the accuracy rose from 50 % (no mixing) to 74 % after 2 and 76 % after 4 rounds. After 16, it was 52 %, and after 32, pure guessing.

### 6.3 Two illnesses, one symptom

If your 16-layer GCN is bad, there are two possible reasons:

- **over-smoothing:** all the nodes look alike in the last layer.
- **hard to train:** the gradient gets lost on its way through many layers, as in project 20 (Section 7). That would also happen *without* any network between the nodes.

How do you tell them apart? Measure how different the nodes still are after each layer. And look at how well it gets the *known* nodes right. You can also separate the two: mix many times, but use only *one* weight matrix. Then there's nothing left that could be hard to train.

What helps? Fewer layers. Or a direct line from the beginning, so that everybody is reminded of their own luggage in each round (a *residual connection*). Or leaving out some lines by chance in each round.

**In BCI:** the skull has already mixed everything before it gets to the electrodes. So averaging with the neighbors is often the wrong direction there! The Laplace filter does the opposite: it *subtracts* the neighbors and makes the picture sharper again.

**🔒 Milestone 6 — too much of a good thing.** Which depths do you try, and with how many seeds each? Besides the accuracy, how do you measure whether the nodes become too similar? At what depth does it tip over, and does this fit with the circle of influence from Milestone 5? How do you show that it's over-smoothing and not simply bad training?

**A reviewer would ask:** "Does the deep model at least fit the training nodes?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Calculate round 1 in the table yourself. Who changes the most, and why? (b) In the end, everyone is at 5.8. But the mean of 9, 8, 7, 2 and 1 is 5.4. Who counts more in the end, and why? (c) After 2 rounds, the difference is 2.23 and the noise 0.83. After 16 rounds, it's 0.19 and 0.18. In which case can you separate the styles better? (d) A GCN with 16 layers gets 40 % of the *known* guests right. What does this tell you, and which question is still open? (e) Why does this illness exist neither in logistic regression nor in an ordinary network?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 💻 6.2 and 🔥 6.3 (Part D).

---

## 7. Who'd fit together?

*prepares **Milestone 7***

### 7.1 A matchmaker

**The question.** Selma would like to recommend dance partners for the second evening. How do you predict a line that doesn't exist yet?

After the last layer, every guest has a list of numbers, their **embedding**. Guests with a similar taste have similar lists. So you calculate a score for each pair: do the two lists point in the same direction? (That's the dot product.) The higher it is, the better they fit together.

To practice, you hide some of the lines, for example 20 %. That's 230 pairs that really danced. Then you draw 230 pairs who *haven't* danced. Does your model give the real pairs higher scores? That's measured by the AUC.

### 7.2 Hidden means hidden everywhere

And here's the trap that this project is famous for. You've hidden the line between Ayla and Ben from the exam. But if it's still in Â, they're mixed with each other! Ayla's list then contains some of Ben's luggage, and the other way round. Of course they look alike.

How bad is that? I tried it out in a network in which *everything* is chance: random pairs, random luggage. There's nothing to learn there, so the honest result is 0.5.

| The hidden lines are… | 1 round | 2 rounds |
|---|---|---|
| still in the mixing | 0.86 | 0.95 |
| really taken out | 0.50 | 0.50 |

So you can get an AUC of 0.95 from pure noise! At the real festival, it was 0.93 with this mistake, and 0.69 without it.

So you need three kinds of lines: some for the mixing, some for practicing, and some for the exam. And the exam lines are in *none* of the calculations before that.

### 7.3 The simple opponents

Before you celebrate 0.69: what do simple rules achieve?

- **Common partners:** how many partners do the two have in common? 0.73.
- **Popularity:** degree of one times degree of the other. 0.75.

Both are better than my simple mixing! Popularity doesn't know anything about dancing. It only knows that the stars dance with everybody. So always take such a rule along as an opponent.

### 7.4 In real life, real pairs are rare

In the exam, half of the pairs are real. At the festival, there are 79,800 possible pairs, and only 1,150 of them danced: 1.4 %. So if your model finds 80 % of the real pairs and wrongly accepts 10 % of the others, then only *one in ten* of its suggestions is right. AUC doesn't show you this. For recommendations, it's better to ask: of the 5 best suggestions per guest, how many are right?

And "hasn't danced" doesn't mean "doesn't fit". Perhaps they simply haven't met yet.

**In BCI:** the same trap in another costume: somebody calculates the connections between the electrodes from the *whole* recording, and only then divides the trials into training and test. So the test trials have helped to draw the network.

**🔒 Milestone 7 — predict lines.** How do you divide the lines, and how do you check that none of the exam lines is in Â? What do you draw as negative pairs, and how many? How good are common neighbors and popularity? What's the result of your pipeline for a network with shuffled lines: is it 0.5? What would your result mean for real recommendations?

**A reviewer would ask:** "Were the test edges part of the message passing?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Real pairs get the scores 0.9, 0.7 and 0.4, and false ones 0.8, 0.3, 0.2 and 0.1. Calculate the AUC by counting pairs. (b) In the small network, which pairs without a line have a common partner? (c) Calculate the precision for the numbers in Section 7.4. (d) Somebody writes: "We removed the exam lines from the training loss." Is this enough? (e) Why's a test with shuffled lines so useful, and which AUC do you expect?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Does every partner count the same?

*prepares **Milestone 8***

### 8.1 Ask only a few: GraphSAGE

**The question.** The star has 85 partners, and each of them has many more. Do you really have to ask everyone?

**GraphSAGE** changes two things:

- **It takes a sample.** In each round, everyone asks only 10 of their partners, for example, chosen at random. So the work is limited, even for a star and in a network with millions of nodes.
- **It keeps "me" and "the others" apart.** In the GCN, your own luggage is mixed in with the rest. Here, it stays in a place of its own, next to the mean of the others. So you don't lose yourself as easily.

What's learned is a *rule* ("this is how you summarize a sample of partners"), and not something about these 400 guests. So it also works for a guest who only arrives tomorrow. This is called **inductive**. (In principle, you can also apply the weights of a GCN to new guests. But in its original form, it always calculates with the whole network at once.)

### 8.2 Listen to the right ones: GAT

The **graph attention network** (GAT) asks: why should all partners count the same? You know the solution from [project 32](../32_transformer-nlp-bert-fine-tuning/CONCEPTS.md) (Section 2): attention. For each partner, the network calculates a score from both lists, and the softmax turns the scores into shares.

Let's say Chris gives the scores Ayla 1.2, Ben 0.4, himself 2.0 and Dina 0.1:

| Chris listens to | GAT | GCN (as shares) |
|---|---|---|
| Ayla | 25 % | 26 % |
| Ben | 11 % | 26 % |
| himself | 56 % | 22 % |
| Dina | 8 % | 26 % |

So the network can learn to hardly listen to Dina, because she comes from another style. In the GCN, the weights only depend on the number of partners and never on *who* they are.

But careful: a large share isn't yet an explanation. It tells you where the network looked, and not why it decided that way.

### 8.3 Who wins?

Often, nobody does. If you compare carefully, the differences between the architectures are usually smaller than the differences between two random divisions of the data. So use the same divisions, the same number of attempts at tuning for each, and several seeds, and compare in pairs. And if a simple GCN wins at the end, that's a good result too.

**In BCI:** attention over electrodes gives you pretty pictures of the head. But before you write "the network looks at the motor cortex", check whether the picture looks the same with another seed, and what it looks like with shuffled labels.

**🔒 Milestone 8 — the second architecture.** Which one do you choose, and what do you expect from it *in your network* (stars? islands? partners from other classes?)? Did both get the same effort for tuning? How large is the difference compared with the spread between the divisions? Are both tasks won by the same one? What would make you choose the other one?

**A reviewer would ask:** "How many splits are behind this ranking?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) A star has 5,000 partners. How many nodes does a GCN with one layer collect for it, and how many does GraphSAGE with a sample of 10? (b) Two partners get the attention scores 1 and 0. Which shares do they get? (c) Tomorrow, 50 new guests arrive. For which method is that no problem at all, and why? (d) GCN 74.1 ± 3.8 and GAT 75.0 ± 4.1, ten divisions each. Is GAT better?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What do degree, clustering coefficient and component mean, and with what do you compare them? (§1)
2. What's homophily, and why should you calculate it first? (§1, §3)
3. Why do you need a model without the network, and one with only the network? (§2, §3)
4. Who may take part in the neighbors' vote, and who may not? (§3)
5. Explain the three steps of a GCN layer without a formula. (§4)
6. Why does mixing the features help more than letting the labels vote? (§4)
7. Why does a partner with many partners count less in the GCN? (§4)
8. Which nodes can influence a node after two layers? How do you test this? (§5)
9. Which two things does mixing make smaller, and why is there a best number of rounds? (§6)
10. How do you distinguish over-smoothing from bad training? (§6)
11. How can an AUC of 0.95 be made out of pure chance? (§7)
12. What do GraphSAGE and GAT do differently from the GCN? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**💻 Exercise 1.2** · *Milestone 1 · optional* — **Lottery or fame?** Build two networks with 1,000 guests each, with a mean degree of 4. In the first one, the pairs are drawn by lot. In the second one, the guests arrive one after another, and everyone dances with two people who are already there. The more partners somebody already has, the more likely they are to be chosen.

1. Predict the largest degree in both networks.
2. Measure: mean, median, largest degree, and the number of guests with at least 15 partners.
3. Draw both distributions, once with normal axes and once with logarithmic ones.
4. Calculate for both how many partners a *partner* has on average (go through all the lines and take the mean at the ends).
5. Which network is more like your citation network? How could you tell?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Five times 24.** You choose the 24 known guests five times. Method A: 72, 78, 69, 75, 76. Method B, on the same five divisions: 74, 79, 72, 76, 79.

1. Calculate both means and both spreads.
2. Would you say that B is better if you only saw these four numbers?
3. Now calculate the five differences, with their mean and their spread. What do you say now?
4. Why do both methods fluctuate together?
5. How would you report this in one sentence?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Leaders and followers.** In 95 % of the pairs, a leader dances with a follower. Both roles are equally frequent, and everybody has exactly one partner.

1. How good is "the same as my partner"? And "the opposite of my partner"?
2. Now everyone has several partners. What's the relation between my role and the role of my partners' *other* partners? Calculate how often they're the same.
3. A GCN takes the mean of a leader (1) and a follower (0). What's the result for both of them? What's been lost?
4. GraphSAGE keeps "me" and "the others" apart. Why can it solve this problem?
5. Name a network from everyday life with homophily, and one with heterophily.

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **What does the summary not see?** The partners' numbers are: Anna {1, 3}, Boris {1, 1, 3, 3}, Carla {2, 2}, David {0, 3}.

1. Calculate the mean, the sum and the maximum for all four.
2. Which guests look the same with the mean, which with the sum, and which with the maximum?
3. For which question would you need the sum, and for which one the mean?
4. First square each number, and then add up. Which guests can you distinguish now?
5. So what does a network gain if it transforms the numbers *before* it adds them up?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **How fast does a rumor travel?**

1. Every guest has 10 partners, without any overlaps. How many people know the rumor after 1, 2, 3 and 4 rounds?
2. At the festival, it's 5, 57, 267 and 367. Name two reasons why it's fewer.
3. In a city with streets like a chessboard, every crossing has four neighbors. Show that after k steps, $1 + 2k(k + 1)$ crossings have been reached.
4. Compare the growth in 1 and 3. In which network would a deep GCN make more sense?
5. GraphSAGE asks 10 partners in each of two rounds. How many nodes does it need at most for one prediction?

**💻 Exercise 6.2** · *Milestone 6 · optional* — **The best number of rounds.** Two groups with 100 guests each and 500 random pairs, 90 % of them within a group. Every guest has a number: +1 or −1 depending on the group, plus noise with a spread of 3.

1. Mix 0 to 40 rounds. In each round, measure the difference between the groups and the noise within them.
2. After how many rounds is the relation between them the best?
3. Classify by "above or below the overall mean". How does the accuracy develop?
4. Repeat it with 70 % of the pairs within a group. Is the best number of rounds larger or smaller?
5. Add a direct line: in each round, 80 % mixing and 20 % of the original number. What changes in the long run?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The rare couples.** There are 79,800 possible pairs, and 1,150 of them have danced.

1. Model 1 finds 80 % of the real pairs and accepts 10 % of the false ones. How many suggestions does it make, and how many of them are right?
2. Model 2 finds 60 % and accepts 1 %. Calculate the same.
3. Which one would you take for recommendations?
4. Both could have the same AUC. Why doesn't it help you to choose here?
5. Suggest a measure that fits "everyone gets five suggestions".

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Whom should Chris listen to?** Scores: Ayla 1.2, Ben 0.4, himself 2.0, Dina 0.1.

1. Calculate the shares with the softmax.
2. What happens if all four scores are equal? And if you multiply all of them by 10?
3. Chris's values for fast music: Ayla 9, Ben 8, Chris 7, Dina 2. Calculate the mixture with GAT and with equal shares.
4. Why can no softmax say: "Do the *opposite* of Dina"?
5. With another seed, the shares are 10, 30, 50 and 10 %, with the same accuracy. What does this mean for sentences such as "Ayla was the most important one"?

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **Your partners have more partners than you.** Choose a random guest: on average, they have μ partners. Now choose a random *line* and one of its two ends.

1. Show that the average degree at the end of a random line is $\frac{\text{E}[d^2]}{\text{E}[d]}$.
2. Show that this equals $\mu + \frac{\sigma^2}{\mu}$, where σ is the spread of the degrees.
3. When are both averages equal?
4. Check it with the five guests, and explain the numbers of the festival: 5.75 and 15.7.
5. There's only enough vaccine for 5 % of a city, and nobody knows the network. How do you choose the people so that it helps the most?

<details>
<summary>Hint</summary>

A guest with d partners is at the end of d lines. So how often is this guest chosen, compared with somebody with one partner?

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **Two triangles and a hexagon.** Six guests, all with the same luggage. Network 1 consists of two separate triangles. Network 2 is a ring of six.

1. Show that after one GCN layer, all the guests have the same list, and that it's the same in both networks.
2. Show by induction that this stays true for any number of layers.
3. Does it help to replace the mean by a sum, or by attention?
4. Which two numbers from Section 1 tell the two networks apart at once?
5. Name two ways to help the GCN. What do you lose with them?

<details>
<summary>Hint</summary>

Everybody has two partners in both networks. What exactly does each guest see in the first round?

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **Where does it end, and how fast?** In every round, each guest takes the mean of themselves and their partners. Let $w_i$ be the number of partners plus 1.

1. Show that the sum of $w_i x_i$ over all guests doesn't change in a round.
2. So if everyone ends up at the same value, which one is it? Check it with the five guests (5.8).
3. Two large groups: everyone has d partners, and a share h of them is in the own group. Show that the difference between the groups is multiplied by $\frac{1 + d(2h - 1)}{1 + d}$ in each round.
4. With d = 5 and h = 0.9: after how many rounds has the difference halved?
5. What happens with h = 0.5, and what with h = 0.2?

<details>
<summary>Hint</summary>

For 1, go through the lines: whom does guest i give something to, and which share of it arrives there?

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Pairs out of nothing.** A network of pure chance. Every guest has F independent random numbers (mean 0, variance 1), and about d partners. After one round of mixing, two lists are multiplied with each other.

1. Show that the expected score of a pair *without* a line and without common partners is 0.
2. Show that it's $\frac{2F}{(d + 1)^2}$ for a pair *with* a line in the mixing.
3. Estimate how strongly the score of a random pair fluctuates: about $\frac{\sqrt{F}}{d + 1}$.
4. So what does the AUC depend on? Estimate it for F = 32 and d = 5.75, and compare it with 0.86 from Section 7.2.
5. Somebody uses more features, and the AUC rises. They're happy. What do you say?

<details>
<summary>Hint</summary>

For 2, write out both lists. Which of the products contain the same random number twice?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A bank looks for fraudulent accounts in a network of transfers. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We left out a model without the network, because the network obviously contains more information."
>
> **B.** "In pictures, 20 layers were better than 4. So we use 16 GCN layers here."
>
> **C.** "AUC of 0.97 in the prediction of transfers. (For the calculation of the embeddings, we used all the transfers.)"
>
> **D.** "Mean of 20 random divisions: 71 % ± 3 with network and features, 62 % ± 3 with features only, 58 % ± 4 with the neighbors' vote. The combination was ahead in all 20 divisions."
>
> **E.** "GAT reached 72.4 % and GCN 71.9 %, on one division each. So attention understands the network better."
>
> **F.** "Fraudsters almost never transfer money to each other, but to their victims. So the neighbors' vote is a strong opponent."
>
> **G.** "In the test, half of the pairs had a transfer, and 90 % of our suggestions were right. So in everyday use, 90 % will be right as well."
>
> **H.** "On average, an account has 40 partners. So we looked at a typical account with 40 partners in detail."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For C: with which quick experiment could you prove it?
4. For F: what would you suggest instead?

<details>
<summary>Hint</summary>

For H, think of the median of the degrees at the festival.

</details>
