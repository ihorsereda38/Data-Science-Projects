# B04 — Concepts: Two drummers behind a wall (CSP and motor imagery)

Companion to [the brief](B04_motor-imagery-bci-csp.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

This module puts together many things you already know. From [B02, Sections 1 and 8](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md), you need how the scalp mixes everything and how the mu rhythm gets weaker. From [project 11, Section 1](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md): the variance of a mixture. From [project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md): LDA and honest testing. And from [project 12, Section 9](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md): shrinkage.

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
| 1 Derivation | Which mixture hears the difference best? | ratio of two variances | 1 |
| 2 Own CSP | How does a recording become a filter? | covariance per trial, `eigh` | 2 |
| 3 Maps | What does a weight mean? | filter against pattern | 3 |
| 4 Decoder | How does a filter become a decision? | log-variance, LDA, new day | 4 |
| 5 Leakage | What if the filter has seen the answers? | supervised steps | 5 |
| 6 Few trials | How much does one bad trial destroy? | winner's ratio, shrinkage | 6 |
| 7 Filter bank | Which rhythm, and who may choose it? | sub-bands, mutual information | 7 |
| 8 Bits | How many bits per minute? | information, window length | 8 |
| 9 Benchmark | Is it better than the others? | paired comparison, AUC | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ Two electrodes have the covariance matrix with the rows (5, 2) and (2, 2). What's the variance of "first minus second"?
2. ✏️ During the imagination of the *left* hand, on which side of the head does the mu rhythm get weaker?
3. ✏️ Why may a step that looks at the labels never see the test trials?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| CSP with all its tricks | Blankertz et al. (2008), *IEEE Signal Processing Magazine* | the whole paper, it's readable |
| Filter and pattern | Haufe et al. (2014), *NeuroImage* | Sections 1 and 2 |
| Generalized eigenvalues | Strang, *Linear Algebra and Its Applications* | the section on the Rayleigh quotient |
| Bits per minute | Wolpaw et al. (2002), *Clinical Neurophysiology* | the box on information transfer |

---

# Part B — Concepts

**The example.** Anna and Ben live next door to each other, and both play the drums. You stand in the corridor with two microphones: one in front of Anna's door, one in front of Ben's. Each microphone hears its own neighbour fully and the other one at half strength, because the walls are thin. There are two kinds of evenings. On an **A evening**, Ben plays softly, because his baby sleeps. On a **B evening**, Anna plays softly. You only have the two recordings, and you have to say which kind of evening it is.

It's the same with the brain. The two drummers are the mu rhythms of the left and the right motor cortex. "Plays softly" is the ERD. The thin walls are the skull. And the evening is the imagined hand.

---

## 1. Which mixture hears the difference best?

*prepares **Milestone 1***

### 1.1 One microphone isn't enough

**The question.** Anna's power is 4 on A evenings and 1 on B evenings. For Ben, it's 1 and 4. So the difference is a factor of four. But what do you hear in the corridor?

The first microphone records Anna fully and Ben at half strength. Half the strength means a quarter of the power. So on an A evening, it hears $4 + 0.25 \cdot 1 = 4.25$, and on a B evening $1 + 0.25 \cdot 4 = 2$. That's a ratio of 2.1 instead of 4. Ben covers up Anna's change, because he changes in the opposite direction!

Now use both microphones. Take the first one *minus half of the second one*. Ben arrives at the first one with a half and at the second one fully. So $0.5 - 0.5 \cdot 1 = 0$: Ben has disappeared. Only Anna is left, and the ratio is the full 4.

Such a mixture is called a **spatial filter**. It's a row of weights, one per microphone, here $w = (1, -0.5)$. In the lab, it's one weight per electrode.

### 1.2 The power of any mixture

You don't have to record anything again to know how loud a mixture is. In project 11, you saw it: the variance of a mixture is $w^\top C w$, with the covariance matrix $C$ of the microphones. Here you have two of them, one for each kind of evening:

$$C_A = \begin{pmatrix} 4.25 & 2.5 \cr 2.5 & 2 \end{pmatrix}$$

$$C_B = \begin{pmatrix} 2 & 2.5 \cr 2.5 & 4.25 \end{pmatrix}$$

On the diagonal are the powers of the two microphones, and next to it how much they have in common. So each filter gets a grade:

$$\text{ratio} = \frac{w^\top C_A w}{w^\top C_B w}$$

![Left: the points of both evenings in the plane of the two microphones, as two slanted ellipses. Right: the ratio of the powers for every direction of the filter. The highest point is 4 at the filter (1, −0.5), the lowest 1/4 at (−0.5, 1). Microphone 1 alone has 2.1.](img/drummers.svg)

Look at the left picture. Both clouds are centred at zero, and they lie on top of each other. No line can separate them! LDA on the raw samples would be helpless. What's different is the *shape*. That's the special thing about rhythms: **the class isn't in the mean, it's in the variance.**

### 1.3 The tools for the derivation

"Try all directions" works with two microphones. With 22 electrodes, you need an equation. Two facts help you:

**The length of $w$ doesn't matter.** If you double all weights, both powers become four times as large, and the ratio stays the same. So you may choose the length so that it's convenient, for example so that the power below the line is exactly 1. Then you only have to maximize the upper part, *under one condition*.

**Maximizing under a condition.** Imagine a hiking trail on a mountain. Where's the highest point of the trail? At this point, the trail is level. So the steepest direction of the mountain is exactly at a right angle to the trail. Expressed as a formula: the gradient of the height and the gradient of the condition point in the same direction. One is a multiple $\lambda$ of the other. (That's the **Lagrange multiplier**.) And you know the gradient of such an expression already: for $w^\top C w$, it's $2 C w$.

