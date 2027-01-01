# B03 — Concepts: From the skin to the computer (electronics for biosignals)

Companion to [the brief](B03_electronics-biopotential-basics.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

You don't need any electronics from school. We start with water in pipes, and we end with the question of whether a signal of a few millionths of a volt survives its way into the computer. You only need complex numbers from [B01, Section 1](../B01_signals-dsp-fundamentals/CONCEPTS.md), because they turn a capacitor into something as simple as a resistor.

**First of all, and for the whole module:** you calculate and simulate. Nothing that's connected to a mains socket, directly or through a cable, ever touches a person. Section 7 explains why. Read it before you buy anything.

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
| 1 Basics | What happens to a voltage on its way? | divider, capacitor, decibels | 1 |
| 2 Op-amps | How do you multiply a tiny voltage? | feedback, two rules | 2 |
| 3 CMRR | How do you see 200 µV on top of half a volt? | common part, difference | 3 |
| 4 Electrodes | What is between the skin and the wire? | electrode model, mismatch | 4 |
| 5 Driven right leg | How do you calm the whole lake? | stray capacitors, feedback | 5 |
| 6 Noise | How quiet can it get? | thermal noise, stairs, adding up | 6 |
| 7 Safety | When does electricity become dangerous? | the way of the current | 7 |
| 8 Own signal (optional) | What does your own signal look like? | sampling, events, noise floor | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ What's the derivative of $e^{i \omega t}$ with respect to $t$? What does multiplying by $i$ do to a complex number?
2. ✏️ How many µV are 0.3 mV? How many volts are 200 µV?
3. ✏️ Two independent random numbers have the spreads 3 and 4. What's the spread of their sum?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Voltage, current, resistor, capacitor | *All About Circuits* (free: allaboutcircuits.com/textbook) | Volumes 1 and 2 |
| Op-amps and instrumentation amplifiers | Horowitz & Hill, *The Art of Electronics* | Ch. 4 and 5 |
| What current does to the body | *College Physics* (free: openstax.org) | Ch. 20.6 |
| Biosignal amplifiers | Webster (ed.), *Medical Instrumentation* | Ch. 5, 6 and 14 |

---

# Part B — Concepts

**The example.** Mila wants to build a pair of glasses that notice whether somebody looks to the left or to the right. This works because **the eye is a small battery**: its front is a little more positive than its back. If both eyes turn to the left, the electrode beside the left eye becomes a bit more positive than the one beside the right eye. The difference is about 200 µV. Mila calculates and simulates everything first.

For one thing, we need a second picture: **two boats on a lake.** Their height difference is the signal. But there's a tide, and it lifts both of them up and down by metres.

---

## 1. What happens to a voltage on its way?

*prepares **Milestone 1*** · 🔁 *Answer review question Q08 first, if it's still open.*

### 1.1 Pressure and flow

**The question.** The eyes produce 200 µV. In Mila's first attempt, only 150 µV arrive at the meter. Who took the rest?

Think of water in pipes.

- **Voltage** ($V$, in volts) is the difference in pressure between two points. It always needs *two* points, just like a height difference.
- **Current** ($I$, in amperes) is the amount of water that flows per second.
- **Resistance** ($R$, in ohms) is a narrow pipe. The narrower it is, the more pressure you need for the same flow.

That's **Ohm's law**: $V = R I$. Two more rules complete the picture. They're called **Kirchhoff's laws**, and both say "nothing disappears":

- *At every junction*, as much flows in as flows out.
- *On every round trip*, all ups and downs add up to zero. If you hike in a circle, you end at the height where you started.

### 1.2 The voltage divider

Now look at the way from the eye to the meter. First comes the skin. It doesn't conduct well, say $R_1 = 50$ kΩ. Then comes the meter. It isn't perfect, so a little current flows through it, as if there were a resistor $R_2 = 150$ kΩ inside.

![Two circuits. In general: a source, then R1, then R2 back to the source, and the output between the two. The glasses: 200 µV from the eye, 50 kΩ skin, 150 kΩ meter, and 150 µV arrive.](img/divider.svg)

The same current flows through both, because there's no junction where it could go elsewhere. So $I = V_{in}/(R_1 + R_2)$. And the meter sees the voltage over its own resistor, $R_2 I$:

$$V_{out} = V_{in} \frac{R_2}{R_1 + R_2}$$

This is the **voltage divider**, the most important formula of this module. The voltage is shared in the same ratio as the resistances. With 50 and 150 kΩ, three quarters arrive: 150 µV. The skin took the rest.

What should Mila do? Make $R_2$ huge. With 10 MΩ in the meter, 99.5 % arrive. So **a good meter takes almost no current.** That's why data sheets proudly mention their *input impedance*.

### 1.3 The capacitor

The second component is the **capacitor** ($C$, in farads): two metal plates that don't touch. In the water picture, it's a rubber membrane across the pipe. No water ever gets through. But if you push, the membrane bulges, and on the other side, water moves as well. So a steady pressure achieves nothing, and a *changing* pressure passes.

The current depends on how fast the voltage changes:

$$I = C \frac{dV}{dt}$$

Now the trick from B01. Take a wave, $V = e^{i \omega t}$ with $\omega = 2 \pi f$. Its derivative is just itself times $i \omega$. So $I = i \omega C \cdot V$, and the ratio of voltage to current is

$$Z = \frac{V}{I} = \frac{1}{i \omega C}$$

This is called **impedance**. It's a resistance that depends on the frequency. So for waves, you can treat a capacitor like a resistor and use all formulas from above, only with complex numbers. The $i$ says that the current runs a quarter of a wave ahead of the voltage.

How large is it? For $C = 100$ nF:

| Frequency | Impedance (size) |
|---|---|
| 0 Hz | infinite |
| 10 Hz | 159 kΩ |
| 1,000 Hz | 1.6 kΩ |

For slow waves, it's a wall, and for fast ones, an open door. A coil does the opposite ($Z = i \omega L$), but for the slow waves of the brain, it would have to be as big as a fist. So you'll rarely see one here.

### 1.4 Decibels and Bode plots

In electronics, ratios of voltages are given in **decibels**:

$$20 \log_{10} \frac{V_{out}}{V_{in}}$$

| Factor | Decibels |
|---|---|
| 10 | +20 dB |
| 2 | +6 dB |
| 1 | 0 dB |
| 0.71 | −3 dB |
| 0.5 | −6 dB |

(In B01, it was $10 \log_{10}$. There, it was about *power*, which is voltage squared. The square doubles the logarithm.)

Why do people do this? Because if several stages come one after another, their factors multiply, and decibels simply add up. A **Bode plot** shows the decibels against the logarithm of the frequency, and below it the phase. Something that falls like $1/f$ becomes a straight line there: 20 dB less for each factor of ten in frequency.

**In BCI:** the smallest step of your signal path is already a divider: electrode, skin and amplifier. If an electrode dries out, its resistance rises, and you lose a part of the signal without any warning.

**🔒 Milestone 1 — the divider that depends on frequency.** You'll derive this yourself. Put a capacitor in the place of $R_2$ and use the divider formula with impedances. Before you calculate: what arrives at very low frequencies, and what at very high ones? At which frequency do both parts have the same size? And why isn't the output exactly half there? (Draw the two impedances as arrows in the complex plane.) Then swap the two components. Now back to B01: how does this circuit answer to a short pulse? Which order does it have, and what does it do to the phase? Last question: why must a filter like this come *before* the ADC?

**A reviewer would ask:** "At how many frequencies did you compare your formula with the simulator, and what was the largest difference?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) A better electrode has 30 kΩ, and a better meter 10 MΩ. How many per cent of the signal are lost? (b) At which electrode resistance would only half arrive at the old meter (150 kΩ)? (c) Calculate the impedance of 47 nF at 50 Hz and at 5,000 Hz. (d) Two dividers in a row, each made of two resistors of 10 kΩ. Each one halves the voltage, so a quarter should arrive. Calculate what really arrives, and explain the difference. (e) Give the loss from 200 to 150 µV in decibels.

**✏️ Exercise 1.2** · *Milestone 1 · quick* — True or not? (a) "After the first resistor, less current is left for the second one." (b) "If nothing is connected to the output of a divider, there's no voltage there." (c) "No steady current flows through a capacitor." (d) "A capacitor has the same impedance at 50 Hz and at 60 Hz."

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 and 1.4 (Part D).

---

## 2. How do you multiply a tiny voltage?

*prepares **Milestone 2***

### 2.1 Something wild, tamed

**The question.** 200 µV are far too small for a computer. Mila needs exactly 100 times as much. But the amplifying chip that she can buy is a wild animal.

An **operational amplifier** (op-amp) has two inputs, plus and minus, and one output. It does a single thing:

$$V_{out} = A (V_+ - V_-)$$

$A$ is huge, for example 100,000. But it's also unreliable. It varies from chip to chip, with the temperature and with the frequency. How do you get a precise 100 out of an unreliable 100,000?

With **feedback**. Connect the output back to the minus input. The simplest case is a plain wire. Then $V_- = V_{out}$, and so $V_{out} = A (V_{in} - V_{out})$. Solve for the output:

$$V_{out} = V_{in} \frac{A}{1 + A}$$

With $A = 100{,}000$, that's 0.99999 times the input. Now let $A$ fall to half: 0.99998. Nobody notices! If the output is a bit too low, the minus input is too low as well, the difference becomes positive, and $A$ pushes the output up, until it fits. **You sacrifice a lot of amplification and get exactness for it.** You do the same when you steer a bicycle: you don't calculate the angle, you correct it all the time.

### 2.2 Two rules and one method

If $A$ is huge and the output is a normal voltage, then the difference of the inputs must be tiny. So for circuits with feedback to the minus input, you can use two rules:

1. **Both inputs have the same voltage.** (Not because they're connected, but because the output takes care of it.)
2. **No current flows into the inputs.**

And the method is always the same: mark both inputs with the same voltage, add up the currents at the minus input, and solve.

![Two op-amp circuits. Follower: the output goes straight back to the minus input. Light sensor: a current of 2 µA arrives at the minus input, which is connected to the output through 100 kΩ. The plus input is at ground.](img/rules.svg)

Let's do it for the circuit on the right. A light sensor pushes a current of 2 µA into the junction at the minus input. The plus input is connected to zero, so by rule 1, the minus input is at zero, too. By rule 2, the current can't enter the chip. Only one way is left: through the resistor to the output. On this way, it loses $100$ kΩ $\cdot$ 2 µA = 0.2 V. It starts at zero, so the output must be at −0.2 V. Done! A light meter.

### 2.3 What is a follower good for?

The circuit on the left has a gain of 1. That sounds useless. But look at rule 2: it takes *no current* from its source. So the divider from Section 1.2 disappears: whether the skin has 50 kΩ or 500 kΩ, the full 200 µV arrive. And its output can deliver current to whatever comes next. That's why some EEG caps have a follower directly on every electrode. They're called **active electrodes**.

### 2.4 What real ones do

The two rules are a simplification. This is what's really in the data sheet:

| Property | What it does | For the glasses |
|---|---|---|
| Bias current | a tiny current does flow into the input | 1 nA through 50 kΩ makes an error of 50 µV |
| Input impedance | the chip is a (large) $R_2$ | loss by the divider |
| Offset voltage | the inputs aren't quite equal | 0.1 mV, times a gain of 100, is 10 mV |
| Gain–bandwidth product | the more gain, the slower | 1 MHz means: gain 1,000 only up to 1 kHz |
| Supply voltage | the output can't go beyond it | everything above is cut off |

The last one deserves respect. If the output hits its limit, the feedback has no effect any more, and both rules are wrong. The amplifier is **saturated**: you see a flat line, and no software can bring the signal back.

**In BCI:** if a channel is completely flat after somebody moved, it isn't dead. It's saturated, and it takes some seconds to recover (Exercise 1.3).

**🔒 Milestone 2 — three circuits, one method.** For each of the three amplifiers: which voltage does the plus input have, and so also the minus input? Which currents meet at the minus input? Solve only then. For the differential amplifier: first set one of the two inputs to zero, then the other one, and add the results. Under which condition on the four resistors does only the *difference* remain? For your list of imperfections: which of them makes a constant error that you can subtract, and which one grows with the resistance of the electrode?

**A reviewer would ask:** "Do your two rules still hold when the output is at its limit?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) A cheap follower has only $A = 1000$. How large is its error in per cent? (b) The light sensor delivers 5 µA, and Mila wants to see −1 V. Which resistor does she need? (c) An op-amp *without* feedback gets 1 mV at the plus input and 0 V at the minus input. $A = 100{,}000$, and the supply is ±3 V. What's the output? Which rule is broken? (d) The gain–bandwidth product is 2 MHz. Up to which frequency does a gain of 500 work? And if Mila uses two stages in a row, each with a gain of 22.4? (e) Somebody builds the follower with swapped inputs, so the output goes back to the *plus* input. The output is a tiny bit too high. What happens next?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — Which property from the table is to blame? (a) The output shows 30 mV even without a signal. (b) The error becomes ten times larger with dry electrodes. (c) Waves of 2 kHz come out smaller than waves of 20 Hz. (d) The tips of the largest waves are cut off.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. How do you see 200 µV on top of half a volt?

*prepares **Milestone 3***

### 3.1 Two boats on the tide

**The question.** Mila's simulation of a real living room is a shock. Both electrodes go up and down by half a volt, 50 times per second. That's the mains power from the walls. And somewhere in there are 200 µV from the eyes, 2,500 times smaller.

Think of the two boats on the lake. The tide lifts both by metres. You want to know by how many millimetres the left boat is higher than the right one. Would you measure the height of each boat above the sea floor and subtract? No! You'd hold a ruler *between the boats*. The tide then doesn't matter, because it lifts both.

![Top: the voltages of both electrodes swing with half a volt and lie exactly on top of each other. Bottom: their difference shows two steps of 200 µV, when the person looks to the left and to the right.](img/tide.svg)

So split the two voltages into two parts:

- the **common part** (common mode): $V_{cm} = (V_1 + V_2)/2$. That's the tide.
- the **difference** (differential mode): $V_d = V_1 - V_2$. That's the signal.

A perfect amplifier only multiplies $V_d$ and doesn't see $V_{cm}$ at all.

### 3.2 How blind is it?

Real amplifiers see a little bit of the tide. How little is told by the **common-mode rejection ratio**, CMRR: how many times more strongly does it amplify the difference than the common part? It's given in decibels. And it's easy to use, because you can calculate the error as if it were sitting *at the input*:

$$\text{error} = \frac{V_{cm}}{\text{CMRR}}$$

For half a volt of tide:

| CMRR | as a factor | Error at the input |
|---|---|---|
| 40 dB | 100 | 5,000 µV |
| 80 dB | 10,000 | 50 µV |
| 100 dB | 100,000 | 5 µV |

With 40 dB, the eyes are lost. With 80 dB, the hum has a quarter of their size. At 100 dB, Mila is happy.

### 3.3 Why isn't one op-amp enough?

Milestone 2 gives you a circuit that subtracts two voltages with one op-amp and four resistors. It has two weaknesses.

**The resistors have to match.** The tide only cancels if two *ratios* are exactly equal. I built 200,000 of these amplifiers in a simulation, with normal resistors that may be off by 1 %. Half of them didn't even reach 48 dB. With expensive ones (0.1 %), it's 68 dB. Not enough.

**It takes current from its inputs.** Its own resistors are connected to the electrodes, so we have the divider from Section 1.2 again, and even a different one on both sides.

The second problem is easy to solve: put a follower in front of each input. And the first one is solved by a clever idea: **amplify the difference before you subtract, but not the tide.** How can a circuit amplify only the difference? Imagine a rope between the two boats. If both rise, nothing happens to the rope. It only gets tight if one rises more than the other. In the circuit, the rope is a single resistor between the two sides. Current only flows through it if the sides are different.

That's the **instrumentation amplifier**: three op-amps, and one of the best ideas in measurement technology. You can buy it as a single chip, with resistors that were trimmed by a laser.

**In BCI:** every EEG amplifier is, at its core, a row of these. And "referential recording" means: all channels have the same second boat.

**🔒 Milestone 3 — the rope.** Derive it in steps. Which voltages do the two ends of the middle resistor have (rule 1)? Which current flows through it? Where must this current come from, if not from the inputs (rule 2)? So how large is the difference between the outputs of the first two op-amps? And what about the tide: what's the common part of these two outputs? Now you can say what the first stage does for the CMRR. Then calculate the error for the three values of the brief, and compare it with the 10 µV of the brain. Which CMRR would you demand if the hum must stay below 1 µV?

**A reviewer would ask:** "Is this number the error at the input or at the output?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) $V_1 = 0.5003$ V and $V_2 = 0.5001$ V. Calculate the common part and the difference. (b) The gain is 100, the CMRR 80 dB, and the tide is 0.5 V. How large are the signal and the hum at the *output*? (c) Which CMRR does Mila need so that the hum stays below 2 µV? (d) A friend says: "Just use a notch filter at 50 Hz afterwards." Give two reasons why a good CMRR is still better. (e) The person walks over a carpet, and the common part jumps by 4 V for a moment. The amplifier has a supply of ±2.5 V and a perfect CMRR. What do you see?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 3.3 (Part D).

---

## 4. What is between the skin and the wire?

*prepares **Milestone 4***

### 4.1 Where salt water meets metal

**The question.** Mila buys an amplifier with a CMRR of 110 dB. And still, there's hum everywhere. What's going on?

In the body, **ions** carry the current: charged atoms that swim in salt water. In the wire, it's electrons. At the surface of the electrode, one has to be exchanged for the other. Three things happen there:

- **A resistor.** The exchange takes effort. The dry, outer layer of the skin makes it even harder.
- **A capacitor.** Ions in the water and electrons in the metal face each other, very close, without touching. That's two plates. So fast changes get through more easily than slow ones.
- **A battery.** Metal in salt water always creates a voltage, the **half-cell potential**. For silver with silver chloride, it's about 0.2 V. That wouldn't matter if it were the same on both sides. But two electrodes never are: a few millivolts of difference are normal, and with different metals, it can be hundreds.

So the model is a battery in a row with a resistor and a capacitor side by side. For 100 kΩ and 50 nF side by side, the impedance is 100 kΩ at 1 Hz, 54 kΩ at 50 Hz and 3 kΩ at 1,000 Hz. That's why an honest impedance check always says at which frequency it was measured.

And the battery explains something else: when an electrode is moved, the layer of ions is shaken. The voltage jumps by far more than any signal. That's a **movement artifact**.

### 4.2 The soft rope

Now the hum. Both electrodes are lifted by the tide of 0.5 V. Each of them forms a divider with the input impedance of the amplifier. Let it be 100 MΩ, and the electrodes 20 kΩ and 50 kΩ:

![The body at 0.5 V is connected to two inputs, through 20 kΩ and through 50 kΩ. Each input has 100 MΩ to ground. At the inputs, there are 0.49990 V and 0.49975 V, a difference of 150 µV.](img/mismatch.svg)

On the left, 0.49990 V arrive, and on the right 0.49975 V. Both lose almost nothing. But they don't lose *the same*. The difference is 150 µV, almost as large as the eyes! In the lake picture: one of the boats hangs on a softer rope and doesn't quite follow the tide.

Since $Z_{in}$ is much larger than the electrodes, there's a simple formula:

$$V_{diff} \approx V_{cm} \frac{Z_2 - Z_1}{Z_{in}}$$

Look at what's in there. Not the impedance itself, but the **difference** of the two. Two bad but equal electrodes make no hum. One good and one bad do.

And the CMRR? It doesn't help. **For the amplifier, this hum is a real difference at its inputs.** It amplifies it faithfully, even if it's perfect.

### 4.3 Who decides about $Z_{in}$?

The data sheet says "1,000 MΩ", and Mila feels safe. But that's for steady voltages. The *cable* to the electrode is a wire next to other wires, and so a small capacitor. 100 pF are typical for a metre. At 50 Hz, that's an impedance of 32 MΩ. It lies beside the input, and now it decides. With the electrodes from above, the 150 µV become almost 500.

So short cables are better. And now you understand active electrodes (Section 2.3): with the follower directly on the skin, no cable comes before the first amplifier.

**In BCI:** this is the reason for the hour with the syringe and the gel before every EEG. And it's the reason why caps with dry electrodes, with their several hundred kΩ, need special amplifiers.

**🔒 Milestone 4 — the simulation and the battery.** Build both dividers and the tide. First predict, then simulate: two good electrodes, two equally bad ones, one good and one bad. Which plot shows best that the *difference* counts? Then add the battery. How many millivolts of steady difference would you assume for your electrodes? How much is that after your gain? What can the amplifier do with it? From this, find the two ways out that the brief mentions. What does each one cost? (Think of slow brain signals, and of the number of steps that a small signal needs.)

**A reviewer would ask:** "Which of your assumed values changes when the person begins to sweat?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Electrodes of 10 kΩ and 60 kΩ, $Z_{in} = 200$ MΩ, a tide of 0.5 V. How large is the hum at the input? (b) And if both have 60 kΩ? What does this mean for somebody who has little time for the preparation? (c) Mila finds a way to reduce the tide itself to 5 mV. How large is the hum in (a) now? (d) Which helps most in (a): halving the difference of the electrodes, doubling $Z_{in}$, or the trick from (c)? (e) An amplifier has a gain of 500 and a supply of ±2.5 V. Which is the largest steady difference at the input that it can show?

**✏️ Exercise 4.2** · *Milestone 4 · quick* — Which part of the model changes: resistor, capacitor or battery? (a) The gel dries out. (b) Somebody pulls at the cable, and the electrode moves. (c) One electrode is made of steel, and the other of silver. (d) The electrode is twice as large.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3 and 🔥 4.4 (Part D).

---

## 5. How do you calm the whole lake?

*prepares **Milestone 5***

### 5.1 Where does the tide come from?

**The question.** Nobody touches a wire. So how do 50 Hz get into the person?

Two pieces of metal with something in between that doesn't conduct: that's a capacitor. So the cable in the wall, the air and your body are one, too! It's tiny, about 1 pF. And between the body and the floor, there's another one, about 200 to 300 pF. Together, they're a voltage divider between the mains (230 V) and the earth. For capacitors, the impedance is $1/(\omega C)$, so the small capacitor has the large one:

$$V_{body} = 230 \cdot \frac{C_1}{C_1 + C_2}$$

With 0.65 pF and 300 pF, that's half a volt. This is the tide.

It's completely harmless. The current is $\omega C_1 \cdot 230$ V, about 47 nA. You'd have to multiply it by 20,000 to feel anything.

### 5.2 The third electrode

Until now, the person was only connected to the two inputs, which take no current. So the body could float up and down against the amplifier as it liked. Now give it a third electrode that connects it with the amplifier's zero. The 47 nA now flow through this electrode, and if it has 50 kΩ, the body only moves by

$$V_{cm} = 47 \text{ nA} \cdot 50 \text{ k}\Omega = 2.3 \text{ mV}$$

Instead of half a volt! The tide is 200 times smaller, and with it every error from Sections 3 and 4.

### 5.3 The pump

It gets even better. Don't connect the third electrode to zero. Measure the tide (the mean of both inputs), turn it upside down, amplify it, and push it back into the body. If the body rises, the electrode pulls it down. It's like a pump that pumps water out of the lake whenever the level rises.

How much does it help? Let the amplification be $A$. Then the other end of the electrode is at $-A V_{cm}$. The disturbing current $i$ flows from the body to there:

$$i = \frac{V_{cm} - (-A V_{cm})}{Z} = \frac{V_{cm} (1 + A)}{Z}$$

Solve it for the tide:

$$V_{cm} = \frac{i Z}{1 + A}$$

So the electrode acts as if its impedance were $1 + A$ times smaller. With $A = 50$, the 2.3 mV become 46 µV. Compare this with Section 2.1: it's the same feedback trick again.

This is called **driven right leg** (DRL), because in an ECG, the third electrode sits on the right leg. In EEG, it's called **bias** or ground.

Can you make $A$ as large as you like? No. The feedback needs a moment for its way through the body. For a fast wave, "a moment" can be half a wave, and then the correction arrives exactly when it does harm. The system begins to whistle, like a microphone next to its own loudspeaker. So the pump must be strong for slow waves and weak for fast ones.

And there's always a large resistor in this line, for example 390 kΩ. Even if the chip breaks and puts its full 5 V on it, no more than 13 µA can flow into the person.

**🔒 Milestone 5 — two electrodes with similar names.** In B02, you chose a reference. Now there's also a bias electrode. Write two lists. Which of the two appears in the calculation of the numbers that you save? What do you see in the data if you unplug the one, and what if you unplug the other? Can you choose another reference later, in software? Can you choose another bias later? Where on the head would you put each of them, and for which one is the place almost unimportant? Then explain the pump to somebody who only knows the two boats.

**A reviewer would ask:** "Which of these two electrodes carries the disturbing current, and why must the other one carry as little as possible?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — A person sits near a lamp. The capacitors are 1 pF to the mains and 200 pF to the earth. (a) How large is the tide without a third electrode? (b) How large is the current through the 1 pF? (c) The third electrode has 20 kΩ. How large is the tide now? (d) And with the pump and $A = 30$? (e) The hum after the amplifier (calculated at its input) has to stay below 0.5 µV. Which CMRR do you need in (a), and which one in (d)? Say in one sentence what the pump has done.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 🔥 5.2 (Part D).

---

## 6. How quiet can it get?

*prepares **Milestone 6***

### 6.1 The electrons are never still

**The question.** Mila has defeated the hum. But even in a cabin without any mains power, the line on the screen isn't flat. It trembles. Where does this come from, and can it be removed?

In every resistor, electrons are bumping around, because it's warm. By chance, there are sometimes a few more at one end than at the other. That's a voltage. It's called **thermal noise** (or Johnson noise):

$$V_{rms} = \sqrt{4 k T R B}$$

- $k = 1.38 \cdot 10^{-23}$ J/K is Boltzmann's constant. It translates temperature into energy.
- $T$ is the temperature in kelvin, so about 300.
- $R$ is the resistance.
- $B$ is the bandwidth in hertz: how wide the window is through which you look.

Why the root? Noise adds up as *power*. Twice the bandwidth contains twice the noise power, and voltage is the root of power. For the glasses, with an electrode of 20 kΩ and a bandwidth of 35 Hz, it's 0.11 µV. You can't switch it off. You can only choose better electrodes or look through a smaller window. (The derivation is a beautiful little piece of physics: Exercise 6.4.)

### 6.2 The amplifier trembles, too

Every chip adds its own noise. In the data sheet, you find it in two forms:

- **Per root hertz**, for example 30 nV/√Hz. Multiply it by the root of the bandwidth.
- **Peak to peak**, for example "1.3 µV from 0.1 to 10 Hz". That's the distance between the highest and the lowest point in a few seconds. For noise, it's about 6.6 times the RMS value. So 1.3 µV peak to peak are 0.2 µV RMS. Whoever confuses the two is wrong by a factor of 6.6.

### 6.3 Stairs

An **ADC** (analog-to-digital converter) can only give whole steps. With 12 bits and 3.3 V, there are 4,096 steps of 0.8 mV each. How large is the error? The true value lies somewhere on its step, and every place is equally likely. So the error is spread evenly from $-q/2$ to $q/2$, where $q$ is the size of the step. Its variance is the mean of the squares:

$$\frac{1}{q} \int_{-q/2}^{q/2} x^2 dx = \frac{q^2}{12}$$

So the noise is $q/\sqrt{12}$. And now don't forget the amplifier before it. With a gain of 100, a step at the ADC means a step of only 8 µV at the *input*. So the noise of the stairs, calculated at the input, is $8/\sqrt{12} = 2.3$ µV.

### 6.4 Adding up like Pythagoras

Now all three together. Independent noise adds up as squares:

$$\sqrt{0.11^2 + 0.2^2 + 2.3^2} = 2.3$$

The two small ones have disappeared! That's the most important lesson of a noise budget: **only the largest one counts.** If Mila buys better electrodes now, she won't notice anything. She has to do something about the stairs: more gain or more bits.

And one thing is missing in this calculation: the head itself. Eye blinks, muscles and the *other* activity of the brain are also "noise" for somebody who's looking for one particular signal. Keep this in mind when you read advertisements with 24 or 32 bits.

**🔒 Milestone 6 — the table.** Convert everything to the same place (the input), the same unit (µV RMS) and the same bandwidth. How do you get the step size from the reference voltage, the number of bits and the gain? (Careful: the brief says ±4.5 V.) Which row dominates for 5 kΩ, and which one for 50 kΩ? What would change with 16 instead of 24 bits? Then write one sentence for somebody who wants to spend money: in which part of the chain is it worth it?

**A reviewer would ask:** "Is this RMS or peak to peak, and is it at the input?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A new version of the glasses: electrodes of 100 kΩ, bandwidth 35 Hz, amplifier noise 0.30 µV RMS, an ADC with 16 bits and a range from −2.5 to +2.5 V, gain 50. (a) Calculate the thermal noise. (Compare with the example: what changes, and by which factor?) (b) How large is one step at the input, and the noise of the stairs? (c) Add everything up. (d) Mila can either buy an amplifier with half the noise or double the gain. Which is better? (e) Somebody opens the bandwidth to 140 Hz. Which parts grow, and what's the new sum?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — (a) "1.3 µV peak to peak" and "0.3 µV RMS": which amplifier is quieter? (b) How much noise are 10 nV/√Hz over a bandwidth of 100 Hz? (c) By how many decibels does one more bit make the steps smaller? (d) Two independent sources make 3 and 4 µV. How much do they make together?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 🔥 6.4 (Part D).

---

## 7. When does electricity become dangerous?

*prepares **Milestone 7***

Safety isn't a riddle. So this section has the rules directly.

### 7.1 Not the voltage, but the current

**The question.** Mila rubs a balloon and charges it to several thousand volts. Nothing happens. But people die from 230 volts. Why?

What harms the body is the **current**, and how long it flows. The balloon has a high voltage but hardly any charge, so it's over at once. The mains never runs empty. For 50 Hz and an intact skin, these are the rough sizes:

| Current through the body | What happens |
|---|---|
| about 1 mA | you begin to feel it |
| about 10 mA | the muscles cramp, and you can't let go |
| from 30 to 100 mA on | the heart can lose its rhythm, if it lasts for a second or longer |

The heart is the weak point. If the current gets to it directly, for example through a catheter, far less than 1 mA is enough. The values differ from person to person and depend on the way through the body.

### 7.2 The current needs a way back

Remember Kirchhoff: current only flows if there's a complete circle. A bird on a power line lives, because there's no second connection.

One side of the mains is connected to the earth. So if you touch the other side, the circle closes through you and the floor. That's why mains power is dangerous even if you only touch *one* wire.

A battery isn't connected to the earth. From it, no circle leads through the floor. That's the whole idea behind "**battery-powered**": not that the battery is weak, but that **there is no way back**.

### 7.3 Electrodes remove your protection

Dry skin has about 100 kΩ. At 230 V, that makes 2.3 mA: it hurts. But the whole purpose of electrodes, gel and scrubbing is to remove this resistance! With two good electrodes, perhaps 10 kΩ are left in total, and then it's 23 mA. Look into the table. **A person with electrodes is more vulnerable than one without.**

### 7.4 "But it's only USB"

A laptop on its charger *is* connected to the mains. In the charger, two things lie between you and 230 V:

- **an insulation**, which can break. Cheap chargers have killed people.
- **a small capacitor**, which is built in on purpose against radio interference. Through 1 nF, a current of 72 µA always flows, even in a perfect charger. Perhaps you know the tingling when you stroke a metal laptop that's charging.

Such a small, permanent current is called **leakage current**. The standard for medical devices, **IEC 60601-1**, limits what may flow through a patient. For devices with electrodes on the skin, it's 100 µA in normal operation, and 500 µA if *one* thing is broken. If there's a direct connection to the heart, it's 10 and 50 µA. And it demands a principle that you should remember: **one single fault must never be enough to harm a person.** So there are always two independent barriers.

### 7.5 The rules

1. Electrodes on a person: only with a device that runs on a **battery**.
2. The laptop runs on its battery as well. **The charger is unplugged**, not just switched off.
3. **No other cable** leads from the laptop to anything that's plugged in: no monitor, no HDMI, no wired network, no USB hub with a power supply, no printer, no speakers.
4. No oscilloscope and no lab power supply on the circuit while a person is connected. Their zero is usually connected to the earth.
5. Batteries are never charged while somebody wears electrodes.
6. Nobody with a pacemaker or another electrical implant takes part.
7. It's not a medical device. No diagnoses.
8. If you aren't sure, don't connect it.

**In BCI:** in a lab, an ethics committee and a safety officer look at exactly these points. Whoever can explain the way of the current gets their study approved more easily.

**🔒 Milestone 7 — a page for somebody else.** Write the note for a friend who wants to try it and hasn't read this document. Draw the path that a current would take in the forbidden case, from the socket back to the earth. Name the two barriers, and say what happens if one of them breaks. Explain leakage current with a number. Say what the standard is for, and why your own device doesn't fulfil it. End with a checklist that one can tick off before every recording.

**A reviewer would ask:** "Which single broken part would make your set-up dangerous?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) A cheap charger has a capacitor of 2 nF between the mains and its output. Which leakage current flows at 230 V and 50 Hz? Compare it with the limit. (b) Now its insulation breaks, and the person has electrodes with 10 kΩ in total. What does the table say? (c) Allowed or forbidden? *First:* laptop on battery, a Bluetooth mouse. *Second:* laptop on battery, connected to a projector by HDMI. *Third:* laptop on battery, an oscilloscope measures at the amplifier. *Fourth:* charger plugged into the laptop, but the switch of the socket strip is off. (d) "The module only works with 5 V, so it can't be dangerous." What's wrong with this argument? (e) Why does the fourth rule mention the *zero* of the oscilloscope?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. What does your own signal look like?

*prepares **Milestone 8** (optional)*

### 8.1 What to expect

**The question.** Mila has written her safety note and ticked everything off. Now she sees a wobbling line on the screen. Is it her heart, her muscles or nonsense?

| Signal | Size at the skin | Where in the spectrum |
|---|---|---|
| ECG (heart) | about 1 mV | 0.5 to 40 Hz |
| EMG (muscle) | 0.05 to several mV | 20 to 450 Hz |
| EOG (eyes) | 0.05 to 0.5 mV | 0 to 10 Hz |
| EEG (brain) | 0.01 to 0.1 mV | 0.5 to 50 Hz |

A small ECG module typically amplifies by about 100 and puts the zero in the middle of its supply voltage, because a microcontroller can't measure negative voltages. So you'll see something around 1.6 V that moves by a tenth of a volt.

**The best test of any biosignal is to change it on purpose.** Clench the fist, hold your breath, close your eyes, look to the left. If the line doesn't care, it isn't your body.

### 8.2 The way into Python

These are practical things, so here they are directly:

- **Sample with a timer.** A loop with "measure, send, wait 2 ms" isn't regular, because measuring and sending take time as well. And an irregular clock bends the spectrum.
- **Check the speed of the line.** A serial port sends 10 bits per character. At 115,200 baud, that's 11,520 characters per second. More don't fit through, and then samples get lost silently.
- **Send a counter** with every sample. If a number is missing, you know it.
- **The time in Python is when the data arrived**, not when they were measured. They come in little packets. Use the counter and the sampling rate as your clock.

### 8.3 From a wave to an event

The glasses should react to *blinks*. So a continuous line has to become events: "now!" The general recipe has three steps:

1. **Make the event stand out.** Filter away what disturbs, and emphasise what only the event has.
2. **Set a threshold.** In the middle between the noise and the event, and best of all so that it adapts if the signal becomes weaker.
3. **Add a dead time.** After an event, ignore everything for a while. A noisy wave crosses the threshold several times on its way.

How important is the third step? I simulated blinks of 300 µV with a noise of 40 µV and a threshold of 150 µV. All 19 blinks per minute were found, but there were also 13 additional events per minute, because of multiple crossings. With a dead time of half a second, it was one every two minutes.

### 8.4 Your own noise floor

How much does your device tremble by itself? Connect both inputs with each other, without a person, and record. Now the input is exactly zero, and everything that you see comes from your electronics. Calculate the RMS value in the bandwidth that you care about. This is called the **input-referred noise with shorted inputs**, and every serious data sheet contains it. It doesn't contain the electrodes, so compare it with the right rows of your budget.

**🔒 Milestone 8 — only after the safety note.** What does the signal look like when you provoke it? For the heart: what makes its strongest wave different from the slow ones, and how do you use this in step 1 of the recipe? Which dead time makes sense for a heart, and why? How do you notice a beat that was missed, and one that was counted twice? For the muscle: is the raw value interesting, or rather its strength over a short window? Then the noise: which rows of your budget belong into the comparison? If the measured value is larger, where could the rest come from?

**A reviewer would ask:** "How do you know that no samples were lost?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) Each sample is sent as a line of 12 characters. How many samples per second fit through 115,200 baud? (b) A module amplifies by 100. The ADC has 10 bits over 3.3 V. How large is one step at the skin? Is that enough for an ECG? And for an EEG? (c) The line on the screen looks like a heartbeat, but it doesn't change when you hold your breath or move your arms. Name two things that you check.

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why does a good meter take almost no current? (§1)
2. Why can you treat a capacitor like a resistor if the signal is a wave? (§1)
3. How does an unreliable amplifier become an exact one? (§2)
4. When are the two rules of the op-amp wrong? (§2)
5. What's the tide, and what's the ruler between the boats? (§3)
6. Why does a resistor between the two sides only react to the difference? (§3)
7. Why does a perfect amplifier still show hum if one electrode is bad? (§4)
8. How do 50 Hz get into a person without a wire? (§5)
9. What does the pump do, and why can't it be as strong as you like? (§5)
10. Why does only the largest noise count? (§6)
11. Why is "battery-powered" about the way back? (§7)
12. Which two barriers lie between a person and the mains, and why two? (§7)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **The slow recovery.** A person moves, and a capacitor in the amplifier is suddenly charged to 300 mV. It can only lose its charge through a resistor. The product $RC$ is 1.6 seconds.

1. Write down the current through the resistor (Ohm) and through the capacitor ($I = C \cdot dV/dt$). Together, they must be zero. Which differential equation do you get?
2. Solve it.
3. After how many seconds is the voltage below 1 mV?
4. In many EEG recordings, a channel disappears for several seconds after a movement and then creeps back. Why doesn't a better computer help?

**💻 Exercise 1.4** · *Milestone 1 · optional* — **Two filters in a row.** Take your low-pass from Milestone 1 in the simulator. Let its cut-off be $f_c$.

1. Connect two identical ones directly in a row. Predict: does the −3 dB point stay where it is?
2. Measure it.
3. Put a follower between the two and measure again.
4. Explain the difference between 2 and 3 with Exercise 1.1 (d).

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **Always ten microamperes.** A skin sensor has to send exactly 10 µA through the skin, although nobody knows the resistance of the skin. Mila puts the *skin* between the output and the minus input of an op-amp, and a resistor $R$ from the minus input to zero. The plus input gets 1 V.

1. Which voltage does the minus input have? Which current flows through $R$?
2. Where does this current come from? So which current flows through the skin?
3. How large must $R$ be?
4. The supply is ±9 V. Up to which skin resistance does this work? What happens beyond?
5. What happens if the electrode falls off?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **One bad resistor.** In the subtracting circuit with gain 1, all four resistors should be equal. Then its output is $2 V_+ - V_1$, where $V_+$ is the voltage at the plus input: half of $V_2$, made by a divider. Now the lower resistor of this divider is 1 % too large.

1. Which share of $V_2$ arrives at the plus input now?
2. Both inputs get the same 0.5 V. What's the output?
3. How large is the CMRR, as a factor and in decibels?
4. So how exact must the resistors be for 100 dB?

**💻 Exercise 3.3** · *Milestone 3 · optional* — **A box of resistors.** Use your formula for the differential amplifier with gain 1. Draw all four resistors at random, each up to 1 % too large or too small.

1. Build 10,000 amplifiers. What's the median of the CMRR in decibels?
2. Which value do 95 % of them reach?
3. How many per cent reach 80 dB by pure luck?
4. Repeat it with 0.1 %. By how many decibels does everything improve, and why by exactly this much?

**💻 Exercise 4.3** · *Milestone 4 · optional* — **Ten channels and one bad reference.** Simulate the hum of ten channels: a tide of 0.5 V, $Z_{in} = 100$ MΩ, electrodes at random between 5 and 20 kΩ. Each channel is measured against the same reference electrode.

1. The reference has 5 kΩ, and one of the ten electrodes has 200 kΩ. How do the ten channels look?
2. Now all ten are good, but the reference has 100 kΩ. How do they look?
3. Subtract the mean of all ten channels from each channel. What happens in case 1, and what in case 2?
4. In the lab, all channels hum. Which electrode do you check first? Why isn't the average reference a real solution here?

**💻 Exercise 6.3** · *Milestone 6 · optional* — **Noise that helps.** An ADC rounds to whole numbers. The true value is 0.3 steps.

1. Without noise: what does the ADC show in 100 measurements? What's their mean?
2. Add noise with a spread of 0.1, 0.3, 0.5 and 1 step before the rounding. What's the mean of many measurements in each case?
3. From which spread on is the mean right? What's the price of even more noise?
4. So can averaging find an ERP of 0.5 µV, although one step is 1 µV? Under which condition?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Two barriers.** A power supply has two independent insulations. Each of them breaks with a probability of 1 % per year.

1. How probable is it that both break within the same year?
2. Nobody tests the device for ten years, and a single broken insulation isn't noticed. How probable is it that both are broken at the end?
3. Now it's tested every year, and a broken insulation is repaired. How probable is it that both were broken at the same time at some point within ten years?
4. Why does the standard demand regular tests, and not just "two barriers"?
5. Somebody spills coffee over the device. What does this do to your calculation?

**💻 Exercise 8.2** · *Milestone 8 · optional* — **Counting blinks.** Simulate one minute at 100 Hz: blinks as bumps of 300 µV that last 0.3 s, about every 3 seconds, and white noise of 40 µV.

1. Use a threshold of 150 µV without a dead time. How many events do you count?
2. Add a dead time of 0.5 s.
3. Try thresholds of 100, 150, 200 and 250 µV. Draw the missed blinks and the false events for each.
4. Now let the whole line slowly go up and down by 200 µV. What happens?
5. Which filter repairs it, and why is this step 1 of the recipe?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **What feedback can heal, and what it can't.** Only a part $\beta$ of the output goes back to the minus input: $V_{out} = A (V_{in} - \beta V_{out})$.

1. Solve for $V_{out}$. What's the gain if $A$ is huge?
2. Take $\beta = 0.01$. Calculate the gain for $A = 100{,}000$ and for $A = 50{,}000$. By how many per cent does it change?
3. The output stage of the chip adds an error $D$ of its own, for example a distortion: $V_{out} = A (V_{in} - \beta V_{out}) + D$. How much of $D$ is left?
4. Now an error $N$ (noise) is added at the *input* instead. How much of it is left, compared with the signal? So which part of a chain has to be good, and which part may be cheap?
5. The way back takes a little time. At some frequency, this is exactly half a wave. What does the minus become there? What happens if $A\beta$ is still larger than 1 at this frequency?
6. Name a feedback loop in a BCI that includes a human being. Which delay does it have, and what does this tell you?

<details>
<summary>Hint</summary>

Everything follows from solving one linear equation for the output. For 5, replace the minus sign by a plus.

</details>

**🔥 Exercise 4.4** · *Milestones 3, 4 · extra hard* — **Where does the hum come from?** Seven observations from a lab. Give for each the most likely cause, one quick test that confirms it, and the repair.

1. Channel 7 hums, and all the others are clean.
2. All channels hum equally. In the average reference, the hum is gone.
3. All channels hum with different strength, and it changes when you move the cables.
4. The hum disappears when you unplug the charger of the recording laptop. (Nobody should have sat there with electrodes!)
5. Three channels show no hum, and nothing else either: a flat line.
6. The peak isn't at 50 Hz, but at 100 Hz.
7. You replace the person by a resistor of 10 kΩ between the inputs, and the hum stays the same.
8. You repair one cause, and the hum gets *stronger*. How is this possible? Show it with two sources of 30 µV each.

<details>
<summary>Hint</summary>

The hum is a wave with a size and a phase. Two of them add up like arrows, not like numbers.

</details>

**🔥 Exercise 5.2** · *Milestone 5 · extra hard* — **The pump that comes too late.** Somebody wants to build the pump in software: the computer measures the tide and sends the correction with the next sample. In every step: $V_n = d - A V_{n-1}$, with the constant disturbance $d$.

1. Which value would it settle at? For which $A$ does it really settle there? (You know this equation from project 14.)
2. So a strong pump isn't possible in this way. Try a patient one: the correction $P$ grows a little in every step, $P_n = P_{n-1} + \mu V_{n-1}$ and $V_n = d - P_n$. Show that $V_n = (1 - \mu) V_{n-1}$. Where does it end, and for which $\mu$?
3. That sounds perfect: nothing is left of the disturbance. But the tide isn't constant. Put in $d_n = e^{i \omega n}$, and calculate how much is left.
4. With 1,000 steps per second and $\mu = 0.5$, how much of 50 Hz is left? And with 100,000 steps per second?
5. Why is the pump always built as an analog circuit?
6. A patient pump removes everything that's slow. What would it do if it worked on the *signal* instead of the tide?

<details>
<summary>Hint</summary>

For 3, look for a solution of the form V_n = H · e^(iωn), put it into the equation for V_n − (1−μ)V_(n−1), and solve for H.

</details>

**🔥 Exercise 6.4** · *Milestones 1, 6 · extra hard* — **Where does $4kTR$ come from?** A resistor and a capacitor are connected in a circle, at the temperature $T$. Nothing else.

1. Thermodynamics says: on average, a capacitor contains the energy $kT/2$. Its energy is $C V^2 / 2$. Which RMS voltage does it have? Calculate it for 100 pF and 300 K.
2. The capacitor itself doesn't make noise. So the resistor must deliver it, as white noise with an unknown density $S$ (in V² per Hz). Between the two is your low-pass from Milestone 1. Write the variance at the capacitor as an integral.
3. Solve the integral with your own formula. (The integral of $1/(1 + x^2)$ from 0 to infinity is $\pi/2$.)
4. Set both results equal, and solve for $S$.
5. The result of 1 doesn't contain $R$. But $S$ does! Explain this in words.
6. An electrode of 20 kΩ has a cable with 100 pF. Compare the noise over *all* frequencies with the noise in 35 Hz. What does this tell you about the filter?

<details>
<summary>Hint</summary>

A large resistor makes more noise per hertz, but together with the capacitor, it also makes a narrower window.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Our ADC has 24 bits, so we can see signals of 0.01 µV."
>
> **B.** "Only channel 3 had strong 50 Hz. We applied a notch filter to it, and the problem was solved."
>
> **C.** "The amplifier has a CMRR of 120 dB. So we could save ourselves the impedance check."
>
> **D.** "The reference electrode was connected to the amplifier's pump, so that the body stays calm."
>
> **E.** "The laptop was charging during the recording, but the charger has all certificates."
>
> **F.** "With shorted inputs, we measured 0.9 µV RMS between 0.5 and 40 Hz. Our budget predicts 0.6 µV. We haven't found the rest yet, so we use the measured value."
>
> **G.** "To see small signals better, we increased the gain to 1,000. Five channels were flat after that, so there was no brain activity under them."
>
> **H.** "We halved the resistance of all electrodes, and with it their thermal noise."

1. Which statement is fine, and why is it better than hiding the difference?
2. What's wrong with the others?
3. How large is the unknown source in F, if it's independent of the others?
4. Which of the seven mistakes could harm a person, and which ones only the data?

<details>
<summary>Hint</summary>

For F, remember how independent noise adds up.

</details>
