# B06 — Concepts: A world made of ellipses (Riemannian geometry)

Companion to [the brief](B06_riemannian-geometry-bci.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This document is about one idea: a covariance matrix is a *point*, and the usual ruler measures the distance between two such points wrongly. You should know what a covariance matrix is and how it becomes an ellipse ([project 11, Section 1](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md)), and you'll meet the ratios of variances from CSP again ([B04, Section 1](../B04_motor-imagery-bci-csp/CONCEPTS.md)). For Milestone 6, you need [project 18, Sections 5 and 6](../18_rare-event-detection-p300-speller/CONCEPTS.md).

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
| 1 Why not Euclid? | What's the middle between half and double? | ratios, SPD, swelling | 1 |
| 2 Distance | How far is it from one ellipse to another? | logarithm of a matrix, invariance | 2 |
| 3 Mean | What's the middle of many ellipses? | the best middle, arrows, steps | 3 |
| 4 MDM | Which middle is closer? | nearest mean, useless directions | 4 |
| 5 Tangent space | Can you draw a flat map of a curved world? | map, √2, reference point | 5 |
| 6 P300 | How does a matrix know what time it is? | prototype as a virtual sensor | 6 |
| 7 Re-centering | What changes from week to week? | shifting clouds, class mixture | 7 |
| 8 Picture | How do you draw a space with 136 dimensions? | MDS, stress, t-SNE | 8 |
| 9 Report | Who wins, and is it proven? | same race, nine people | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Two sensors have the variances 4 and 9 and the covariance 3. What's their correlation?
2. ✏️ Calculate $\ln 4 + \ln \frac{1}{4}$ without a calculator.
3. ✏️ The symmetric matrix with the rows (2, 1) and (1, 2) has the eigenvalues 3 and 1. In which directions do they lie?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Overview for BCI | Yger, Berar & Lotte (2017), *IEEE TNSRE* | the first half. It's the best start |
| More mathematics | Congedo, Barachant & Bhatia (2017), *Brain-Computer Interfaces* | the sections on the geometry and the mean |
| The original | Barachant et al. (2012), *IEEE TBME* | Sections II and III |
| Re-centering | Zanini et al. (2018), *IEEE TBME* | the model of the sessions |

---

# Part B — Concepts

**The example.** Hanna looks after a bridge with two lanes. Sensors under the road measure how much it shakes. From this shaking alone, she wants to know: is a vehicle on the left lane or on the right one? Sensor 1 sits under the left lane, sensor 2 under the right one, and some more are spread over the bridge, where mostly the wind shakes them. She has recorded a few dozen crossings for which she knows the lane.

It's the same problem as with imagined hand movements. A crossing is a trial, the lanes are the left and the right hand, and the sensors are electrodes. And from time to time, all sensors are unscrewed, cleaned, and mounted again, never exactly like before. That's the next session. All numbers in this document come from a simulation of this bridge.

---

## 1. What's the middle between half and double?

*prepares **Milestone 1***

### 1.1 The photocopier

**The question.** A photocopier can shrink a page to 50 % or enlarge it to 200 %. What's the middle of these two settings?

The ordinary mean says 125 %. But that can't be right. If you copy a page with 50 %, and then the copy with 200 %, you're back at the original. The two settings are exact opposites. So their middle should be 100 %: change nothing.

The reason is that a copier *multiplies*. For things that multiply, the difference doesn't count, but the ratio does. And for ratios, there's another mean, the **geometric mean**: multiply the two numbers and take the root.

$$\sqrt{0.5 \cdot 2} = 1$$

There's a second way to get it, and you'll need this one in the whole document. Take the logarithm of each number, then the ordinary mean, and then go back: $\ln 0.5 = -0.69$ and $\ln 2 = 0.69$, the mean is 0, and $e^0 = 1$. The logarithm turns "times" into "plus", and for "plus", the ordinary mean is the right one.

Does the shaking of a bridge behave like a copier? Yes. If a vehicle is twice as heavy, each value becomes twice as large, so every variance is *multiplied* by 4. If a sensor has worse contact, its variance is multiplied by something below 1. And even the random error works like this. If you estimate a variance from 50 values, it scatters by about 20 % of itself, whether it's 1 or 100. So variances live in the world of ratios.

### 1.2 From a crossing to an ellipse

For each crossing, Hanna calculates the covariance matrix of her sensors. With two sensors, that's a table with three different numbers: the variance of sensor 1, the variance of sensor 2, and how much the two shake *together*. You can draw it as an ellipse: it's long in the directions in which it shakes strongly.

So a whole crossing with thousands of values becomes a single object: one ellipse. 40 crossings are 40 ellipses. And now the change of view that this module is about: each ellipse is **one point** in the space of all ellipses. Then you can ask questions like for any other points: how far apart are they? What's their middle? Which group does this one belong to?

But not every table with three numbers is an ellipse. In each direction, so for every mixture $w$ of the sensors, the variance must be positive:

$$w^T C w \gt 0$$

Such a matrix is called **symmetric positive definite**, or SPD for short. With two sensors, it means: both variances are positive, and the determinant is positive too. The second condition only says that the correlation lies between −1 and 1.

### 1.3 The ordinary mean is too fat

Now two crossings. The first one shakes sensor 1 strongly (variance 4) and sensor 2 weakly (1/4). The second one does the opposite. What does a typical crossing look like, so their middle?

![Two thin ellipses cross each other at a right angle, one horizontal and one vertical. On the left, the ordinary mean is a large circle around much of both. On the right, the mean of the ratios is a smaller circle with the same area as the ellipses.](img/swell.svg)

The ordinary mean takes each entry on its own: $(4 + 1/4)/2 = 2.1$ for both sensors. That's the big circle on the left. Its area is more than twice as large as that of each of the two ellipses. This is called **swelling**: on average, everything seems to shake a lot everywhere, although no crossing has ever done that.

It's the copier again. 4 and 1/4 are opposites, and their middle is 1. The mean of the ratios gives the small circle on the right, with the same area as the two ellipses. (The determinant measures this: it's 1 for both crossings and 1 for the right circle, but 4.5 for the left one. The area grows with its root.)

And there's a second advantage. Suppose that nine crossings have a variance of 1, and during the tenth, somebody hits the bridge with a hammer: 100. The ordinary mean is 10.9. So one single hammer blow determines the picture of all crossings. The geometric mean is 1.6.