In project 11, the condition was that $w$ has the length 1. Here, it's a different one.

### 1.4 Why does PCA fail here?

Ask PCA for the strongest direction of all recordings. It answers (1, 1), the sum of both microphones, because Anna and Ben are loudest there together. But in this direction, the ratio is exactly 1: both evenings sound the same. PCA has never heard of evenings. CSP (**common spatial patterns**) knows the labels and looks for *difference* instead of strength. That's its power, and in Section 5 you'll see that it's also its danger.

**In BCI:** on the scalp, the mixture is much worse than in the corridor. Each electrode hears thousands of sources. That's why a good spatial filter is often worth more than a better classifier.

**🔒 Milestone 1 — the derivation.** Write the problem as "maximize this under that condition", set the two gradients in relation, and see what equation you get. Which role does $\lambda$ play? (Multiply your equation by $w^\top$ from the left.) What changes if $C_A + C_B$ is below the line? Then the two questions of the brief. What does the *smallest* ratio mean, and why would it be a waste to throw it away? And why the logarithm of the variance? Look at how widely a measured power scatters ([project 14, Section 3.3](../14_time-series-spectral-analysis-neural-signals/CONCEPTS.md)): what happens to the scatter when the power is four times as large, and what does the logarithm do to it?

**A reviewer would ask:** "Is every eigenvector useful, or only some of them?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Calculate the power on A and B evenings for the filters (0, 1), (1, −1) and (1, −0.5), and the ratios. (b) Show that (2, −1) gets the same grade as (1, −0.5). (c) If $C_A + C_B$ is below the line, a ratio of 4 becomes $4/(4 + 1) = 0.8$. Translate 1 and 1/4. What does a value of 0.5 tell you about a filter? (d) Add up $C_A$ and $C_B$, and show that (1, 1) is an eigenvector of the sum. Why is this direction useless for your question? (e) A friend subtracts the means of both classes first and tries LDA directly on the samples. What do they find?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 🔥 1.2 (Part D).

---

## 2. How does a recording become a filter?

*prepares **Milestone 2***

### 2.1 First the band, then the covariance

**The question.** You have 144 trials with 22 electrodes, and each trial lasts for some seconds. How do you get two little matrices out of this?

The covariance doesn't know what a rhythm is. It counts everything: slow drifts of 50 µV, eye blinks, the hum. The mu rhythm has perhaps 5 µV. Ten times less amplitude means a hundred times less power! So without a band-pass, CSP would search for the difference in the drifts. **So filter first** (B01), and then there's only one rhythm left whose power you compare.

Then the steps are short:

1. Cut out the time in which the person imagines. The first half second after the cue isn't interesting yet.
2. For each trial, multiply the table $X$ (electrodes × samples) by itself: $X X^\top$. That's the covariance, apart from a factor. (After the band-pass, the mean is zero.)
3. Take the mean of all trials of a class.

### 2.2 Why divide by the trace?

On some days, the person is more awake, or an electrode sits better. Then *everything* is louder in this trial. A trial with twice the amplitude has four times the covariance, and it gets four votes in the mean. That's unfair. So divide each matrix by its **trace**, the sum of the diagonal, which is the total power of the trial:

$$C = \frac{X X^\top}{\text{trace}(X X^\top)}$$

Now each trial has the same weight, and only the *distribution* over the electrodes counts. You lose the information about how strong the trial was in total. But that rarely depends on the hand.

### 2.3 From the matrices to the filters

`scipy.linalg.eigh(A, B)` solves the equation from your derivation. Three practical things:

- The eigenvalues come **sorted from small to large**. The two interesting ends are the first and the last columns.
- The columns have a length that's fixed by $B$, not the length 1. That's not important for the ratio.
- The **sign is arbitrary**. If $w$ is a solution, $-w$ is one, too.

### 2.4 When are two results the same?

You'll compare your filters with MNE's. They won't look equal at first, and that's mostly harmless. What may differ: the sign, the length, and the order (MNE sorts by the usefulness of a component by default, not by the eigenvalue). And MNE doesn't make the single trials equally loud. Its option `norm_trace` sounds like it, but it divides the matrix of a whole *class*. So if you want to compare, you have to scale the trials yourself before you hand them over.

So don't compare numbers. Compare what must be the same: is each of your filters a *multiple* of one of MNE's? Is the correlation of the features 1?

**🔒 Milestone 2 — your own CSP.** Before you run it on EEG, test it on something whose answer you know: build the two drummers in the computer. Which filters must come out? Which ratios? Then the real data. Which settings of MNE do you need for a fair comparison? How do you check that two filters are the same, apart from sign and length? And what do the eigenvalues tell you about your person, before you've trained any classifier?

**A reviewer would ask:** "How did you test your code on data with a known answer?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) A tiny trial with four samples: microphone 1 has 1, −1, 2, −2, and microphone 2 has 0, 1, 1, −2. Calculate $X X^\top$ and divide by the trace. (b) The next trial is the same, only twice as loud. What's different before and after the division? (c) A slow drift has 40 µV, the rhythm 4 µV. How many times more power does the drift have, and what would CSP do without a band-pass? (d) You have 22 electrodes and want three filters per end. Which columns of `eigh` do you take? (e) Your log-variance features and MNE's have a correlation of 1, but yours are always 2.3 larger. Is that a bug?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 2.3 (Part D).

