# B03 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $i \omega e^{i \omega t}$. Multiplying by $i$ turns a complex number by 90 degrees, so a quarter of a wave.
2. 300 µV, and 0.0002 V.
3. $\sqrt{9 + 16} = 5$. Variances add up, not spreads.

## 1. On its way

**1.1** (a) $30/10030$, so 0.3 %. Nobody will notice. (b) At 150 kΩ, as much as the meter itself. (c) 68 kΩ and 680 Ω. A hundred times the frequency, a hundredth of the impedance. (d) One fifth. The second divider takes current from the first one. Its 20 kΩ lie beside the lower resistor of 10 kΩ, and together they only have 6.7 kΩ. So $6.7/16.7 = 0.4$ arrive in the middle, and half of that at the end. Dividers only multiply if the second one takes no current. (e) $20 \log_{10} 0.75 = -2.5$ dB.

**1.2** (a) Not true. Without a junction, the current is the same everywhere. What's used up is pressure, so voltage. (b) Not true. The voltage is there, only no current flows out. (c) True. It only flows until the capacitor is full. (d) Not true. At 60 Hz, it's 17 % smaller, since it falls like $1/f$.

## 2. Op-amps

**2.1** (a) $1000/1001$, so the error is 0.1 %. Even a weak op-amp is good enough here. (b) $1$ V / 5 µA = 200 kΩ. (c) It should be 100 V. But the output stops at +3 V. Rule 1 is broken: without feedback, nobody takes care that the inputs are equal. (d) Up to 4 kHz. Two stages with 22.4 each give the same gain ($22.4^2 = 502$), but each of them works up to 89 kHz. That's why high gains are spread over several stages. (e) The higher output raises the plus input, this raises the output further, and so on. It runs to its limit and stays there. Feedback to the plus input makes every error larger.

**2.2** (a) Offset voltage. (b) Bias current, because its error is current times resistance. (If the signal itself gets smaller, it's the input impedance.) (c) Gain–bandwidth product. (d) Supply voltage.

## 3. Boats and tide

**3.1** (a) 0.5002 V and 200 µV. (b) The signal is $200$ µV $\cdot 100 = 20$ mV. The hum is 50 µV at the input, so 5 mV at the output. It's a quarter of the signal, at the input as well as at the output. (c) $0.5$ V / 2 µV = 250,000, and that's 108 dB. (d) For example: the mains also contains 100, 150 and 250 Hz. The hum takes up the room of the amplifier before any filter sees it. And the notch also removes whatever the brain does around 50 Hz. (e) A flat line for a moment. The CMRR only holds as long as the voltages stay between the supplies.

## 4. Electrodes

**4.1** (a) $0.5 \cdot 50000 / 200000000$ V = 125 µV. (b) Zero. With little time, it's better to prepare all electrodes *equally* well than some of them perfectly. (c) 1.25 µV. (d) The first two halve the hum (62 µV). The third one makes it a hundred times smaller. (e) $2.5/500$, so ±5 mV. Compare this with what the batteries of two electrodes can do.

**4.2** (a) The resistor rises. The capacitor becomes smaller as well, because less wet surface is left. (b) The battery: the layer of ions is shaken. (c) The battery. Two metals have two different voltages. (d) Half the resistance and twice the capacitance.

## 5. Calming the lake

**5.1** (a) $230 \cdot 1/201 = 1.14$ V. (b) $2 \pi \cdot 50 \cdot 10^{-12} \cdot 230 = 72$ nA. (c) 1.4 mV. (d) $1.4/31$ mV = 47 µV. (e) Without the third electrode: $1.14$ V / 0.5 µV = 2.3 million, so 127 dB. Hardly any amplifier can do that. With the pump: $47/0.5 = 93$, so 39 dB. "The pump has turned an impossible demand into an easy one."

## 6. Noise

**6.1** (a) Only the resistance has changed, by a factor of 5. So $0.108 \cdot \sqrt 5 = 0.24$ µV. (b) $5/65536 = 76$ µV at the ADC, so 1.5 µV at the input. Divided by $\sqrt{12}$: 0.44 µV. (c) $\sqrt{0.24^2 + 0.30^2 + 0.44^2} = 0.58$ µV. (d) Half the amplifier noise: 0.52 µV. Twice the gain: the stairs fall to 0.22, and the sum to 0.44 µV. So the gain is better, as long as the batteries of the electrodes leave enough room. (e) Four times the bandwidth doubles the thermal noise (0.48) and the amplifier noise (0.60). The stairs stay at 0.44 in this simple calculation. Sum: 0.89 µV.

**6.2** (a) $1.3/6.6 = 0.2$ µV RMS, so the first one. (b) $10 \cdot \sqrt{100} = 100$ nV = 0.1 µV. (c) 6 dB, a factor of 2. (d) 5 µV.

## 7. Safety

**7.1** (a) $2 \pi \cdot 50 \cdot 2 \cdot 10^{-9} \cdot 230 = 145$ µA. A medical device with skin electrodes may not do this even in normal operation. And nothing is broken here! (b) 23 mA. The muscles cramp, and the person can't pull off the electrodes alone. It's close to what endangers the heart. (c) *First:* allowed. *Second:* forbidden. Through the cable, the laptop is connected to a device on the mains. *Third:* forbidden. *Fourth:* forbidden. A switch may only interrupt one of the two wires, and somebody can turn it on again. Unplug it. (d) The 5 V only lie between the two wires of the module. If the barrier in the charger breaks, the whole module jumps to 230 V against the earth, and the person with it. What counts is the way back through the floor. (e) The zero of an oscilloscope is usually connected to the earth through its mains cable. So it offers the current exactly the way back that the battery was supposed to prevent.

## 8. Your own signal

**8.1** (a) $11520/12 = 960$. So 500 samples per second fit, and 1,000 don't. (b) $3.3/1024$ V = 3.2 mV, divided by 100: 32 µV. An ECG of 1 mV has about 30 steps, so you'll see it, a bit angular. An EEG disappears within one single step. (c) For example: are the electrodes really connected (many modules have a "lead off" output)? Is the spacing exactly regular, so that it's a disturbance from a device? What does the line show if you connect the inputs with each other?

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) $V/R + C \cdot dV/dt = 0$, so $dV/dt = -V/(RC)$. (2) $V = 300 \cdot e^{-t/1.6}$ millivolts. (3) $1.6 \cdot \ln 300 = 9.1$ seconds. (4) During this time, the amplifier is at its limit. What was never measured can't be calculated afterwards. What helps is a switch that discharges the capacitor quickly, or an amplifier without this capacitor.

