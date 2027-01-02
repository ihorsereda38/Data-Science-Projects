# 35 — Concepts: The machine that invents leaves (GANs)

Companion to [the brief](35_generative-adversarial-networks-image-generation.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Up to now, your networks *judged*: which digit is this, how full will the pool be? Here, a network *invents* something. And there's no correct answer with which you could compare an invented picture. The solution is a game between two networks. It's elegant, but it often gets out of hand, and then no single number tells you that something is wrong. Learning to notice this is the real goal of the project. You need neural networks and gradients from [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md), and convolutions from [project 21](../21_cnn-image-classification-cifar10/CONCEPTS.md).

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
| 1 The game | Who wins if both get better? | two jobs, the perfect judge | 1 |
| 2 Simple GAN | How does a random number become a picture? | addresses, turns, two losses | 2 |
| 3 Diagnosis | How do you see whether it works? | the loss isn't a grade, fixed addresses | 3 |
| 4 Mode collapse | Why does it always make the same thing? | nobody asks for variety | 4 |
| 5 Stabilizing | What calms the game down? | a less certain judge, earth mover | 5 |
| 6 DCGAN | How do you make a picture larger? | transposed convolution, checkerboards | 6 |
| 7 Latent space | What lies between two pictures? | interpolation, the empty middle | 7 |
| 8 Evaluation | How do you measure invention? | FID, quality and variety | 8 |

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

1. ✏️ A classifier says "real" with 0.9, and it's right. How large is its log loss? And if it says 0.5? (Project 20, Section 4)
2. ✏️ What does backpropagation tell each weight? (Project 20, Section 2)
3. ✏️ A 32 × 32 picture goes through a convolution with a 4 × 4 filter, stride 2 and padding 1. How large is it afterwards? (Project 21, Section 2)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| The idea and the proof | Goodfellow et al. (2014), *Generative Adversarial Nets* | sections 3 and 4 |
| Many practical tips | Goodfellow (2016), *NIPS 2016 Tutorial: Generative Adversarial Networks* | sections 4 and 5 |
| The rules for the DCGAN | Radford, Metz & Chintala (2016), *Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks* | sections 3 and 4 |
| Checkerboards, with interactive pictures | Odena, Dumoulin & Olah (2016), *Deconvolution and Checkerboard Artifacts* (Distill, free online) | all |

---

# Part B — Concepts

**The example.** Theo builds stage sets. For a play, he needs 10,000 artificial autumn leaves, all of them different and all of them believable. So he's building a machine that invents leaves. Ines is a botanist. She looks at a leaf and says: real or artificial? To be able to calculate, we describe a leaf by only two numbers, its length and its width. Around here, there are eight kinds of trees.

---

## 1. Who wins if both get better?

*prepares **Milestone 1***

### 1.1 A task without a correct answer

**The question.** In all your projects so far, there was a label: this is a 7, this customer has left. But what's the label for "invent a leaf"?

There isn't one. Every believable leaf would be right. You can't measure the distance to *the* correct leaf either, because there are infinitely many. And if you simply compare with the average leaf, you get a gray mush.

The idea of the **GAN** (generative adversarial network) is to replace the missing label by a *judge*. And because nobody can write down what makes a leaf believable, the judge has to learn it as well.

### 1.2 Two jobs

![Diagram: random numbers go into Theo's machine, which makes an artificial leaf. Ines gets artificial and real leaves and says "real or artificial?". From her answer, one arrow goes back to her, "look more closely", and one to the machine, "make it look more real".](img/game.svg)

- **Ines** (the *discriminator* D) gets a leaf and says with which probability it's real. That's an ordinary classification with log loss, as in projects 06 and 20. She wants to be right.
- **Theo's machine** (the *generator* G) gets random numbers and makes a leaf out of them. It wants Ines to say "real".

In one formula, this looks like a tug of war about one number:

$$\text{E} \ln D(x) + \text{E} \ln \left( 1 - D(G(z)) \right)$$

Read it from the inside. x is a real leaf, and D(x) is Ines's answer to it. The first term is large if she recognizes real leaves. z are the random numbers, G(z) is the artificial leaf, and the second term is large if she exposes it. E means "on average". Ines pulls the whole thing up, and the machine pulls it down. Both are pulling on the *same* rope. (In books, it says $\min_G \max_D$ in front of it.)

### 1.3 What would a perfect judge say?

Let's say Ines has seen an enormous number of leaves. Now there's one in front of her that's 8 cm long and 2.5 cm wide. She remembers: of 40 leaves with this shape, 30 were real and 10 artificial. So the best answer is 30/40 = 75 %. In general:

$$D^*(x) = \frac{p_{\text{real}}(x)}{p_{\text{real}}(x) + p_{\text{art}}(x)}$$

p is how often this shape occurs in nature or in the machine. So the perfect judge doesn't look for a *mistake*. She compares *frequencies*.

And when has the machine won? When it makes every shape exactly as often as nature does. Then the fraction is ½ everywhere. Ines can only toss a coin. Her loss is then −ln 0.5 = 0.69 per leaf, so together 1.39 for a real and an artificial one. Remember this number: 1.39 means "the judge has no idea".

### 1.4 Why the loss isn't a grade

Two friends learn chess, and only ever play against each other. After a year, each still wins half of the games. Did they get better? Enormously! But the win rate can't show it. It only measures how strong one is *compared with the other*.

It's the same here. If Theo's loss falls, there are two explanations: the leaves got better, or Ines got worse. In project 20, the opponent was fixed: the data didn't change. So a falling loss was real progress. Here, *both* are moving, and the loss only tells you who has the upper hand at the moment.

That's why there's also no natural end. In normal training, you walk down into a valley and stay there. In a game, you're looking for a balance, and you can run around it in circles forever. (You can calculate this in Exercise 5.3.)

**In BCI:** when a person learns to control a cursor, there are two learners: the brain adapts to the decoder, and the decoder to the brain. If the success rate falls, whose fault is it? And if both adapt at the same time, they can run after each other in circles. So often, the decoder is kept fixed for a while. You'll see the same trick here.

**🔒 Milestone 1 — in your own words.** What does each of the two networks want, and what does it get to see? What does it mean if both losses stay constant? What if one of them falls? Explain it to somebody who only knows normal training. Which sentence from project 20 about losses is no longer true here?

**A reviewer would ask:** "How would you know that training is finished?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Of 80 leaves with a certain shape, 20 were real and 60 artificial. What does the perfect judge say? (b) Ines says 0.9 to a real leaf and 0.2 to an artificial one. Calculate her loss. (c) The machine wants her to say "real". Its loss is −ln D(G(z)). How large is it for the leaf with 0.2? (d) Both losses have been constant for 1,000 steps. Name three different situations that could be behind this. (e) Ines says 50 % to every leaf. Is the machine then perfect?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 and 🔥 1.3 (Part D).

---

## 2. How does a random number become a picture?

*prepares **Milestone 2***

### 2.1 An address for every leaf

**The question.** The machine gets random numbers. What for? Couldn't it simply make leaves?

A network is a function: the same input always gives the same output. Without random numbers, the machine would make the same leaf 10,000 times. So each leaf needs an *address*, a list of random numbers z. The machine decides what's built at which address.

Let's do it by hand. In a forest, 30 % of the leaves are short (4 cm) and 70 % are long (11 cm). You get a random number z between 0 and 1, every value equally likely. Which function makes the right leaves? Quite simple: if z is below 0.3, then 4, otherwise 11. So the machine *stretches and folds* a boring distribution until it looks like nature. For pictures, it's the same, only with 100 random numbers as the input and 784 pixels as the output.

All possible addresses together are called the **latent space**. You'll take a walk in it in Section 7.

### 2.2 It never sees a real leaf

Here comes something surprising: the machine *never* gets to see a real leaf. Nevertheless, it learns what leaves look like. How?

Through Ines. She looks at an artificial leaf and says "12 %". Now you ask: in which direction would I have to change the length and the width so that she says more? That's the gradient of her answer with respect to the *leaf*. And from the leaf, you go on backwards into the machine with the chain rule: which weight would have to change, and how? That's backpropagation from project 20, only that it goes through Ines first. So she isn't just a judge, but also a *teacher*. And if she's a bad teacher, the machine learns nothing.

### 2.3 One round of training

They take turns:

| | Ines's turn | The machine's turn |
|---|---|---|
| leaves | a batch of real ones, a batch of artificial ones | a new batch of artificial ones |
| desired answer | real: 1, artificial: 0 | 1 (!) |
| whose weights change | only Ines's | only the machine's |
| the other one | makes leaves, but doesn't learn | judges, but doesn't learn |

Look at the second column: the machine's leaves are labeled "real" there. That isn't a mistake. It's the machine's *wish*. It's asking: "What would I have to do so that this label is right?"

The most common mistakes happen right here: the gradients of one turn slip into the other, or the wrong weights are changed. Test it: remember a weight of Ines before the machine's turn. Is it still the same afterwards?

### 2.4 The same goal, a better slope

In the formula from Section 1.2, the machine wants to make ln(1 − D) small. At the beginning, its leaves are terrible, and Ines says: 1 %. Let's look at how strongly this loss reacts to her score (the number before the sigmoid):

| Ines says | Slope of ln(1 − D) | Slope of −ln D |
|---|---|---|
| 1 % | 0.01 | 0.99 |
| 10 % | 0.10 | 0.90 |
| 50 % | 0.50 | 0.50 |
| 90 % | 0.90 | 0.10 |

With the original formula, the machine learns almost nothing exactly when it's worst. That's why everybody uses **−ln D** instead. The goal is the same ("make D large"), but the slope is steep where help is needed. In your notebook, you get this automatically if you use the normal log loss with the label 1.

### 2.5 The same language

The last layer of the machine is usually a tanh, so its pixels are between −1 and 1. If the real pictures are between 0 and 1, then Ines only has to look for a single negative pixel and always wins. She doesn't learn anything about pictures, and the machine has no chance. So bring the real ones to the same range first. This small trap has cost many people a whole weekend.

**In BCI:** a generator for EEG would turn random numbers into artificial trials. And here, the judge would immediately find such silly differences, too: a different scale, a missing filter, or a 50 Hz hum that only the real data have.

**🔒 Milestone 2 — your first GAN.** How many numbers does an address have, and how large are the layers? Which range do your pictures have, before and after? How do you make sure that only one of the two learns in each turn? How do you check this with one printed number? Which losses do you expect in the very first step, before anything has been learned?

**A reviewer would ask:** "Show me that the discriminator's weights don't change during the generator's turn."

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) There are three kinds of leaves: 20 % round, 30 % pointed and 50 % jagged. z is between 0 and 1. Which function makes them in the right proportion? (b) Which labels do the artificial leaves get in Ines's turn, and which in the machine's turn? (c) Ines says 2 % to an artificial leaf. How large is the slope with both losses from Section 2.4? (d) The real pictures have values from 0 to 255, and the machine ends with a tanh. What does Ines learn in the first minute? (e) A machine has 64 random numbers, then a layer with 128, then 784 pixels. How many weights does it have (with biases)?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 (Part D).

---

## 3. How do you see whether it works?

*prepares **Milestone 3***

### 3.1 Two calm lines

**The question.** I trained a small GAN with Theo's leaves (two numbers per leaf, eight kinds). Look at the losses on the left. Is it finished?

![Two charts over 6,000 training steps. On the left, the losses: both are calm from step 1,000 on, the machine at about 1.4 and Ines at about 0.95. On the right, the number of kinds of leaves the machine makes: it rises to 7 of 8 at step 2,000, then falls to 5 and stays there.](img/losses.svg)

From step 1,000 on, both lines are calm. In project 20, you'd say: it has converged. But look at the right: at step 2,000, the machine could make seven of the eight kinds. Later, it *forgot* two of them again. The losses didn't show any of this.

With leaves, I could count the kinds. With your pictures, you first have to look.

### 3.2 How do you look properly?

- **Always the same addresses.** Choose 64 random lists at the very beginning and keep them. Then you can watch the *same* 64 pictures develop. If you take new ones each time, you're comparing different pictures with each other.
- **Large grids.** With 4 pictures, you don't notice repetition. With 64, you do.
- **Next to real ones,** in the same size. We often remember the real pictures as sharper than they are.
- **Nothing hand-picked.** Show the first 64, not the nicest ones. If you do choose, say so.
- **Was it copied?** For a few invented pictures, look for the most similar one in the training data. If they're almost identical, the machine has only learned by heart.

### 3.3 The loss as a smoke detector

So is the loss useless? No. It's not a grade, but a smoke detector. Two patterns are worth an alarm:

- **Ines's loss goes towards 0.** She recognizes everything with complete certainty. Then her answer hardly changes if a leaf becomes a little better, and the machine gets no more useful hints.
- **Ines's loss stays at 1.39.** She's tossing a coin. Either the machine is brilliant, or Ines is too weak. Only the pictures tell you which one it is.

**In BCI:** nobody can see from a wiggly line whether an EEG trial is believable. So you need other "pictures": the spectrum, the average response, the distribution of the alpha power, each time next to the real data. Otherwise, you're flying blind.

**🔒 Milestone 3 — your diary.** At which steps do you save pictures? At which point do the pictures get better, although the losses don't say anything? Is there also the opposite case? How do you show both in *one* figure, so that the reader sees it at once? Did you check whether your machine copies?

**A reviewer would ask:** "Are these the best samples, or the first ones?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — Four training runs. Make a diagnosis for each of them. (1) Ines 0.01, machine 6.5, the pictures are noise. (2) Ines 1.38, machine 0.70, the pictures are gray mush. (3) Ines 0.60, machine 1.9, the pictures are beautiful, but only three different ones. (4) Ines 1.30, machine 0.80, the pictures are varied and believable. (a) What's going on in each? (b) Which of the four cases could you tell from the losses alone? (c) Why does it help to always use the same 64 addresses? (d) Somebody stops after exactly 50 epochs because "that's what the tutorial says". What do you suggest?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. Why does it always make the same thing?

*prepares **Milestone 4***

### 4.1 The safe trick

**The question.** Theo is delighted: every leaf looks like a perfect maple leaf. Then he notices that *all* 10,000 are maple leaves. What has gone wrong?

Nothing, from the machine's point of view! Read its loss again: for each leaf, it asks "does Ines think that it's real?" Each leaf is judged *on its own*. Nowhere does it say that they have to be different from each other. If maple works well at the moment, then the best answer to *every* address is: maple.

Of course, Ines soon notices. In nature, one leaf in eight is a maple leaf. With the machine, it's all of them. So for a maple leaf, the perfect judge now says:

$$\frac{1/8}{1/8 + 1} = 0.11$$

Maple has become suspicious. So what does the machine do? It changes *all* the leaves to birch. Then Ines learns to distrust birch, and so on. They chase each other in circles, and there's never variety. This is called **mode collapse**. (A "mode" is a hill in the distribution, here one of the eight kinds.)

### 4.2 Beautiful and poor

When does it happen? I tried it out with Theo's leaves. Once, Ines and the machine took turns normally, and once, Ines was allowed to learn *five times* for each step of the machine. Six runs each:

| | Kinds in the end (of 8) | Believable leaves |
|---|---|---|
| taking turns | 4 to 5 | 62 % |
| Ines learns five times as often | 1 to 4 | 90 % |

![Three scatter plots of length and width. "Nature": eight separate clouds. "Collapsed": all the points lie at two of the eight kinds. "Calmed down": the points reach all eight kinds, with thin bridges between them.](img/kinds.svg)

(On the right, you can already see the result from Section 5. You'll understand the thin bridges in Section 7.)

Look closely at this table, because there's a trap in it! If you only judge the *quality* of single leaves, the collapsed machine is the clear winner: 90 % believable. It has withdrawn to a few safe kinds, and it makes these perfectly. So quality alone rewards the collapse. Always look at **quality and variety**.

### 4.3 It doesn't have to be all or nothing

The dramatic case ("always the same picture") is easy to spot. More often, something less obvious happens:

- A few kinds are missing. (Did anybody notice that there's no oak?)
- All the kinds are there, but within each kind, all look the same.
- The variety is in the wrong place: a thousand different backgrounds, always the same leaf.

So count. For example, let a classifier sort the invented pictures, and look at how many land in each class. Or measure how different two invented pictures are on average, compared with two real ones.

**In BCI:** for artificial trials, collapse is especially sneaky. The machine makes the *average* trial again and again. It looks perfect, because everybody knows the average. But your decoder learns nothing from it, because its problem is exactly the variety.

**🔒 Milestone 4 — your collapse.** What do you change so that it collapses, and what's your prediction *before* you start? How do you prove the collapse, with pictures and with one number? Is it total, or are only some kinds missing? Do the losses give it away? Does it also happen with a different seed?

**A reviewer would ask:** "How do you know that it's collapse, and not just bad training?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — In nature, there are four kinds of leaves, each with 25 %. The machine makes 70 % of kind A, 30 % of kind B, and nothing of C and D. (a) What does the perfect judge say to a leaf of each kind? (b) For which kind would the machine be rewarded the most? Why doesn't it simply find it? (c) Machine 1: 95 % believable, 2 of 10 kinds. Machine 2: 80 % believable, all 10 kinds. Which one do you take for Theo's play, and when would you take the other one? (d) You show 16 pictures, all of them different. Does this prove that there's no collapse?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. What calms the game down?

*prepares **Milestone 5***

### 5.1 The judge who's too sure

**The question.** Ines learned five times as often, and it got worse. But isn't a better judge a better teacher?

Up to a certain point, yes. But imagine the following. At the beginning, the artificial leaves are somewhere completely different from the real ones. Then a well-trained Ines draws a sharp border: on this side 100 %, on that side 0 %. If the machine moves a leaf a little in the right direction, she still says 0 %. So the slope is zero everywhere, and the machine learns nothing from her. A teacher who only says "wrong!" isn't a good one.

So most of the tricks have the same aim: **the judge mustn't be too sure.**

### 5.2 The tool box

| Trick | What you do | Why it helps |
|---|---|---|
| label smoothing | real leaves get the label 0.9 instead of 1 | Ines never becomes completely sure |
| noise on the leaves | both kinds get a little random noise, less and less over time | real and artificial overlap, so there's a slope |
| different learning rates | Ines learns more slowly, or the machine faster | nobody runs away from the other |
| gradient penalty | a penalty if Ines's answer changes too steeply | no sharp borders, only gentle slopes |

Do they really help? Again with the leaves, six runs each:

| | Kinds in the end | Believable |
|---|---|---|
| nothing | 4 to 5 | 62 % |
| label smoothing | 3 to 6 | 68 % |
| noise | 5 to 8 | 69 % |
| gradient penalty | 8, in all six runs | 61 % |

Label smoothing hardly changed anything here. That's within the normal fluctuation. Noise helped a lot, and the penalty solved the problem completely. But this is my tiny example! With pictures, the order can be different. So you have to measure, and not with a single run each: with label smoothing, I got 6 kinds in one run and 3 in another, only because of a different seed.

### 5.3 A judge who measures distances

There's also a more radical idea: another question for Ines. Not "real or artificial?", but "**how far** is it from the real ones?"

Imagine the real lengths as a heap of sand, and the artificial ones as a second heap. How much work is it to shovel one into the other? That's called the **earth mover's distance** (or Wasserstein distance). With single numbers, it's easy: sort both, and compare them in pairs.

Real: 4, 6, 9, 13. Artificial: 5, 5, 10, 16. Differences: 1, 1, 1, 3. On average 1.5 cm.

What's the advantage? If the artificial leaves are 1 cm too long or 10 cm too long, a sure Ines says "0 %" both times. But the earth mover says 1 and 10. So the machine knows that it's getting closer, *even if the two heaps don't touch each other at all*. That's the idea behind the **WGAN** in your stretch goals.

**In BCI:** you know this distance as a tool for another problem. If a person's data look different today than yesterday, you can look for the cheapest way to move one cloud onto the other (*optimal transport*), and then use the old decoder.

**🔒 Milestone 5 — your cure.** Which trick do you choose, and which symptom from Milestone 4 is it meant to help against? What's your measure for variety, before and after? Did you change only *one* thing? How many seeds do you need to be sure that it isn't chance? Does the cure have a side effect, for example blurry pictures?

**A reviewer would ask:** "How many runs are behind this before/after comparison?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) With label smoothing (0.9 for real), the perfect judge says 0.9 · p(real)/(p(real) + p(art)). What does she say where there are only real leaves, where both are equally frequent, and where there are only artificial ones? (b) Real: 2, 4, 4, 6. Artificial A: 3, 3, 5, 5. Artificial B: 4, 4, 4, 4. Calculate both earth mover's distances. Which one is a collapse, and does the distance notice it? (c) Real leaves are always 10 cm long. The artificial ones are 20 cm, later 15, then 11. What does a perfect judge with log loss say each time, and what does the earth mover say? (d) "Before: 3 kinds (seed 1). After, with label smoothing: 5 kinds (seed 7)." What's missing for a conclusion?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. How do you make a picture larger?

*prepares **Milestone 6***

### 6.1 The other way round

**The question.** In project 21, the picture got smaller and smaller: 32 → 16 → 8 → 4. In the end, there were a few numbers left that described the content. The machine has to do the opposite: a few numbers become a picture. How do you get from 4 × 4 to 32 × 32?

You could use a fully connected layer. But then each pixel would be independent of its neighbors, and the machine would have to learn each place in the picture separately what an edge looks like. That's also a huge number of weights: from 1,024 numbers to 32 × 32 × 3 pixels, more than 3 million in a single layer.

### 6.2 Stamps

A normal convolution *reads*: it looks at a small window and writes one number. A **transposed convolution** *stamps*: it takes one number, and prints a whole pattern with it. The larger the number, the stronger the ink.

One-dimensional, with the stamp (1, 2, 1) and a step of 2. The input is 1, 3, 2:

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| 1 × stamp | 1 | 2 | 1 | | | | |
| 3 × stamp | | | 3 | 6 | 3 | | |
| 2 × stamp | | | | | 2 | 4 | 2 |
| sum | 1 | 2 | 4 | 6 | 5 | 4 | 2 |

Three numbers have become seven, and the network *learns* the pattern of the stamp. With n numbers, a stamp of the size k, the step s and a border p that's cut off, you get:

$$(n - 1) \cdot s - 2p + k$$

With k = 4, s = 2 and p = 1, the size doubles exactly: 4 → 8 → 16 → 32. That's why you see these three numbers in almost every DCGAN.

### 6.3 The checkerboard

Now a stamp of the size 3 and a step of 2, everything constant: input 2, 2, 2, stamp (1, 1, 1). What do you expect? A constant surface? You get 2, 2, **4**, 2, **4**, 2, 2. At every second position, two stamps overlap, and it gets twice as dark there. In a picture, this becomes a checkerboard pattern.

With a size of 4 and a step of 2, two stamps overlap *everywhere*, and the problem disappears. So choose a stamp size that's divisible by the step. Another way: first simply enlarge the picture, and then use a normal convolution.

### 6.4 The rules, and the reasons for them

The authors of the DCGAN tried out a lot, and wrote down what worked:

| Rule | Why |
|---|---|
| no pooling, but convolutions with a stride | the network learns by itself how to make things smaller or larger |
| batch norm in both networks | the numbers stay in a healthy range (project 21, Section 6) |
| … but not in the machine's last layer and Ines's first one | otherwise, brightness and color would be normalized away |
| no fully connected layers in between | fewer weights, and neighbors stay neighbors |
| ReLU in the machine, at the end tanh | the range then fits the pictures |
| *leaky* ReLU for Ines | a normal ReLU gives the gradient 0 for negative values, and this gradient is all that the machine gets to hear |
| Adam with learning rate 0.0002 and β₁ = 0.5 | less momentum, because the target keeps moving |

None of these is a law of nature. But if you deviate from them, then do it deliberately, and one at a time.

**In BCI:** with EEG, you stamp along the *time* axis. And there, the checkerboard isn't just ugly, but dangerous: a pattern that repeats every second sample looks like a fast brain rhythm! Always check the spectrum of artificial trials for lines that nature doesn't know.

**🔒 Milestone 6 — your DCGAN.** Write down the size after each layer, before you run anything. Which rules from the table do you follow, and which not? Do you see checkerboards, and if so, how do you explain them with your stamp size? How do you notice after a few minutes that it makes sense to continue? How does the variety look in comparison with the simple GAN?

**A reviewer would ask:** "Why is there no batch norm in the first layer of the discriminator?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Calculate the sizes: start with 7 × 7, twice k = 4, s = 2, p = 1. For which dataset does this fit? (b) You start with a 1 × 1 picture (only the random numbers as channels). Which k, s and p lead to 4 × 4? (c) Stamp (1, 0, 2), step 2, input 2, 1. Calculate the result. (d) Stamp size 5, step 2: how many stamps overlap at neighboring positions in the middle? Does this give a checkerboard? (e) A transposed convolution has 128 input channels, 64 output channels and a 4 × 4 stamp. How many weights does it have (with biases)?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. What lies between two pictures?

*prepares **Milestone 7***

### 7.1 A walk

**The question.** At address A, there's a round leaf, and at address B a pointed one. What's built in the middle?

Walk from A to B in ten steps, and look at each leaf along the way. This is called **interpolation**. There are two possibilities:

- The leaf changes *gradually*: a bit longer, a bit more pointed. Then the machine has arranged its world sensibly. Neighboring addresses have similar leaves.
- It *jumps*: round, round, round, pointed, pointed. Then it only knows islands. A machine that had learned pictures by heart would behave like this.

Is a smooth walk a proof of quality? Only partly. Between a maple and a birch, there's nothing in nature. But a network is a continuous function, and it can't jump. So *something* must be built between the two addresses, and it will be a monster. That's exactly what the thin bridges in the picture in Section 4 are! They're also the reason why only about 60 % of my leaves were believable: the rest was lying on the bridges.

### 7.2 The empty middle

There's a trap on this walk. Your addresses have 100 random numbers each, with the mean 0 and the spread 1. How *long* is such a list, as a vector? You square all the numbers, add them up and take the root. Each square is 1 on average, so the sum is about 100, and the length about 10.

And it's hardly ever far away from this:

![Histogram of the lengths of lists with 100 random numbers. Almost all are between 8 and 12, with the peak at 10. The point halfway between two addresses has the length 7.1, where there are no addresses at all.](img/latent.svg)

So all the addresses lie on a thin shell, like the cities on a globe. If you now walk in a *straight line* from one to the other, you dig a tunnel through the Earth. In the middle, your list has only the length 7.1. The machine has never seen such an address during its training! What it builds there doesn't tell you much.

The solution: walk along the *surface*. This is called **spherical interpolation** (slerp). Or you take the straight line, and stretch each list back to the length 10. With only two random numbers, by the way, this problem doesn't exist: there, short lists are common. It's a property of many dimensions.

### 7.3 Directions with a meaning

Sometimes, directions have a meaning as well. Take the mean of the addresses of many red leaves, subtract the mean of many green ones, and you get a "red direction". If you add it to any address, the leaf there may become redder. That's impressive, but don't expect miracles: often, other things change along with it, because red leaves are also usually smaller, for example. The machine doesn't know which of these belong together *in your opinion*.

**In BCI:** models for the activity of many neurons look for exactly such a space: a few hidden numbers from which the firing of hundreds of cells can be built. If a movement of the arm then becomes a smooth curve in this space, that's a sign that the model has found something real.

**🔒 Milestone 7 — your walk.** How do you choose the two addresses, and how many pairs do you show? Which way do you take, straight or along the shell, and do you see a difference? Are there places with jumps or monsters? What do they say about the gaps in your data? How do you show that the machine doesn't just fade one picture into the other, like a slide show?

**A reviewer would ask:** "Is this walk typical, or the nicest one of fifty?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) How long is a list of 256 random numbers on average? And the point exactly halfway between two of them? (b) By which factor do you have to stretch this point so that it lies on the shell again? (c) A walk shows: 3, 3, 3, 8, 8, 8. Another one shows a slow transition from 3 to 8. What does this tell you about the two machines? (d) In the second walk, there's something in the middle that's neither a 3 nor an 8. Is that a mistake of the machine? (e) How would a simple fade between two pictures look, and how can you distinguish it from a real walk?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 💻 7.2 and 🔥 7.3 (Part D).

---

## 8. How do you measure invention?

*prepares **Milestone 8***

### 8.1 Compare clouds, not pictures

**The question.** Two machines, both look okay. Which one is better? "I like A more" isn't enough for a report.

There's no correct picture for comparison. But you can compare the *whole cloud* of invented pictures with the whole cloud of real ones. Are they in the same place? Are they equally wide? A good measure has to notice both diseases: unbelievable pictures *and* missing variety.

Pixel by pixel, this would be useless, because a leaf that's shifted by one pixel would count as completely different. So first you have each picture described by a network that has learned to recognize things on millions of photos (*Inception*). It gives 2,048 numbers per picture, something like "how furry, how round, how green". In this space, you compare the clouds.

### 8.2 FID in one dimension

The **Fréchet Inception Distance** (FID) assumes that both clouds are normal distributions. Then the mean μ and the spread σ are enough. For a single number, such as the length of the leaves, it's:

$$\text{FID} = (\mu_1 - \mu_2)^2 + (\sigma_1 - \sigma_2)^2$$

Real leaves: 9 cm on average, spread 3 cm.

| Machine | Mean | Spread | FID |
|---|---|---|---|
| perfect | 9 | 3 | 0 |
| a bit too long | 10 | 3 | 1 |
| collapsed | 9 | 0.5 | 6.25 |

The collapsed machine makes leaves with a perfect average length, and nevertheless it gets the worst value, because its spread is much too small. So this measure can't be tricked with a few beautiful pictures. With 2,048 numbers, σ becomes a whole matrix (how do the numbers vary *together*?), but the idea stays the same. Smaller is better, and 0 is perfect.

### 8.3 Four traps

**The number of pictures.** With few pictures, the mean and the spread are estimated badly, and this *always* makes the FID larger. I drew two samples from *exactly the same* distribution (with 64 numbers per picture). The FID should be 0:

| Pictures | FID between two equal clouds |
|---|---|
| 100 | 19.6 |
| 500 | 3.8 |
| 5,000 | 0.4 |

So never compare an FID from 1,000 pictures with one from 50,000. Always use the same number.

**What's "good"?** Calculate the FID between two halves of the *real* pictures. That's the best value that's possible at all. Without this comparison, "FID = 38" says nothing.

**The wrong describer.** Inception learned with photos of dogs, cars and cups. For handwritten digits, its descriptions don't mean much. Then it's better to take a small network that you trained yourself on these digits.

**Copying.** A machine that simply hands out the training pictures gets an almost perfect FID. So also look for the most similar training pictures (Section 3.2).

### 8.4 The only test that counts

What are the invented pictures *for*? If they're meant to help a classifier, then test exactly this: train once with the real pictures only, and once with real + invented ones. Test both on *real* pictures that neither the classifier nor the GAN has ever seen.

**In BCI:** this is the question for artificial EEG. There's no Inception for brain signals, and "looks real" can't be judged. So: does the decoder for a new person get better if I add artificial trials? Compare it with very simple tricks (a bit of noise, small shifts in time), which cost nothing and often help just as much. And be careful with the order: if the GAN was trained with the trials on which you test later, it has whispered the answers to your decoder.

**🔒 Milestone 8 — your measure.** Which measure do you choose, and does it notice a lack of variety? (Test it on your collapsed machine from Milestone 4!) How many pictures do you use? What's the value between two halves of the real pictures? Does the number match your impression? If not, whom do you believe, and why?

**A reviewer would ask:** "What would your metric say about a model that simply copies the training data?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Real: mean 20, spread 4. Machine A: 22 and 4. Machine B: 20 and 1. Calculate both FIDs. (b) What's wrong with each of the machines? (c) Paper 1 reports an FID of 12 with 50,000 pictures, and you have 15 with 2,000 pictures. Is your model worse? (d) Two halves of the real pictures have an FID of 9 with your settings. Your model has 11. How good is that?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What do the generator and the discriminator want, and what does each of them get to see? (§1)
2. What does the perfect judge say, and when is it ½ everywhere? (§1)
3. Why can both networks get better without any loss changing? (§1)
4. What are the random numbers good for? (§2)
5. How does the generator learn, although it never sees a real picture? (§2)
6. Why does one use −ln D instead of ln(1 − D)? (§2)
7. Name three rules for looking at samples honestly. (§3)
8. Why doesn't the loss forbid always making the same picture? (§4)
9. What do most stabilization tricks have in common? (§5)
10. How does a transposed convolution work, and where do checkerboards come from? (§6)
11. Why is a straight line between two addresses problematic in 100 dimensions? (§7)
12. Which two diseases does the FID notice, and what can it not notice? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The perfect judge, by counting.** There are four shapes. Nature makes them with 40, 30, 20 and 10 %, and the machine with 10, 30, 20 and 40 %.

1. What does the perfect judge say to each of the four shapes?
2. Calculate her loss: for real leaves −ln D on average, for artificial ones −ln(1 − D) on average, and add both.
3. Compare it with 1.39. What does the difference mean?
4. For which shape does the machine get the best grade? What will it therefore do?
5. Is a judge who only knows "real" and "artificial" without percentages a better or a worse teacher?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Folding by hand.** In nature, half of the leaves are about 4 cm long and half about 11 cm (each ± 0.5). Build a function for this yourself, without any training.

1. Input: normally distributed random numbers. Which function gives both groups in the right proportion?
2. Draw the histogram of 10,000 leaves.
3. Your function probably has a jump. Replace it with a steep but continuous transition (for example with a tanh). Where do the leaves from the transition land?
4. Make the transition less and less steep. Which share of the leaves is then between 5.5 and 9.5 cm?
5. What does this mean for a neural network that's supposed to learn separate groups?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Honest pictures.** Six sentences from invented reports. What's missing or misleading in each of them?

1. "Figure 3 shows a selection of our generated pictures."
2. "The loss of the generator fell from 4 to 1, so the quality quadrupled."
3. "After 20 epochs, the pictures look different than after 10. So it's still learning." (New random addresses were used each time.)
4. "All 16 pictures are different, so there's no collapse."
5. "The pictures are so good that two of them can hardly be distinguished from pictures in the training set."
6. "We stopped when the losses of both networks were equal."

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Is an oak missing by chance?** A dataset has 10 kinds, all equally frequent. You look at invented pictures and count the kinds.

1. The machine is perfect. What's the probability that a certain kind is missing among 20 pictures? (Hint: 0.9 to the power of 20.)
2. How many kinds are missing on average with 20 pictures? And with 100?
3. You see 20 pictures, and two kinds are missing. Is that collapse?
4. How many pictures should you look at so that a certain kind is missing by chance with less than 1 %?
5. With 1,000 pictures, kind 7 appears 30 times. What do you say?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Carrying sand.** Real leaves: lengths 3, 5, 8, 12. Machine A: 4, 6, 9, 13. Machine B: 12, 3, 5, 8. Machine C: 7, 7, 7, 7.

1. Calculate the earth mover's distance of each machine.
2. How does somebody judge them who only asks "how many lengths are exactly right"?
3. Which machine is the best for Theo? Which one is the closest to a collapse?
4. Show that the best constant machine always makes the *median*. (Any value between the two middle ones works as well.)
5. Why is sorting no longer enough as soon as each leaf has a length *and* a width?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **From 1 to 64.** You want to build a machine for 64 × 64 pictures with 3 colors. The address has 100 numbers.

1. Plan the layers: start with k = 4, s = 1, p = 0, and then k = 4, s = 2, p = 1 as often as necessary. Write down all the sizes.
2. Choose the channels 512, 256, 128, 64 and 3. How many weights does each layer have (without biases)?
3. Which layer has the most weights?
4. Somebody uses k = 3, s = 2, p = 1 instead. Which size does 4 then become?
5. Where do you put batch norm, and where not?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **The empty middle.** Draw 10,000 lists with d random numbers each (mean 0, spread 1).

1. Calculate the mean and the spread of their lengths for d = 2, 8 and 100.
2. What share of the lists is shorter than 7.1 when d = 100?
3. Walk from one list to another in a straight line, and draw the length along the way.
4. Write a walk along the shell. Draw its length as well.
5. With d = 2, would you have noticed the problem?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Fool the measure.** The FID only looks at the mean and the spread.

1. Real leaves have lengths that are normally distributed with 9 ± 3. Find a machine that only makes *two* different lengths, and nevertheless has an FID of 0.
2. Would you notice it in a histogram?
3. Real leaves are 50 % short (4 ± 0.5) and 50 % long (14 ± 0.5). Which single normal distribution has the same mean and the same spread? What does it look like compared with nature?
4. Suggest a second measure that would catch both cases.
5. Why do researchers use the FID nevertheless?

## Extra hard

**🔥 Exercise 1.3** · *Milestone 1 · extra hard* — **Where the game ends.** At one shape x, nature has the frequency a, and the machine the frequency b. Ines says D.

1. Her contribution there is $a \ln D + b \ln(1 - D)$. Show that the best D is $\frac{a}{a + b}$.
2. Insert this. What does the whole formula from Section 1.2 become (as a sum over all shapes)?
3. Show that for a = b everywhere, the result is $-2 \ln 2$.
4. Show that every other machine has a larger value. (Jensen's inequality, or: the KL divergence is never negative.)
5. So the best machine makes exactly nature. Which two assumptions of this proof are never fulfilled in practice?

<details>
<summary>Hint</summary>

Compare both distributions with their mean (a + b)/2, and write the result as two KL divergences.

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **A birthday party for leaves.** How many *different* leaves can a machine make? You can't count them, but you can look for twins.

1. A machine can make M different leaves, all equally likely. You draw N of them. Show that the probability of no twins is about $e^{-N^2/(2M)}$.
2. With 23 people, there's already a 50 % chance that two have the same birthday. Check this with the formula.
3. In about half of your batches of 40 pictures, there's a (nearly) identical pair. Estimate M.
4. Your dataset has 50,000 pictures. What do you conclude?
5. In reality, some leaves are more likely than others. Is your estimate then too high or too low?

<details>
<summary>Hint</summary>

The second leaf must differ from one, the third from two, and so on. Multiply, and use 1 minus x is about e to the minus x.

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **Round and round.** The smallest GAN in the world: all real leaves have the length 0. The machine always makes the length t. Ines's score is s · x, with a single weight s. Near the balance, the two learn approximately like this: in each step, t changes by −η · s, and s by +η · t.

1. Start with t = 1 and s = 0, η = 0.1. Calculate the first three steps.
2. Show that $t^2 + s^2$ is multiplied by $1 + \eta^2$ in each step.
3. So what happens in the long run? By which factor is the distance from the balance larger after 100 steps?
4. Now a penalty pulls Ines's slope towards 0: s changes by $\eta \cdot (t - c \cdot s)$. Show with small steps (so as a differential equation) that $t^2 + s^2$ now falls.
5. Explain in words what the penalty does in this game. Which trick from Section 5.2 is this?

<details>
<summary>Hint</summary>

For 2, calculate the new t squared plus the new s squared. The mixed terms cancel out.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **The thin shell.** z has d independent random numbers with the mean 0 and the variance 1 (normally distributed).

1. Show that $\Vert z \Vert^2$ has the mean d and the variance 2d. (The fourth moment of a standard normal variable is 3.)
2. So how large is the *relative* fluctuation of the length? What happens to it for large d?
3. The density of z is the highest at the point 0. Nevertheless, you never find a list there. Resolve this contradiction.
4. Show that two random lists are almost at right angles to each other if d is large.
5. Derive from this that the point halfway has the length $\sqrt{d/2}$.

<details>
<summary>Hint</summary>

For 3, think of the volume: how much space is there at a distance r from the center, when d is large?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about artificial heartbeats (ECG) is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The generator's loss rose during training. So the artificial heartbeats got worse and worse."
>
> **B.** "We show the 8 most beautiful of 5,000 artificial heartbeats. They prove the quality of our method."
>
> **C.** "Our FID is 4 with 1,000 heartbeats, and the best published one is 2 with 50,000. So we're twice as bad."
>
> **D.** "The discriminator reached an accuracy of 100 % after one hour. That's an ideal teacher for the generator."
>
> **E.** "With artificial heartbeats, the classifier for rare rhythms improved from 71 to 74 % (mean of 10 runs, ± 1 each), tested on real heartbeats of patients whom neither the GAN nor the classifier had seen. Simply adding noise brought 73 %."
>
> **F.** "The GAN was trained with all 200 patients, so that it gets as much variety as possible. Then we divided the patients into training and test."
>
> **G.** "All 64 artificial heartbeats in the picture look perfect and very similar to each other. This shows how stable the training was."
>
> **H.** "Between two heartbeats, the transition in the latent space is completely smooth. So every intermediate heartbeat could really occur in a patient."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. What would you conclude from E about the benefit of the GAN?
4. For F: what would be the right order, and who exactly was "whispering" here?

<details>
<summary>Hint</summary>

For H, think of the thin bridges between the kinds of leaves.

</details>