---

## 3. What does a weight mean?

*prepares **Milestone 3***

### 3.1 The microphone beside the fridge

**The question.** You draw the weights of your best filter as a map of the head. There's a strong spot at the forehead. So do people imagine movements with their forehead?

Change the example. Ben has moved out. There's a humming fridge in the corridor, three times as loud as Anna. Microphone 1 hears Anna *and* the fridge. Another microphone stands right beside the fridge and hears only the fridge.

What's the best filter for Anna? Microphone 1 **minus** the fridge microphone. The hum disappears, and Anna is left. So the fridge microphone gets the weight −1, exactly as strong as the other one. But it doesn't hear a single beat of Anna!

![Two bar charts. The filter has the weights 1 and −1. The pattern has 1 and 0: Anna is heard at microphone 1 and not at the fridge microphone.](img/fridge.svg)

- The **filter** says: *how do I have to listen?* It contains the weights with which you mix the electrodes. A large weight can mean "here's the signal" or "here's what disturbs, take it away".
- The **pattern** says: *where can it be heard?* It contains how strongly the source arrives at each electrode. That's what you know from B02 as the map of a source.

If you want to know which part of the brain is active, you need the pattern.

### 3.2 From one to the other

How do you get the pattern? You know the mixture: $x = A s$. Each column of $A$ is the pattern of one source. The filters do the opposite, they turn the electrodes back into sources: $s = W^\top x$. So the patterns are in the inverse of this matrix.

For a single filter, there's a second way that doesn't need an inverse. Listen with the filter, and then ask for each electrode: how strongly does it move together with what you hear?

$$a = \frac{C w}{w^\top C w}$$

That's nothing else than a regression: the slope of each electrode against the output of the filter. Try it with the fridge. Anna has the power 1, and the fridge 9. Then the covariance has the rows (10, 9) and (9, 9), and $Cw$ for $w = (1, -1)$ is (1, 0). The fridge microphone gets exactly zero.

**In BCI:** this mistake has been printed in many papers. A map of weights looks like a map of the brain, so people read it like one. Haufe and colleagues cleared it up in 2014.

**🔒 Milestone 3 — two rows of maps.** Draw filters and patterns below each other, with the same scaling within each row. First say what you expect from B02: which side for which hand, and above which electrodes? Then look. For which components does the pattern look like a single source in the motor cortex? Which ones look like an eye or a muscle? Explain to somebody who has only seen the filters why a strong weight isn't a strong source. And which of your components would you not trust, although its eigenvalue is good?

**A reviewer would ask:** "Is this a filter or a pattern, and does the figure say so?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) The fridge microphone is now further away and hears the hum at only half the strength. Which filter removes the fridge from microphone 1? What has happened to the weight of the microphone that hears nothing of Anna? (b) Calculate the pattern for the new case. (The covariance now has the rows (10, 4.5) and (4.5, 2.25).) (c) A newspaper shows a map of the weights and writes: "For this movement, the area at electrode X is important." Write a correct sentence. (d) For the two drummers, the filters are (1, −0.5) and (−0.5, 1). Which are the patterns?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 🔥 3.2 (Part D).

---

## 4. How does a filter become a decision?

*prepares **Milestone 4***

### 4.1 One trial on its way

**The question.** You have good filters. A new evening begins. How do you get from the sound to the word "A"?

1. Mix the microphones with the filters. Two filters give two tracks: one hears only Anna, the other one only Ben. (Scale them so that each drummer is heard at full strength.)
2. Calculate the variance of each track over the window. Say 2.5 and 1.2.
3. Take the logarithms: 0.92 and 0.18. These are your **features**.
4. LDA compares them. On a typical A evening, the features are $\ln 4 = 1.39$ and $0$. On a B evening, it's the other way around. So the difference of the classes is (1.39, −1.39), and LDA (project 09, Section 4.1) gives the weights (1, −1): "Anna minus Ben, and if it's positive, it's an A evening." Here, it's about +0.7. So it's A.

How sure is this? It depends on how widely the log-variance scatters. With $B$ Hz of bandwidth and $T$ seconds, a variance consists of about $2BT$ independent squares, and the logarithm scatters by about $1/\sqrt{BT}$. For 4 Hz and 2 seconds, that's 0.35. This gives you something rare: you can *predict* the accuracy from the strength of the ERD and the length of the window. (You'll do that in Exercise 8.3.)

### 4.2 The next day

On the next day, somebody has moved the microphones a little. Microphone 1 now hears Ben with 0.7 instead of 0.5. Your filter still subtracts only half of microphone 2. So a part of Ben is left: $0.7 - 0.5 = 0.2$. The ratio falls from 4 to 3.2. And if the walls become really thin (0.9 on both sides), 1.5 is left.

The drummers haven't changed. Only the *mixture* has. That's what happens when the cap sits half a centimetre further to the left: the filter was made for a world that no longer exists. Besides, the features move (project 09, Section 7.1). So a loss from session to session can have two causes: the filter doesn't fit any more, or the limit of the LDA doesn't.

### 4.3 The rival

Your band-power baseline from project 09 uses the electrodes as they are: log power at C3 and C4. Is CSP better? It should be, because it can subtract the neighbour. But it also has to estimate far more numbers. So whether it wins depends on the person and on the number of trials. Both decoders see the same people, so compare them in pairs: one difference per person.