### 1.4 The end of the world

The ordinary ruler has another problem. A variance falls from 3 to 1, so by 2. What happens if you take the same step again? You arrive at −1. There's no negative variance! A straight path has simply left the world of variances.

In ratios, the same step means "divide by 3". So you get $1/3$, then $1/9$, and so on. You can go on forever and never fall off the edge. Zero is infinitely far away.

With ellipses, it's the same. Their world has an edge as well: the tables whose determinant is zero. There, the ellipse has become completely flat. Behind this edge, there are only tables that no recording can ever have.

**In BCI:** each EEG trial becomes such a point. If you take means of covariance matrices over trials (as CSP does), you've already chosen a ruler, perhaps without noticing it.

**🔒 Milestone 1 — show it yourself.** What do two matrices have to look like so that the mean swells a lot, and when doesn't it swell at all? How do you measure "too large" for more than two sensors? How does your program recognize that a matrix has left the world? For the question about the points *between* two matrices: choose one direction $w$, and look only at the variance in this direction along the whole path. What do you know about its two ends?

**A reviewer would ask:** "What exactly is wrong with averaging covariance matrices element by element?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) A copier is set to 25 % and to 400 %. Calculate both means. Which one brings you back to the original size? (b) Two crossings have the variances (9, 1) and (1, 9), without any covariance. Calculate the determinant of both, of the ordinary mean, and of the mean of the ratios. (c) Which of these tables belongs to an ellipse: rows (2, 1), (1, 2) or rows (1, 2), (2, 1) or rows (3, 0), (0, 0)? For those that don't, find a mixture $w$ of the two sensors whose variance isn't positive. (d) A variance falls from 9 to 5. Continue with two more steps of the same size, once with differences and once with ratios. (e) Two sensors have a correlation of exactly 1. What does the ellipse look like, and where in the world is it?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Two sensors measure at four moments: sensor 1 gives 2, −2, 1, −1 and sensor 2 gives 1, −1, −1, 1. (a) Calculate the covariance matrix (divide by 4). (b) Is it SPD? (c) In which direction is the ellipse long?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 (Part D).

---

## 2. How far is it from one ellipse to another?

*prepares **Milestone 2***

### 2.1 One sensor

**The question.** The variance of sensor 1 rises from 1 to 2 in one week, and from 50 to 100 in another one. Which change is larger?

For the ordinary ruler, the second one: 50 against 1. But both times, the same thing has happened: it doubled. So both distances should be equal. A ruler for ratios is easy to build, with the logarithm:

$$\delta(a, b) = \left\lvert \ln \frac{b}{a} \right\rvert$$

From 1 to 2, it's $\ln 2 = 0.69$, and from 50 to 100, it's the same. And "half" is as far away as "double", only in the other direction.

### 2.2 Many sensors

Now two sensors. From crossing A to crossing B, sensor 1 becomes 4 times as strong, and sensor 2 falls to a quarter. So there are two changes, each with the size $\ln 4 = 1.39$, in two directions that have nothing to do with each other. How do you combine distances in two perpendicular directions? With Pythagoras: $\sqrt{1.39^2 + 1.39^2} = 1.96$.

But usually, the ellipses are tilted, because the sensors shake together. What are "the two changes" then? You already know the answer from CSP. There, you looked for the mixture of sensors in which the ratio of the variances in B and in A is largest. Then the next one, and so on. These ratios are the **generalized eigenvalues** $\lambda_1, \lambda_2, \dots$, as many as there are sensors. CSP keeps a few of the *directions* and uses them as filters. Here, we throw the directions away and keep *all the ratios*:

$$\delta(A, B) = \sqrt{\sum_i (\ln \lambda_i)^2}$$

In words: by which factors do I have to stretch A in order to get B? Take the logarithm of each factor, and add them up with Pythagoras.

An example with a tilt: A is the circle with the variances 1 and 1, and B has the rows (2, 1) and (1, 2). Its eigenvalues are 3 and 1. So B is three times as strong in one diagonal direction and the same in the other one. The distance is $\sqrt{(\ln 3)^2 + 0} = 1.10$.

### 2.3 The same with glasses

In the brief and in most papers, the formula looks different:

$$\delta(A, B) = \left\Vert \log\left(A^{-1/2} B A^{-1/2}\right) \right\Vert_F$$

It says the same thing. Read it from the inside to the outside:

1. $A^{-1/2} \dots A^{-1/2}$ is a pair of **glasses**. Through them, A looks like a perfect circle. (That's the whitening from project 11, Section 4.2: every direction is divided by its own spread in A.)
2. Through the same glasses, B is an ellipse again. Since A is now 1 in every direction, the strengths of B along its axes are exactly the ratios $\lambda_i$.
3. The **logarithm of a matrix** keeps the axes and takes the logarithm of the strength along each of them. So $\lambda_i$ becomes $\ln \lambda_i$.
4. $\Vert \dots \Vert_F$ means: square all entries, add them up, take the root. For a symmetric matrix, this is the same as adding up the squares of its eigenvalues. So that's Pythagoras again.

The first formula is faster for the computer, because it needs no roots of matrices. The second one is better for thinking, because of the glasses. They come back in each of the next sections.

### 2.4 What this ruler doesn't notice

Somebody turns up the amplifier of sensor 2, so that it delivers values that are three times as large. All of its variances become nine times as large, in every crossing. For the ordinary ruler, all distances change. For ratios, *nothing* changes: $9b$ divided by $9a$ is still $b/a$.

This is true for much more than amplifiers. You may turn up and down all sensors, and even mix them in a fixed way, as long as no information is lost. The distance between two crossings stays the same. That's called **affine invariance**. Why it's true for tilted ellipses as well is your proof in this milestone.

But read carefully: it's only true if *both* crossings have been changed in the same way. If A is from before and B from after the change, then the change is part of their distance. Section 7 will be about exactly this.

### 2.5 Dangerous directions

The ruler has a weak spot. Suppose that there's a direction in which almost nothing happens: in crossing A, the variance is 0.0001, and in B, it's 0.001. Nobody cares about these tiny numbers, they're rounding errors. But the ratio is 10. So this direction adds $\ln 10 = 2.3$ to the distance, more than a sensor that really became four times as strong (1.39).

For ratios, there's no "practically zero". And an exact zero is a catastrophe, because $\ln 0$ is infinite. When does this happen?

- There are almost as many sensors as independent time points. Then the smallest axes of the ellipse are pure chance.
- One sensor can be calculated from the others, for example after the average reference ([B02, Section 6.3](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)). Then one variance is exactly zero. In a test with 16 sensors, the library then returned no number at all for three of four pairs, because rounding errors can even make the variance slightly negative.

What helps: fewer sensors or longer trials, or shrinkage, as in [project 12, Section 9](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md). It mixes a bit of a circle into each ellipse, so that no axis becomes completely flat.

**In BCI:** before you use this distance, look at the smallest eigenvalue of your covariance matrices. If it's millions of times smaller than the largest one, you're measuring dust.

**🔒 Milestone 2 — ruler and proof.** Which equation do the $\lambda_i$ solve? Write it down for A and B, and then for $W A W^T$ and $W B W^T$. By what can you multiply to get rid of $W$? Then the meaning: what could $W$ be in an EEG lab? Name one change between two recordings that has this form, and one that doesn't. And test your program: which distance must A have to itself, and is the way back as long as the way there?

**A reviewer would ask:** "How do you handle covariance matrices that don't have full rank?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — Crossing A has the variances (1, 4), crossing B (4, 1), without covariances. (a) Calculate their distance. (b) How far is it from A to 3A, so to the same crossing with a heavier vehicle? (c) The values of sensor 1 are doubled by its amplifier in both crossings. Write down the new variances and check that the distance hasn't changed. (d) Now only crossing B was recorded after the change of the amplifier. What's the distance from the old A to the new B? (e) Another pair: A = (1, 0.0001) and B = (4, 0.001). Which sensor determines the distance? Is this what Hanna wants?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — One sensor, four pairs of variances: (1, 3), (10, 15), (100, 140), (0.1, 0.5). Order them by their distance, first with the ordinary ruler, and then with ratios.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. What's the middle of many ellipses?

*prepares **Milestone 3***

### 3.1 What does "middle" mean?

**The question.** You can calculate the mean of two opposite settings. But what's the middle of 40 tilted ellipses?

First, let's ask what a mean is at all. It's the point that lies *as close as possible to all others*. More precisely: it makes the sum of the squared distances as small as possible. Let's check this with numbers and the ordinary ruler. The derivative of $\sum (x_i - m)^2$ is zero if $\sum (x_i - m) = 0$, and this is only true for the ordinary mean.

Now the same sentence with the ruler for ratios. The sum of $(\ln x_i - \ln m)^2$ is smallest if $\ln m$ is the mean of all $\ln x_i$. That's the geometric mean!

So nobody has to decide which mean is the right one. Choose the ruler, and the mean follows from it. And for ellipses, we've already chosen a ruler in Section 2. So the **Riemannian mean** is the ellipse $M$ for which

$$\sum_i \delta(M, C_i)^2$$

is as small as possible.

### 3.2 Why there's no simple formula

For numbers, you can calculate the middle in one line: logarithm, mean, back. This also works for ellipses whose axes all point in the same directions. But as soon as they're tilted in different ways, it's no longer exact. With numbers, the order doesn't matter: 2 times 3 is 3 times 2. With matrices, it does: "first stretch, then turn" gives something else than "first turn, then stretch". That's why the rules of the logarithm don't hold for them, and from three ellipses on, there's no formula. You have to *search* for the middle.

### 3.3 Meeting friends on a globe

Imagine that your friends live all over the earth, and you'd like to meet in the middle. You stand somewhere, and for every friend, you draw an arrow on the ground: in which direction do they live, and how far away? Then you take the mean of all arrows, and walk along it. At the new place, you draw all the arrows again. If you're in the middle, all arrows cancel each other out, and you may stay.

For ellipses, it's the same, and you already have the tool for the arrows. Put on the glasses for the place $M$ where you're standing (so that $M$ becomes the circle), look at $C_i$, and take the logarithm:

$$S_i = \log\left(M^{-1/2} C_i M^{-1/2}\right)$$

$S_i$ is the **arrow** from $M$ to $C_i$. It's a symmetric table. If $C_i$ is the same as $M$, all its entries are zero. Positive eigenvalues mean "stronger than $M$ in this direction", negative ones "weaker". And the length of the arrow is exactly the distance from Section 2.

An example with one sensor and the variances 1, 10 and 100. You begin at the ordinary mean, 37:

| Variance | Arrow from 37 |
|---|---|
| 1 | −3.61 |
| 10 | −1.31 |
| 100 | 0.99 |
| **mean** | **−1.31** |

So you have to walk by −1.31: $37 \cdot e^{-1.31} = 10$. That's the geometric mean, in a single step. With tilted ellipses, one step isn't quite enough, because the world is curved. But it's nearly enough. In my test with 20 ellipses of four sensors each, the mean arrow was zero after 6 steps, up to nine digits.

### 3.4 How do you know that it's right?

A program that searches always gives you *some* answer. So you need checks that don't depend on the program:

- **The arrows:** is their mean really zero at the end?
- **The determinants:** the determinant of the Riemannian mean is exactly the geometric mean of all determinants. (Why? See exercise 3.3.) It takes one line to check this.
- **Another start:** in this world, there's only one middle. So you have to arrive at the same place from everywhere.

**In BCI:** this mean is the "typical trial" of a class or of a whole session. Everything that follows is built on it.

**🔒 Milestone 3 — your search.** Where do you start? You have the mean arrow: which two operations take you back to a new ellipse, if an arrow was made by glasses and logarithm? When do you stop? Draw the length of the mean arrow over the steps, with a logarithmic axis. What does a straight line mean there? And up to which digit do you agree with the library, and which digit would you call "the same"?

**A reviewer would ask:** "Does the result depend on the starting point?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) One sensor, three crossings with the variances 1, 4 and 16. Calculate the ordinary and the geometric mean. (b) Begin at $M = 7$ and do one step with the arrows, as in Section 3.3. Where do you arrive? (c) A fourth crossing has the variance 1,000, because of a hammer blow. Calculate both means again. (d) Two crossings have the variances (1, 9) and (4, 1), without covariances. What's their Riemannian mean? Check it with the rule about the determinants. (e) For which ellipses may you use "logarithm, mean, back" and get the exact result?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. Which middle is closer?

*prepares **Milestone 4***

### 4.1 A classifier without any settings

**The question.** You have a ruler and a middle. Can you already decide which lane a vehicle is on?

Yes, and it couldn't be simpler. Calculate the middle of all known left crossings, and the middle of all known right ones. For a new crossing, measure both distances. The shorter one wins. That's **MDM**: minimum distance to mean.

You know this step from k-means ([project 10, Section 3](../10_kmeans-clustering-customer-segmentation/CONCEPTS.md)), only that the groups are known here, and that the ruler is a different one. There are no weights, no regularization, and nothing to tune. And for four lanes, you just calculate four middles.

### 4.2 The ruler makes the border

What does the new ruler change? Take one sensor. The middle of the right lane is a variance of 1, and the one of the left lane is 16. A new crossing has 5.

- The ordinary ruler says: 4 away from 1, and 11 away from 16. So it's the **right** lane.
- The ruler for ratios says: 5 is five times 1, but 16 is only 3.2 times 5. So it's the **left** lane.

The border lies at 8.5 for one of them, and at 4 for the other one. Which one is right? Think of Section 1: variances scatter by a *factor*. The crossings of the left lane are spread widely around 16, perhaps from 8 to 32, and the others only from 0.5 to 2. So 5 fits much better to the left lane. The ruler for ratios knows this, and the ordinary one doesn't.

In a simulation with weak signals and 80 known crossings, the ordinary ruler was right in 90 % of the cases, and the one for ratios in 92 %. That's not a miracle. But it was for free.

### 4.3 What MDM can't do

MDM treats all directions equally. It can't say "this sensor isn't important". So every additional sensor adds its own ratios to the distance, even if only the wind shakes it. Here's another simulation, with stronger signals, but also with a lot of wind:

![Two lines over the number of sensors, only two of which are useful. Both begin at 97 percent. MDM falls to 81 percent with 24 sensors. The method with a map and weights only falls to 92 percent.](img/wind.svg)

With two useful sensors, MDM is right in 97 % of the cases. With 22 more that only know the wind, 81 %. The blue line is the method of the next section: it can learn weights. That's the price for simplicity: MDM hardly ever goes completely wrong, but it can't ignore anything.

**In BCI:** so the choice of the frequency band and of the electrodes still counts. If the band contains nothing about the hands, the middle of both classes is the same ellipse, and no ruler in the world will help.

**🔒 Milestone 4 — your classifier.** Which parts of MDM learn from data, and where do they belong in your protocol from project 09? What has to be the same so that the comparison with CSP + LDA is fair? Before you run it: for which kind of person do you expect MDM to be better, and for which one worse? Do your version and the library disagree for single trials? Then look at exactly these.

**A reviewer would ask:** "How many numbers does your classifier estimate, and from how many trials?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — The middle of the left lane has the variances (16, 2), and the one of the right lane (2, 4). There are no covariances. (a) A new crossing has (6, 2). Calculate both distances with ratios, and decide. (b) Decide with the ordinary ruler as well. Why do the two disagree? (c) A lorry makes everything four times as strong: (24, 8). Does the decision with ratios change? (d) A third sensor is added that only knows the wind. By chance, its middle is 1 for the left lane and 2 for the right lane. In the crossing from (a), there was a gust: its variance is 9. Calculate the distances again. What has happened? (e) How many numbers does MDM learn for two classes with 12 sensors?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. Can you draw a flat map of a curved world?

*prepares **Milestone 5***

### 5.1 The city map

**The question.** Logistic regression can learn weights. But it needs ordinary points in an ordinary, flat space. How do you get there from ellipses?

Think of a city map. It's flat, although the earth is a ball. Within a city, nobody notices this. On a map of the whole world, it's a problem, and Greenland becomes as large as Africa.

We do the same: stand at the middle $M$ of all crossings, and draw an arrow to each of them. You already have these arrows: they're the $S_i$ from Section 3. All arrows together form a flat map, the **tangent space** at $M$. On this map:

- $M$ itself lies at zero.
- The length of each arrow is *exactly* the true distance from $M$.
- You may add arrows, take means, and use every method that you know.

### 5.2 From the arrow to a list

An arrow is a symmetric table. With two sensors, it has the entries $s_{11}$, $s_{12}$, $s_{12}$ again, and $s_{22}$. So three different numbers, and you write them one after the other into a list. But the one in the middle gets a factor:

$$(s_{11}, \sqrt{2} s_{12}, s_{22})$$

Why? The length of the arrow (Section 2.3) squares *all four* entries of the table, so $s_{12}$ counts twice. In the list, it only appears once. With the factor, its square is $2 s_{12}^2$, and the length is right again.

Check it with the example from Section 2.2. M is the circle, and C has the rows (2, 1) and (1, 2). The logarithm of C has the value 0.55 in all four places. So the list is $(0.55, 0.78, 0.55)$. Its length is $\sqrt{0.30 + 0.60 + 0.30} = 1.10$, which is $\ln 3$, as it should be.

How long is the list? With $n$ sensors, it has $n(n+1)/2$ numbers: 3 for two sensors, 36 for eight, 136 for sixteen. That's a lot for a few dozen crossings. So a logistic regression on this list needs a strong brake (regularization, project 12).

### 5.3 How wrong is the map?

The distances from the centre are exact. But the distance between *two other* points isn't, just as on the map of the world. I tested this with random ellipses of four sensors. Both points lie at the same distance $r$ from the centre:

| Distance $r$ from the centre | Map / reality, on average | in the worst case |
|---|---|---|
| 0.5 | 0.998 | 0.99 |
| 1 | 0.992 | 0.96 |
| 2 | 0.97 | 0.86 |
| 3 | 0.95 | 0.76 |

Two things are remarkable. The map never makes distances longer, only shorter. And near the centre, it's nearly perfect. On Hanna's bridge with four sensors, most crossings are between 0.8 and 1.8 away from the centre. So the map is good enough there.

That's the whole trick: near $M$, the curved world is almost flat. So all the flat tools may be used there. Far away from $M$, they may not.

### 5.4 Where do you stand?

The map depends on where you stand. So $M$ is something that's *learned*, like the mean in a `StandardScaler`. It's calculated from the training crossings, and the test crossings are then drawn into this finished map.

**In BCI:** this method, tangent space plus a linear classifier, is a very strong standard for motor imagery. Since all frequency bands can be written into one long list, it's also easy to extend.

**🔒 Milestone 5 — why it's allowed.** Explain in your own words why ordinary methods are valid on this map, and where this stops. For this, draw a histogram of the distances of your trials from their middle, and compare it with the table above. What would happen if you used the circle (the identity) as the reference point instead of $M$? How strong does the brake have to be with your number of sensors and trials? And which $M$ do you use for the second session?

**A reviewer would ask:** "On which data was the reference point estimated?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) You stand at the circle with the variances (1, 1). Write down the arrow to the crossing with the variances (4, 1), and the list. (b) Now you stand at (2, 2). What's the arrow to (2, 8)? (c) For C with the rows (2, 1) and (1, 2), somebody forgets the factor $\sqrt{2}$. Which length does the list have, and what does this mean for directions in which the sensors shake *together*? (d) How many numbers does the list have for 12 sensors? And if you use four frequency bands, each with its own map? (e) You have 120 crossings. What do you need in (d), and why?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. How does a matrix know what time it is?

*prepares **Milestone 6***

### 6.1 What a covariance forgets

**The question.** There's a loose plate in the road. If a vehicle rolls over it, the bridge makes a short "clack", always about one second after the vehicle has reached the bridge. Can Hanna find out from the covariance matrix whether a vehicle has hit the plate?

Hardly. Take all time points of a crossing, and shuffle them like cards. The covariance matrix stays exactly the same! It only knows *how much* the sensors shake, and together with whom. It has no idea *when*. And a clack is a short event with a certain shape at a certain time. In the whole crossing, its power almost disappears.

In the simulation, MDM with ordinary covariance matrices could hardly tell the two kinds of crossings apart: a ROC-AUC of 0.56, when a coin gets 0.50.

### 6.2 A virtual sensor

The trick is beautiful. Calculate the mean of all known crossings *with* a clack. That's the **prototype**: the typical shape. Now pretend that it's another sensor, which plays this same shape in every crossing. Then calculate the covariance matrix with this virtual sensor:

| | virtual | real |
|---|---|---|
| **virtual** | always the same | **does the recording contain the shape?** |
| **real** | the same again | how much do the sensors shake? |

Look at the field at the top right. It contains the covariance between the expected shape and the real recording. This is calculated time point by time point. So if the recording goes up when the prototype goes up, and down when it goes down, the number is large. If there was no clack, or if it came at another time, it's around zero.

So now the matrix has a place that knows the time. In the simulation, the ROC-AUC rose from 0.56 to 0.86, with the same crossings and the same classifier.

### 6.3 Three details

**Size.** The virtual sensors come in addition to the real ones, so the matrix grows. That's why you first use a few spatial filters (xDAWN, [project 18, Section 5](../18_rare-event-detection-p300-speller/CONCEPTS.md)) to turn many sensors into a few good ones. That's what the name *XdawnCovariances* says.

**Leak.** The prototype is made from crossings whose label you know. So it *learns*. If the test crossings are in it, each of them contains a small copy of itself in its virtual sensor.

**Balance.** MDM compares two middles, and a middle doesn't become stronger because more crossings belong to it. So the trap from project 18, Section 1, where the frequent class wins automatically, doesn't exist here. That's a nice difference to classifiers that learn for accuracy.

**In BCI:** the clack is the P300, the real crossings are the epochs after each flash, and the prototype is the mean response to the target.

**🔒 Milestone 6 — P300 with ellipses.** How large is your matrix, and how many numbers are in it? How many target epochs do you have for the prototype in each training fold? To find the letter, you have to add something up over the repetitions: which score does your classifier deliver, and is it one that may be added (project 18, Section 6)? Then the comparison with the same folds and the same numbers of repetitions as in project 18. At which number of repetitions do you expect the largest difference?

**A reviewer would ask:** "Were the prototypes calculated inside the training folds?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — The prototype plays −1, 0, 2, 0, −1. In crossing A, the sensor measured −1, 1, 2, 0, −2, and in crossing B, 2, 0, −1, 1, −2. (a) Add up the squares for both crossings. What does the ordinary covariance say about the difference between them? (b) Multiply each crossing with the prototype, moment by moment, and add up. (c) Write down the two tables with the rows "virtual" and "real" (as sums, without dividing). (d) With three virtual and three real sensors, how many different numbers does the table have? (e) A colleague calculates the prototype from all crossings, because "one more or less in a mean of 200 doesn't matter". What do you answer?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. What changes from week to week?

*prepares **Milestone 7***

### 7.1 New screws

**The question.** In spring, all sensors are unscrewed, cleaned and mounted again. The bridge is the same, and so are the vehicles. Does the old classifier still work?

Within one week, it was right in practically all cases. (This simulation has strong signals, so that you see the effect clearly.) With the new screws, 71 % were left on average, and depending on the mounting, it was mostly something between 48 % and 100 %.

![Two scatter plots with the log variance of two sensors. On the left, as measured: the two groups of week 2 are shifted upwards, so that the left lane of week 2 lies where the right lane of week 1 was. On the right, re-centred: the groups of both weeks lie on top of each other.](img/weeks.svg)

Look at the left picture. (Dots are week 1, triangles week 2. Blue is the left lane, orange the right one.) In week 2, the left lane lies exactly where the *right* lane was in week 1! No wonder that the old classifier is wrong. But within each week, the order is intact. Blue is still on the right below orange.

### 7.2 Moving the clouds on top of each other

With one sensor, you can see why. A new amplifier multiplies all variances by 9. In logarithms, that's $+2.2$ for *every* crossing. So the whole cloud is shifted, without changing its shape. Then the remedy is simple: shift it back. In every week, subtract the mean of that week. In the language of ratios: divide by the middle of the week.

For ellipses, dividing by the middle means putting on the glasses of this week's middle:

$$C' = M^{-1/2} C M^{-1/2}$$

With these glasses, $M$ becomes the circle. If you do this in each week with *its own* middle, both middles lie in the same place. That's **re-centering**. In the right picture, you can see the result: the clouds lie on top of each other, and the old classifier is right in 98 % of the cases.

And the best thing: you don't need any labels for this. You only need to know which week a crossing belongs to. That's the difference to a new calibration.

### 7.3 What's left over

Does this repair everything? No. If the sensors were only turned up or down, it does. But if they've also been *mixed* in a new way, a **rotation** may be left over. The clouds then have the same centre, but one of them is turned around it. For small changes between two sessions, this rotation is small. Between two people, whose brains lie differently under the electrodes, it can be large. (Exercise 7.3 shows where it comes from.)

### 7.4 Two conditions

Re-centering assumes two things, and you should know both of them.

**The same mixture of classes.** Suppose that in week 2, there's a building site, and most vehicles use the left lane. Then the middle of the week lies nearer to "left", not because of the screws, but because of the traffic. Re-centering doesn't know this, and shifts it away:

| Share of the left lane in week 2 | without re-centering | with re-centering |
|---|---|---|
| 50 % | 71 % | 98 % |
| 70 % | 73 % | 96 % |
| 80 % | 73 % | 89 % |
| 90 % | 74 % | 74 % |

**Enough crossings.** You only know the middle of the new week after some crossings. With 2 of them, the classifier was right in 85 % of the cases, with 5 in 94 %, with 10 in 97 %, and with 50 in 98 %. So a few are enough here. But with more sensors, you need more.

**In BCI:** the new screws are a new day with a new cap. It's the shift from project 09, Section 7. And here's a method against it that you can derive yourself.

**🔒 Milestone 7 — before, after, and honest.** Which trials do you use to calculate $M$ of the new session: all of them, or only those before the current one? What do you call it in your report if the test trials themselves (without labels) are part of it? Then think about a real person at home: when do you know $M$? What do they do until then? And does somebody who writes a text imagine the left hand as often as the right one? For the transfer to new people: how does the improvement differ from the one between sessions, and how does this fit to Section 7.3?

**A reviewer would ask:** "Does your re-centering use trials from the future?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — In week 1, the left lane has the variances (8, 2) and the right one (2, 8), without covariances. In week 2, sensor 2 delivers values that are three times as large. (a) Write down the variances of both lanes in week 2. (b) Calculate the middle of each week (one crossing of each lane). (c) Re-center both weeks. What do you get? (d) Without re-centering: which middle of week 1 is closer to a left crossing of week 2? (e) Now three of four crossings in week 2 are on the left lane. Calculate the new middle, and re-center a left crossing with it. Is it still closer to "left", and what has happened to the distances?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. How do you draw a space with 136 dimensions?

*prepares **Milestone 8***

### 8.1 A map from a table of distances

**The question.** With two sensors, you can draw the crossings. With 16, each of them has 136 numbers. How do you get a picture?

Imagine an old road atlas. In the back, there's a table with the distances between all cities, but the map has been torn out. Could you draw it again? Yes. You'd place the cities on a sheet of paper and move them around until all distances fit as well as possible. Perhaps your map is turned or mirrored, since the table doesn't say where north is. But the distances are right.

This is exactly what **multidimensional scaling** (MDS) does. It needs nothing but the table of distances. So you can give it the distances from Section 2. It doesn't even have to know that there are ellipses behind them.

But sometimes, it's impossible. Take four cities, each of them 2 km from all the others. Three of them form a triangle. Where do you put the fourth? In space, it would be above the middle, as the tip of a pyramid. On paper, there's no such place. The best compromise of MDS is a square with sides of 1.7 and diagonals of 2.4. The error that remains is called **stress**. Always report it, otherwise nobody knows how much of the picture is true.

### 8.2 MDS or t-SNE?

You know t-SNE from [project 11, Section 3](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md). Both make pictures, but they promise different things:

- **MDS** tries to keep *all* distances. So you may say: "the two weeks are far apart."
- **t-SNE** tries to keep the *neighbours*. So you may say: "the crossings of one week are close to each other." But the gaps between the islands and their sizes mean nothing.

### 8.3 The picture shows, the number proves

Before re-centering, you'd expect two islands: week 1 and week 2. Afterwards, one island. Will you also see the two lanes in it? Not necessarily. In 136 dimensions, two groups can be separated very well, although in two dimensions they lie on top of each other. So if you *don't* see something, that's no proof that it isn't there.

That's why a number belongs to each picture. For example: what's the mean distance between crossings of different weeks, divided by the one within a week? If this ratio falls from 3 to 1, everybody knows what has happened.

**🔒 Milestone 8 — two pictures.** Two facts have to be readable for each point at the same time: session and class. How do you show both, also for somebody who can't tell red from green? Which distance goes into the picture "after"? Are the method and the settings the same in both pictures? And which sentence stands below them, with which number?

**A reviewer would ask:** "How much of the distances survives in two dimensions?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Three crossings have the distances 3, 4 and 5. Can they be drawn exactly? What's the shape? (b) Why can't MDS tell you whether the left or the right lane is at the top of the picture? (c) In a t-SNE picture, the island of week 1 is twice as large as the one of week 2. Somebody writes: "In week 1, the traffic varied more." What do you say? (d) The picture "before" was made with t-SNE, and the one "after" with MDS. What's the problem? (e) The mean distance between the weeks is 1.0 times the one within a week. What does this mean?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2 (Part D).

---

## 9. Who wins, and is it proven?

*prepares **Milestone 9***

### 9.1 The same race for all

**The question.** You have three methods and a table full of numbers. When are you allowed to say "method A is better than method B"?

First, everything that isn't the method has to be the same: people, trials, folds, channels, frequency band and time window. If MDM runs on 8–30 Hz and CSP on 8–12 Hz, you haven't compared the methods, but the filters. A benchmark tool helps you here, because it gives the same data to everybody. But only if your own pipelines don't filter again in secret.

And what each method may *choose* has to be decided inside the training folds. If you've tried ten settings for one of them and one setting for the other, the first one has had ten lottery tickets ([project 17, Section 9](../17_gradient-boosting-tabular-competition/CONCEPTS.md)).

### 9.2 What nine people can prove

A dataset with nine people gives you nine numbers per method, no matter how many trials each of them did. The trials of one person share the same brain, the same cap and the same day (project 13, Section 6). So you have nine differences, and the question is whether they could be chance.

With nine pairs, the smallest possible p-value of a Wilcoxon test is $2/2^9 = 0.004$. You only get it if *all nine* differences point in the same direction. Now count your comparisons: three methods make three pairs, and with two situations (within a session, and across sessions), that's six. With Bonferroni, each of them needs $0.05/6 = 0.008$. So you may have at most one exception, and it has to be the smallest difference of all. So with nine people, you can only prove effects that nearly everybody shows.

That's not a reason to give up. It's a reason to write more than a p-value: the mean difference, the nine single values, and for how many people it was true.

### 9.3 One page

What does somebody want to read who has one minute?

1. **The question**, in one sentence.
2. **The rules of the race:** data, band, folds, metric, in two sentences.
3. **One table or picture** in which you can see every person, not only the mean.
4. **What's proven, and what isn't.** Two separate sentences.
5. **What you'd do tomorrow:** which method for which purpose, and why.

And be careful with the words "state of the art". A method that's ahead on one dataset by two points can be behind on the next one. Hundreds of papers have already used the same nine people. So part of every small lead is the luck of the winner.

**In BCI:** the most important column is usually the one *across sessions*. Nobody wants to use a BCI only on the day of its calibration.

**🔒 Milestone 9 — your page.** Which of your comparisons did you plan, and which ones did you only look at afterwards? For which method is the gap between "within a session" and "across sessions" the smallest? Is a method that's one point better, but ten times as slow, the winner for you? And which one sentence of your report would you say at a conference, in front of somebody who has worked with this dataset for ten years?

**A reviewer would ask:** "Are the preprocessing and the folds identical for all pipelines?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — The differences between two methods for nine people are (in points): +4, +1, +6, −2, +3, +0.5, +8, −1.5, +5. (a) Calculate the mean. For how many people is the first method better? (b) The Wilcoxon test gives p = 0.07. Write one honest sentence. (c) A colleague uses all 1,800 trials (200 per person) as independent values and gets p = 0.0001. What's wrong? (d) In another comparison, the p-value is 0.02, but your report contains six comparisons. What do you write? (e) Method A is better within a session (+3) and worse across sessions (−4). Which one do you recommend for a system that's used at home?

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Do it, then Part C. Optional practice for later: 9.2 and 🔥 9.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why is the middle of 50 % and 200 % not 125 %? (§1)
2. What does "swelling" mean, and why is it a problem? (§1)
3. Explain the distance between two ellipses without a formula. (§2)
4. What do the glasses $A^{-1/2}$ do? (§2)
5. Why can a sensor that measures almost nothing ruin the distance? (§2)
6. What's an arrow, and how do you find the middle with its help? (§3)
7. What are the strengths and the weaknesses of MDM? (§4)
8. Why does the list need the factor √2? (§5)
9. When is the flat map allowed, and when isn't it? (§5)
10. Why does a covariance matrix not see a P300, and what does the prototype change? (§6)
11. Which two conditions does re-centering need? (§7)
12. Why can nine people only prove large effects? (§9)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **The hammer blow.** Nine crossings have a variance of 1, and the tenth one has 100.

1. Calculate both means. How many of the ten values lie below each of them?
2. Prove for two positive numbers that the geometric mean is never larger than the ordinary one. When are they equal?
3. So for which kind of trials is the swelling large, and for which ones is it hardly visible?
4. The geometric mean isn't completely immune to hammer blows either. How strong would the tenth crossing have to be so that it becomes 2?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **One ruler for all levels.** Draw 50 random numbers from a normal distribution with the variance 1, and calculate their variance. Repeat this 10,000 times. Do the same for the true variances 10 and 100.

1. How much do the estimates scatter in the three cases?
2. And how much do their *logarithms* scatter?
3. What changes with 200 numbers instead of 50?
4. What does this have to do with the question of which ruler is the right one?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **Three middles.** Take three ellipses: the variances (1, 4), the variances (4, 1), and the table with the rows (2.5, 1.5) and (1.5, 2.5).

1. Calculate the determinant of each of them, and the ordinary mean with its determinant.
2. Calculate "logarithm, mean, back" for the three matrices.
3. Calculate the Riemannian mean with a library, and its determinant.
4. Now the sensors are mixed: the new sensor 2 measures the sum of both old ones, so $W$ has the rows (1, 0) and (1, 1). Calculate all three middles for the new ellipses. For which of them is the new middle equal to $W M W^T$, and for which one isn't it?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **Useless sensors.** Simulate crossings with two useful sensors and $k$ more that only know the wind, with strongly varying variances.

1. Draw the accuracy of MDM over $k$, with 80 known crossings.
2. Repeat it with 300 known crossings. Which part of the loss disappears, and which one stays?
3. Add a logistic regression on the map from Section 5. Where does its loss come from?
4. How could you help MDM without turning it into another method?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Greenland.** You stand at the circle. Crossing A has the variances $(e^r, e^{-r})$. Crossing B is the same ellipse, turned by 45°. Its arrow is the table with the rows $(0, r)$ and $(r, 0)$.

1. What's the arrow to A? How far are A and B from the centre?
2. How far apart are they on the map?
3. The true distance is $\sqrt{2} \cdot \text{arcosh}(\cosh^2 r)$. Calculate the ratio of map and reality for $r = 0.1$, $r = 1$ and $r = 2$.
4. Find two ellipses that are both very far from the centre, and for which the map is still exact.

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Too late.** The prototype is 0, 1, 2, 1, 0, 0. In some crossings, the clack comes one or two moments later.

1. Multiply the prototype with itself, and then with the version that comes one moment later, and two moments later. What happens to the entry that "knows the time"?
2. What does the prototype look like if the clack comes at a different time in each of the training crossings?
3. Name two ideas that would help.
4. Why is this more important for patients than for healthy students?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **Too early, too one-sided.** Simulate two weeks with two sensors, and change all sensors in between with a random matrix $W$.

1. Measure the accuracy with and without re-centering.
2. Calculate the middle of the new week from only its first 2, 5, 10 or 50 crossings. How many do you need?
3. Now 80 % of the crossings in week 2 are on the left lane. How much of the advantage is left?
4. Invent a method that repairs problem 3 without using any labels.

**💻 Exercise 8.2** · *Milestone 8 · optional* — **The torn map.** Scatter 40 random points on a plane, and calculate the table of their distances.

1. Let MDS draw the map from the table. In which way does it differ from the original?
2. Now scatter 40 points in a space with 10 dimensions. Compare the distances on the map with the true ones. How strong is the correlation?
3. Draw the same table with t-SNE, once with a perplexity of 5, and once with 30. Which statements are true in both pictures?
4. There are no groups in these points at all. Does one of the pictures pretend that there are?

**✏️ Exercise 9.2** · *Milestone 9 · optional* — **The smallest p.** Two methods are compared with $n$ people.

1. Why is the smallest two-sided p-value of a Wilcoxon test $2/2^n$?
2. How many people do you need so that it can fall below 0.05 at all? And below $0.05/6$?
3. With nine people, one difference points in the other direction, and it's the smallest one. Show that p = 0.008.
4. What's the more useful number for a reader: the p-value, or the range of the nine differences? Give a reason.

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **A ruler with strange properties.** $\delta(A, B)$ is the root of the sum of all $(\ln \lambda_i)^2$, where $\lambda_i$ are the eigenvalues of $A^{-1} B$.

1. Show that $\delta(A, B) = \delta(B, A)$.
2. Show that $\delta(A^{-1}, B^{-1}) = \delta(A, B)$. Some methods work with the inverse of the covariance. What does this mean for them?
3. Show that $\delta(A, c A) = \sqrt{n} \lvert \ln c \rvert$ for $n$ sensors. Why is this a problem for Hanna, whose vehicles have very different weights?
4. Build a ruler that doesn't notice the overall strength at all, only the shape of the ellipse.
5. Your ruler from question 4 has lost one of the properties of a distance. Which one?
6. Two ellipses lie at a distance of 2. Find the ellipse $G$ exactly halfway between them, and show that it has the distance 1 from both.

<details>
<summary>Hint</summary>

For 1 and 2, compare the eigenvalues of the two products. For 4, divide each ln λ into the mean and the rest. For 6, put on the glasses in which A is the circle.

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **The law of the areas.** At the Riemannian mean $M$, the sum of all arrows is zero.

1. Show that the determinant of $M$ is the geometric mean of the determinants of all $C_i$.
2. Show that "logarithm, mean, back" is exact if all $C_i$ have the same axes.
3. Show for two matrices that the determinant of the ordinary mean is always at least as large as the geometric mean of the two determinants. When are they equal?
4. Now the other side. 200 crossings have *exactly the same* true ellipse, and each was estimated from only a few values. With 8 sensors and 20 values each, the ordinary mean hits the true variance on average (factor 0.99), and the Riemannian one is too small (factor 0.76). Explain why.
5. So for which purpose do you take which of the two means? Think of the noise covariance in an LDA.

<details>
<summary>Hint</summary>

For 1, the trace of the logarithm of a matrix is the logarithm of its determinant. For 3, use the generalized eigenvalues and exercise 1.3. For 4, what's the mean of the logarithm of an estimated variance?

</details>

**🔥 Exercise 4.3** · *Milestone 4 · extra hard* — **Is MDM only a good guess?** Suppose that the signals of class $k$ are normally distributed with the mean 0 and the covariance $C_k$, independent from time point to time point. A crossing with $T$ time points has the estimated covariance $C$.

1. Show that the log-likelihood of class $k$ is $-\frac{T}{2}(\ln \det C_k + \text{tr}(C_k^{-1} C))$ plus a constant.
2. Turn this into a kind of distance from $C_k$ to $C$ that's zero if both are equal. Show that it's the sum of all $\lambda_i - 1 - \ln \lambda_i$, where $\lambda_i$ are the eigenvalues of $C_k^{-1} C$.
3. Show that $2(\lambda - 1 - \ln \lambda)$ is nearly the same as $(\ln \lambda)^2$ if $\lambda$ is close to 1. What does this say about MDM?
4. Compare both for $\lambda = 4$ and for $\lambda = 1/4$. Which of the two rulers finds "too loud" worse than "too quiet"?
5. Under the assumptions above, the likelihood is the best possible classifier. Give two reasons why MDM can still be better with real recordings.

<details>
<summary>Hint</summary>

For 2, subtract the value that you get for C = C_k. For 3, write λ = e^x and use the first terms of the series of e^x.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **What's left over.** The crossings of week 1 are $C_i$ with the middle $M$. With the new screws, the same crossings would be $W C_i W^T$.

1. Show that the middle of week 2 is $W M W^T$. (You may use the affine invariance.)
2. Show that $U = (W M W^T)^{-1/2} W M^{1/2}$ is a rotation or a reflection, so $U U^T$ is the identity.
3. Show that a crossing that was re-centred in week 2 equals $U C' U^T$, where $C'$ is the same crossing, re-centred in week 1.
4. For which changes $W$ is $U$ the identity? Name a simple case.
5. By mistake, the cables of sensor 1 and sensor 2 are swapped. Both lanes are equally frequent and mirror images of each other. What does re-centering do, and how good is the old classifier now?
6. How could you find $U$ with a few labelled crossings of the new week?

<details>
<summary>Hint</summary>

For 1, M has the smallest sum of squared distances, and W doesn't change any distance. For 5, look at what the middle of the week is in this case.

</details>

**🔥 Exercise 9.3** · *Milestones 1–9 · extra hard* — **Check the report.** Exactly one of these statements from an invented paper is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We averaged the covariance matrices of each class element by element. The mean has a larger determinant than every single trial, so the averaging has amplified the signal."
>
> **B.** "After the average reference, we used the covariance matrices of all 16 channels. For three of four pairs, the computer returned no number as the Riemannian distance. We left these pairs out and used the others."
>
> **C.** "The reference point of the tangent space was the mean of all trials of both sessions. Since no labels were used, we didn't mention this."
>
> **D.** "In the second session, each trial was re-centred with the mean of the trials *before* it, without labels. The first 10 trials were left out. The accuracy rose from 66 % to 73 %, for 8 of 9 people. With 80 % of one class, the advantage disappeared."
>
> **E.** "After the re-centering, all sessions have the identity as their mean. So the data of all people are now the same, and no calibration is needed any more."
>
> **F.** "In the t-SNE picture, the distance between the sessions is three times as large as the one between the classes. So the sessions have three times as much influence."
>
> **G.** "MDM (8–30 Hz) reached 78 %, CSP + LDA (8–12 Hz) 74 %. So Riemannian geometry is superior to CSP."
>
> **H.** "With 9 · 200 = 1,800 trials, the lead of 1.5 points is highly significant (p < 0.001)."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For B: why is there no number for most pairs, and why are the other ones no better?
4. For E: give an example of two people whose data have the same mean after the re-centering and still need different classifiers.

<details>
<summary>Hint</summary>

For B, one variance should be exactly zero. What does a computer write instead, and can it also be negative?

</details>
