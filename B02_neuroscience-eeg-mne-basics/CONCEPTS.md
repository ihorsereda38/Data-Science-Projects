# B02 — Concepts: Neuroscience for BCI and MNE-Python

Companion to [the brief](B02_neuroscience-eeg-mne-basics.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Sections 1 to 3 are neuroscience from zero. You don't need any biology for them, only some physics from school. They don't replace your primer: read, close the document, and then write in your own words. Sections 5 to 10 explain the ideas behind the MNE pipeline. All numbers here are invented or simulated, never from your datasets.

You need [B01](../B01_signals-dsp-fundamentals/CONCEPTS.md), mainly Section 6 (power), Section 8 (what a filter costs) and Section 9 (causal or not).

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
| 1 Neuron to electrode | Whose voice do you hear on the skin? | slow signals, step, dipole, blur | 1 |
| 2 Landscape | Which window into the brain fits which task? | what, how far, how fast | 2 |
| 3 BCI signals | Which signals can a person control? | rhythms, P300, SSVEP, firing rates, reference | 3 |
| 4 Self-test | Will you still know it in a week? | recalling instead of rereading | 4 |
| 5 Raw data | What's in the file, and what doesn't belong there? | units, typical troublemakers | 5 |
| 6 Preprocessing | What do codes, filters and references change? | meaning of a code, average reference | 6 |
| 7 Epochs | Which pieces do you keep? | baseline, peak-to-peak rule | 7 |
| 8 ERD/ERS | How do you see a rhythm get quieter? | power first, wavelets, percent | 8 |
| 9 ERPs | How do you find 5 µV in 20 µV of noise? | averaging, √N and its limits | 9 |
| 10 Feature table | What may stand in one row? | one epoch alone, logarithm | 10 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2, 3.3 | **Milestone 3** |
| 4 | §4 | – | 4.1 | **Milestone 4** |
| 5 | §5 | – | 5.1 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | 8.1 | 8.2 | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9** |
| 10 | §10 | – | 10.1 | **Milestone 10**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ You take the mean of 25 independent values, each with a standard deviation of 10. What's the standard deviation of the mean?
2. ✏️ What does a band-pass filter from 8 to 30 Hz do with a signal that slowly climbs over ten seconds?
3. ✏️ Why can't an online BCI use a filter that runs forward and then backward over the signal?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Where the signals come from | Buzsáki, Anastassiou & Koch 2012, "The origin of extracellular fields and currents", *Nature Reviews Neuroscience* 13 | the first half |
| BCI signals | Wolpaw & Wolpaw (eds.), *Brain–Computer Interfaces: Principles and Practice* | the chapters on signal origins |
| Wavelets, power, baselines | Mike X Cohen, *Analyzing Neural Time Series Data* | the chapters on Morlet wavelets and baseline |
| The MNE objects | MNE-Python tutorials | "Overview of MEG/EEG analysis with MNE-Python" |

---

# Part B — Concepts

**The example.** Noa is an invented person in an invented lab. Noa wears a cap with a few electrodes. Sometimes a beep sounds. Sometimes an arrow appears, and Noa imagines closing the left or the right hand. Everything Noa's electrodes show in this document is simulated.

---

## 1. Whose voice do you hear on the skin?

*prepares **Milestone 1***

**The question.** Noa's brain has tens of billions of nerve cells, each one a tiny electrical device. Two centimetres above them, a piece of metal lies on the skin and measures a few millionths of a volt. Whose voice is that?

### 1.1 Two kinds of electricity in one cell

A nerve cell is a small battery. Its inside is about 70 mV more negative than the outside. Two very different things happen to this voltage:

- **The spike (action potential).** If the cell is excited strongly enough, the voltage jumps up by about 100 mV and comes back. All this takes about one millisecond. The spike runs along the cell's cable, the *axon*, to other cells. It's the message: always the same size, either there or not.
- **The slow signal (postsynaptic potential).** When a message arrives at the contact point with the next cell, the *synapse*, channels open there and a current flows into or out of this cell. Its voltage changes only by a millivolt or less, but for ten to a hundred milliseconds. Thousands of these small changes add up. If the sum is high enough, the cell sends a spike itself.

So the spike is large and short, and the slow signal is small and long. Which one do you see on the skin? Most people guess the spike. It's the other one.

### 1.2 Why you can't hear the spikes

An electrode on the skin is far away from every single cell, so it hears only the *sum* of very many. And cells never work in perfect step. Let a thousand cells react to the same beep, each with a delay of its own, scattered by about 5 ms. I added them up:

![Left: one cell's spike lasts a millisecond and goes up and down, its slow signal lasts tens of milliseconds. Right: the sum of 1,000 spikes is almost zero, the sum of 1,000 slow signals keeps 89 percent of the possible height.](img/sum.svg)

The slow signals are longer than the differences between the cells. So they overlap, and the sum reaches 89 % of what perfect step would give. The spikes last only one millisecond. Hardly two of them meet, and where they do, the upward part of one often meets the downward part of another. Only 2 % is left.

So here's the first rule: **EEG shows the slow input signals of the cells and not their spikes.** What you see is rather what an area *receives* than what it *sends*.

### 1.3 Who adds up?

Overlap in time isn't enough. The currents must also point in the same direction.

When current flows into a cell at one end, it must leave the cell at another place. So for a moment, the cell is a small battery with a plus end and a minus end, a **dipole**. Now imagine a stadium in which everybody holds up such a battery. If everybody holds it in a random direction, the sum is almost zero. If all of them point upward, the sum is huge.

Many cells in the brain look like balls with threads in all directions. Their little batteries cancel out. But the **pyramidal cells** of the cortex, the brain's outer layer, have one long thread (the *apical dendrite*), and they all stand side by side like trees in a forest, at a right angle to the surface. They all point in the same direction. That's why EEG mostly means: pyramidal cells.

How much does working in step bring? Take $N$ cells that each contribute one unit:

- **All in step:** the contributions add up to $N$.
- **Everybody for themselves:** each contribution is sometimes plus and sometimes minus. Then not the values add up but the variances, as for coin tosses. The typical size of the sum is $\sqrt{N}$.

Now a calculation that changes how you look at EEG. An area has 100 million cells. 1 % of them work in step, and the other 99 % do what they want:

| Group | Cells | Typical sum |
|---|---|---|
| in step | 1 million | 1,000,000 |
| the others | 99 million | $\sqrt{99000000}$, about 10,000 |

One per cent of the cells is a hundred times louder than the other 99 %! So the size of an EEG signal tells you little about *how much* an area works. It tells you **how much of it works in step**. Keep this in mind for Section 3: when Noa imagines a movement, a rhythm gets *quieter*, although the area has more to do.

### 1.4 What arrives on the skin

The brain, the skull and the skin all conduct electricity. So the currents of a dipole spread through the whole head. That's called **volume conduction**. How large is the voltage at a distance $r$?

Start with a single point that sends a current $I$ into a material with the conductivity $\sigma$. The current spreads over a sphere, and its area grows with $r^2$. The voltage that belongs to this falls with the distance:

$$V = \frac{I}{4 \pi \sigma r}$$

A dipole has two such points, one with plus and one with minus, and they almost cancel. What remains is the small difference between "a bit nearer" and "a bit farther". If the points lie $d$ apart and the electrode is directly above, then

$$V = \frac{I}{4 \pi \sigma} \left( \frac{1}{r - d/2} - \frac{1}{r + d/2} \right)$$

The bracket is $d / (r^2 - d^2/4)$. The electrode is much farther away than $d$, so the last term hardly matters:

$$V \approx \frac{I d}{4 \pi \sigma r^2}$$

The product $p = I d$ is the strength of the dipole. For an electrode that isn't directly above, a factor $\cos\theta$ comes in, where $\theta$ is the angle between the dipole and the direction to the electrode. Exactly beside the dipole, the voltage is zero.

Now with numbers. A piece of cortex in which some hundred thousand cells work in step has about $p = 50$ nA·m. The conductivity of brain tissue is about 0.33 S/m. At a distance of 7 cm, you get 2.5 µV. At 2 cm, it's 30 µV. So you understand why EEG is measured in millionths of a volt: the source itself isn't weak, but the **distance counts squared**.

### 1.5 Why everything looks blurred

**The question.** Two pieces of cortex lie 2 cm apart, and both are active. Can you see that there are two?

Move the electrode sideways along the skin, by $x$, above a dipole at the depth $h$ that points upward. Distance and angle both change, and together they give

$$V(x) \propto \frac{h}{(x^2 + h^2)^{3/2}}$$

Where has the voltage fallen to one half? At $x = 0.77 h$. So the whole hill is about $1.5 h$ wide. That's a rule of thumb you can use for every electrode, on the skin or in the brain: **the blur is about one and a half times as wide as the distance to the source.**

![Two sources 2 cm apart. With a sensor 3 mm away, you see two separate narrow peaks. With a sensor 2 cm away, you see one wide hill.](img/blur.svg)

On the left, the sensor is 3 mm away: two sources, two peaks. On the right, it's 2 cm away: one wide hill. And the real head is worse than this picture. The skull conducts much worse than the brain, perhaps 20 to 80 times. The current avoids it, spreads sideways under it, and comes out smeared.

That's why EEG has a poor **spatial resolution**. It isn't a fault of the electrodes, and you can't repair it by using more of them.

### 1.6 Fast, small, and surrounded by giants

The electrical field needs no time to reach the skin. Whatever happens in the cortex is visible on the skin in the same millisecond. So EEG has an excellent **temporal resolution**: poor in the question "where?", excellent in the question "when?".

And it has loud neighbours:

| Source | Typical size on the skin | How it looks |
|---|---|---|
| Brain | 10–50 µV, seldom 100 | rhythms and irregular waves |
| Blink | 100–300 µV at the forehead | a hill, a few tenths of a second long |
| Jaw and neck muscles | 10 to several hundred µV | dense, thorny, above about 20 Hz |
| Power line | 1 to several hundred µV | a perfectly regular sine at 50 or 60 Hz |

Why is a blink so large? The eyeball is a battery, too: its front is positive compared with its back. When the eyelid slides over it, or the eye turns, this battery moves, and it's large and close to the forehead. And muscles? They send spikes, like nerve cells. But their fibres are large, lie directly under the skin, and fire together.

**🔒 Milestone 1 — your own words.** Close this document and explain to a friend who studies history why a piece of metal on the head sees *slow signals of pyramidal cells in step*, and nothing else. Your explanation should survive these questions: Why not the spikes, they're much larger? Why not the cells in the middle of the brain? If I glue on 1,000 electrodes, will I see single cells? Draw your own picture of the path from the cell to the amplifier, and write down at each station what gets lost.

**A reviewer would ask:** "How do you know that this signal comes from the brain at all?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — A piece of cortex has 4 million pyramidal cells, and each one contributes 1 unit. (a) All of them work independently of each other. How large is the sum, typically? (b) Now 0.5 % of them work in step, and the rest independently. How large is the part in step, and how many times louder is it than the rest? (c) Noa falls asleep, and the share in step rises to 2 %. By which factor does the amplitude rise? Did more cells become active? (d) In another area, all cells work in perfect step, but each one points in a random direction. What do you see on the skin?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Which of these can you see in the EEG, and why (not)? (a) One cell that fires 200 spikes per second. (b) 5 cm² of cortex directly under the skull, in step. (c) A deep cluster of cells that point in all directions, in perfect step. (d) Noa looks to the left.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3, 1.4, 🔥 1.5 and 🔥 3.6 (Part D).

---

## 2. Which window into the brain?

*prepares **Milestone 2***

**The question.** There are caps, magnets, light sensors, and electrodes in the brain. Every paper says that its method is the best one. How do you compare them?

### 2.1 Three questions for every method

You don't have to learn a list by heart. Three questions tell you almost everything:

1. **What is measured?** Electrical currents, their magnetic field, or the blood supply?
2. **How far away is the sensor?** You know the rule of thumb now: the blur is about 1.5 times as wide as the distance.
3. **How fast is the thing that's measured?** A field is there at once. Blood takes its time.

And then the fourth question, which decides in practice: what does it cost the person?

### 2.2 The slow one: blood

Active cells need more oxygen. A few seconds later, the body sends more fresh blood than necessary to this place. Fresh blood has another colour than used blood. You know this from a torch behind your hand: red light shines through tissue. So you can send near-infrared light through the skull, catch it 3 cm beside the lamp, and measure the colour of the blood in between. That's **fNIRS**.

The light only reaches the outer one or two centimetres. And the blood is slow: its answer to one short activity reaches its top after about five to six seconds and is gone after more than ten. The method can be as exact as you like, it can't be faster than what it measures. On the other hand, it doesn't care about electrical noise.

### 2.3 The magnetic one

Every current has a magnetic field around it, and Noa's brain is no exception. It's only incredibly weak: several hundred million times weaker than the magnetic field of the Earth. To measure it (**MEG**), you need a special room and very sensitive sensors, and Noa has to sit still.

What do you gain? The skull doesn't disturb a magnetic field, so this blur is missing. What do you lose? The field of a dipole that points straight outward cancels outside the head. MEG mainly sees the cortex in the *walls* of the folds, where the cells lie parallel to the skin. EEG sees both, but more blurred. So the two methods don't simply differ in quality. They see different parts.

### 2.4 Electrodes inside the head

If distance is the problem, go nearer:

- **On the surface of the brain (ECoG).** The skull has to be opened, but the electrodes don't go into the tissue. They're 1 to 3 mm away from the cells. Use the rule of thumb: the blur is now a few millimetres wide instead of several centimetres, and the signals are many times larger. So you can also hear fast, weak rhythms that disappear in the noise on the skin.
- **Inside the cortex (microelectrode arrays).** Needles about one millimetre long stand between the cells. If a tip is nearer than about a tenth of a millimetre to a cell, it hears *single spikes* of this cell. That's the message itself, not only its echo. But a tenth of a millimetre also means: if the brain moves a little, or a scar grows around the needle, this cell is gone.

The price is an operation, with a risk of bleeding and infection. And there's a second price that's easy to forget: a small array covers a few square millimetres. You have a microscope, but only at one place. A cap sees everything, but like through frosted glass.

### 2.5 What does the person need?

For a BCI, the best method isn't the one with the sharpest picture. It's the one that gives *enough* information for the task at a price that the person accepts. To move a robot arm in many directions, you need many independent signals and fast ones. To answer "yes" or "no" once in a while, a single slow signal is enough. And for a healthy person who wants to play a game, nobody opens a skull.

**🔒 Milestone 2 — build the table, then use it.** Take the five methods of your brief and ask the three questions first, without looking anything up. Write down what you *expect* for the resolution in space and in time. Then find real numbers in at least two sources, with one lab or company each. Where were you wrong by more than a factor of three, and why? At the end, write one sentence: which of these windows would you like to work with for four years, and what speaks against it?

**A reviewer would ask:** "Why do you need this method for your question, and not a simpler one?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — The areas of two fingers lie 8 mm apart. Rule of thumb: you can separate two sources if the blur isn't wider than the gap between them. (a) How near must the sensor be? (b) Is that possible with electrodes on the skin (about 2 cm from the cortex) or on the brain (about 2 mm)? (c) Somebody suggests 1,000 electrodes on the skin instead of 64. Does that help with the fingers? (d) Hands, feet and tongue have areas that lie many centimetres apart. What does this mean for a BCI with a cap?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — A yes/no BCI uses blood signals. An answer needs 5 s to appear and 10 s to disappear again. How many answers per minute are possible? Another BCI uses EEG and needs 3 s per answer. Name a user for whom the slow one is still better.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 2.4 (Part D).

---

## 3. Which signals can a person control?

*prepares **Milestone 3***

**The question.** A BCI needs a signal that changes when Noa *wants* something, or when Noa *looks* at something. Which ones are there?

### 3.1 Rhythms: loud means idle

If very many cells work in step, they usually do it in a rhythm. The rhythms have names by their frequency. The borders are a convention, and every book draws them a little differently:

| Name | About | Typical for |
|---|---|---|
| delta | 0.5–4 Hz | deep sleep |
| theta | 4–8 Hz | drowsiness, memory |
| alpha | 8–13 Hz | eyes closed, back of the head |
| beta | 13–30 Hz | muscles held still, alert |
| gamma | above 30 Hz | local processing, hard to see through the skull |

Think of a choir before the concert. As long as nobody has anything to do, people fall into step and hum together. You can hear it outside the building. When the rehearsal starts, every group works on its own part. Inside, more happens than before, but outside you hear only a murmur.

That's what Noa's brain does. With closed eyes, the visual area has nothing to do and hums at about 10 Hz. When Noa opens the eyes, the hum breaks down. You know the reason from Section 1.3: not less activity, but less *step*.

### 3.2 Imagined movement

The area for movement is a strip from ear to ear over the top of the head. Every part of the body has its place on it: the feet in the middle, the hands at the sides, the face further down. And the nerves cross on their way: **the left side of the brain moves the right hand**.

At rest, each hand area hums, too, with about 8–12 Hz (**mu rhythm**) and with a beta rhythm. If Noa moves the right hand, or only *imagines* it, the left hand area starts to work, and its hum gets quieter. This is called **event-related desynchronization**, ERD. After the movement, the beta rhythm often comes back louder than before for a moment: **event-related synchronization**, ERS.

For a BCI, that's a gift. Noa doesn't have to move, doesn't need a screen with flashing lights, and can choose freely between "left" and "right". The price: Noa must practise, and the difference is small compared with the noise. For some people, it hardly exists.

### 3.3 The surprise

Noa hears *beep, beep, beep, boop, beep*. Only the "boop" counts. About 300 ms after it, a broad positive wave appears over the back half of the head. It's called **P300**. It comes when something *rare* happens that Noa was *waiting for*. It hardly depends on whether it's a sound, a picture or a touch.

A speller uses this: letters flash up one after the other. Noa looks at the "K" and waits for it. Each time the K flashes, a P300 follows. The BCI only has to find out after which letter the surprise came. Noa needs almost no training, because surprise works by itself.

### 3.4 The echo of the light

If a light flickers 12 times per second and Noa looks at it, the visual area flickers along: in the EEG at the back of the head, there's a peak at exactly 12 Hz, and often at 24 and 36 Hz as well. It's called **SSVEP**, steady-state visually evoked potential. With four lights and four frequencies, the BCI can see which one Noa is looking at.

It's the fastest of the three methods with a cap, because the frequency is known in advance, and a narrow peak is easy to find. The price: looking at flickering lights is tiring, and Noa must be able to move the eyes.

### 3.5 Single cells with a favourite direction

With electrodes inside the cortex, you can hear single cells of the hand area. They have a surprising habit. Each of them fires most for one **preferred direction** of the movement, and the less, the further the movement points away from it. Draw the firing rate against the direction, and you get a cosine:

$$r = b + m \cos(\theta - \theta_p)$$

$b$ is the average rate, $m$ tells how strongly the cell reacts, $\theta$ is the direction of the movement, and $\theta_p$ is the cell's preferred direction.

One cell alone isn't enough. If it fires with a medium rate, the movement could go to its left or to its right. But many cells can vote. Each one votes for its own favourite direction, and its vote counts as much as its rate lies above its average. For two cells with the favourites "right" and "up", $b = 20$ and $m = 15$:

| Movement | Cell "right" | Cell "up" | Votes |
|---|---|---|---|
| to the right (0°) | 35 | 20 | 15 right, 0 up |
| 30° | 33 | 27.5 | 13 right, 7.5 up |
| up (90°) | 20 | 35 | 0 right, 15 up |

Look at the line with 30°. The arrow "13 to the right and 7.5 upward" points to exactly 30°. This is called the **population vector**, and it was one of the first ways to read a movement from the brain. Today's decoders are better, but they still use the same idea: many cells vote. That's how people can steer a robot arm with an implant.

### 3.6 Where is C3, and compared with what?

**The places.** To compare people, everybody uses the same map, the **10–20 system**. It measures the head from the root of the nose to the back of the head and from ear to ear, and puts electrodes at 10 and 20 % of these distances. The name tells you the place:

- The letter is the region: F front, C centre, P parietal (behind the centre), O back of the head, T temple.
- The number is the side: odd numbers left, even numbers right, and z for the middle line. Larger numbers are further out.

So C3 lies over the left hand area, and Cz is on top of the head.

**The reference.** A voltage always needs two points. "The voltage at C3 is 12 µV" is half a sentence. Compared with *what*? It's like the height of a mountain: 2,000 m above the sea, but only 800 m above the village. Every EEG channel is a *difference* between its electrode and a reference, for example an electrode at the ear. If something happens at the reference, it appears in **all** channels, with the opposite sign.

**🔒 Milestone 3 — four signals, one scheme.** Describe each of the four BCI signals with the same five questions: What must the person do? What happens in the brain, in one sentence about cells? Where do you look for it, and with which electrodes? In which form do you see it (power, a wave after an event, a peak in the spectrum, a rate)? What's the weak point? Then compare your texts on ERD and on P300: in one of them, the signal gets *smaller* when something happens. Could a reader explain why?

**A reviewer would ask:** "Is this signal from the brain, or from the eyes that look at the target?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — Four cells have the preferred directions 0° (right), 90° (up), 180° (left) and 270° (down). Each one has $b = 20$ and $m = 15$ spikes per second. During a movement, you measure 12.5, 33, 27.5 and 7 spikes per second. (a) How much does each rate lie above or below the average? (b) Add up the votes: how much to the right, how much upward? In which direction does Noa move? ($\tan 60° = 1.73$) (c) Which rate would the second cell have if Noa moved straight down? (d) You only have 100 ms to decide. How many spikes does the second cell send in this time? Why is that a problem?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — (a) Where are F4, Oz, P3 and T7? (b) You may use only three electrodes. Which ones do you take for: an imagined movement of the right hand, a flickering light, a surprise?

**✏️ Exercise 3.3** · *Milestone 3 · quick* — Measured against the left ear, three electrodes have A = 12, B = 7 and C = 2 µV. Somebody uses C as the reference instead. Which values do they see? Which statements about A, B and C remain true with any reference?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.4, 3.5 and 🔥 3.6 (Part D).

---

## 4. Will you still know it in a week?

*prepares **Milestone 4***

### 4.1 Reading feels like knowing

After reading Section 1 twice, everything sounds familiar. That's the problem. Your head confuses "I recognise this" with "I can explain this". In a well-known experiment (Roediger and Karpicke, 2006), students learned a short text. One half read it twice. The other half read it once and then tried to write down what they remembered. Five minutes later, the readers were better. One week later, it was the other way round: the ones who had tested themselves remembered 56 % of the text, and the readers 42 %.

That's why your brief asks for a test *after a week*. On the same day, you'd test your short-term memory.

### 4.2 Questions that find gaps

A good question can't be answered by recognising a word. Here are four types, with examples from another topic, cooking:

| Type | Weak | Good |
|---|---|---|
| Why? | What is yeast? | Why does dough rise more slowly in the fridge? |
| What if? | How long do you bake bread? | You take half of the dough. Does it need half of the time? |
| Compare | What is baking powder? | When would you take baking powder instead of yeast? |
| Calculate | – | 500 g of flour need 325 g of water. How much do 180 g need? |

Write the answers on the same day, while you can check them. After a week, give yourself points honestly: half an answer is half a point.

**🔒 Milestone 4 — 15 questions.** At least five "why" questions, three "what if" questions and two small calculations. Each of the Sections 1 to 3 should appear. Choose the questions that *you* find unpleasant.

**✏️ Exercise 4.1** · *Milestone 4 · quick* — Make these questions better: (a) "What does ERD mean?" (b) "Is EEG fast?" (c) "Name the five rhythms."

> ➡️ **Checkpoint: you now have everything for Milestone 4.**

---

## 5. What's in the file, and what doesn't belong there?

*prepares **Milestone 5***

### 5.1 Read the label first

A recording is a large table: one row per electrode, one column per moment. Everything else is the label, and MNE keeps it in `raw.info`. Look at it before you plot anything:

- **Sampling rate** (`sfreq`): it decides which frequencies can exist in your data ([B01, Section 2.3](../B01_signals-dsp-fundamentals/CONCEPTS.md)).
- **Filters of the amplifier** (`highpass`, `lowpass`): something may have been removed already. You can't bring it back.
- **Channel types:** are there channels for the eyes or the heart between the EEG channels? They mustn't go into an average reference.
- **Units:** MNE calculates in **volts**. A brain signal of 50 µV is stored as 0.00005. If you print a value and expect microvolts, you're wrong by a factor of a million.
- **Names:** files often write electrode names in their own way, for example with dots. A montage only finds its positions if the names are spelled exactly as it expects. MNE has a small helper for your dataset (`eegbci.standardize`).

### 5.2 Look before you calculate

Most disasters are visible to the naked eye within ten seconds. Learn these shapes:

![Six simulated traces of four seconds: a calm 10 Hz rhythm, two blinks as large hills, a dense burst of muscle activity, a slow wave from sweat or a cable, a regular thick band from the power line, and a loose electrode that jumps and creeps back.](img/gallery.svg)

- **Blink:** the same hill again and again, largest at the forehead, weaker towards the back.
- **Muscles:** dense and thorny, often at the temples and the neck. It contains all frequencies above about 20 Hz, so a filter for the beta band doesn't remove it.
- **Slow waves:** sweat, breathing, a cable that's being pulled. They're often larger than everything else, but a high-pass filter removes them well.
- **Power line:** too regular for a brain.
- **Loose electrode:** sudden jumps at *one* electrode. The brain can't do that. Its fields are smooth, so neighbours always see something similar.

The last sentence is a tool. If one electrode shows something that none of its neighbours shows at all, don't trust it. And if two neighbours show *exactly* the same, don't trust them either: gel has probably run between them, and you have one electrode with two names.

**🔒 Milestone 5 — your first report.** Look at all channels for at least a minute, with a fixed scale. For each strange thing, write down: when, at which electrodes, which shape, and your guess. Where in the recording does it happen, at random or always at the same moment of the task? Which of these things will your filter remove, and which ones not?

**A reviewer would ask:** "Did you look at the raw data?"

**✏️ Exercise 5.1** · *Milestone 5 · quick* — What is it, and would a high-pass filter at 1 Hz remove it? (a) A hill of 200 µV at the front electrodes, 0.3 s long. (b) A thick, thorny band at both temples while Noa swallows. (c) A line that climbs by 300 µV within ten seconds. (d) A perfectly regular fine wave on all electrodes. (e) A channel that's exactly zero all the time.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. Codes, filters and the reference

*prepares **Milestone 6***

### 6.1 A code means nothing without its run

In the invented lab, the program writes "1" into the file whenever an arrow appears to the left. On another day, a student uses the same program for a different task, and "1" now means "feet". Nothing in the file warns you. The code is only a number, and its meaning stands in the description of the experiment.

So never translate codes for the whole dataset at once. Translate them *per run*, by a small table that you write yourself. Then count: does every class appear as often as the description promises?

### 6.2 Every filter costs something

You know the tools from [B01, Section 8](../B01_signals-dsp-fundamentals/CONCEPTS.md). Now you have to decide. Four questions help:

1. **What do I want to see?** Take the lowest and the highest frequency of your signals, and leave a margin on both sides, because a filter has no sharp edges.
2. **What do I want to lose?** Slow waves below, muscles and the power line above.
3. **What does the low edge cost?** A high-pass doesn't only remove drifts. It also bends slow brain waves, such as the P300. For a rhythm at 10 Hz, that's harmless.
4. **Offline or online?** For an analysis afterwards, a filter without delay (forward and backward) is fine. But it uses the future, so nobody could do the same thing live.

And one rule about the order: filter the **long recording first**, then cut it into pieces. Every filter needs time to settle at the edges. If you filter short pieces, each of them has two bad edges.

### 6.3 The average as a reference

**The question.** The reference at the ear picks up something, for example a bit of muscle activity. Now it's in all channels. How do you get rid of it?

Here are four electrodes at one moment. The brain produces +6, +2, 0 and −4 µV. The reference electrode adds the same 50 µV to everybody:

| Electrode | Brain | Measured | Minus the mean (51) |
|---|---|---|---|
| A | +6 | 56 | +5 |
| B | +2 | 52 | +1 |
| C | 0 | 50 | −1 |
| D | −4 | 46 | −5 |

If you subtract the mean of all electrodes at this moment, the 50 µV are gone. What's left isn't exactly the brain column: everything is 1 µV lower, because the mean of the brain signals was 1. So the **average reference** doesn't give you "the truth". It gives you every electrode *compared with the whole head*. With many electrodes, spread over the whole head, the mean of the brain signals is small, and the error is small, too.

The weak point is obvious: **one bad electrode goes into the mean, and the mean goes into everybody.** If one of 64 electrodes jumps by 320 µV, all others move by 5 µV in the opposite direction. That's as much as a whole ERP.

**🔒 Milestone 6 — three decisions with reasons.** First the mapping: where does the description say what each code means in *these* runs? Then the filter: answer the four questions above for mu and beta rhythms and for this recording. At which frequency is the power line in the country of the recording, and do you still need a notch filter after your band-pass? Finally, the physics of re-referencing: what's the same before and after, for any two electrodes? What must be true about your channels before you take the mean?

**A reviewer would ask:** "Which reference did you use, and were bad channels removed before?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Eight electrodes. Only C3 sees brain activity: −8 µV. The seven others would show 0. The reference electrode has +20 µV of its own, so every measured value is 20 µV too low. (a) Which eight values do you measure? (b) Calculate the average reference. Which values do C3 and the others have now? Why not exactly −8 and 0? (c) Now one of the other seven electrodes is loose and shows +140 instead of −20. Calculate the average reference again. What happened to C3 and to the six healthy ones? (d) In which order do you do the steps "mark bad channels" and "average reference"?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 3.6 (Part D).

---

## 7. Cut it into pieces, and throw some away

*prepares **Milestone 7***

### 7.1 Epochs

An **epoch** is a piece of the recording around one event, for example from one second before the arrow to four seconds after it. All epochs have the same length, so you can stack them like sheets of paper: epoch × electrode × time. Time zero is the moment of the arrow. From now on, you can ask what happens *on average* 0.5 s after an arrow.

### 7.2 Subtracting the baseline

Each channel has an offset that changes slowly and has nothing to do with the arrow. If you want to compare waves after an event, subtract the mean of the time *before* the event, the **baseline**. Then every epoch starts at about zero.

But subtracting isn't free. Whatever happens in the baseline by accident, a blink for example, is now subtracted from the whole epoch. And the baseline is only a short piece, so its mean is uncertain, and this uncertainty goes into every point of the epoch.

When does it make sense? Ask: *is there an offset at all, and would it disturb my question?* For a wave after an event, yes. For the *power* of a rhythm, an offset of the signal doesn't matter, because a band-pass has already removed it. For power, there's another kind of baseline. It comes in Section 8.3.

### 7.3 The rejection rule

Some epochs contain a blink or a jump. The simplest rule: in each channel, take the largest value minus the smallest one in the epoch, the **peak-to-peak** value. If it's above a limit in any channel, throw the epoch out. Since it's a difference, an offset doesn't matter.

How many epochs does that cost? Suppose Noa blinks 15 times per minute at random moments, and an epoch is 5 s long. Then an epoch contains 1.25 blinks on average, and the share without any blink is $e^{-1.25} = 29$ %. **You'd lose 71 % of the data.** If Noa tries not to blink and blinks five times per minute, you still lose 34 %. So shorter epochs, a higher limit for the front electrodes, or a method that *removes* blinks instead of epochs (project 11) are all worth thinking about.

### 7.4 A rule that throws out is a judge

From [project 03, Section 5.3](../03_data-cleaning-messy-retail-sales/CONCEPTS.md), you know that every filter is a classifier, and it makes mistakes in both directions. Here's what that means for epochs. Suppose that Noa's eyes follow the arrows, and further to the left than to the right. Then the rule throws out more "left" epochs. Afterwards, the classes aren't equally large any more. And the remaining "left" epochs are special ones: those in which Noa *didn't* look at the arrow.

That's why your brief asks for a table *per class*. A rejection that hits both classes equally costs you only data. A rejection that hits one class more often can change your result.

**🔒 Milestone 7 — the log.** Before you choose a limit: what's the typical peak-to-peak value of a good epoch in your data, and where's the gap between good and bad? How many epochs remain per class with three different limits? Which electrodes cause most rejections, and do you need these electrodes for your question? And look again at your time window: for which of your analyses would you subtract a baseline?

**A reviewer would ask:** "How many trials per condition were left, and for the worst participant?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — Smallest and largest value per epoch in µV. The limit is 100 µV peak to peak.

| Epoch | Arrow | Fp1 | C3 |
|---|---|---|---|
| 1 | left | −20 / 35 | −15 / 20 |
| 2 | right | −30 / 160 | −25 / 30 |
| 3 | left | −60 / 45 | −30 / 25 |
| 4 | right | −40 / 30 | −48 / 49 |
| 5 | left | 250 / 310 | −20 / 10 |
| 6 | right | −25 / 20 | −70 / 65 |

(a) Which epochs are thrown out, and which electrode is the reason? (b) Make the table "epochs per class before and after". (c) Epoch 5 has values above 250 µV. Why does it stay? (d) For your question, you only need C3 and C4. Fp1, at the forehead, causes two of three rejections. Name two things you could do, and what each one risks.

**✏️ Exercise 7.2** · *Milestone 7 · quick* — An epoch has the values 8, 9, 7 before the beep and 10, 14, 11 after it. (a) Subtract the baseline. (b) In another epoch, the values before the beep are 8, 90, 10, because of a short jump of the electrode. The values after the beep are the same as before. What does this epoch look like after the subtraction?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.3 and 🔥 7.4 (Part D).

---

## 8. A rhythm that gets quieter

*prepares **Milestone 8***

### 8.1 Power first, then the average

**The question.** When Noa imagines a movement, the 10 Hz rhythm gets weaker. So you average 60 epochs to see it better. And you see nothing. Why?

![Three single trials show a 10 Hz rhythm that gets weaker after the cue. The average of 60 such signals is almost a flat line. The average of their powers clearly shows the decrease.](img/induced.svg)

The rhythm doesn't know about the arrow. In one epoch, a wave is just going up when the arrow appears, in the next one it's going down. Average many such waves, and they cancel out. With 60 epochs, only about an eighth of the amplitude is left ($1/\sqrt{60}$).

The remedy is the order of the steps: first calculate the **power** of each single epoch, then average the powers. Power doesn't know up or down. It's always positive, so nothing can cancel.

This gives you two kinds of brain answers. An answer that always comes at the same moment with the same shape, such as the P300, is called **evoked**: average the signals. A change in the strength of a rhythm is called **induced**: average the powers.

### 8.2 When, and at which frequency?

You want to know the power at 10 Hz *at this moment*. But a single moment has no frequency. You need to look at a few waves. So take a small piece of a 10 Hz wave, lay it on the signal, and measure how well it fits. Then move it forward a little. This piece is called a **Morlet wavelet**: a complex wave under a bell curve.

$$w(t) = e^{i 2 \pi f t} \cdot e^{-t^2 / (2 s^2)}$$

$f$ is the frequency that you ask for, and $s$ is the width of the bell. The complex wave is the trick from [B01, Section 1](../B01_signals-dsp-fundamentals/CONCEPTS.md): sine and cosine together, so the phase doesn't matter.

How wide should the bell be? People usually give the number of waves, $n$, that fit under it:

$$s = \frac{n}{2 \pi f}$$

For $f = 10$ Hz and $n = 5$, that's $s = 80$ ms. And now the price. A bell of the width $s$ in time has a width of $1/(2 \pi s)$ in frequency:

| Frequency | Waves | Width in time (±) | Width in frequency (±) |
|---|---|---|---|
| 10 Hz | 5 | 80 ms | 2.0 Hz |
| 10 Hz | 7 | 111 ms | 1.4 Hz |
| 20 Hz | 5 | 40 ms | 4.0 Hz |
| 20 Hz | 10 | 80 ms | 2.0 Hz |

**You can have a sharp "when" or a sharp "which frequency", but not both.** No software can change this. It's the same rule as with the window length in B01, only for every frequency separately. With a fixed number of waves, low frequencies get long wavelets, and high frequencies short ones.

Two practical consequences. First, everything in such a picture is smeared in time. An effect seems to start earlier than it really does. Second, at the edges of the epoch, half of the wavelet hangs in the air. So cut longer epochs than you want to show, and throw the edges away.

### 8.3 Percent of what?

Noa has 20 µV² at C3, and somebody else has 4 µV². The size depends on the thickness of the skull, on the gel, and on how deep the folds are. All this has nothing to do with imagination. So compare each electrode with *itself* just before the cue:

$$\text{change} = \frac{P - B}{B}$$

$P$ is the power during the task, and $B$ is the power in the baseline. If Noa goes from 20 to 12, that's −40 %. If the other person goes from 4 to 2.4, that's −40 %, too, although the difference in µV² is five times smaller. A percentage also makes different frequencies comparable, because low frequencies always have more power.

Many papers use **decibels** instead: $10 \log_{10}(P/B)$. Half the power is −3 dB, twice the power is +3 dB. The logarithm treats "half" and "twice" as equally large steps. In percent, they're −50 and +100, and a decrease can never be more than −100.

One more trap: average first or divide first? If you calculate the percentage for every single epoch and then the mean, a few epochs with an accidentally tiny baseline dominate everything. It's safer to average the powers over the epochs first, and then divide once.

### 8.4 Left against right

If the rhythm gets weaker at C3 *and* at C4 by the same amount, that may be attention, or Noa opened the eyes a bit wider. It says nothing about the hand. What you're looking for is a **difference between the two sides that turns around with the task**: for the right hand, C3 (left side) falls more, and for the left hand, C4 does. So always look at both electrodes and both tasks. That's four numbers, and only their pattern is an answer.

**🔒 Milestone 8 — checked, not assumed.** Before you plot: which sign do you expect at C3 and at C4, for each hand? Which wavelet do you choose for 10 Hz, and which for 20 Hz, and why? Where does your baseline end, if the wavelet smears by about $s$? Then define *before looking* what you count as "shows the textbook pattern", and apply it to all five people. What can be different in the people who don't show it? Before you write "no ERD", which neighbours and which frequencies did you check?

**A reviewer would ask:** "Is the effect still there if you show every participant, and not only the best one?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — Noa imagines the right hand. Mu power before and during the task: C3: 20 and 11 µV², C4: 30 and 27, Cz: 12 and 12. (a) Calculate the change in percent at each electrode. (b) Which electrode is on the opposite side of the hand? Does the pattern fit? (c) Another person has 4 and 2.4 at C3. Somebody says: "Noa loses 9 µV² and the other one 1.6, so Noa's ERD is almost six times as strong." What do you answer? (d) What do −50 % and +100 % have in common?

**✏️ Exercise 8.2** · *Milestone 8 · quick* — A wavelet with 5 waves at 10 Hz smears by ±80 ms and ±2 Hz. (a) What are the two numbers at 20 Hz with 5 waves? (b) How many waves do you need at 20 Hz to get ±80 ms again? What do you gain and lose by that?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.3, 8.4, 🔥 1.5 and 🔥 8.5 (Part D).

---

## 9. A small answer in loud noise

*prepares **Milestone 9***

### 9.1 Why averaging works

**The question.** Noa's brain answers every beep with a small wave, 5 µV high. Everything else in the signal, the noise, has a spread of 20 µV. In a single epoch, you can't see the answer. How many beeps do you need?

Every epoch contains the same answer $a$ plus a different random value. Average $N$ epochs:

- The answer is the same every time. Its average is still $a$.
- The random values are sometimes positive and sometimes negative. The mean of $N$ independent values has a spread of $\sigma/\sqrt{N}$.

So the **signal-to-noise ratio** grows like this:

$$\text{SNR} = \frac{a}{\sigma / \sqrt{N}} = \sqrt{N} \cdot \frac{a}{\sigma}$$

| Beeps | Noise left | SNR |
|---|---|---|
| 1 | 20 µV | 0.25 |
| 16 | 5 µV | 1 |
| 64 | 2.5 µV | 2 |
| 256 | 1.25 µV | 4 |

The root is hard work: **for twice the quality, you need four times as many beeps.** And it's the reason why a P300 speller can't be fast: it has to flash every letter several times.

### 9.2 What is the noise, and how do you measure it?

In real data, nobody tells you $a$ and $\sigma$. You have to estimate them, and there's more than one way:

- **Noise from the time before the beep.** There's no answer yet, so whatever the *average* still shows there is leftover noise.
- **Noise by a trick.** Multiply every second epoch by −1, and then average. The answer cancels, and only the noise is left, with the right size.

And the signal? If you simply take the largest value of the average, you've chosen the maximum of a noisy curve. With few epochs, it's too high, because noise always has a highest point somewhere. You know this idea: the best of many is always too good ([project 09, Section 6.1](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)). The mean over a fixed time window is more honest.

### 9.3 When the root law fails

The derivation used three assumptions. Each of them can be wrong:

1. **The answer is the same every time.** But people get tired, and the answer gets weaker.
2. **It always comes at the same moment.** If it's sometimes 40 ms earlier and sometimes 40 ms later, the average becomes lower and wider. If the wave has the width $w$ (±) and the delays scatter by $j$, only the share $w / \sqrt{w^2 + j^2}$ of the height is left. For $w = 50$ and $j = 40$ ms, that's 78 %. More beeps don't help at all.
3. **The noise is random compared with the beep.** But if the beeps come at regular times and the alpha rhythm fits into this pattern, it doesn't cancel.

### 9.4 Names of the waves

Waves are named by their sign and their order or time: N1 is the first large negative wave, P2 the second positive one, and P300 is a positive wave after about 300 ms. Be careful with pictures: in some papers, negative is drawn *upward*. And the sign also depends on the reference (Section 3.6).

Sound and light take different paths into the brain, and the first station in the cortex lies at a different place. So their waves come at different times, and they're largest at different electrodes.

**🔒 Milestone 9 — measure, then compare.** Decide first how you define signal and noise, and use the same definition for every number of trials. What should your curve look like if you plot SNR against $\sqrt{N}$ instead of $N$? Does it bend at the end, and which assumption could be responsible? For the peaks: at which electrodes are they largest? By how many milliseconds do your latencies differ from the literature, and what could be the reason (the intensity, the age of the person, the filter, the delay of the loudspeaker)?

**A reviewer would ask:** "Did you choose the electrode and the time window before or after you looked?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — Noa hears 100 beeps. The answer is 6 µV high, and the noise of a single epoch is 15 µV. (a) What's the SNR of a single epoch, and of the average? (b) How many beeps do you need for an SNR of 10? (c) 36 epochs contain blinks, and you throw them out. Which SNR is left, and how many percent have you lost? (d) In the average of all 100 epochs, the time before the beep still scatters by 2.4 µV instead of the expected 1.5 µV. What could be the reason?

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Optional practice for later: 9.2 and 🔥 9.3 (Part D).

---

## 10. One row per epoch

*prepares **Milestone 10***

### 10.1 A row knows only its own epoch

In the table, one row is one epoch, and every number in the row must be calculated **from this epoch alone**. Why so strict? Later, some rows will be training data and others test data. If a number contains the mean of *all* epochs, the test rows have helped to make the training rows. You know this leak from [project 09, Section 2.3](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md).

It's fine to compare an epoch with its *own* second before the cue. That information is there in real life, too.

### 10.2 Why the logarithm of the power?

Power can't be negative, and its distribution has a long tail to the right: many small values and a few huge ones. Most simple decoders like symmetrical bells. And what happens in the brain is a *factor*, "40 % less". The logarithm turns equal factors into equal steps. [Project 07, Section 9.1](../07_feature-engineering-loan-approval/CONCEPTS.md) explains this in detail.

### 10.3 Think of the projects after this one

- **The identifiers** aren't features. But without `subject` and `run`, project 09 can't keep the right rows together.
- **The name of a column** should contain everything: electrode, band, time window. In three months, `f7` means nothing to you.
- **Count.** The number of rows per person must be the number of clean epochs in your log from Milestone 7.
- **The saved epochs** are your raw material for projects 07, 08 and 12. What a filter has removed is gone, so save them with a wide filter.

**🔒 Milestone 10 — the table.** How many cycles of the lowest frequency fit into your time window? Is that enough? Which extra electrodes do you take, and why these? Write down for each column in one sentence how it's calculated, and check each sentence for the words "all epochs". Then test your table: does the number of rows per person and class agree with the log? Do the mu columns of C3 behave as in Milestone 8?

**A reviewer would ask:** "Could this table be computed trial by trial while the person is using the system?"

**✏️ Exercise 10.1** · *Milestone 10 · quick* — Which of these may be a feature in the table? (a) The logarithm of the mu power of this epoch at C3. (b) The same number minus the mean of all epochs of this person. (c) The logarithm of the power during the task minus the logarithm of the power before the cue, both from this epoch. (d) The change in percent compared with the mean baseline of the whole run. (e) The number of the epoch in the run.

> ➡️ **Checkpoint: you now have everything for Milestone 10.** Do it, then Part C. Optional practice for later: 10.2 and 🔥 10.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why do slow signals add up on the skin, and spikes don't? (§1)
2. The amplitude of a rhythm doubles. What can you say about the activity of the area, and what not? (§1)
3. Where does the rule "blur is 1.5 times the distance" come from, and what makes it worse in a real head? (§1)
4. Which three questions do you ask about a recording method you've never heard of? (§2)
5. Why does a rhythm get quieter when an area starts to work? (§3)
6. Why can four cells tell a direction that a single cell can't? (§3)
7. What does one loose electrode do to an average reference? (§6)
8. Why is a rejection rule dangerous if it hits one class more often? (§7)
9. Why must you calculate the power before you average? (§8)
10. What do you pay for a sharper "when" in a wavelet picture? (§8)
11. Which three assumptions are behind the $\sqrt{N}$ law? (§9)
12. Why must a row of the feature table not know anything about the other rows? (§10)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **The loudest electrode is beside the source.** In the wall of a fold, the cells lie parallel to the skin. For such a dipole at the depth $h$, the voltage along the skin is proportional to $x / (x^2 + h^2)^{3/2}$.

1. What does the electrode directly above the source measure? Why, in words?
2. Sketch the curve. What do two electrodes at the same distance to the left and to the right see?
3. Where is the voltage largest? Calculate the distance for $h = 2$ cm.
4. You see a large positive value at one electrode and an equally large negative one 3 cm beside it. Where would you look for the source?

**💻 Exercise 1.4** · *Milestone 1 · optional* — **Slightly in step.** Take 10,000 cells that all hum at the same frequency. Draw their phases from a von Mises distribution (`numpy.random.Generator.vonmises`). The parameter $\kappa$ says how strongly the phases prefer one direction. With $\kappa = 0$, they're completely random.

1. How large is the sum of all cells for $\kappa = 0$? Predict first.
2. Predict, then simulate the sum for $\kappa$ = 0.1, 0.5 and 2.
3. For $\kappa = 0.1$, draw a histogram of the phases. Would you have noticed that they're in step?
4. What does this mean for the sentence "the cells of this area are synchronised"?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **How many electrodes are enough?** The skin over the brain has an area of about 600 cm². The blur of a source is about 3 cm wide.

1. How many blurred spots fit next to each other on this area?
2. How far apart are the electrodes of a cap with 64 and with 256 electrodes, if they're spread evenly?
3. To see a hill that's 3 cm wide, you need at least two electrodes per 3 cm. (It's the sampling theorem, in space instead of time.) Which of the two caps is enough?
4. A company sells 1,024 electrodes "for four times the resolution". What do you answer? What could the additional electrodes be good for after all?

**✏️ Exercise 2.4** · *Milestone 2 · optional* — **The array that gets old.** An implant hears 100 cells on the first day. Every year, it loses 20 % of the cells that are left. The error of the decoded movement is proportional to $1/\sqrt{n}$ for $n$ cells.

1. How many cells are left after 1, 3 and 5 years?
2. By which factor has the error grown after 5 years?
3. The person needs at least 30 cells. How long does the implant last?
4. Compare this with a cap that can be replaced at any time. Which numbers would you have to show a patient before the operation?

**✏️ Exercise 3.4** · *Milestone 3 · optional* — **An unfair vote.** Your electrode hears four cells again, but their preferred directions are 0°, 0°, 90° and 180°. Each has $b = 20$ and $m = 15$.

1. Noa moves to 45°. Calculate the four rates. ($\cos 45° = 0.71$)
2. Calculate the population vector. In which direction does it point? ($\tan 18° = 0.33$)
3. Why is it wrong, although no cell made a mistake?
4. Find a fair method that uses the same four rates. (Two of the cells say the same. What do you do with their votes?)

**💻 Exercise 3.5** · *Milestone 3 · optional* — **A parliament of cells.** Real cells send spikes at random: in 100 ms, a cell with the rate $r$ sends a Poisson number with the mean $0.1 r$. Simulate $n$ cells with evenly distributed preferred directions, $b = 20$ and $m = 15$ spikes per second.

1. Draw a random direction, count the spikes of 100 ms, and calculate the population vector. How large is the error, for 4 cells? Predict first.
2. Do it some thousand times for 4, 16, 64 and 256 cells. How does the median error change each time?
3. Instead of more cells, you can wait longer. Which waiting time with 16 cells is as good as 100 ms with 64 cells?
4. What does this trade mean for somebody who wants to catch a glass that's falling?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Everything or nothing.** A colleague uses a limit of 100 µV peak to peak for the rejection, and MNE stores volts.

1. They write `reject=dict(eeg=100)`. How many epochs are thrown out? Why doesn't an error message appear?
2. Another one writes `reject=dict(eeg=100e-9)`. What happens now?
3. What's the right number?
4. Both mistakes run without any error. Which two numbers in your report would have shown them?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **One channel too many.** After the average reference, 64 channels have a strange property.

1. What's the sum of all 64 channels at each moment?
2. Suppose somebody deletes one channel. Can you calculate it back from the others? What does that say about the number of *independent* channels?
3. For three channels, build the covariance matrix of (1, −1, 0), (0, 1, −1) and (−1, 0, 1) as three moments in time. Multiply it with the vector (1, 1, 1). What do you get?
4. LDA needs the inverse of the covariance matrix ([project 09, Section 4.1](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)). What happens now? Name two ways out.

**✏️ Exercise 7.3** · *Milestone 7 · optional* — **The unfair judge.** You have 50 "left" and 50 "right" epochs. Noa's attention falls during the session: early epochs show a strong ERD, late ones a weak one. Your rule throws out 20 of the last 25 "left" epochs, but only 5 of the last 25 "right" epochs.

1. How many epochs of each class remain, and how many of them are early ones?
2. In the early half, the mu power is 30 % lower during the task, and in the late half 10 % lower, for both hands alike. What mean ERD do you find for each class?
3. Somebody concludes: "The left hand has a stronger ERD." What really happened?
4. Which row in your log would have warned you, and how could you compare the classes fairly?

**💻 Exercise 8.3** · *Milestone 8 · optional* — **The smooth curve that nobody has.** In each trial, a rhythm comes in short bursts: a hill of power, ±50 ms wide. Before the cue, there are 3 bursts per second at random times, and during the task only 0.6.

1. Simulate 400 trials and plot the mean power over time. What would you write about this curve?
2. Now look at ten single trials. How many of them look like the mean?
3. In how many trials is there *no* burst at all between 0.2 and 0.9 s? And in the same length of time before the cue? Predict first ($e^{-0.42}$ and $e^{-2.1}$).
4. What does this mean for a BCI that has to decide after each single trial?

**✏️ Exercise 8.4** · *Milestone 8 · optional* — **Two averages.** Three epochs have the baseline powers 10, 2 and 20 µV², and the task powers 6, 3 and 10.

1. Calculate the change in percent for each epoch, then the mean of the three.
2. Calculate the mean powers first, then the change in percent.
3. Why do the results differ so much? Which epoch is responsible?
4. Repeat question 1 with decibels instead of percent. Is the second epoch less powerful now?
5. Which of the three numbers would you report, and what must stand next to it?

**💻 Exercise 9.2** · *Milestone 9 · optional* — **The rhythm that doesn't cancel.** The only noise is a steady 10 Hz alpha rhythm of 10 µV. Beeps come at fixed intervals of exactly 1.0 s.

1. How much alpha is left in the average of 100 epochs? Predict, then simulate.
2. What changes if the interval is 1.03 s?
3. What changes if each interval is drawn at random between 1.0 and 1.1 s? Compare 25, 100 and 400 beeps.
4. Real alpha isn't perfectly steady. Is the problem gone? What would you recommend to somebody who plans an ERP experiment?

**✏️ Exercise 10.2** · *Milestone 10 · optional* — **How exact is one number in your table?** The power of a random signal in a band of the width $B$ Hz, measured for $T$ seconds, is an average over about $B \cdot T$ independent values. Its relative spread is $1/\sqrt{B T}$.

1. How large is the spread for 8–12 Hz and 2 s? And for 13–30 Hz?
2. Noa's ERD is −30 %. Compare this with the spread of a single number.
3. In a simulation with this ERD, one electrode and 2 s, the best limit recognised 70 % of the epochs correctly. Does this surprise you?
4. Name three ways to get beyond 70 %, and the price of each one.

## Extra hard

**🔥 Exercise 1.5** · *Milestones 1, 8 · extra hard* — **Quiet, but not lazy.** An area has 100 million cells. At rest, 1 % of them work in step at 10 Hz. During an imagined movement, you measure a mu power that is 75 % lower.

1. By which factor has the *amplitude* fallen?
2. Suppose that only the number of cells in step has changed. How many per cent of all cells are in step now? What do the cells that left the step do?
3. Show that the other 99 % may become *twice* as strong (each of them contributes 2 units instead of 1) without being visible in the EEG.
4. A newspaper writes: "When we imagine a movement, the movement area switches off, the EEG shows it." Write two sentences for the editor.
5. Which of the methods in Section 2 could decide whether the area works more or less? Name two, and what you'd expect to see.

<details>
<summary>Hint</summary>

Amplitude and power aren't the same thing. And remember how groups add up: in step like N, independent like the root of N.

</details>

**🔥 Exercise 3.6** · *Milestones 1, 3, 6 · extra hard* — **The reference writes the story.** At one moment, the true voltages in µV are: Fz 0, Cz 6, Pz 10, Oz 4, and 2 at the ear. Three labs record the same person. Lab 1 uses the ear as the reference, lab 2 uses Pz, and lab 3 uses the average of Fz, Cz, Pz and Oz.

1. Write down the four values of each lab.
2. Lab 2 writes: "We found a strong *negative* response over the front, −10 µV at Fz. The back of the head isn't involved." What's wrong with each sentence?
3. Which quantities are the same in all three labs? Check two of them.
4. Somebody wants to find the "true" values from the recordings of all three labs together. Is that possible?
5. Two people are compared. The mean response at Cz is the same in both, but lab 2 finds a large difference at Cz. How can that be? Invent numbers.
6. Which two pieces of information must stand in the caption of every map?

<details>
<summary>Hint</summary>

Every lab subtracts one number from all channels. Which statements survive if you subtract any number you like?

</details>

**🔥 Exercise 7.4** · *Milestones 7, 9 · extra hard* — **An effect from nowhere.** Two conditions, A and B. In the average, A lies 3 µV below B, from the beep until the end of the epoch, one second later. All electrodes at the back show it. The authors write: "A reduces the brain's answer for a full second."

1. The epochs were baseline-corrected with the 200 ms before the beep. Invent a situation in which the brain's answer to A and B is exactly the same, and this picture still appears.
2. Which feature of the picture makes you suspicious, even before you know the experiment?
3. Before each A, there was always a picture of a face, and before each B a grey screen. How does this fit?
4. Name two analyses that can decide between "a real effect" and "an effect of the baseline".
5. Why would a stricter rejection rule not help here?
6. Does the same trap exist for power in percent of the baseline? Which sign would the error have if the baseline power of A were accidentally higher?

<details>
<summary>Hint</summary>

Subtracting the baseline moves the whole epoch by one number. What does a shift by one number look like in the picture?

</details>

**🔥 Exercise 8.5** · *Milestone 8 · extra hard* — **The brain that knew it before.** A paper uses wavelets with 5 waves at 10 Hz. In its figure, the mu power begins to fall 100 ms *before* the cue. The authors conclude that the brain predicts the cue.

1. Suppose the amplitude drops suddenly at time zero, from 1 to 0.71, so the power falls by 50 %. The wavelet replaces the amplitude at each moment by a weighted mean, with a bell of ±80 ms. Show that the measured amplitude is $1 - 0.29 \cdot \Phi(t/80)$, with $t$ in ms.
2. Calculate the apparent change in power at −100, −50 and 0 ms. ($\Phi(-1.25) = 0.106$, $\Phi(-0.625) = 0.266$)
3. In the figure, the power at −100 ms is 6 % lower than at rest. What do you conclude?
4. Which value at −100 ms would be a serious argument for the authors?
5. In this experiment, the cues came every 4 s, like a clock. Why might the authors be right *after all*, and what would you change in the experiment?
6. They also filtered the signal forward and backward before. Does this make the problem smaller or larger?

<details>
<summary>Hint</summary>

The wavelet at time t sees the future as much as the past. Which share of its bell already lies after the drop?

</details>

**🔥 Exercise 9.3** · *Milestone 9 · extra hard* — **Weaker, or only less punctual?** In the average, healthy people show a P300 that is 10 µV high and ±40 ms wide. In patients, it's only 6 µV high. A paper concludes that the patients' answer is weaker.

1. Show that the average of waves with scattered delays keeps its *area*, while it becomes lower and wider. (What does averaging do to the sum over all time points?)
2. Both curves are bells. Which width must the patients' average have if their single answers are as large as in healthy people?
3. How much must their delays scatter then? Use $w_\text{new}^2 = w^2 + j^2$.
4. In the figure of the paper, the patients' wave is ±67 ms wide. What do you write in your review?
5. Suggest an analysis with single epochs that measures the height without this error. Which new error does it bring? (Think of Section 9.2.)
6. Why does the difference between "weaker" and "less punctual" matter for a speller?

<details>
<summary>Hint</summary>

Height times width is what stays the same for a bell. Averaging and adding over time can be done in any order.

</details>

**🔥 Exercise 10.3** · *Milestones 1–10 · extra hard* — **Check the report.** An invented lab writes about its motor imagery study. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We used 256 electrodes, so we could localise the activity to single cells."
>
> **B.** "The mu power fell by 40 % at C3. This shows that the left motor area was less active."
>
> **C.** "We averaged the 80 epochs of each person and then calculated the power at 10 Hz. There was no ERD in any of the twelve participants."
>
> **D.** "For the right hand, the power fell by 35 % at C3 and by 12 % at C4. For the left hand, it was 10 % at C3 and 31 % at C4. Nine of twelve participants showed this pattern. We had defined the electrodes, the band and the time window before."
>
> **E.** "An electrode showed jumps of 500 µV. We removed them by calculating the average reference."
>
> **F.** "We threw out all epochs above 80 µV. 41 % of the epochs of the left hand and 9 % of the right hand were affected. Our data are therefore clean."
>
> **G.** "With 50 epochs, the SNR was 3. With 100 epochs, it will be 6."
>
> **H.** "Our decoder reached 95 % from the epoch number, the mu power and the beta power."

1. Which statement is fine, and why does it contain everything you need?
2. What's wrong with the others?
3. Statement C isn't only wrong, it can be repaired with the same data. How?
4. How would you find out whether the 95 % in H come from the brain?

<details>
<summary>Hint</summary>

Statement C needs the picture in Section 8.1. For H, ask what the epoch number knows about the order of the arrows.

</details>