**In BCI:** if somebody says "CSP + LDA", they mean exactly the chain from 4.1. It's over 25 years old, trains in milliseconds, and it's still the baseline that every new method has to beat.

**🔒 Milestone 4 — the whole chain under exam conditions.** Which steps belong into the pipeline, and in which order? Which groups do you use within a session, and why? What's the coin's best result for each person's number of trials? Then one table with a row per person: baseline and CSP, within and across sessions. Where's the largest loss? Can you find out whether the filter or the limit is to blame? (What happens if you only adjust the limit?) And for whom does CSP lose against the simple baseline?

**A reviewer would ask:** "How many of the nine people are above the limit of chance?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) A trial gives the variances 1.6 (Anna's filter) and 2.9 (Ben's filter). Which evening is it? (b) The amplifier is set twice as sensitive on the next day. What happens to the variances, to the features and to the decision? (c) Now only Anna's microphone is 1.5 times more sensitive. Does the filter (1, −0.5) still remove Ben? (d) A person has 72 test trials. Up to which accuracy could a coin get by luck (95 %)? (Project 09, Section 3.1.) (e) CSP has to estimate two covariance matrices with 22 electrodes. How many numbers is that? And how many does the baseline with two electrodes need?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Filter or limit? (a) On day 2, all features are 0.5 higher, but the two classes are as far apart as before. (b) On day 2, the two classes lie on top of each other, although the person imagines as well as before. (c) Retraining only the LDA with a few trials of the new day repairs everything.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3 (Part D).

---

## 5. What if the filter has seen the answers?

*prepares **Milestone 5***

### 5.1 An experiment in an empty house

**The question.** "I calculate the filters once with all trials, to save time. The LDA is cross-validated properly." Is this so bad?

Try it where nothing can be found. I let 20 microphones record pure noise: 40 "evenings", labelled A and B by a coin. There is no difference. Whoever is honest must end up at 50 %.

With CSP inside the cross-validation: 50 %. With CSP calculated once on everything: **94 %**.

You read that correctly. A finished BCI for an empty house. And the code contains a cross-validation, and a reviewer who only reads "5-fold cross-validated" doesn't notice anything.

### 5.2 Where does it get in?

With 20 microphones, there are endlessly many mixtures. By pure chance, some of them are a little louder on A evenings than on B evenings, *in exactly these 40 recordings*. CSP searches all mixtures and finds the best ones. That's its job. Now the features separate the 40 evenings, *including those* that you'll later use as test evenings. The LDA only has to read off what's already in there.

The more microphones, the worse: with 5 microphones it was 66 %, with 10 it was 82 %, and with 30 it was 97 %.

**In BCI:** the same goes for everything that looks at the labels: choosing electrodes, choosing bands, choosing the time window, and also you yourself, if you look at the results and then change the settings.

**🔒 Milestone 5 — measure your own leak.** Run both versions with the same folds, so that only one thing is different. For whom is the difference largest: for good or for bad performers, and why? Add a control: shuffle the labels and run both versions again. What must come out, and what does? Then the question of the brief. Compare the scaler with CSP: what does each of them look at, and how many numbers does each of them learn? Which of the two *can* create a difference between the classes that isn't there?

**A reviewer would ask:** "Which steps saw the test trials, and did any of them see the labels?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) For each step, say whether it may see all trials: a band-pass filter, the average reference within one sample, the mean and spread for z-scoring, choosing the three best electrodes by their ERD, CSP, throwing away trials with more than 100 µV. (b) Somebody says: "With only 5 electrodes, the leak is harmless." What do the numbers from Section 5.2 say? (c) You publish 78 % with a leak, and the true value is 65 %. Who is harmed by this? Name two groups. (d) Describe a test that would have shown the leak in one minute.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. How much does one bad trial destroy?

*prepares **Milestone 6***

### 6.1 The winner's ratio

**The question.** With 10 trials per class, the best filter has a ratio of 1.5. A good sign?

Ask the empty house again, now with 22 microphones. The true ratio is exactly 1 for every mixture. But CSP chooses the *best* mixture, and the best one is always a bit lucky:

| Trials per class | Best ratio in pure noise |
|---|---|
| 5 | 1.62 |
| 10 | 1.41 |
| 20 | 1.27 |
| 40 | 1.18 |
| 80 | 1.13 |

So a ratio of 1.5 with 10 trials is hardly more than what you find in an empty house. That's the winner from [project 09, Section 6](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md) again, only this time it's a filter. And it has a consequence: with few trials, CSP prefers the directions in which the *noise* looks different by chance, and misses the drummers.

### 6.2 Shrinkage

In project 12, you saw the cure: pull the covariance a little toward a simple one.

$$(1 - \gamma) C + \gamma \nu I$$

$\nu$ is the mean power of the electrodes, and $I$ is the unit matrix: "every direction is equally loud". For CSP, this means: a direction that's very quiet and only looks good because of that gets a bit of noise added below the line. Its ratio falls. Strong directions hardly change.

A simulation with 22 electrodes, weak drummers and white noise:

| Trials per class | CSP | with shrinkage (0.3) |
|---|---|---|
| 8 | 77 % | 85 % |
| 15 | 88 % | 91 % |
| 30 | 92 % | 93 % |
| 60 | 94 % | 94 % |

With few trials, it helps a lot, and with many, it doesn't matter. (White noise is the friendliest case for shrinkage, because the noise really is the same in all directions. With EEG, expect less.)

### 6.3 One door that slams

