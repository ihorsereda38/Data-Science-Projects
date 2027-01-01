# B05 — Concepts: Which washing machine is running? (SSVEP and CCA)

Companion to [the brief](B05_ssvep-bci-cca.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In motor imagery, you didn't know where and when something would happen. Here, you know almost everything in advance: the exact frequency of every light. This module is about using this knowledge well. You need the spectrum ([B01, Sections 3 to 6](../B01_signals-dsp-fundamentals/CONCEPTS.md)), mixtures of electrodes and bits per minute ([B04, Sections 1 and 8](../B04_motor-imagery-bci-csp/CONCEPTS.md)), whitening ([project 11, Section 4.2](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md)), and the limit of chance ([project 09, Section 3](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)).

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
| 1 Spectrum | How do you see a peak on a hill? | SNR, harmonics, luck | 1 |
| 2 Peak picker | Which tone is the loudest? | rivals, grid, chance | 2 |
| 3 Derivation | Which mixture fits which wave? | phase, two mixtures, SVD | 3 |
| 4 Own CCA | How good is "for free"? | checking, free correlation | 4 |
| 5 Window | How long should you listen? | accuracy, bits, gaze shift | 5 |
| 6 Filter bank | Why several ears for one tone? | sub-bands, weights | 6 |
| 7 Training | What if you know the knock? | templates, TRCA | 7 |
| 8 Memo | Which system would you build? | calibration, safety, eyes | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A drum turns 660 times per minute. What's its frequency in hertz? At which two frequencies do you look for the next harmonics?
2. ✏️ Two phones on the floor hear the same traffic equally loudly. Only one of them also hears the machine. How do you get rid of the traffic?
3. ✏️ How many bits are in a choice between 16 lights?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| CCA for SSVEP | Lin et al. (2006), *IEEE Trans. Biomed. Eng.* | the whole paper, it's short |
| Filter bank | Chen et al. (2015), *J. Neural Engineering* | the section on the method |
| TRCA | Nakanishi et al. (2018), *IEEE Trans. Biomed. Eng.* | Section II |
| Flicker and epilepsy | Fisher et al. (2022), *Epilepsia* | the abstract and the tables |

---

# Part B — Concepts

**The example.** There are four washing machines in the cellar of a big house. When they spin, each has its own speed: 10, 11, 12 and 13 turns per second. In the evening, somebody always has one of them running, and the neighbours complain. Tara, the caretaker, doesn't want to go downstairs every time. So she puts three phones on the floor of her flat and records the vibrations. Which machine is it?

In the BCI, the machines are flickering lights. The person looks at one of them, and the back of the head vibrates along. The phones are the electrodes O1, Oz and O2. And instead of traffic on the street, there's all the rest of the brain.

---

## 1. How do you see a peak on a hill?

*prepares **Milestone 1***

### 1.1 The loudest tone isn't always the right one

**The question.** Tara records for four seconds and looks at the power at the four speeds. 12 Hz is ahead with 9.0, but 10 Hz has 7.5 as well. And on some evenings, 10 Hz wins although the first machine is switched off. How's that possible?

Look at the left picture. There's a broad hill around 10 Hz. It's the heating, which always hums a little there. In the EEG, it's the alpha rhythm. A tone that stands on the hill looks large, although it's the hill that's large.

![Left: the power spectrum has a broad hill around 10 Hz and a narrow peak at 12 Hz on its side. Right: after dividing by the neighbours, the hill is gone, and only the peak at 12 Hz stands out.](img/hill.svg)

A spinning machine doesn't make a hill. It always turns at exactly the same speed, so it makes a *needle*: one single bar. And this gives you a test. Compare each bar with its neighbours on the left and right:

$$\text{SNR}(f) = \frac{P(f)}{\text{mean of the neighbours}}$$

SNR means signal-to-noise ratio. The neighbours tell you how high the hill is at this place. An SNR of 1 means "no higher than its surroundings".

| Tone | Power | Neighbours | SNR |
|---|---|---|---|
| 10 Hz | 7.5 | 9.3 | 0.8 |
| 11 Hz | 6.5 | 7.6 | 0.9 |
| 12 Hz | 9.0 | 3.5 | 2.6 |
| 13 Hz | 1.4 | 2.2 | 0.6 |

Now only one machine is left.

### 1.2 Patience makes the needle grow

What if Tara listens longer? Think of each moment as a small step. The steps of the machine always go in the same direction, because its phase runs exactly along. After $T$ seconds, its amplitude has grown in proportion to $T$. The noise takes its steps in random directions, like a drunk person. It only gets about $\sqrt{T}$ far. In the power, that's $T^2$ against $T$. So the needle grows compared with its neighbours:

$$\text{SNR} = 1 + c \cdot T$$

The number $c$ says how strong the machine is. In the example, 2.6 after four seconds gives $c = 0.4$ per second.

There's a second way to collect evidence: several recordings. Here, the order matters. In the lab, the light always starts in the same way, so the response has the same phase each time. That's called **evoked** ([B02, Section 8.1](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)). Then you may average the *waves* first and calculate the power afterwards. In a simulation with ten recordings, the SNR rose from 6 to 58! If you calculate the power of each recording first and average the powers, it stays at 6. Only its scatter becomes smaller. Both are useful, but they answer different questions.

### 1.3 Why are there several needles?

The drum doesn't swing like a sine. It *knocks*: once per turn, hard and short. Every form that repeats $f$ times per second is a sum of sines with the frequencies $f$, $2f$, $3f$ and so on. That was the idea of Fourier in B01. The upper ones are called **harmonics**.

The visual cortex also doesn't copy the light. For example, many cells react strongly when it gets brighter, and hardly at all when it gets darker. This cuts off the lower half of the wave. Such a half-wave has a fundamental of 0.50, a second harmonic of 0.21 and a fourth one of 0.04. So harmonics tell you something about the cells. And for the decoder, each needle is an additional witness.

### 1.4 How high does chance jump?

Noise isn't flat. Its bars jump up and down, and some of them look like needles. With 10 neighbours, pure noise reaches these values:

| SNR above | Chance for one bar |
|---|---|
| 2 | 16 % |
| 3 | 7 % |
| 5 | 1.7 % |
| 8 | 0.3 % |

(The formula is $(1 + x/10)^{-10}$ for the value $x$.)

1.7 % sounds safe. But with 12 lights and 4 harmonics, you look at 48 bars. Then the chance that at least one of them is above 5 by luck is **57 %**. It's the old story of many tests (project 13, Section 4). So a single high bar in a single person isn't a harmonic yet.

**In BCI:** this picture, the SNR spectrum, is the first thing that an SSVEP lab looks at when a new person sits down. In one minute, you see whether the setup works.

**🔒 Milestone 1 — the needles.** Before you plot, decide: how many neighbours do you take, and how far away may they be? (What happens if a neighbour is itself a light?) Do you average waves or powers, and why? Then mark the fundamental and the harmonics for every light. Up to which frequency can there be anything at all, given the filter of the recording? For how many people does each harmonic stand out? And as a control: how high are the bars at frequencies where no light flickers?

**A reviewer would ask:** "Did you find the harmonics in the data, or did you only expect them there?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) Another evening. Power and neighbours: 10 Hz 12.0 and 8.0, 11 Hz 6.6 and 6.0, 12 Hz 2.4 and 2.0, 13 Hz 3.0 and 1.0. Which machine does the raw power choose, and which one the SNR? (b) In Section 1.2, $c$ was 0.4. Which SNR do you expect after 10 seconds? (c) In one person, the fourth harmonic of one light has an SNR of 4. How likely is this by chance (10 neighbours)? And how likely is it that at least one of 12 lights shows something like this? (d) The recording was filtered at 45 Hz. Which harmonics of 13 Hz can you still see? (e) Somebody averages the waves of ten recordings, but the light started at a random moment each time. What happens to the needle?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — True or false? (a) "There's a needle at 24 Hz, so somebody looked at a 24 Hz light." (b) "The bar at 10 Hz is the highest, so the response to 10 Hz is the strongest." (c) "A cortex that reacts to every change, brighter or darker, has its first needle at $2f$."

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 (Part D).

---

## 2. Which tone is the loudest?

*prepares **Milestone 2*** · 🔁 *Answer review question Q11 first, if it's still open.*

### 2.1 The peak picker

**The question.** Tara wants a program that decides by itself. What's the simplest rule?

Calculate the SNR at the fundamental and at the harmonics of each machine, add them up, and take the machine with the largest sum. There's nothing to train. It's a good first rule, and everything that's more complicated has to beat it.

### 2.2 More machines, more lucky rivals

Now imagine that the house has 12 machines, or 40. The right one makes exactly the same needle as before. Why does the program make more mistakes?

Because each wrong machine is a lottery ticket. A single wrong bar rarely gets above an SNR of 5: with many neighbours, the chance is $e^{-5} = 0.7$ %. But you don't ask *one* rival, you ask whether the *best* of all rivals is above it. With 3 rivals, this happens in 2 % of the cases. With 39 rivals, it's 23 %.

So with the same needle, the peak picker reaches (one bar per machine, $c = 1$):

| Window | 4 machines | 12 | 40 |
|---|---|---|---|
| 1 s | 49 % | 27 % | 13 % |
| 2 s | 66 % | 44 % | 27 % |
| 4 s | 85 % | 71 % | 55 % |
| 8 s | 98 % | 94 % | 88 % |

That's why an accuracy without the number of targets doesn't say anything. 55 % with 40 machines is much harder than 66 % with four. (Section 5 tells you which one is worth more.)

### 2.3 Short windows blur the speeds

Suppose that two machines spin at 12.0 and 12.5 turns per second. If you only listen for one second, one has turned 12 times and the other one 12 and a half times. That's hardly different! The two waves overlap by 65 %. After half a second, it's 91 %. Only after two seconds, when one machine is exactly one turn ahead, are they completely different.

That's the rule from B01 about the width of a peak, seen from the other side: to tell two speeds apart safely, you need a window of about 1 divided by their distance.

There's also a practical trap. An FFT of one second only has bars at whole hertz. There's no bar at 12.5. So either choose windows in which each light turns a whole number of times, or calculate the power directly at the frequency you want, by comparing with a sine and a cosine of exactly this frequency. (You'll see them again in Section 3.)

### 2.4 The coin has more sides now

With four machines, guessing gives 25 %, with twelve 8.3 %. But a lucky guesser does better. With 40 recordings and four machines, the best 5 % of all guessers get above 15 hits, so above 37.5 %. Use the binomial limit from project 09 with $1/K$ instead of one half.

**🔒 Milestone 2 — the first decoder.** Which harmonics do you add up, and on which data did you decide this? Are all lights treated equally, or is the third harmonic of the fast ones already outside of the filter? Which window do you use first, and do the lights fit into its grid? Then one row per person: accuracy and limit. And look into the confusion matrix. Which lights are confused: neighbours in frequency, or lights near 10 Hz?

**A reviewer would ask:** "What's the chance level for this number of targets and trials?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) Tara's program is right on 15 of 40 evenings. Is this better than guessing? (b) A second program reaches 30 % with 12 machines, and a third one 45 % with 4 machines. Which one is further above guessing, compared with its chance level? (c) With your own words: why does the accuracy fall if you add machines, although the needle stays the same? (d) Two lights flicker at 9.25 and 9.75 Hz. Which window do you need to tell them apart safely? (e) The program adds up three harmonics for all machines. The phones record nothing above 35 Hz. Which machines have a disadvantage?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. Which mixture fits which wave?

*prepares **Milestone 3***

### 3.1 You don't know when the drum started

**The question.** You know that machine 3 makes a wave with 12 Hz. So why not simply compare the recording with a sine of 12 Hz, and see how similar they are?

Because you don't know the **phase**: where the drum was when the recording began. If it's a quarter of a turn ahead, its wave is a cosine. And a sine and a cosine of the same frequency have a correlation of exactly zero. You'd say "machine 3 is off", while it's shaking the whole house.

The way out is one of the most useful identities in signal processing. A wave with *any* phase $\varphi$ is a mixture of one sine and one cosine:

$$\sin(\theta + \varphi) = \cos\varphi \sin\theta + \sin\varphi \cos\theta$$

For a phase of 60 degrees, that's 0.5 times the sine and 0.87 times the cosine.

![Three waves. The sine times 0.5 plus the cosine times 0.87 gives a wave that runs 60 degrees ahead of the sine.](img/phase.svg)

So take *both* as references, and let the computer find the two weights. Then you hear the machine, no matter when it started. If you compare with the sine only, you get a correlation of 0.5 in this example, and for a random phase, it's below 0.5 in a third of the cases.

The same goes for every harmonic. So the list of references for one machine is: sine and cosine of $f$, sine and cosine of $2f$, and so on. That's $Y$, a table with one row per moment and $2H$ columns for $H$ harmonics.

### 3.2 And which phone?

Now the other side. Phone 1 hears the machine fully, and phone 2 hears it at half strength. Both hear the traffic equally loudly, as loud as the machine. Each phone also has a little noise of its own. How similar is each of them to the best possible reference?

| Used | Correlation |
|---|---|
| phone 1 | 0.70 |
| phone 2 | 0.44 |
| phone 1 − phone 2 | 0.87 |
| phone 1 − 0.89 · phone 2 | 0.89 |

You know this from B04: the second phone is almost useless on its own, but it removes the traffic. The best mixture is somewhere in between, and nobody can guess the 0.89. So here as well, the computer should search for the weights.

### 3.3 Both at the same time

**Canonical correlation analysis** (CCA) does exactly this. It has two tables: $X$ with the phones and $Y$ with the references. It looks for weights $a$ for the phones *and* weights $b$ for the references, so that the two mixtures become as similar as possible:

$$\rho = \max_{a, b} \text{corr}(X a, Y b)$$

The best value $\rho$ is the **canonical correlation**. It says how much of this machine can be found in the recording *at all*, with the best microphone mixture and the best phase.

Here's a picture for it. All mixtures of the phones form a plane in a space with as many dimensions as there are moments. All mixtures of the references form another plane. CCA looks for the two directions, one in each plane, with the smallest angle between them. $\rho$ is the cosine of this angle. If the machine is running, the planes nearly touch.

### 3.4 The tools for the derivation

**Tool 1: the length doesn't matter.** A correlation doesn't change if you double all weights. So you may choose the lengths so that both mixtures have the variance 1. Then the correlation is just the covariance $a^\top C_{XY} b$, and you have *two* conditions. You know from B04 what to do with conditions.

**Tool 2: whitening.** The conditions look ugly because the phones have things in common. So remove this first ([project 11, Section 4.2](../11_eeg-spatial-decomposition-pca-ica-tsne/CONCEPTS.md)): turn the phones into new, uncorrelated channels with the variance 1. Do the same with the references. After that, "variance 1" simply means that $a$ has the length 1.

**Tool 3: what a matrix does to a circle.** You're now looking for two directions of the length 1 that make $a^\top M b$ as large as possible. Take all $b$ on a circle and multiply them by $M$. The circle becomes an ellipse. The best $b$ is the one that arrives at the longest half axis, and the best $a$ points in the direction of this half axis. Its length is the largest **singular value** of $M$. For example, the matrix with the rows (0.6, 0.2) and (0.1, 0.5) turns a circle into an ellipse with the half axes 0.71 and 0.39.

**In BCI:** CSP looked for a mixture with the largest *ratio* between two classes. CCA looks for the mixture with the largest *similarity* to something you know. Both end in an eigenvalue problem. You'll meet this pattern a third time in Section 7.

**🔒 Milestone 3 — the derivation.** Put the tools together. Write down what you maximize and the two conditions. Go one of the two ways: two multipliers (and show what they have to do with each other and with $\rho$), or whitening and an SVD. What's the matrix $M$ made of? How do you get back from the whitened weights to those for the real electrodes? At the end, answer the question of the brief about sine and cosine with one formula and one sentence.

**A reviewer would ask:** "How many canonical correlations are there, and why do you only use the first one?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) A machine has the phase 150 degrees. Write its wave as a mixture of sine and cosine. (b) There's no noise. How large is the correlation (without the sign) with the sine only, with the cosine only, and with the best mixture of both? (c) Phone 1 hears the machine with the strength 2 and the traffic with 1. Phone 2 hears both with 1. Which mixture removes the traffic, and how strong is the machine in it? (d) Why can't you simply choose the phone with the highest correlation? (e) You have 8 electrodes and three harmonics. How many weights does CCA adjust for a single recording of one second? What could go wrong?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How good is "for free"?

*prepares **Milestone 4***

### 4.1 Checking your own CCA

**The question.** Your function returns 0.43. Is that right?

Three checks, from simple to hard. First, a case with a known answer: a pure sine with any phase, no noise. What must come out? Second, a case where nothing is hidden. What must come out there? (Careful, see below!) Third, a comparison with `sklearn.cross_decomposition.CCA`.

Scikit-learn goes another way: it approaches the solution step by step and divides the columns by their spread first. It doesn't return the correlation either, but the two mixed signals. So you have to calculate their correlation yourself. The signs of the weights may be different, and the last digits, too. The *correlation* may not.

### 4.2 Nothing is hidden, and you still find 0.36

CCA has many screws to turn: one weight per phone and two per harmonic. If the window is short, it can turn them until even pure noise looks a little like a wave. You know this from project 12, Section 2.1: enough useless columns explain everything.

I gave CCA recordings in which no machine was running at all:

| Window | 3 phones, 1 harmonic | 3 phones, 3 harmonics | 8 phones, 3 harmonics |
|---|---|---|---|
| 0.5 s | 0.29 | 0.36 | 0.51 |
| 1 s | 0.19 | 0.25 | 0.35 |
| 2 s | 0.13 | 0.17 | 0.23 |
| 4 s | 0.09 | 0.11 | 0.16 |

These correlations are *free*. So "0.4" says nothing, as long as you don't know the length of the window and the number of weights.

### 4.3 The decoder without training

But you can still decide. Calculate $\rho$ for all four machines, and take the largest. Each machine has the same number of references and gets almost the same free part. So the comparison is fair, and the running machine stands out. (*Almost*, because in noise that falls like 1/f, the slow machines get a little more: 0.27 at 10 Hz and 0.25 at 12 Hz.)

Note what's missing here: *training*. The weights are found again for every single recording and every machine. Nobody had to sit there for 20 minutes before. That's rare in BCI, and it only works because you know the references in advance.

How much does it bring? In a simulation of Tara's cellar with a weak machine:

| Window | peak picker (one phone) | CCA (three phones) |
|---|---|---|
| 0.5 s | 45 % | 57 % |
| 1 s | 65 % | 85 % |
| 2 s | 86 % | 99 % |

**In BCI:** if the person looks away, CCA also returns a winner. It can't say "nothing". For this, you need a limit, and the free correlation tells you how high it has to be at least.

**🔒 Milestone 4 — your CCA against scikit-learn.** Which matrix factorization turns the columns of a table into uncorrelated columns of the length 1, in a single step? (What must you subtract before?) How do you compare your result with scikit-learn's over many trials, and which difference do you accept? Then the decoder: how many harmonics, and who decided this? What's your free correlation, measured with references at a frequency where no light flickers? And for which people does CCA beat the peak picker the most?

**A reviewer would ask:** "Is this correlation high, or is it just what noise gives you with this window?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Three phones, three harmonics, one second. CCA returns 0.31, 0.27, 0.46 and 0.29 for the four machines. Which one is it, and what do the other three values tell you? (b) A colleague calls: "0.36 after half a second, the machine is running!" (Three phones, three harmonics.) What do you answer? (c) Your correlations agree with scikit-learn up to the sixth digit, but some weights have the opposite sign. Is this a bug? (d) For two fast lights, somebody uses two harmonics instead of three, because the third one is outside of the filter. Why is the comparison unfair now, and for whom? (e) Which value do you expect for a pure sine without noise, if you only use the sine as a reference and the phase is 60 degrees?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 and 🔥 4.3 (Part D).

---

## 5. How long should you listen?

*prepares **Milestone 5***

### 5.1 Two people, two best windows

**The question.** Longer windows are always more accurate. So why not take four seconds and be done with it?

Because the user is waiting. In B04, Section 8, you translated accuracy and time into bits per minute. Here, it becomes interesting, because the lights are so fast. Two invented people look at four lights. One has a strong response and one a weak one. Between two decisions, the eyes need half a second to move to the next light:

![Two pictures. Left: the accuracy rises with the window, quickly for the strong person and slowly for the weak one. Right: the bits per minute. The strong person has the maximum of 81 at 0.75 seconds, the weak one of 49 at 1.5 seconds.](img/window.svg)

The accuracy only ever rises. But the bits per minute have a peak, and it's at a different place for each person: at 0.75 seconds for the strong one and at 1.5 seconds for the weak one. After that, both curves fall together. Once you're always right, more listening is only lost time.

### 5.2 The way to the next light

The time between two decisions belongs into the calculation. It has several parts:

- The eyes have to find and reach the next light: about half a second, and more for somebody who doesn't know the keyboard yet.
- The light needs about 0.14 seconds from the eye to the back of the head. At the beginning of a window, the brain still answers to what came *before*. So many decoders simply skip these first milliseconds.

If you forget this, you get wonderful numbers. With 12 lights, a window of one second and 90 %, it's 166 bits per minute. With half a second for the eyes, it's 111.

### 5.3 A fair race

Two rules for your comparison:

**Equal windows.** "Method A reaches 92 % and method B 94 %" says nothing if B was allowed to listen twice as long. So compare curves, not single points.

**The best window is a choice, and choices belong into the training.** If you choose the best window for each person on the same trials on which you report the result, you've chosen the luckiest one. That's the winner from project 09 again.

**In BCI:** the fastest spellers go one step further. They don't use a fixed window at all. They stop as soon as the decoder is sure. (Exercise 5.3 shows why this is harder than it sounds.)

**🔒 Milestone 5 — accuracy and ITR against the window.** First predict: what does each curve look like, and what will the time for the eyes do to the peak? Which value do you use for it, and where does it come from? How do you cut shorter windows out of a long trial, and do you skip the first 0.14 seconds? Then mark the best window for each person. How far apart are they? What would one common window cost the weakest person, and what would it cost the strongest one?

**A reviewer would ask:** "Is the time to shift the gaze included, and how long is it?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Four lights, a window of 2 seconds, half a second for the eyes, 80 %. How many bits per minute? (b) The same person reaches 95 % with 4 seconds. Which window is faster, and which one is more pleasant? (c) With 90 % and 2 seconds per decision, calculate the bits per minute for 4 lights and for 12. Why doesn't everybody take a hundred lights? (d) A paper reports "1 s window, 12 targets, 90 %, 166 bits/min". What's missing, and what's left with half a second more? (e) For person A, the best window was found on all trials, and the accuracy was measured on the same trials. In which direction is the number wrong?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. Why several ears for one tone?

*prepares **Milestone 6***

### 6.1 The needle in the hill, again

**The question.** CCA already uses the harmonics. What can a filter bank add to this?

On some evenings, the heating hums loudly at around 10 Hz. I added such a hum to the simulation, as strong as the traffic. With a window of four seconds, CCA fell from 100 to 74 %. And the simple peak picker with its three harmonics was better: 86 %! How can that be?

CCA compares the wave with the *whole* recording. If a hill makes up most of the recording, every wave looks weak against it. And the reference that fits best is the one next to the hill, no matter which machine is running. The peak picker compares each needle only with its neighbours. So the hill doesn't disturb it at the harmonics, far away from 10 Hz.

So give CCA several ears. One ear hears everything from 8 Hz on. A second one only hears what's above 16 Hz, a third one only above 24 Hz. In the upper ears, the hill is gone. The fundamental is gone as well, but the harmonics are still there, and there's little noise.

### 6.2 Adding up the witnesses

Now you have several correlations per machine, one from each ear. How do you combine them? **Filter-bank CCA** (Chen et al., 2015) takes a weighted sum of squares:

$$\text{score} = \sum_{n} w_n \rho_n^2$$

- $\rho_n$ is the correlation in the sub-band with the number $n$.
- $w_n$ is its weight. Higher bands get less, because the harmonics become weaker. The paper uses $w_n = n^{-1.25} + 0.25$, so 1.25, 0.67, 0.50 and so on.
- The square makes the strong witnesses count more than the weak ones. It's also the share of the power that fits to the machine (Exercise 4.3).

An example. The broad ear says 0.55 for machine 2 and 0.50 for machine 3. But in the two upper ears, machine 3 is ahead:

| Ear | Weight | Machine 2 | Machine 3 |
|---|---|---|---|
| from 8 Hz | 1.25 | 0.55 | 0.50 |
| from 16 Hz | 0.67 | 0.30 | 0.40 |
| from 24 Hz | 0.50 | 0.20 | 0.30 |
| score | | 0.458 | 0.465 |

So machine 3 wins. Two weak witnesses who agree can outvote a strong one.

### 6.3 Who chooses the weights?

The number of ears, their edges, the two numbers in the formula for the weights: these are settings, and somebody has to choose them. The decoder itself has no training, but *you* have. If you choose the settings that work best on your nine people, and report the result for the same nine people, you've trained on the test.

So split the *people*. Choose with some of them, and report the others. Then your claim is: "These settings work for people I've never seen." And that's exactly what "training-free" is supposed to mean.

**In BCI:** the idea of the filter bank came from motor imagery (B04, Section 7). There, each band got its own trained filters. Here, nothing is trained, and that's why it's so popular.

**🔒 Milestone 6 — the filter bank.** Draw the sub-bands together with the needles from Milestone 1. Which harmonics of which lights does each ear hear? How many combinations of settings do you try, and on how many people? What do you do so that the result doesn't depend on which people you've chosen for this? Then the comparison with simple CCA, at equal windows, on the remaining people: for whom does it help, and do these people have a strong alpha rhythm?

**A reviewer would ask:** "Which subjects were used to choose the number of sub-bands?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Machine A has the correlations 0.46, 0.42 and 0.38 in the three ears, and machine B has 0.52, 0.35 and 0.22. Calculate both scores with the weights 1.25, 0.67 and 0.50. Who wins? Who would win with the first ear only? (b) Which needles of the 12 Hz machine does the ear "from 24 Hz" still hear if the recording ends at 45 Hz? (c) Why does a strong alpha rhythm disturb CCA more than the peak picker? (d) You test 5 numbers of bands and 6 pairs of weights on ten people, and report the best combination with its accuracy for the same ten people. How many candidates were there, and what's wrong? (e) A colleague wants to give the highest band the largest weight, "because there's the least noise". What speaks against it?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. What if you know the knock?

*prepares **Milestone 7***

### 7.1 From the textbook wave to the real one

**The question.** Sine and cosine are textbook waves. But machine 3 has its own sound: a hard knock, a short rattle after it. Can't you use that?

You can, if you've recorded it before. Tara goes to the cellar, switches machine 3 on five times and records it each time. The mean of the five recordings is her **template** for machine 3. From now on, she compares every new recording with the four templates instead of with sines.

What does the template know that the sines don't?

- **The form:** how strong each harmonic is, and how they're shifted against each other. CCA with sines allows *any* strength and *any* phase for each harmonic. That's two free weights per harmonic. The template has no free weights any more. So there's much less free correlation.
- **The start:** if the light always starts in the same way, the phase is known.

### 7.2 A noisy template is a bad witness

But a template is made from recordings, and recordings are noisy. Suppose that the knock has the signal-to-noise ratio $s$ in one recording (power against power). If you average $N$ recordings, it becomes $N s$. And the correlation between your template and the true knock is

$$r = \sqrt{\frac{N s}{1 + N s}}$$

With $s = 0.25$, a single recording gives 0.45. Four recordings give 0.71, and 16 give 0.89. That's the root law of averaging ([B02, Section 9](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md)) in another dress.

The textbook sine, on the other hand, is completely clean. So with few recordings, the perfect wave of the textbook is better than the noisy real one. At some point, the curves cross:

![The accuracy with templates rises from 42 percent with one training recording per machine to 98 percent with 20. CCA without any training is at 85 percent. The curves cross at five recordings.](img/templates.svg)

In this simulation (windows of 0.5 seconds), five recordings per machine were needed just to catch up. With a weaker machine and windows of one second, it took between 10 and 20.

### 7.3 Which mixture repeats itself?

You still need a mixture of the phones. Where does it come from? One idea is beautiful: **task-related component analysis** (TRCA). You have several recordings of the same machine. The traffic is different each time, but the knock is always the same. So look for the mixture of phones that makes the recordings *as similar to each other as possible*. What repeats itself must be the machine!

You don't need sines or cosines for this, and you don't have to know anything about the form. Repetition alone tells signal from noise. And you can already guess the mathematics: "as much common variance between the recordings as possible, compared with the whole variance". It's a ratio with $w^\top \dots w$ above and below the line.

### 7.4 What may the template have heard?

The template and the filter are *trained*. So no test recording may be part of them. This sounds obvious, but it's easy to miss, since "it's only a mean". I tried it with pure noise and templates from five recordings. If the test recording was one of the five, the program was right in **97 %** of the cases. Without it: 27 %, so that's guessing. A recording recognizes itself.

**In BCI:** with 40 lights, five recordings each and 1.5 seconds per recording, the calibration takes only five minutes. That's why trained methods won the race for the fastest speller. But on the next day, the cap sits a bit differently.

**🔒 Milestone 7 — the trained method.** Choose one of the two and explain in three sentences how it works, before you program it or take it from a library. What belongs into each fold: the template, the filter, both? How do you make the number of training trials smaller without changing the test trials? Draw the curve against the number of training trials, and FBCCA as a horizontal line, at the *same* window. Where do they cross, and is it the same place for everybody? Then translate the crossing into minutes of calibration.

**A reviewer would ask:** "Were the test trials part of any template or any spatial filter?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) The knock has $s = 0.25$ in one recording. How many recordings do you need for a template with $r = 0.95$? (b) 12 lights, 10 recordings each, 2 seconds of flicker and 1 second of break. How long does the calibration take? And with 40 lights? (c) Explain why the template produces less free correlation than sine and cosine. (d) "TRCA reached 92 % with a window of 1 s, and FBCCA 94 % with 2 s. So FBCCA is better." What do you say? (e) Somebody calculates the TRCA filters with all recordings, but the templates only with the training recordings. Is this allowed?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2, 🔥 3.3 and 🔥 7.3 (Part D).

---

## 8. Which system would you build?

*prepares **Milestone 8***

### 8.1 Does the calibration pay off?

**The question.** The trained system reaches 90 bits per minute, the one without training only 60. So take the trained one?

That depends on how long it's used. Suppose the calibration takes ten minutes. In this time, the other user is already writing. After the calibration, the trained system gains 30 bits every minute, but it's 600 bits behind. So it needs 20 more minutes to catch up. Somebody who tries the speller for five minutes at an exhibition never reaches this point. Somebody who writes with it for hours every day reaches it before breakfast. (And if yesterday's calibration still works today, everything changes again.)

A recommendation without a user isn't a recommendation. So first write one sentence about who will sit in front of it.

### 8.2 What flicker does to people

Three things don't appear in any accuracy table.

**Epilepsy.** In some people, flickering light triggers a seizure. Estimates go up to about 1 in 4,000 people, and children and teenagers are affected most often. Many of them don't know it. The most dangerous range is about 15 to 25 flashes per second, and large, bright and red surfaces are the worst. Look at this range again: it's in the middle of what an SSVEP speller likes to use. So every study asks about seizures in the person and the family *before* the first flash, needs the approval of an ethics committee, and has somebody in the room who knows what to do.

**Tiredness.** Flicker is unpleasant. After half an hour, the eyes burn, people blink more, and the response becomes weaker. Higher frequencies are more comfortable, but the needle is smaller there.

**The eyes.** An SSVEP speller needs a person who can aim with their eyes. Many people with a paralysis can, but some with a complete locked-in state can't. And now the honest question: if somebody can aim with their eyes, wouldn't a camera that follows the eyes be simpler? Sometimes, yes. A good memo says this and explains when the EEG is still the better choice.

### 8.3 A memo that somebody reads

You know the recipe from project 09, Section 10. The recommendation comes first. Then come two or three numbers with their window and their uncertainty, the price, the people it doesn't work for, and what you'd test next. The product team doesn't want to know how CCA works. They want to know what they should build, and what can go wrong.

**In BCI:** the best decoder in the paper is rarely the best one in the product. The best one in the product is the one that people still use after a month.

**🔒 Milestone 8 — one page.** Who's the user, and how long is a session? Which of your curves decides the question? (Show only this one.) How many minutes of calibration are worth it, calculated with *your* numbers? For which of your people would you recommend something else? Which three questions do you ask before the first flash? And which sentence in your memo would make the team change its mind if it turned out to be wrong?

**A reviewer would ask:** "Why isn't an eye tracker enough?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) The calibration takes 6 minutes. With it, a person reaches 100 bits per minute, without it 70. After how many minutes does it pay off, counted from the beginning? (b) For which two kinds of users would you recommend the system without training, even if it's slower? (c) A designer wants large red lights with 15, 18 and 20 Hz, "because the needles are beautiful there". What do you answer? (d) Name two situations in which an eye tracker fails and an SSVEP speller could still work. (e) Write a recommendation in one sentence that contains a user, a number with its window and a price.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why isn't the highest bar in the spectrum always the right light? (§1)
2. Why does the needle grow if you listen longer? (§1)
3. Where do the harmonics come from? (§1)
4. Why do more lights mean more errors, although the response is the same? (§2)
5. What happens if you only use a sine as a reference? (§3)
6. What does CCA search for, and on how many sides does it search? (§3)
7. Why does CCA find a correlation in pure noise, and when is it especially large? (§4)
8. Why do the bits per minute have a peak, and the accuracy doesn't? (§5)
9. What does a filter bank do against the alpha hill? (§6)
10. When is a textbook wave better than a template, and when is it the other way around? (§7)
11. What does TRCA look for? (§7)
12. Which questions do you ask a person before the first flash? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**💻 Exercise 1.3** · *Milestone 1 · optional* — **A drum that knocks.** Create one turn of a sine and deform it: (A) cut off everything below zero, (B) fold the lower half upward (the absolute value), (C) cut off everything above 0.5 and below −0.5.

1. Predict for each form which harmonics appear.
2. Calculate the amplitudes of the first five harmonics with an FFT.
3. In which form does the needle at $f$ disappear completely? What would a naive decoder say?
4. Two lights flicker at 8 and 16 Hz. Why is this a bad design?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **The heating.** Simulate Tara's four machines with one phone: a weak needle and two harmonics, in noise that falls like 1/f. Add a hum between 9 and 11 Hz.

1. Compare two decoders, the raw power at the fundamental and the SNR at the fundamental, with and without the hum.
2. Which machine does the raw power choose most often, and why?
3. Add the second and third harmonic to the SNR. What changes?
4. Which real people would be like the cellar with the loud heating?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Only a sine.** All lights start with the phase zero. Somebody saves work and uses only a sine as a reference. But the brain answers 0.14 seconds late.

1. How many turns does each of the lights with 10, 11, 12 and 13 Hz make in 0.14 seconds?
2. So which phase does the response have, and how large is its correlation with the sine?
3. Which light is hardly recognized any more? What would you see in the confusion matrix?
4. Another person has a delay of 0.12 seconds. What changes?
5. Could you use the delay instead of fighting it?

**💻 Exercise 4.2** · *Milestone 4 · optional* — **Correlation for free.** Fill the phones with pure noise and apply your CCA.

1. Reproduce the table in Section 4.2. Does it depend on whether the noise is white or falls like 1/f?
2. Go to 64 phones and 5 harmonics with a window of 0.5 seconds (at 250 Hz). What happens, and why?
3. Below which length of the window does CCA stop making sense for a given number of weights? Find a rule of thumb.
4. Now the decoder should be able to say "nobody is looking". Which limit would you choose so that it's wrong in at most 5 % of the quiet moments?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **Two people and their windows.** Simulate a strong and a weak machine, and use your CCA with windows from 0.5 to 4 seconds.

1. Draw the accuracy and the bits per minute, with 0, 0.5 and 1 second for the eyes.
2. How does the best window move if the eyes need longer? Explain it without a formula.
3. Choose the best window on 40 recordings and test it on 1,000 new ones. Repeat this 200 times. How much too good is the result on the 40?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Plan the tuning.** You have ten people. You want to choose the number of bands (1 to 5) and the weights (6 pairs), and then make a claim about new people.

1. Describe a simple plan with one split. What are its two weaknesses?
2. Describe a nested plan: who's in the outer loop, and who's in the inner one? How many runs of the decoder do you need in total (per candidate and person, one run)?
3. In the nested plan, the choice can be different in each round. What do you report then?
4. Which sentence may you write after the simple plan, and which one after the nested plan?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **How many recordings does a template need?** Simulate four machines with a fixed knock (same phase in each recording).

1. Draw the accuracy against the number of training recordings (1 to 20), for one phone, and add CCA without training as a horizontal line.
2. Make the machines weaker. Where do the lines cross now?
3. Put the test recording into its own template, once. How large is the gift with 5, 10 and 20 recordings?
4. Mix both: add up the correlation with the template and the one with the sines. Is this better than each of them alone?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Letters instead of bits.** A speller has 40 keys, and a decision takes 1.5 seconds in total. Each wrong letter has to be deleted, and the delete key is also decoded.

1. How much does the text grow on average per decision, if the accuracy is $P$? (A right decision brings you one letter forward, a wrong one brings you one back.)
2. How many correct letters per minute do you get at 90, 80 and 60 %?
3. What happens at 50 %? And what does the ITR formula say there?
4. Why do the two measures disagree so much? Which one would you show a user?

## Extra hard

**🔥 Exercise 3.3** · *Milestones 3, 7 · extra hard* — **Same speed, other start.** Two lights flicker at exactly 12 Hz. The second one is a quarter of a period behind the first one.

1. What does the peak picker say? What does CCA with sine and cosine say? Prove it.
2. What does a decoder with templates say? How large is the correlation between the two templates?
3. So you could build a speller with 4 frequencies and 4 phases, 16 keys. Which two things must be true about the hardware and about the brain for this to work?
4. Change CCA so that it can use the phase without any template. Which weights do you have to fix, and what do you have to know about the person?
5. 10 Hz with phase 0 and 11 Hz with phase $\varphi$, in a window of 0.5 seconds: for which $\varphi$ is their correlation as small as possible? (Negative is even better than zero. Set up the integral. You may solve it with the computer.)

<details>
<summary>Hint</summary>

Sine and cosine together span all phases. That's their strength, and here it's their weakness.

</details>

**🔥 Exercise 4.3** · *Milestones 3, 4 · extra hard* — **CCA is a peak picker in disguise.** There's only one phone. The window contains a whole number of turns, and there's one harmonic.

1. Show that $\rho^2$ equals the $R^2$ of a linear regression of the recording on sine and cosine.
2. Show that sine and cosine are uncorrelated in this window. So calculate $\rho^2$ from the two correlations.
3. Derive: $\rho^2$ is the power in the bar at $f$, divided by the sum of all bars.
4. So with one phone, which machine does CCA choose? Compare this with "raw power" and with "SNR" from Section 1. Which problem from Section 1 comes back?
5. What does CCA gain as soon as there's a second phone? And what does the filter bank repair?

<details>
<summary>Hint</summary>

In a window with whole turns, all bars of the spectrum are perpendicular to each other. Think of Pythagoras (Parseval in B01).

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **Stop when you're sure.** A fixed window wastes time on easy recordings. New idea: every 0.25 seconds, look at the best and the second-best $\rho^2$. If they're further apart than a limit, stop and decide.

I tried this with the weak machine. The best fixed window (1.5 s) gave 48 bits per minute. The new rule, with its best limit, only gave **42**.

1. How can more freedom be worse? Look at the table in Section 4.2, and think about the first 0.5 seconds.
2. For a recording with $n$ independent samples, a wave that explains the share $\rho^2$ improves the log-likelihood by $-\frac{n}{2} \ln(1 - \rho^2)$. Derive this (the noise is bell-shaped, and its variance is estimated).
3. Use it to build a better rule. What does it compare now, and why does it know the time?
4. With this rule, I got 57 bits per minute, with 95 % and 1.26 seconds on average. Explain where the gain comes from.
5. The limit is a setting as well. How do you choose it, and how do you report the time per decision honestly?

<details>
<summary>Hint</summary>

The same gap means different things after half a second and after three seconds. What grows with the time if somebody is really looking?

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **What repeats itself.** You have $N$ recordings $X_1, \dots, X_N$ of the same machine (phones × samples, mean zero). You're looking for the mixture $w$ that makes them as similar to each other as possible.

1. Write the sum of the covariances between all *different* pairs of recordings after mixing as $w^\top S w$. What's $S$?
2. You don't want to add up $N(N - 1)$ pairs. Show that $S$ can be calculated from the sum of all recordings and the single ones.
3. Why do you need a condition, and which one makes sense? Write down the problem with a matrix $Q$ below the line.
4. Compare it with CSP (B04) and with PCA: what stands above the line, and what below it?
5. What does this method find if the mains hum always starts with the same phase in each recording? And what if the person always blinks at the same moment?
6. Each light gets its own $w$. Why might it be better to use all twelve filters for each light?

<details>
<summary>Hint</summary>

The square of a sum contains all pairs, and also each recording with itself.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The canonical correlation was 0.5 in windows of 0.5 s with 8 electrodes and three harmonics, so the response was strong."
>
> **B.** "Our speller reached 166 bits/min. The window was 1 s. Gaze shifts weren't included, as they depend on the user."
>
> **C.** "FBCCA with four sub-bands was best. We chose the number of sub-bands on subjects 1 to 9 and report the mean accuracy of subjects 1 to 9."
>
> **D.** "TRCA (20 training trials per target) beat FBCCA at every window length, so SSVEP spellers should always be calibrated."
>
> **E.** "The templates were averaged over all trials of each target. The decoder was then tested with leave-one-out cross-validation."
>
> **F.** "With a window of 1 s, the lights at 12.0 and 12.5 Hz were confused more often than those at 12 and 13 Hz. This is expected, since the two waves are still similar after one second."
>
> **G.** "We used 15, 17 and 19 Hz on a full red screen, because pilot tests showed the highest SNR there. Participants signed a general consent form."
>
> **H.** "The accuracy was 30 %, so our decoder doesn't work. (40 targets, 200 trials.)"

1. Which statement is fine, and how similar are the two pairs of waves?
2. What's wrong with the others?
3. For H: what's the chance level, and what would you write instead?
4. Which mistake could harm somebody?

<details>
<summary>Hint</summary>

For A, compare with a table. For H, think about how many sides the coin has.

</details>
