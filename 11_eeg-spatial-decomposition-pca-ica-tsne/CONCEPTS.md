# 11 — Concepts: Finding the sources in a mixture (PCA, t-SNE, ICA)

Companion to [the brief](11_eeg-spatial-decomposition-pca-ica-tsne.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

The whole project is about one idea: a table of numbers can be written as a sum of simple patterns. PCA, ICA and later CSP (module B04) only disagree about what makes a pattern "good". Section 3 (t-SNE) is the exception. It doesn't look for patterns, it draws a map.

You need [project 10, Section 7](../10_kmeans-clustering-customer-segmentation/CONCEPTS.md) (a first look at PCA), [project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), Sections 2 to 4 (splits, leaks, LDA), and [B02, Sections 1 and 6](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md) (where the signals come from, the average reference).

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
| 1 PCA from scratch | Which direction shows the most? | variance of a shadow, eigenvectors, SVD | 1 |
| 2 Reconstruction | What does one component look like? | scores, loadings, lost variance | 2 |
| 3 t-SNE | What may you read from a map of neighbours? | perplexity, crowding, seeds | 3 |
| 4 Cocktail party | How do you separate two mixed voices? | mixing matrix, independence, kurtosis | 4 |
| 5 PCA on EEG | Is a map already a source? | topographic maps, smooth noise, rank | 5 |
| 6 ICA on EEG | Which component is the eye? | map and time course, EOG, high-pass | 6 |
| 7 Before and after | What did the cleaning cost? | subtracting a component, r² | 7 |
| 8 Decoding | Did the decoder listen to the eyes? | confounds, leaks, paired comparison | 8 |
| 9 t-SNE of trials | What do trials group by? | variance between people | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2, 1.3 | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8** |
| 9 | §9 | – | 9.1 | **Milestone 9**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Multiply the matrix with the rows (5, 2) and (2, 2) by the vector (1, 0), and then by (2, 1). What's special about the second result?
2. ✏️ Two signals have the variances 9 and 4 and aren't correlated. What's the variance of their sum?
3. ✏️ What does the average reference do with an interference that's equally strong in all channels? (B02, Section 6.3)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| ICA, explained by its inventors | Hyvärinen & Oja 2000, "Independent component analysis: algorithms and applications" | Sections 1 to 4 |
| t-SNE, with moving pictures | Wattenberg, Viégas & Johnson 2016, "How to Use t-SNE Effectively", *Distill* | all of it, 15 minutes |
| PCA | James et al., *An Introduction to Statistical Learning* | the chapter on unsupervised learning |
| ICA on EEG | MNE-Python tutorials | "Repairing artifacts with ICA" |

---

# Part B — Concepts

**The example.** Kim is an invented person with a cap. Two things are going on in the signals: a rhythm in Kim's brain, and Kim's eyes, which blink from time to time. We mostly look at only two to five electrodes, so that you can calculate everything by hand.

Your project starts with pictures of digits and ends with EEG. That's less of a jump than it seems, because it's the same kind of table:

| Word | With digits | With EEG |
|---|---|---|
| row | one picture | one moment |
| column | one pixel | one electrode |
| component | a pattern of bright and dark pixels | a map of the head |
| score | how much of this pattern the picture contains | how strong the pattern is at this moment |

---

## 1. Which direction shows the most?

*prepares **Milestone 1***

**The question.** Two of Kim's electrodes lie next to each other. At every moment, each one gives a number. Do you really need both? And if you were allowed to keep only *one* number per moment, which one would you take?

### 1.1 The shadow of a cloud

Draw each moment as a dot: to the right the voltage at electrode A, upward the voltage at electrode B. Neighbours hear almost the same, so the cloud is long and narrow.

![Left: a narrow cloud of points for two electrodes, with a long blue and a short orange axis. Right: the variance of the shadow as a curve over the direction, with a maximum of 6 at 27 degrees and a minimum of 1 at 117 degrees.](img/shadow.svg)

One number per moment means: choose a direction and look at the *shadow* of the cloud on it. Let $w$ be an arrow of length 1 in this direction. Then the shadow of the moment $x$ is the scalar product $w^\top x$. Take $w = (0.89, 0.45)$ and the moment $x = (4, 3)$ µV. The shadow is $0.89 \cdot 4 + 0.45 \cdot 3 = 4.9$ µV.

A good direction keeps the moments apart. So we want the shadow to be as *wide* as possible, and we measure this with the variance.

### 1.2 The variance of the shadow in one formula

You don't have to calculate the shadows of all moments again for each direction. First subtract the mean of every electrode, so that the cloud lies around zero. Then the variance of the shadow is the mean of $(w^\top x)^2$. Now write the square as a product and pull $w$ out of the mean:

$$\text{mean of } w^\top x \cdot x^\top w = w^\top C w$$

In the middle stands the mean of $x x^\top$, and that's the **covariance matrix** $C$. For Kim's two electrodes:

$$C = \begin{pmatrix} 5 & 2 \cr 2 & 2 \end{pmatrix}$$

Electrode A alone has a variance of 5 µV², B has 2, and they move together (2). Now you can ask for every direction. The right half of the picture shows the answer: 5 at 0° (only A), 2 at 90° (only B), 5.5 at 45° (both with the same weight). The best direction lies at 27° and gives 6. And at a right angle to it lies the worst one, with 1.

Two things are worth noticing. The best direction is better than each of the two electrodes. And two directions at a right angle always share the same total: $5 + 2 = 6 + 1 = 7$. So you can say: the first direction contains $6/7 = 86$ % of the whole variance.

### 1.3 How a computer finds the best direction

[Project 10, Section 7.2](../10_kmeans-clustering-customer-segmentation/CONCEPTS.md) showed the result: the best direction is the **eigenvector** of $C$ with the largest eigenvalue, $Cw = \lambda w$. But how do you find an eigenvector? You can't try all directions if you have 64 of them.

Here's a simple way. Take any direction, multiply it by $C$, make its length 1 again, and repeat:

| Step | Direction | Variance |
|---|---|---|
| start | (1, 0) | 5 |
| 1 | (0.928, 0.371) | 5.966 |
| 2 | (0.901, 0.435) | 5.999 |
| 3 | (0.895, 0.445) | 6.000 |

After three steps, you're there. Why does that work? Your first direction is a mixture of the best and the worst one. Each multiplication makes the part along the best direction 6 times longer, and the part along the other one only 1 time. After three steps, the good part has grown 216 times as much as the other one, and the rest has practically disappeared. It's like a competition in which the strongest grows fastest.

This is called **power iteration**. `numpy.linalg.eigh` uses a cleverer method that finds all directions at once, but the idea is related: repeated multiplication sorts the directions by their strength.

### 1.4 The second way: taking the table apart

You can also get there without the covariance matrix. Every table $X$ (rows are moments, columns are electrodes) can be written as a sum of very simple tables:

$$X = s_1 u_1 v_1^\top + s_2 u_2 v_2^\top + \dots$$

Read one term like a small orchestra: $v_1$ is a pattern over the electrodes ("A strong, B half as strong"), $u_1$ tells how this pattern goes up and down over time, and $s_1$ is its total strength. This is the **singular value decomposition** (SVD).

And what does it have to do with PCA? If the mean has been subtracted, $C = X^\top X / (n - 1)$. Put the sum in, and all mixed terms disappear, because the $u$ are perpendicular to each other. What's left is

$$C = \frac{s_1^2}{n - 1} v_1 v_1^\top + \frac{s_2^2}{n - 1} v_2 v_2^\top + \dots$$

So the patterns $v$ are exactly the eigenvectors, and the eigenvalues are $\lambda = s^2/(n-1)$. Both ways give the same answer. The SVD is a bit more accurate, because it never squares the data. Squaring turns a ratio of 1 to 100,000 into 1 to 10 billion, and a computer has only about 16 digits.

One warning for your comparison with scikit-learn: if $w$ is an eigenvector, then $-w$ is one, too. A direction has no "forward" and "backward". So your component may have the opposite sign, and both are right.

### 1.5 How many directions are enough?

Sort the eigenvalues from large to small and add them up. Invented example with five electrodes: 12, 5, 2, 0.6 and 0.4. The total is 20.

| Keep | Sum | Share |
|---|---|---|
| 1 | 12 | 60 % |
| 2 | 17 | 85 % |
| 3 | 19 | 95 % |
| 4 | 19.6 | 98 % |

"90 to 95 %" is a convention and not a law of nature. It says how well you can *copy* the data. It doesn't say what's important for your question.

**🔒 Milestone 1 — the derivation.** Project 10 has the short version. Write the complete one, in three steps. First: why must the length of $w$ be fixed? What would happen otherwise? Second: write any $w$ as a mixture of the eigenvectors, and calculate $w^\top C w$ with it. Which mixture gives the largest value? Third: what changes if $w$ must also be perpendicular to the first component? For your code: in which order does `eigh` return the eigenvalues, and how do you compare directions if the sign doesn't matter?

**A reviewer would ask:** "Did you center the data, and did you scale the features? Why (not)?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Two electrodes both have a variance of 10 µV², and their covariance is 6. (a) Calculate the variance of the shadow in the direction (1, 1)/√2 ("sum") and (1, −1)/√2 ("difference"). (b) How many per cent of the variance are in the better one? (c) Start with (1, 0) and do two steps of the power iteration. How large is the variance after each step? (d) Now the covariance is −6. What changes, and what could it mean for the two electrodes?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Use the table with the eigenvalues 12, 5, 2, 0.6 and 0.4. (a) How many components do you need for 90 %, and how many for 80 %? (b) By mistake, one of the five electrodes is stored in nV, and the others in µV. What does the first component look like now?

**✏️ Exercise 1.3** · *Milestone 1 · quick* — An SVD of 101 centered moments gives the singular values 30 and 10. (a) What are the two eigenvalues of $C$, and which share has the first component? (b) Your first component is (0.6, −0.8), and scikit-learn says (−0.6, 0.8). Who's right?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.4, 1.5 and 🔥 1.6 (Part D).

---

## 2. What does one component look like?

*prepares **Milestone 2***

### 2.1 A component is a picture

**The question.** PCA gives you lists of numbers. What do they mean?

A list with one number per pixel is a picture. Take a tiny display with four lamps, two above and two below. From many pictures on it, somebody calculates:

| Lamp | Mean | Component 1 | Component 2 |
|---|---|---|---|
| top left | 4 | 0.5 | 0.5 |
| top right | 4 | 0.5 | 0.5 |
| bottom left | 4 | 0.5 | −0.5 |
| bottom right | 4 | 0.5 | −0.5 |

Read each column as a picture. Component 1 says: "all lamps brighter or darker together". Component 2 says: "the top brighter and the bottom darker, or the other way round". The numbers in a component are called **loadings**.

Now every picture is a recipe: *mean, plus so much of component 1, plus so much of component 2*. The amounts are the **scores**, the shadows from Section 1. With the scores 3 and 2, the top lamps get $4 + 3 \cdot 0.5 + 2 \cdot 0.5 = 6.5$, and the bottom lamps $4 + 1.5 - 1 = 4.5$.

With EEG, it's the same: a component is a pattern over the electrodes, and you can paint it on a head (Section 5).

### 2.2 What you lose

If you stop the recipe after a few components, you get a simpler picture: the **reconstruction**. How large is the mistake? The components are perpendicular, so Pythagoras helps: the squared length of the mistake is the sum of the squared scores that you left out. And the mean of a squared score is its eigenvalue. So **the mean squared error is the sum of the eigenvalues that you left out.**

With 12, 5, 2, 0.6 and 0.4 and three components, the error is 1.0 for all five electrodes together. So that's where the word "explained variance" comes from: it's the part of the recipe that you didn't forget.

### 2.3 Perpendicular by force

PCA demands that every component is perpendicular to the ones before. That's practical, but it's *our* demand, and nature doesn't know about it. The first component can still be a mixture of several causes. And the later ones mainly repair what the first ones left over. That's why they often look like ghost images, with bright and dark areas that no single picture contains.

So say "component 2 describes a contrast between top and bottom", and not "component 2 *is* the thing that makes the top bright". This difference becomes important in Section 4.

**🔒 Milestone 2 — describe, don't explain.** What does a negative pixel in a component mean, and how do you choose the colours so that zero is visible? Take one component and add it to the mean picture with a large positive score and with a large negative one. What changes between the two? After how many components can *you* read the digits, and does this agree with your 90 to 95 % from Milestone 1?

**A reviewer would ask:** "Is this component a real thing, or a contrast that PCA had to build?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Two electrodes have the mean (3, 1). The components are (0.8, 0.6) and (−0.6, 0.8). One moment is $x = (8, 6)$. (a) Calculate its two scores. (b) Reconstruct $x$ with only the first component. How large is the mistake, and which number from (a) is it? (c) Reconstruct it with both. (d) Over all moments, the scores have the variances 20 and 2. How large is the mean squared error if you always keep only the first component?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2, 2.3 and 🔥 1.6 (Part D).

---

## 3. What may you read from a map of neighbours?

*prepares **Milestone 3***

### 3.1 Another question than PCA

**The question.** A cloud in ten dimensions should fit on a sheet of paper. PCA takes a photo of its shadow: things that are far apart may end up on top of each other. Is there another way?

**t-SNE** gives up on distances. It only asks: *who is whose neighbour?* Then it lays the points on the paper so that neighbours stay neighbours. Imagine a party. You may move the guests wherever you like, but everybody wants to stand with their friends.

### 3.2 Who is a neighbour?

For each point, t-SNE looks at the distances to all the others and turns them into shares. Close points get a large share, distant ones almost none:

$$p_j = \frac{e^{-d_j^2 / (2 \sigma^2)}}{\text{sum over all points}}$$

$d_j$ is the distance to the point $j$, and $\sigma$ says how far you look. An example with three other points at the distances 1, 2 and 4:

| $\sigma$ | Share of 1 | Share of 2 | Share of 4 | Effective number |
|---|---|---|---|---|
| 1 | 82 % | 18 % | 0 % | 1.6 |
| 2 | 54 % | 37 % | 8 % | 2.5 |
| 10 | 34 % | 34 % | 32 % | 3.0 |

The last column answers: "how many neighbours does this point have, really?" It's called **perplexity**, and it's calculated from the entropy $H$ of the shares:

$$H = -\sum_j p_j \log_2 p_j$$

$$\text{perplexity} = 2^H$$

With four equal shares, it's exactly 4. You choose the perplexity, for example 30, and t-SNE then finds the matching $\sigma$ **for every point separately**.

Here's the first consequence that many people overlook. A point in a dense group gets a small $\sigma$, and a point in a loose group a large one. Both have "30 neighbours". The information that one group was denser is gone.

### 3.3 Why distances are lost

On the paper, the same thing is done once more, with another formula for the shares: $1/(1 + d^2)$ instead of the bell. Why?

Because paper has too little space. In a ball in ten dimensions, 99.9 % of the volume lies in the outer half of the radius. On a disc, it's only 75 %. So a point can have very many others at a medium distance in ten dimensions, and on the paper, they don't fit around it. The new formula has a long tail: it allows points at a medium distance to move *far* away without a penalty. This gives the nice islands with empty water between them. But the width of the water means nothing any more.

Then the points are moved until the shares $q$ on the paper resemble the true shares $p$. The cost of a bad map is

$$\sum p \ln \frac{p}{q}$$

Two examples. Friends ($p = 0.2$) who stand far apart ($q = 0.01$) cost 0.60. Strangers ($p = 0.01$) who stand side by side ($q = 0.2$) cost −0.03, so almost nothing. So t-SNE does everything to keep friends together. Whether strangers stand near or far hardly matters to it.

### 3.4 Look at the lie yourself

![Left, reality: a narrow group, a wide group 40 units away, and another narrow group 200 units away from it. Right, the t-SNE map: three islands of the same size at about the same distances.](img/tsne.svg)

I made three groups in ten dimensions. The orange one is five times as wide as the others. The green one is five times as far away. On the map, all three islands have the same size and about the same distance. Nothing is wrong with the program. It has answered the question that it was asked.

And another thing: the algorithm starts at random and moves the points step by step. With another seed, the islands stand in other places. A map has no axes. "Group A is on the left" means nothing.

**🔒 Milestone 3 — two lists.** Look at your grid of maps (perplexities and seeds). Write two lists: what stays the same in *all* maps, and what changes? Explain every entry of the second list with one of the ideas above: the separate $\sigma$, the long tail, or the random start. What happens with a very small perplexity, and why? Are there two digits that always lie next to each other, and can you see the reason in the pictures?

**A reviewer would ask:** "Is this structure still there with another perplexity and another seed?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Calculate the perplexity for the shares (0.5, 0.5, 0, 0) and (0.25, 0.25, 0.25, 0.25). (b) For (0.7, 0.1, 0.1, 0.1), the entropy is 1.36. What's the perplexity, and how do you say this in a sentence about friends? (c) Calculate the cost for $p = 0.3$ and $q = 0.03$, and then for $p = 0.03$ and $q = 0.3$. Which mistake does t-SNE avoid? (d) Why does a tight and a loose group get the same size on the map?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — True or not, for a t-SNE map? (a) "Island A is twice as wide as B, so its members differ more." (b) "Island C is the farthest away, so it's the most different one." (c) "These two points lie close together, so they're probably similar." (d) "With another seed, A and B have changed places, so the map is unreliable."

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3 and 🔥 3.4 (Part D).

---

## 4. Two voices, two microphones

*prepares **Milestone 4***

### 4.1 The mixture

**The question.** Kim's electrode at the forehead hears the eyes loudly and the brain rhythm softly. The electrode at the back hears the rhythm loudly and the eyes softly. Both show a mixture. Can you get the two voices back, without knowing how they were mixed?

Let $s_1$ be the rhythm and $s_2$ the eyes at one moment. Electrical voltages simply add up, without any delay ([B02, Section 1.4](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)). So

$$x_1 = a_{11} s_1 + a_{12} s_2$$

$$x_2 = a_{21} s_1 + a_{22} s_2$$

or short: $x = A s$. The matrix $A$ is the **mixing matrix**. Its *columns* are worth a look: the first column tells how loudly each electrode hears the rhythm. So a column is a map of the head, and every source has its own.

If you knew $A$, you'd be done: multiply by its inverse. That's the **unmixing matrix** $W$, and $s = W x$. But you only know $x$. One equation with two unknowns, $A$ and $s$. Without an additional assumption, it's impossible.

### 4.2 Why PCA isn't enough

PCA makes an assumption: the patterns are perpendicular, and the outputs aren't correlated. Is that enough?

![Left: a slanted cloud of two electrodes. The black PCA axes are perpendicular, and the true patterns in blue and orange aren't. Middle: after PCA, the cloud is round, but the true sources still lie at an angle. Right: after ICA, each axis is one source.](img/unmix.svg)

On the left, you see the true patterns in blue and orange. They aren't perpendicular, because nothing in a head makes them so. The black PCA axes are perpendicular, and they match neither of them.

In the middle, the cloud has been rotated to the PCA axes and then stretched to the same width in all directions. This is called **whitening**. The two outputs now have a correlation of zero. And still each of them contains *both* voices: in my simulation, the first output correlates with the two sources by 0.67 and 0.74.

Here's the crucial point. The middle cloud is equally wide in every direction. So you can rotate it by *any* angle, and the correlation remains zero. Infinitely many answers are "uncorrelated", and only one of them is right. The correlation can't tell you which.

### 4.3 Independent is more than uncorrelated

But look at the shape in the middle. It isn't round like a bell, it has edges and corners. If you choose the angle at which the corners fit, both voices are separate (on the right). What distinguishes this angle?

There, the two outputs are **independent**: if you know one of them, it tells you *nothing* about the other one. That's more than "uncorrelated", which only says that there's no straight-line relationship.

And how do you find this angle? With a fact that you know from rolling dice. One die: all numbers are equally likely, flat. The sum of two dice is a triangle. The sum of ten dice is almost a perfect bell. **The more you mix, the more the result looks like a bell.** So do it the other way round: look for the direction in which the shadow looks *least* like a bell. There, the mixture is undone.

You can measure it, for example with the **kurtosis**. Take a signal with the mean 0 and the variance 1, and calculate

$$k = \text{mean of } z^4 - 3$$

For a bell curve, it's 0. For flat distributions, it's negative (all values equally likely: −1.2). For signals that are quiet most of the time and then jump, it's strongly positive. If you mix two independent signals with $k_1$ and $k_2$ and the weights $\cos\theta$ and $\sin\theta$, you get $k_1 \cos^4\theta + k_2 \sin^4\theta$. With $k_1 = k_2 = 3$:

| Angle | Mixture | Kurtosis |
|---|---|---|
| 0° | only source 1 | 3.0 |
| 15° | a little of source 2 | 2.6 |
| 45° | half and half | 1.5 |
| 90° | only source 2 | 3.0 |

The extreme values are exactly at the pure sources. **Independent component analysis** (ICA) looks for them. Real programs use a measure that reacts less to single outliers, but the idea is the same.

### 4.4 What ICA can't know

- **The scale and the sign.** If you double a source and halve its column in $A$, the electrodes measure the same. So "20 µV" makes no sense for a source. And it may come out upside down.
- **The order.** The sources have no numbers.
- **Bells.** If two sources are both bell-shaped, the whitened cloud is perfectly round, without any corners. Then no angle is better than another one.
- **More sources than microphones.** With four electrodes, you get at most four components. The brain has many more sources. So a component can also be a mixture of several weak ones.

**🔒 Milestone 4 — who assumes what?** Before you run it: which of your three sources has which kind of distribution (flat, peaky, bell)? What should PCA give you with these sources? Then show with numbers, not only with curves, how similar every output is to every true source. Which two differences between output and source don't count as a mistake? And explain in your own words: which question does PCA answer correctly here, although it doesn't find the sources?

**A reviewer would ask:** "Why should the sources be independent, and what happens if they aren't?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Kim's two electrodes measure $x_1 = 2 s_1 + s_2$ and $x_2 = s_1 + s_2$. (a) Write down $A$ and its two columns. Are the columns perpendicular? (b) Solve for $s_1$ and $s_2$. What's $W$? (c) At one moment, $x = (5, 3)$. What did the sources do? (d) Somebody else claims that the sources are $s_1' = 10 s_1$ and $s_2' = -s_2$. Write down a matrix $A'$ that fits. Can any measurement decide between you two?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Calculate the kurtosis of these signals. All of them have the mean 0 and the variance 1. (a) 1, −1, 1, −1. (b) Eight values: six times 0, then 2 and −2. (c) Eighteen values: sixteen times 0, then 3 and −3. Which of them looks like an eye signal?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3, 4.4 and 🔥 4.5 (Part D).

---

## 5. Is a map already a source?

*prepares **Milestone 5***

### 5.1 From a list to a head

With 22 electrodes, a component is a list of 22 numbers. Paint each number at the place of its electrode, and fill the space between them smoothly. That's a **topographic map**. How do you read it?

- The **same colour** means: these electrodes go up and down together.
- **Opposite colours** mean: when one side goes up, the other one goes down.
- **White** means: this electrode isn't part of the pattern.
- Which side gets which colour is an accident (Section 1.4). Never write "the front is positive" about a component.

### 5.2 Why the first number is so large

Neighbouring electrodes hear nearly the same, because the skull smears everything. What does this do to the eigenvalues? The simplest case: 30 electrodes, each with the variance 1, and every pair has a correlation of 0.5. Try the pattern "everybody together", a vector of ones. Each row of $C$ gives $1 + 29 \cdot 0.5 = 15.5$. So it's an eigenvector, and its eigenvalue is 15.5 of 30. **One single direction contains 52 % of the variance.** The other 29 share the rest, 0.5 each.

So a steep drop in the eigenvalues first of all says: *these channels are similar to each other.* It doesn't say: *there's one dominant source.*

### 5.3 Beautiful maps from pure noise

Here's an experiment that should make you careful. I put electrodes on a head and gave them pure noise. I only demanded that neighbours are similar. There's no brain, no eye, nothing.

![Three head maps calculated from smooth noise: the first one is a single hill, the second one a contrast between front and back, the third one a contrast between left and right.](img/maps.svg)

The first component is one hill, the second one "front against back", and the third one "left against right". These maps look like results. But they only show what *every* smooth signal on a round surface looks like to PCA. First one hill, then two, then more and more. And since the second and the third one contain the same variance here (18 % each), even their directions are an accident. Any rotated pair would be equally good.

So if your PCA shows a front–back pattern, that isn't wrong. But it isn't a discovery of two brain areas either.

### 5.4 Directions without any variance

Suppose electrode 5 was broken, and somebody replaced it by the mean of its two neighbours. You still have five columns, but the fifth one contains nothing new. There's a direction, "channel 5 minus the mean of its neighbours", in which the variance is exactly zero.

The number of directions *with* variance is called the **rank**. Here it's 4, although there are 5 channels. Programs that divide by the variance, for example for whitening, then divide by zero. Or by a tiny rounding error, which is worse, because you get a result.

**🔒 Milestone 5 — spectrum and rank.** Before you plot: which share do you expect for the first component, and why? How would the spectrum look if the channels were independent? Now the average reference: what's the sum of all channels at every moment afterwards? Which direction therefore has no variance? How do you see this in the last eigenvalue? For the three maps: which of them would you also expect from smooth noise, and which one not? What does its time course say?

**A reviewer would ask:** "Would you get the same maps from noise with the same smoothness?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — Five electrodes, each with the variance 1, and every pair has a correlation of 0.6. (a) Multiply $C$ by the vector (1, 1, 1, 1, 1). What's the eigenvalue, and which share of the variance is it? (b) Do the same with (1, −1, 0, 0, 0). How large are the other four eigenvalues? (c) Gel runs between electrodes 4 and 5, and from now on, they measure exactly the same. In which direction is the variance zero now? What's the rank? (d) Somebody writes: "The first component explains 68 % of the brain activity." Correct the sentence.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2, 5.3 and 🔥 5.4 (Part D).

---

## 6. Which component is the eye?

*prepares **Milestone 6***

### 6.1 Three witnesses

**The question.** ICA gives you 20 components without names. Which one is the eye?

Every component has three witnesses: its **map** (a column of $A$), its **time course** ($s$), and the **spectrum** of this time course. Never trust only one of them.

| Source | Map | Time course | Spectrum |
|---|---|---|---|
| Blink | strong at the forehead, falls evenly toward the back | flat, with rare hills | falls steadily, no peak |
| Eye movement | left front against right front | steps | falls steadily |
| Muscle | one small spot at the edge | dense and thorny | flat, strong above 20–30 Hz |
| Brain rhythm | one or two smooth hills | waves that grow and shrink | a clear peak, for example at 10 Hz |
| One bad electrode | a single point | jumps or noise | anything |

Why is the map of the brain smooth and that of a bad electrode a point? You know this from B02: a source under the skull is always blurred. Something that only one electrode sees has to be *at* this electrode.

### 6.2 The objective witness

You also have electrodes beside the eyes, the **EOG channels**. Calculate the correlation of every component with them. The eye component should stand out clearly from the rest. MNE does it like this: it filters both to 1–10 Hz, calculates the correlations, and marks those components whose value is unusually high *compared with the others*.

But this witness isn't perfect either:

- The EOG electrodes are on the head, too. They also hear the front part of the brain. So a correlation of 0.3 doesn't prove that it's the eye.
- Eye signals can be spread over two or three components, for example blinks and sideward movements.
- A fixed limit always cuts somewhere. What's just above it deserves a second look at the three witnesses.

### 6.3 Learning on a copy

ICA estimates $W$ from the data, and you may use another version of the data for learning than for cleaning. Why is this allowed? A filter calculates a weighted sum over *time*, and it does the same in every channel. The mixing is a weighted sum over *electrodes*. The order of two such sums doesn't matter. So filtered channels are the mixture of filtered sources, **with the same matrix** $A$. What you've learned on the filtered copy is also true for the original.

### 6.4 How much data does it need?

$W$ has $N \cdot N$ numbers for $N$ channels, and all of them have to be learned. As a rule of thumb, people want 20 to 30 samples for each of them. With 64 channels, that's about 120,000 samples, so eight minutes at 250 Hz. With less data, you still get components, but they change if you take another part of the recording. That's a good test, by the way.

**🔒 Milestone 6 — the verdict.** Why the high-pass at 1 Hz? Think about what ICA looks for. A slow drift goes up and down only a few times in the whole recording. What do two such drifts look like to somebody who checks whether they're "independent"? (Exercise 6.3 lets you see it.) For your components: write down your own verdict *before* you ask the EOG channels. Where do you and the program disagree, and which of the three witnesses decides then? How many components did you ask for, and does this number fit the rank from Milestone 5?

**A reviewer would ask:** "Who decided which components were removed, and would somebody else have decided the same?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Kim's four strongest components. The last column is the correlation with the EOG channel for blinks.

| No. | Map | Time course | Spectrum | EOG |
|---|---|---|---|---|
| 1 | strong at the forehead, evenly weaker toward the back | flat, 14 hills per minute | falls steadily | 0.91 |
| 2 | one smooth hill at the back | waves, larger with closed eyes | peak at 10 Hz | 0.07 |
| 3 | only one electrode at the left temple | thorny, in bursts | flat up to 100 Hz | 0.10 |
| 4 | smooth hill in the middle of the front | irregular waves | small peak at 6 Hz | 0.36 |

(a) What's each of them, probably? (b) Which one do you remove in any case? (c) Would the EOG channel have helped with number 3? (d) Number 4 was marked by a colleague with the limit 0.3. What speaks for it, what against it, and what do you do?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — (a) You want 30 samples per entry of $W$. How many minutes do you have to record with 32 channels at 250 Hz? (b) A friend doubles the sampling rate and says: "Now half of the time is enough." Is that true?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 6.4 (Part D).

---

## 7. What did the cleaning cost?

*prepares **Milestone 7***

### 7.1 Taking one voice out

Once you know the eye component $k$, cleaning is simple. Calculate the sources, set $s_k$ to zero, and mix again. That's the same as subtracting its part from every electrode:

$$x_\text{clean} = x - a_k s_k$$

$a_k$ is the map of the eye component. Here's the top of a blink, at which $s_k = 20$:

| Electrode | Map | Eye part | Measured | Clean |
|---|---|---|---|---|
| Fp1 (front) | 9 | 180 | 190 | 10 |
| C3 (centre) | 3 | 60 | 55 | −5 |
| Oz (back) | 1 | 20 | 28 | 8 |

And now the price. You subtract $a_k s_k$ at *every* moment, not only during blinks. If the component contains a bit of brain as well, it's gone, too. And after every removal, one direction has no variance left: the rank falls by one.

### 7.2 How do you measure success?

The obvious test: how strongly does an electrode still correlate with the EOG channel? A correlation is easier to judge if you square it. $r^2$ is the share of the variance that both have in common. A fall from $r = 0.6$ to $r = 0.1$ means: from 36 % to 1 %.

But should it be zero? The EOG electrode also hears a bit of the brain. If you remove everything that looks like the EOG, you also remove this part of the brain.

### 7.3 How do you measure the damage?

That's the more interesting question, and hardly anybody asks it. You have a simple tool: **what you've removed is a signal itself**, $x - x_\text{clean}$. You can look at it like at any other signal. If it consisted only of eye activity, how would it look between two blinks? And in which frequency band would you notice a loss of brain signal?

An example with numbers. Between the blinks, the removed part at C3 has a spread of 1.5 µV, and the whole signal at C3 has 10 µV. So you've removed $(1.5/10)^2 = 2$ % of the variance there. That's a number you can report.

**🔒 Milestone 7 — success and damage.** Choose two numbers for the success and two for the damage, and write down before the calculation which values you'd find acceptable. Where should the spectrum at C3 and C4 change, and where should it *not* change? At which moments do you measure the damage, so that no blink disturbs you? Which electrode lost most, and is that an electrode you need?

**A reviewer would ask:** "How much of the brain signal did you remove together with the blinks?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — The map of Kim's eye component is 8 at Fp1, 2 at C3 and 0.5 at Oz. (a) At the top of a blink, $s = 25$. You measure 210, 46 and 20 µV. Calculate the clean values. (b) The correlation of C3 with the EOG falls from 0.5 to 0.2. Say it in shares of the variance. (c) Between the blinks, the component has a spread of 0.6. What's the spread of the removed part at C3? Which share of the variance is that if C3 has a spread of 9 µV? (d) To be on the safe side, a colleague removes 10 of 22 components. What's the rank now, and what do you ask them?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. Did the decoder listen to the eyes?

*prepares **Milestone 8***

### 8.1 Three reasons for a drop

**The question.** Before cleaning, the decoder recognises left and right in 76 % of the trials. After cleaning, it's 69 %. Did you break something?

There are three possible stories:

1. **The eyes knew the answer.** Kim looks a little to the left when the left arrow appears. The decoder used this. Then 69 % is the honest number. For a person who can't move the eyes, the 7 points would never have existed.
2. **You removed brain signal.** The component contained more than the eyes. Then 76 % was honest, and the cleaning was too rough.
3. **Chance.** With a few trials, two numbers always differ.

From the two percentages alone, you can't tell which story is true. But you can ask more questions. What does a decoder achieve that gets *only* the EOG channels? If it's near 50 %, the eyes didn't know anything. What does a decoder achieve with *only the removed part*? And is the difference in every fold, or only in one?

### 8.2 Compare fold by fold

The folds are different from each other: some runs are easy, others are hard. That's noise which has nothing to do with the cleaning. So use the same folds for both pipelines and look at the *difference in each fold*. This is the same trick as a paired comparison in statistics: whatever both have in common cancels.

### 8.3 Where could something leak?

ICA never sees the labels "left" and "right". So is it safe to fit it on all data? [Project 09, Section 2.3](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md) gives the rule: everything that *learns* from data belongs inside the fold. ICA learns a matrix from data. Ask yourself the usual test question: if the test run were recorded tomorrow, could you have this matrix today?

And there's a second way in, which is worse. Suppose you try out which components you should remove, and keep the choice with the best accuracy. Then you've used the test labels to make a decision. This is no longer a small theoretical leak.

**🔒 Milestone 8 — a verdict per person.** Write down your plan first: what's learned on which runs, and who decides about components, by which rule? Then, for each person: which of the three stories fits, and which additional number supports it? If you decide to fit ICA on all runs, say so and estimate the possible damage. Is the accuracy higher than with ICA inside the folds?

**A reviewer would ask:** "Can your decoder be explained by eye movements?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — Accuracy in four folds (one run each), in per cent. With eyes: 82, 74, 78, 70. Cleaned: 73, 69, 70, 64. (a) Calculate the two means and the four differences. (b) The folds differ by up to 12 points from each other. Why can you still trust the difference? (c) A decoder with only the EOG channels reaches 72 %. Which story fits? Which number do you report, and for whom? (d) For another person, cleaning also costs 7 points, but the EOG decoder reaches only 51 %. What do you suspect now, and what do you do?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. What do trials group by?

*prepares **Milestone 9***

### 9.1 Three reasons why two trials differ

**The question.** You have thousands of trials from ten people, half of them "left" and half "right". You paint them as a map. Which groups will you see?

Take one number of a trial, the logarithm of the mu power at C3. Why does it differ from the number of another trial? There are three reasons: it's another *person*, it's another *hand*, or it's just another moment, so noise. If the three are independent, their variances add up:

$$\sigma^2_\text{total} = \sigma^2_\text{person} + \sigma^2_\text{hand} + \sigma^2_\text{noise}$$

With invented numbers in dB: people differ by 4 (thicker or thinner skull, stronger or weaker rhythm), the two hands by ±0.5, and trials of the same person and hand by 2:

| Reason | Variance | Share |
|---|---|---|
| person | 16 | 79 % |
| hand | 0.25 | 1 % |
| noise | 4 | 20 % |

Who are the neighbours of a trial, then? t-SNE answers exactly this question. And remember what you may read from its map (Section 3): who lies together, but not how far apart the islands are or how large they are.

### 9.2 One map, two paintings

Calculate the map **once** and colour it twice, first by person and then by hand. If you calculated a new map for each colouring, the points would lie in different places, and you couldn't compare anything.

**🔒 Milestone 9 — what does it mean for a decoder?** First write down what you expect, for both colourings. Then: if the nearest neighbours of a trial mostly have the same *person*, what does a decoder learn that you train on nine people? What will go wrong with the tenth? Which simple thing could you do with each person's data, without knowing a single label? And is the class information gone if you can't see it in the map?

**A reviewer would ask:** "Does your method work for a person it has never seen?"

**✏️ Exercise 9.1** · *Milestone 9 · quick* — A feature has these spreads: 3 between people, 1 between the two hands, and a noise variance of 6. (a) Calculate the three shares. (b) You paint a t-SNE map of this feature and nine similar ones, coloured by hand. What do you expect? (c) Your colleague calculates one map per person instead. What can they see now that you can't?

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Do it, then Part C. Optional practice for later: 9.2 and 🔥 9.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why does repeated multiplication by the covariance matrix lead to the best direction? (§1)
2. What do the three parts of an SVD mean for an EEG recording? (§1)
3. Why is the reconstruction error the sum of the eigenvalues you left out? (§2)
4. What does perplexity mean, in a sentence without formulas? (§3)
5. Which two things on a t-SNE map mean nothing, and why? (§3)
6. Two signals are uncorrelated. Why can they still be mixtures? (§4)
7. Why does ICA look for shapes that aren't bells? (§4)
8. Why do PCA maps of pure, smooth noise look like results? (§5)
9. Which three witnesses tell you what a component is? (§6)
10. Why are you allowed to learn ICA on a filtered copy? (§6)
11. What can you do to find out how much brain signal you removed? (§7)
12. Accuracy falls after cleaning. Which three stories are possible, and how do you decide? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.4** · *Milestone 1 · optional* — **The forgotten mean.** Two electrodes aren't correlated. A has the variance 1, and B has the variance 4. But A also has a constant offset of 10 µV.

1. What's the first component, if you do everything right?
2. Somebody forgets to subtract the mean. Instead of $C$, they use the mean of $x x^\top$. Write down this matrix.
3. What's the "first component" now, and which share does it seem to have?
4. What does it really describe? How would you recognise this mistake in a project with pictures?

**💻 Exercise 1.5** · *Milestone 1 · optional* — **How long does the strongest need to win?** Program the power iteration for a random symmetric matrix of size 64 × 64 whose eigenvalues you choose yourself: the largest one is $\lambda_1$, the second one is 1, and the others are smaller.

1. In each step, the unwanted part shrinks by the factor $1/\lambda_1$. How many steps do you expect until it's 1 % of the beginning, for $\lambda_1$ = 6, 2 and 1.1?
2. Check it with your program.
3. What happens if $\lambda_1 = 1$, so the two largest eigenvalues are equal? Run it twice with different starting points.
4. What does this mean for two components in your project that explain almost the same share?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Cleaning by forgetting.** The true signal of 30 channels lives in only three directions, with the variances 20, 10 and 5. Every channel also has its own noise with the variance 1.

1. How large is the variance of the noise in all channels together?
2. You keep only the first three components. How much noise is left, and how many per cent have you lost?
3. What happens to a fourth, very weak brain signal with the variance 0.5?
4. Now one channel has much more noise than the others: variance 40. What does PCA do, and why does the method fail?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **Fewer numbers.** You store 1,000 pictures with 64 pixels each.

1. How many numbers are that?
2. Now you store only ten scores per picture, and everything that you need to get the pictures back. How many numbers do you need, and by which factor is that less?
3. From how many pictures on does it pay off?
4. Why does this work for pictures of digits, but not for pictures with random dots?

**💻 Exercise 3.3** · *Milestone 3 · optional* — **Islands in the noise.** Draw 400 points from a normal distribution in ten dimensions. There are no groups.

1. Predict what the t-SNE map looks like with the perplexity 3, 30 and 100. Then look.
2. In which map would a hopeful person see groups?
3. Explain the picture with perplexity 3: what does each point care about?
4. Which check would have protected the hopeful person?

**💻 Exercise 4.3** · *Milestone 4 · optional* — **How fast does a mixture become a bell?** Roll $n$ dice and add them up.

1. Calculate the kurtosis for one die by hand. (Take the six numbers, subtract the mean, divide by the spread.)
2. Simulate it for the sum of 2 and of 10 dice.
3. Find the rule. (For independent signals with the same variance, use the formula from Section 4.3 with equal weights.)
4. An electrode hears thousands of independent sources. What does its distribution look like, and what does this mean for ICA?

**✏️ Exercise 4.4** · *Milestone 4 · optional* — **Three voices, two microphones.** Two electrodes measure $x_1 = s_1 + s_3$ and $x_2 = s_2 + s_3$.

1. At one moment, $x = (3, 4)$. Find three different possibilities for the three sources.
2. Can any matrix $W$ give you back all three sources?
3. Now suppose that at most one source is active at each moment. Draw the cloud of points. Can you find the three patterns?
4. What does this tell you about EEG, where there are always more sources than electrodes?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **One bad cable.** 29 of 30 electrodes have a variance of 100 µV², and they're hardly correlated. The last one has a loose cable and a variance of 10,000.

1. What's the first component, and which share does it have?
2. What does its map look like?
3. A colleague keeps 75 % of the variance "to remove the noise". What's left of the brain?
4. Somebody else scales every channel to the variance 1 first. What does this solve, and which new problem does it create?

**💻 Exercise 5.3** · *Milestone 5 · optional* — **Maps without a brain.** Put 12 electrodes in a row. Simulate noise with the correlation $e^{-d/6}$ between two electrodes at the distance $d$.

1. Draw the first three components as curves along the row. How many hills does each of them have?
2. Which shares do they have?
3. Repeat it with independent noise. What changes?
4. A paper reports a "front–back network" that explains 20 % of the variance. What would you ask the authors to show?

**💻 Exercise 6.3** · *Milestone 6 · optional* — **Two walkers who don't know each other.** Each of two walkers takes 1,000 random steps, forward or backward (use normally distributed steps). Note their positions.

1. What correlation do you expect between the two positions?
2. Simulate it 2,000 times. How large is the correlation typically (without the sign), and how often is it above 0.5?
3. Now correlate the single *steps* instead of the positions.
4. Why do two independent things look so dependent here? How many really new values does a slow movement contain?

**✏️ Exercise 6.4** · *Milestone 6 · optional* — **A filter doesn't touch the map.** Every channel is filtered with the same weights $h$: $y(t) = \sum_k h_k x(t - k)$.

1. Put $x = A s$ in and show that the filtered channels are the mixture of the filtered sources, with the same $A$.
2. Which two properties of the filter did you use?
3. Somebody filters the front electrodes with another filter than the back ones. What's wrong now?
4. In the middle of the recording, a cable moves, and one electrode hears everything half as loudly. What happens to ICA?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The shortcut with the eye channel.** Without ICA, you could simply subtract the EOG channel. At C3, a fifth of the EOG voltage arrives: $x = b + 0.2 e$. You find the 0.2 by a regression.

1. What's left after you subtract $0.2 e$, if the EOG channel contains only eyes?
2. But the EOG electrode also hears 30 % of Kim's frontal brain activity. What do you subtract from C3 now, too?
3. At Fp1, the factor is 0.8 instead of 0.2. How large is the damage there?
4. Which advantage does ICA have here, and which advantage does the regression have in an online BCI?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Blinking as a code.** Kim blinks in 40 % of the "left" trials and in 20 % of the "right" trials, without noticing.

1. You only know whether Kim blinked. Which rule is the best one, and which accuracy does it reach?
2. Would you see this in the mean mu power at C3 and C4?
3. Name a check that takes one minute and finds this problem before any decoding.
4. ICA removes the blinks. What's left that could still betray them?

**💻 Exercise 9.2** · *Milestone 9 · optional* — **Take the person out.** Simulate one feature for 10 people with 60 trials each. Each person has an own offset (spread 4), the two hands differ by 1.5, and the noise has a spread of 2.

1. Train and test an LDA *within* each person. Which accuracy do you get? Which one does theory predict ($\Phi(0.375) = 0.646$)?
2. Train on nine people and test on the tenth, for all ten.
3. Now subtract from each person the mean of all their trials, and repeat question 2. Predict first.
4. You didn't need any labels for question 3. But what did you need that a BCI doesn't have in the first minute?

## Extra hard

**🔥 Exercise 1.6** · *Milestones 1, 2 · extra hard* — **Two ways to the same axis.** PCA is introduced in two ways: "find the direction with the largest variance" and "find the line with the smallest distance to all points".

1. Show that both are the same. Start with one centered moment $x$ and a direction $w$ of length 1, and split $x$ into its shadow and the rest.
2. Kim's electrodes again: variances 5 and 2, covariance 2. Somebody fits a straight line with an ordinary regression "B from A" and says: "That's the first component." Calculate its slope and compare it with the slope of the component (0.5).
3. Another person does the regression "A from B". Which slope does this line have in the same picture?
4. Which distances does each of the three lines make small?
5. Now electrode B is stored in a unit that's ten times smaller, so all its numbers are ten times larger. Which of the three lines simply move along with the unit, and which one becomes a *different* line?
6. What does this mean if you do a PCA with features like "power in µV²" and "frequency in Hz"?

<details>
<summary>Hint</summary>

Pythagoras: the squared length of x is fixed. For question 5, the covariance matrix becomes 5, 20, 20, 200. Find its first direction by power iteration and convert it back.

</details>

**🔥 Exercise 3.4** · *Milestone 3 · extra hard* — **Six kinds of patients.** A paper shows a t-SNE map of 40 patients and 40 healthy people (perplexity 5). The patients form six islands, the healthy ones a single small one. The authors write: "There are six types of the disease. Type 4 differs most from the others, because it lies apart. Healthy people are more alike." Then they train a classifier on the two t-SNE coordinates and report 93 % accuracy with cross-validation.

1. Take the first three claims one by one. Which property of t-SNE speaks against each of them?
2. Perplexity 5 with 80 people: what does each person care about? What would happen with the perplexity 75?
3. Describe data *without* any groups among the patients that could still give six islands.
4. Suggest three checks that the authors should do before they speak of "types".
5. What's wrong with the 93 %? Think of a new patient who comes tomorrow. (scikit-learn's `TSNE` has no `transform`. Why not?)
6. For which purpose was the map useful after all?

<details>
<summary>Hint</summary>

Compare with exercise 3.3. And for the classifier, ask who was allowed to help when the positions on the map were decided.

</details>

**🔥 Exercise 4.5** · *Milestone 4 · extra hard* — **The least bell-shaped direction.** Two independent sources $s_1$ and $s_2$ have the mean 0, the variance 1 and the kurtoses $k_1$ and $k_2$. After whitening, every possible output has the form $y = c s_1 + d s_2$ with $c^2 + d^2 = 1$.

1. Show that the kurtosis of $y$ is $c^4 k_1 + d^4 k_2$.
2. Show for $k_1 = k_2 = 3$ that the pure sources are the maxima. Where's the minimum?
3. Now $k_1 = 3$ and $k_2 = -1.2$. At which angle is the kurtosis exactly 0? What do you learn from this about the sentence "kurtosis 0 means bell"?
4. What happens if both sources are bells? What happens if only one of them is?
5. Why does it make sense to whiten first? How many numbers are left to find for two electrodes, and how many were there before?
6. One electrode jumps once, to 50 times its usual spread. What does this do to the kurtosis, and which "source" will ICA find?

<details>
<summary>Hint</summary>

Write out the fourth power of a sum. Terms with a single s1 or s2 have the mean zero, and the mean of s1² times s2² is 1. Then use 3 = 3 (c² + d²)².

</details>

**🔥 Exercise 5.4** · *Milestones 5, 6, 7 · extra hard* — **How many dimensions are left?** You record 32 channels. Channel 8 is broken, so you replace it by a weighted mean of its neighbours (the weights add up to 1). Then you calculate the average reference. Then you remove two eye components with ICA.

1. What's the rank after each of the three steps?
2. Somebody asks ICA for 32 components after the second step. What does the algorithm do in the directions without variance? How many components should they ask for?
3. Somebody calculates the average reference *before* they replace the broken channel. The rank is the same in the end. Why is the result still worse?
4. Afterwards, they calculate the inverse of the covariance matrix for an LDA, and the program gives no error. The largest number in the inverse is about $10^{17}$. Where does it come from, and what does it do to the decoder?
5. Person 1 has the rank 28, and person 2, with no broken channel and only one removed component, has the rank 30. What can a decoder learn from the "empty" directions if you put both people into one table, and why is this dangerous?
6. Name two ways out, and what each of them costs.

<details>
<summary>Hint</summary>

For step 2, ask whether the pattern "all channels equal" is still possible after the replacement. For question 5, think of a case in which one group of people has a lower rank than the other.

</details>

**🔥 Exercise 8.3** · *Milestones 7, 8 · extra hard* — **Who did it?** Three people, left against right, accuracy in per cent. Each number has an uncertainty of about ±5.

| Person | Raw | Cleaned | Only EOG | Only the removed part |
|---|---|---|---|---|
| A | 80 | 66 | 78 | 76 |
| B | 80 | 66 | 52 | 71 |
| C | 71 | 74 | 55 | 53 |

1. What happened in each of the three cases? Use all four columns.
2. In which case would you go back and change the cleaning? How?
3. For person A, somebody suggests: "Keep the eyes. 80 % is better than 66 %." For which user is this a good idea, and for which one not? What must the paper say?
4. Somebody decides for each person which version to report: 80, 80 and 74. What's the problem with the mean of 78 %?
5. Suppose person A has an eye movement to the side of the arrow in *every* trial, and the brain shows nothing. What could the four columns look like then?
6. Design an experiment in which the eyes *can't* know the answer, although Kim sees the arrows.

<details>
<summary>Hint</summary>

Look at the two right columns as two different witnesses: one knows only the eyes, the other one knows only what you threw away.

</details>

**🔥 Exercise 9.3** · *Milestones 1–9 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The PCA found the sources of the brain signals. The first component is the visual area, and the second one is the motor area."
>
> **B.** "On the t-SNE map, the island of person 7 lies far away from the others. So person 7 has the most unusual brain signals."
>
> **C.** "We removed all components with a strange map, 14 of 30. The signals look much cleaner now."
>
> **D.** "ICA was learned on the training runs only. We marked components by their correlation with the eye channel, without looking at the decoder. On the same folds, the accuracy fell from 76 to 69 %, and a decoder with only the eye channel reached 72 %. We therefore report 69 %."
>
> **E.** "We tried out how many components should be removed. Three gave the best accuracy (81 %), so we used three."
>
> **F.** "After the cleaning, the correlation between the front electrodes and the eye channel was 0.00. This proves that no brain signal was lost."
>
> **G.** "After the average reference of our 30 channels, we calculated 30 independent components. Two of them look exactly alike."
>
> **H.** "The first component explains 52 % of the variance. So it contains half of the information for our decoder."

1. Which statement is fine? Which three things does it tell the reader that the others hide?
2. What's wrong with the others?
3. Which of the wrong statements could be repaired with one more calculation, and which ones have to be deleted?
4. Statement F contains a number that looks perfect. Why should it make you suspicious?

<details>
<summary>Hint</summary>

For F, ask which electrodes the eye channel consists of. For G, count the directions that still have variance.

</details>