Variance is made of *squares*. An artifact with 10 times the amplitude has 100 times the power. So a single bad trial can outweigh all the others together. Nothing else in this module does so much harm in so little time.

What helps?

- **Look.** Throw away trials with absurd values, by a rule that you've set before and that doesn't know the labels.
- **Divide by the trace** (Section 2.2), so that no trial has more than one vote.
- **Take the median** of the trials instead of the mean, or another robust mean. (The one in B06 is less sensitive, too.)

**In BCI:** in real life, people blink, cough and laugh during the calibration. A method that gives up after one cough isn't a method for real life.

**🔒 Milestone 6 — two curves and a slammed door.** Before you draw: at which number of trials do you expect the two curves to meet? How do you draw the training trials, and how often do you repeat it, so that the curve isn't an accident? Choose the strength of the shrinkage without the test trials. Then the artifact: how large do you make it, and in how many electrodes? How do you measure that a filter has "turned"? (An angle needs a definition. What about the correlation between the patterns before and after?) And which of the three remedies repairs how much?

**A reviewer would ask:** "Is this improvement larger than the scatter between repetitions?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A third microphone stands in the basement. It hears neither Anna nor Ben, only its own noise with the power 1, on all evenings. There are 20 evenings per class. On *one* A evening, a door slams in the basement and adds the power 100. (a) What's the mean power of this microphone on A and on B evenings? What's its ratio? (b) Which filter does CSP choose first, Anna's (4) or this one? (c) Now divide each trial by its trace. Normal evenings have the trace $4.25 + 2 + 1 = 7.25$. What's the mean share of the basement on A evenings, and the ratio? (d) And if you take the median instead of the mean? (e) With 22 electrodes and 10 trials per class, you find a best ratio of 1.5. What do you say?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — Take $C_A$ from Section 1.2 and shrink it with $\gamma = 0.2$. (a) How large is $\nu$? (b) Calculate the new matrix. (c) What happens to the covariance between the two microphones, and what would it be with $\gamma = 1$?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3, 6.4 and 🔥 6.5 (Part D).

---

## 7. Which rhythm, and who may choose it?

*prepares **Milestone 7***

### 7.1 Everybody has their own pitch

**The question.** You use the band from 8 to 30 Hz for everybody. But one person's mu rhythm is at 9 Hz and another one's at 12. Somebody else only reacts in the beta band. Isn't that a waste?

If you filter broadly, all rhythms that *don't* react are added as noise. Anna's drum has a certain pitch. If you only listen at this pitch, the washing machine doesn't disturb you any more. But you don't know the pitch in advance.

So ask all of them. Cut the spectrum into narrow bands, for example 4–8, 8–12, …, 36–40 Hz. Calculate a CSP of its own in every band. That's a **filter bank**. With nine bands and four filters each, you now have 36 features per trial. Most of them are useless, and you've seen in project 12 what useless columns do. So you have to choose.

### 7.2 How much does a feature know?

A common measure is **mutual information**. It asks: *how many bits do I learn about the class if I get to know this feature?*

An example. 20 A evenings and 20 B evenings. Without any information, you have one full bit of uncertainty: a coin. Now somebody tells you whether a feature is "high" or "low". It's high on 16 A evenings and 6 B evenings. If you hear "high", the chance for A is $16/22 = 73$ %. The uncertainty of a coin with the probability $p$ is

$$H(p) = -p \log_2 p - (1 - p) \log_2 (1 - p)$$

For 73 %, that's 0.85 bits. For "low" (4 against 14), it's 0.76. On average, 0.81 bits of uncertainty are left. So you've learned 0.19 bits. A feature that knows nothing gives 0, and a perfect one gives 1.

(The features are continuous, of course. Then the computer cuts them into pieces or estimates densities. The idea stays the same.)

### 7.3 Who may choose?

Choosing is learning. 36 features, and you take the four that separate the classes best: that's the same temptation as in Section 5. I tried it with 36 columns of pure noise and 40 trials. Choosing outside of the cross-validation gave 68 %, inside 50 %.

So everything belongs inside: the CSP of each band, the choice of the features, and the number of features. And if you also try out several widths of bands, you need a second loop around it: the **nested** cross-validation from project 09, Section 6.

**🔒 Milestone 7 — the filter bank.** Draw a sketch of both loops before you program: what is fitted where, and which trials does it see? How many candidates are there in total? Which bands are chosen for whom, and are they the same in all folds? If a different band wins in every fold, what does that say? Then the comparison: how many people profit, and how large is the gain compared with the time that it takes?

**A reviewer would ask:** "Was the number of selected features chosen inside the loop as well?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Recalculate the example from Section 7.2: how much do you learn if the feature is high on 18 of 20 A evenings and on 2 of 20 B evenings? (b) And if it's high on 10 of 20 in both? (c) Put the steps in the right order, and mark what's inside the cross-validation: LDA, band-pass filters, choosing features, CSP per band, log-variance. (d) The bands 8–12 and 10–14 Hz overlap, and both features are among the best. Why might the second one still bring almost nothing? (e) In five folds, the chosen bands are 8–12, 8–12, 12–16, 8–12 and 8–12 Hz. In another person: 4–8, 32–36, 20–24, 12–16 and 36–40. What do you conclude about the two people?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. How many bits per minute?

*prepares **Milestone 8***

### 8.1 What is a decision worth?

**The question.** System X decides between two hands with 90 % and needs 8 seconds. System Y only has 80 %, but it needs 5 seconds. Which one would you rather use to write?