**1.4** (1) No, in neither case. (2) About $0.37 f_c$. At $f_c$ itself, 9.5 dB are lost. (3) About $0.64 f_c$, and exactly 6 dB are lost at $f_c$: each filter takes 3 dB. (4) Without the follower, the second filter takes current from the first one and changes it. That's the same as with the two dividers.

**2.3** (1) 1 V by rule 1, so $1/R$ flows. (2) Not from the input (rule 2). It can only come from the output, and this way leads through the skin. So the same current flows through the skin, whatever its resistance is. (3) 100 kΩ. (4) The output needs 1 V for $R$ and $10$ µA times the skin. With 9 V, 8 V are left, so 800 kΩ. Beyond that, the output is at its limit, and the current gets smaller without any warning. (5) The feedback is interrupted, and the output jumps to its limit. No current flows, but when the electrode touches the skin again, there's a short, strong pulse. That's why such devices need a detector for loose electrodes.

**3.2** (1) $1.01/2.01 = 0.5025$ instead of 0.5. (2) $2 \cdot 0.5025 \cdot 0.5 - 0.5 = 2.5$ mV instead of 0. (3) The common gain is 0.005, and the gain for the difference is 1. So 200, or 46 dB. (4) An error of 1 % gives a factor of 200. For 100,000, the error must be 500 times smaller: 0.002 %.

**3.3** (1) About 48 dB. (2) About 39 dB. (3) About 1.3 %. (4) By 20 dB. The common gain is proportional to the error of the resistors, so ten times more exact means ten times better. That's why manufacturers trim them with a laser.

**4.3** (1) The bad channel hums with almost 1,000 µV, and the others with less than 75 µV. (2) All of them hum with about 400 to 475 µV. (3) In case 1, it gets worse: a tenth of the strong hum is now also in the nine good channels (about 100 µV). In case 2, it looks like a miracle: less than 40 µV are left everywhere. (4) The reference, because it's the only one that's part of *all* channels. The average reference only hides the problem. The hum has already taken up room in the amplifier, the bad reference still adds its own noise and its movements, and with one bad channel among the ten, the remedy spreads the disease.

**6.3** (1) Always 0. The mean is 0 as well. (2) About 0.02, 0.25, 0.30 and 0.30. (3) From about half a step on. More noise is no longer useful: it only means that you have to average more. With a noise of one step, the mean of 100 measurements still scatters by 0.10 instead of 0.06. (4) Yes, if the noise before the ADC is at least half as large as a step. With EEG, the brain itself takes care of that. So a few noise-free bits more wouldn't bring anything.

**7.2** (1) $0.01^2$, so 1 in 10,000. (2) Each one is broken with a probability of $1 - 0.99^{10} = 9.6$ percent. Both: 0.9 %. (3) $1 - (1 - 0.0001)^{10}$, so 0.1 %. Nine times safer, with the same two barriers. (4) Because two barriers only count as two if you notice when one of them is gone. (5) It's worthless. The calculation needs *independent* errors. Coffee breaks both at the same time.

**8.2** (1) About 32 instead of 19. The noise crosses the threshold several times on each edge. (2) Now it's almost exactly the number of blinks, with one false event every two minutes.

(3)

| Threshold | Blinks found | False events per minute |
|---|---|---|
| 100 µV | 82 % | 25 |
| 150 µV | 100 % | 0.5 |
| 200 µV | 100 % | 0 |
| 250 µV | 100 % | 0 |