You need a common currency: **bits**. One bit is the answer to one yes-or-no question. If you have to choose between $N$ equally likely targets, the user's wish contains $\log_2 N$ bits: 1 bit for two hands, 2 bits for four letters.

But the decoder makes errors. After its answer, some uncertainty remains. If it's right with the probability $P$, and if all $N - 1$ wrong answers are equally likely, then the remaining uncertainty is

$$H = -P \log_2 P - (1 - P) \log_2 \frac{1 - P}{N - 1}$$

The first part is the uncertainty of "right or wrong?". In the second part, you still have to find out which of the others it is. What you've gained is the difference:

$$\text{bits} = \log_2 N - H$$

For two hands and 80 %: $H = 0.72$, so only **0.28 bits**. With 90 %, it's 0.53. That's a lot less than most people expect. An error destroys more than it seems, because you don't know *which* answers are wrong.

![Bits per decision against accuracy, for 2, 4 and 12 choices. All curves start at zero at the level of chance and rise more and more steeply. At 80 percent, two choices give 0.28 bits and four give 0.96.](img/bits.svg)

Now divide by the time: **information transfer rate** (ITR), in bits per minute. System X: $0.53 \cdot 60/8 = 4.0$. System Y: $0.28 \cdot 60/5 = 3.3$. So X is a bit better.

### 8.2 The whole time counts

What's "the time per decision"? Not only the window that the decoder looks at! Before it, there's the cue, and after it a break. If you leave them out, something absurd happens. The shorter the window, the more bits per minute, without any end: with 0.05 seconds and 55 %, you'd have the "best" system in the world. With a pause of two seconds, the optimum suddenly lies at several seconds.

So write down what you've counted. Somebody who wants to compare two papers has to know this.

### 8.3 What the formula doesn't know

It assumes that all targets are equally frequent and all errors equally likely. Real decoders often confuse neighbours. And it ignores whether a human can work with it. At 65 %, two hands give 0.07 bits per decision. In theory, you could write with this. In practice, the user corrects more than they write, and gives up.

**In BCI:** as a rough orientation, motor imagery reaches some 5 to 25 bits per minute for good users, and SSVEP spellers (B05) can be far above 100.

**🔒 Milestone 8 — the window.** First predict the shape of both curves, accuracy and ITR against the window. Why can the best window for accuracy never be the best one for ITR? Which time per decision do you use, and which parts does it have? Is the best window the same for everybody? And if you choose the window for each person by its ITR, on which data do you choose, and on which do you report?

**A reviewer would ask:** "Does your time per decision contain the cue and the break?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) Calculate the bits per decision for two classes at 80 % and at 90 %. Why isn't 90 % "a bit better", but almost twice as good? (b) Four classes with 75 %, 4 seconds each. How many bits per minute? (c) A paper reports "6 s window, 90 %, 5.3 bits/min". There's a pause of 2 seconds between the trials. What's the honest value? (d) What's the ITR at exactly 50 % with two classes? And at 20 %? Why is 20 % worth something? (e) A person reaches 95 % after 8 seconds and 85 % after 2 seconds, with a pause of 2 seconds. Which window is better by ITR, and which one would you give to somebody who controls a wheelchair?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. Is it better than the others?

*prepares **Milestone 9***

### 9.1 Why a benchmark?

**The question.** Your pipeline reaches 76 %. Somebody else's paper says 81 %. Who's better?

You can't say. Other people, other trials removed, another split, another window. Only if everybody uses the same data, the same folds and the same measure is a difference worth something. **MOABB** does this. You hand over a pipeline, and it loads the data, cuts the trials and tests. Two kinds of exam:

- **Within-session:** cross-validation inside of each session.
- **Cross-session:** train on all but one session, and test on the remaining one. That's the harder and more realistic exam.

With two classes, MOABB reports the **ROC-AUC** by default, not the accuracy. That's the probability that a random A trial gets a higher score than a random B trial ([project 06](../06_logistic-regression-customer-churn/CONCEPTS.md)). It doesn't depend on the limit. So it's usually higher than the accuracy: an AUC of 0.85 typically belongs to an accuracy of 77 %. Never compare the two with each other!

### 9.2 Comparing in pairs

Nine people, two pipelines. Each person brings one difference. Is the mean difference larger than what the scatter between people explains? You know the tools from [project 13, Sections 6 and 7](../13_hypothesis-testing-ab-and-neural-data/CONCEPTS.md): the one-sample test on the differences, or flipping the signs. With nine people, flipping gives $2^9 = 512$ possibilities.

And always look at the single people, too. "Three points better on average" can mean "a bit better for everybody", or "20 points better for one person and a bit worse for the rest". These are two completely different recommendations.

### 9.3 One honest page

A benchmark report answers four questions. What exactly was compared? Where's the difference, with its uncertainty? For whom does it hold? And what wasn't tested? The last one is the most valuable, since nobody else can write it.

**In BCI:** reviewers have seen hundreds of "novel" methods that beat CSP by two points on a single dataset. What convinces them is the same advantage on several datasets, with a paired test and an honest list of people for whom it doesn't work.

**🔒 Milestone 9 — the report.** Which of your pipelines do you send into the race, and when did you decide this? Do MOABB's results fit your own ones? If not, which of the differences between the two exams explains it? Show one line per person between two pipelines. Write the conclusion first in a version with numbers, and then in one that your grandmother understands. Is the second one still true?

**A reviewer would ask:** "Is this an AUC or an accuracy, and is the test about people or about folds?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — Two pipelines on nine people. The differences in points: +4, +6, −2, +9, +3, +1, +7, −1, +9. (a) Calculate the mean and $d$ (the mean divided by the spread of 4.1). (b) Flipping all signs gives 512 possibilities, and in 16 of them, the sum is at least as far away from zero. What's $p$? (c) Write the result in one honest sentence. (d) A paper reports an AUC of 0.85, and you have an accuracy of 76 %. Is the paper better? (e) The advantage is +4 points within a session and 0 points across sessions. What do you recommend for a system that people use on many days?

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Do it, then Part C. Optional practice for later: 🔥 9.2 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why can't LDA separate the raw samples of two rhythms? (§1)
2. What does CSP look for, and what does PCA look for? (§1)
3. Why do you filter the band before you calculate the covariance? (§2)
4. Why can your filters differ from MNE's without an error? (§2)
5. What's the difference between a filter and a pattern? (§3)
6. Which two things can go wrong on the next day? (§4)
7. How can a decoder reach 94 % in an empty house? (§5)
8. Why is a ratio of 1.5 with 10 trials nothing special? (§6)
9. Why does a single bad trial do so much harm? (§6)
10. What's a bit, and how many of them does 80 % give you? (§8)
11. Why must the break be part of the time per decision? (§8)
12. Why may you not compare an AUC with an accuracy? (§9)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Anna and Ben in the computer.** Build the example: two independent noise signals with the powers from Section 1.1, mixed by the walls, 20 evenings per class with 200 samples each.

1. Apply your own CSP. Which filters and ratios do you expect, and which ones do you get?
2. Make the evenings shorter: 50 samples, then 20. How much do the filters move?
3. Add a third microphone that only records noise with the power 1. Does it get a weight?
4. Instead of the noise, put a third drummer in front of microphone 3. You hear him everywhere at half strength, and he plays equally loud on all evenings. Which ratio does his filter have, and at which place in the list is he?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **The forgotten band-pass.** Use the same simulation. On each evening, add the same slow wave (one period in two seconds) to both microphones. It's 30 times as strong as the quiet drummer, and its height is random.

1. What does CSP find now? How large are the ratios, and how good is an LDA on new evenings?
2. Filter the wave away, and compare.
3. Now the height isn't random any more. It's the same on all evenings, only 20 % larger on A evenings (say, you always recorded them first, and the amplifier was still warming up). What do you get?
4. Why is this result more dangerous than the first one? Which mistake from project 09, Section 2 is it?

**💻 Exercise 4.3** · *Milestone 4 · optional* — **The second day.** Train the filters and the LDA on 40 evenings per class with the walls 0.5 and 0.5. Use very short evenings (8 samples), because otherwise every decoder is perfect. On the second day, microphone 1 hears Ben with 0.7.

1. Calculate the new ratio of Anna's filter by hand. Repeat it for walls of 0.9 on both sides.
2. Simulate: how much accuracy do you lose if you keep everything?
3. Now keep the filters and only train a new LDA on the second day. Why does this help so much, although the filters are wrong?
4. How many evenings of the second day do you need until a completely new CSP is as good as the old one? Why would it be many more with 22 electrodes?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **The empty house.** Simulate white noise: 40 evenings with 100 samples, labels by a coin.

1. Run CSP once on everything and cross-validate only the LDA, with 5, 10, 20 and 30 microphones. Predict first.
2. Run it again with CSP inside.
3. Keep 20 microphones, and use 40, 80, 160 and 320 evenings. How fast does the leak disappear?
4. Go back to 40 evenings, but make each one four times as long. Does this help? Explain the result.

**💻 Exercise 6.3** · *Milestone 6 · optional* — **How lucky is the winner?** White noise, 22 microphones, 130 samples per evening.

1. Calculate the best and the worst ratio for 5, 10, 20, 40 and 80 evenings per class. Compare with the table in Section 6.1.
2. Now give Anna a true ratio of 1.3. From how many evenings on is she the winner in most of the simulations?
3. What does this mean for a person with a weak ERD?

**✏️ Exercise 6.4** · *Milestone 6 · optional* — **The quiet corner.** In two directions, the measured powers are: direction 1 has 4.0 on A and 2.0 on B evenings. Direction 2 has 0.06 on A and 0.02 on B evenings.

1. Which direction does CSP prefer without shrinkage?
2. Shrink with $\gamma = 0.1$ and $\nu = 2$ in both classes. Calculate the new ratios.
3. Explain in words why direction 2 is suspicious.
4. In which situation would shrinkage do harm here?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **36 lottery tickets.** Create a table with 40 rows and 36 columns of pure noise, and labels by a coin.

1. Choose the four columns with the largest difference between the classes, using all 40 rows. Then cross-validate an LDA on them. Predict the accuracy.
2. Now choose inside each fold.
3. Repeat it with 360 columns instead of 36. What changes?
4. Somebody chose "only" one time window out of ten by looking at the results. Is that better?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **When the formula lies.** A decoder for four directions reaches 70 %. But its errors aren't evenly distributed: it always confuses "left" with "right", and "up" with "down".

1. What does the formula say in bits per decision?
2. Calculate the true remaining uncertainty. (After each answer, only two possibilities are left, with 70 and 30 %.)
3. Which one is larger, and why?
4. What would you have to report so that others can calculate the true value?

## Extra hard