At 100 µV, something unexpected happens: real blinks are *missed*, because they fall into the dead time of a false event. (4) Only 59 % are found, with 52 false events. When the line is high, everything is above the threshold. (5) A high-pass filter (for example 0.3 Hz). Then 100 % are found again. The blink is fast and the drift is slow. That's what the first step needs: a property that only the event has.

## Extra hard

**2.4** (1) $V_{out} = V_{in} \cdot A/(1 + A\beta)$. If $A$ is huge, that's $1/\beta$. The chip no longer matters, only the two resistors that define $\beta$. (2) 99.90 and 99.80. Half the amplification changes the result by 0.1 %. (3) $D/(1 + A\beta)$, so a thousandth of it. (4) All of it. $N$ goes the same way as the signal, and nobody can tell the two apart. So the first stage must be quiet and exact. What comes later may be cheaper, because the feedback repairs it. (5) The minus becomes a plus: $A/(1 - A\beta)$. If $A\beta$ reaches 1 there, the denominator is zero: an output without any input. If it's larger, the circuit begins to swing by itself. So $A\beta$ has to fall below 1 before this frequency. (6) For example a cursor that's controlled by thoughts: the person sees it and corrects. Eyes and decoder need a few hundred milliseconds. If the decoder reacts too strongly, the cursor overshoots again and again.

**4.4** (1) Electrode 7 has a high impedance. *Test:* impedance check. *Repair:* more gel. (2) The reference, because it's part of every channel. *Test:* impedance of the reference, or another reference. *Repair:* prepare it again. (3) The cables form loops, and the magnetic field of a device induces a voltage in them. *Test:* make the loop larger and smaller. *Repair:* bundle or twist the cables, and move away from the device. (4) A leakage current through the charger lifts the body. *Test:* you've just done it. *Repair:* battery only, and not because of the hum. (5) They're saturated, so "no hum" isn't good news. *Test:* look at the raw voltage. Is it at the limit? *Repair:* renew these electrodes and wait for the recovery. (6) Something that uses both halves of the wave: a lamp or a power supply. *Test:* switch off the light. (7) It isn't the person and not the skin, but the cables or the amplifier. *Test:* short the inputs directly at the amplifier. (8) Two waves with the same frequency can almost cancel each other. Two sources of 30 µV that are shifted by 150 degrees only make 15.5 µV together. If you remove one, 30 µV are left. So a stronger hum doesn't prove that your repair was wrong.

**5.2** (1) At $d/(1 + A)$, but only if $A$ is smaller than 1. It's the AR(1) from project 14 with $a = -A$, and for $A \gt 1$, it explodes. (2) $V_n = d - P_{n-1} - \mu V_{n-1} = V_{n-1} - \mu V_{n-1}$. It goes to zero if $\mu$ is between 0 and 2. (3) Now $V_n - (1 - \mu) V_{n-1} = d_n - d_{n-1}$. With $V_n = H e^{i \omega n}$:

$$H = \frac{1 - e^{-i\omega}}{1 - (1 - \mu) e^{-i\omega}}$$

That's a high-pass: slow things disappear, fast ones stay. (4) $\omega = 2 \pi \cdot 50/1000 = 0.31$, and 57 % are left. Almost no help! With 100,000 steps, it's 0.6 %. (5) Because an analog circuit answers within microseconds. A computer that receives data in packets is far too late. (6) It would remove everything slow from the signal as well. A decoder that constantly re-centres itself does exactly this (project 14, Section 8).

**6.4** (1) $C V^2/2 = kT/2$, so $V = \sqrt{kT/C}$. For 100 pF, that's 6.4 µV. (2) The density $S$ times the area under your squared magnitude, from 0 to infinity. (3) With your formula, the area is $1/(4RC)$. (4) $S/(4RC) = kT/C$, so $S = 4kTR$. Multiplied by a bandwidth, that's the formula from Section 6.1. (5) A larger resistor is louder per hertz, but it also charges the capacitor more slowly, so the window becomes narrower. Both effects cancel exactly. They have to: otherwise, heat could flow forever between two resistors of the same temperature. (6) 6.4 µV against 0.11 µV, so sixty times as much. Almost the whole noise lies at frequencies that no brain uses. The filter is the cheapest noise reduction that exists.

**8.3** (1) F. The report shows the comparison, says what's missing, and uses the value that was really measured. Somebody else can now look for the cause. If you hide the difference, nobody will ever look. (2)
- *A:* The steps of the ADC may be that small. But the noise of electrodes and amplifier is a hundred times larger and covers them.
- *B:* The notch hides the symptom. The electrode is still bad, and all its other problems are still there.
- *C:* The hum from unequal electrodes is a real difference. No CMRR helps against it.
- *D:* That's the job of the bias electrode. If the reference carries current, the voltage that it loses is added to every channel.
- *E:* The person was connected to the mains through a single device. A certificate for an office charger isn't one for a patient.
- *G:* The batteries of the electrodes, times 1,000, are beyond the supply. The channels were saturated.
- *H:* Thermal noise grows with the *root* of the resistance. So it only fell to 71 %.

(3) $\sqrt{0.9^2 - 0.6^2} = 0.67$ µV. So the unknown source is larger than everything in the budget together. (4) E. All others only harm the data.