**🔥 Exercise 1.2** · *Milestone 1 · extra hard* — **CSP doesn't care about the walls.** In general, $n$ independent sources with the powers $a_1, \dots, a_n$ in class A and $b_1, \dots, b_n$ in class B arrive at $n$ electrodes through an unknown mixture $M$ that can be inverted.

1. Write $C_A$ and $C_B$ with $M$ and two diagonal matrices.
2. Take the filter that hears only source $k$: $M^\top w = e_k$, where $e_k$ has a single 1. Show that it satisfies your equation from Milestone 1. Which eigenvalue belongs to it?
3. So what do the eigenvalues of CSP tell you, and what don't they depend on?
4. Two sources have the same ratio $a/b$. Can CSP separate them? What does ICA need instead (project 11, Section 4)?
5. In reality, there are far more sources than electrodes. Which step of your proof breaks down? What does CSP still give you then?

<details>
<summary>Hint</summary>

Put the filter into both sides of the equation, and see what the matrix with the walls does to it.

</details>

**🔥 Exercise 3.2** · *Milestone 3 · extra hard* — **Where does the pattern formula come from?** You have the output of one filter, $s = w^\top x$. You want to know how strongly it's contained in each electrode: $x \approx a s$.

1. Choose $a$ so that the mean squared error $E \Vert x - a s \Vert^2$ is as small as possible. Derive $a = Cw / (w^\top C w)$.
2. Show that the rest, $x - a s$, has nothing to do with $s$ any more (no correlation).
3. When do filter and pattern point in the same direction? Give a condition on $C$.
4. For two drummers, calculate the pattern of $w = (1, -0.5)$ with $C_A$, and once with $C_B$. Both times, the result is the same. Why?
5. The covariance of your 22 electrodes is almost singular after the average reference. Which of the two ways to the pattern (inverse or formula) still works?

<details>
<summary>Hint</summary>

Treat each electrode separately: it's a linear regression with one slope and no constant.

</details>

**🔥 Exercise 6.5** · *Milestone 6 · extra hard* — **A formula for luck.** Two covariance matrices are estimated from $n$ independent samples each, with $p$ electrodes and pure white noise. Project 12, Section 9.1 says: the eigenvalues of one estimated matrix reach up to $(1 + \sqrt{p/n})^2$.

1. Write $C_A \approx I + E_A$ and $C_B \approx I + E_B$ with small errors. Show that the best ratio is about 1 plus the largest eigenvalue of $E_A - E_B$.
2. How large is this eigenvalue for $E_A$ alone? By which factor is the scatter of $E_A - E_B$ larger?
3. So derive: the winner's ratio is about $1 + 2\sqrt{2p/n}$.
4. Check it with the table in Section 6.1 ($p = 22$, 130 independent samples per trial).
5. A real trial has 3 seconds at 250 Hz, so 750 samples. Why is $n$ per trial still not 750? Estimate it for a band of 22 Hz and for a band of 4 Hz. What does this mean for the filter bank in Milestone 7?

<details>
<summary>Hint</summary>

The differences of two independent errors have twice the variance. For 5, think of 2BT from project 14.

</details>

**🔥 Exercise 8.3** · *Milestones 4, 8 · extra hard* — **The best window, calculated.** One filter per class end. Each log-variance scatters with $1/\sqrt{BT}$, where $B$ is the bandwidth and $T$ the window. The ratio of the class powers is $r$.

1. How far apart are the two classes in one feature, in units of its scatter? And with two independent features (both ends)?
2. With LDA, the accuracy is $\Phi(d/2)$. Calculate it for $r = 1.5$, $B = 4$ Hz, and $T$ = 1, 2, 4 and 8 seconds.
3. Turn this into bits per minute, with a pause of 2 seconds. Where's the best window?
4. Repeat it without a pause. Show with $H$ near 50 % that the optimum runs to $T = 0$. Which property of the formula is responsible?
5. Your person gets a better ERD: $r = 2$ instead of 1.5. What happens to the best window and to the bits per minute?
6. Which assumption of this calculation is most wrong for real EEG?

<details>
<summary>Hint</summary>

Near 50 %, the bits grow with the square of (P − 0.5). And P − 0.5 grows with the root of T.

</details>

**🔥 Exercise 9.2** · *Milestones 1–9 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The strongest CSP weight was at Fp1. So the frontal cortex takes part in motor imagery."
>
> **B.** "CSP was calculated on all trials, because it's only a preprocessing step. The LDA was cross-validated."
>
> **C.** "We kept all 22 CSP components, so that no information gets lost."
>
> **D.** "With a window of 0.5 s, the ITR was highest: 21 bits/min. (Time per decision: 0.5 s.)"
>
> **E.** "Across sessions, the accuracy fell from 78 to 66 %. When we adjusted only the limit of the LDA with the mean of the new features, without labels, it rose to 73 %. So about half of the loss came from a shift."
>
> **F.** "Our method reached an AUC of 0.84, and the CSP of Miller et al. an accuracy of 78 %. So we are 6 points better."
>
> **G.** "The best band was 11–13 Hz. We found it by testing 20 bands and report the accuracy of the winner."
>
> **H.** "One participant had a ratio of 9 in the first filter, the strongest ERD that we've ever seen. (There was one cough in the calibration.)"

1. Which statement is fine, and what exactly does its experiment show?
2. What's wrong with the others?
3. For C: which components should be kept, and what do the ones in the middle contain?
4. For H: which picture would you look at first?

<details>
<summary>Hint</summary>

For E, think about which of the two causes from Section 4.2 such a correction can repair.

</details>
