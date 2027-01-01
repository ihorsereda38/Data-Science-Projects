# B02 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $10/\sqrt{25} = 2$.
2. The slow climb is far below 8 Hz, so the filter removes it. Only the rhythms between 8 and 30 Hz are left.
3. Running backward needs the samples of the future, and online they don't exist yet.

## 1. From the cell to the skin

**1.1** (a) $\sqrt{4000000} = 2000$ units. (b) 0.5 % are 20,000 cells in step, so 20,000 units. That's ten times louder than all the others together. (c) 2 % are 80,000 cells, so the amplitude is four times as large. But not one cell more has become active. More cells only do the same thing at the same time. (d) Almost nothing. Plus and minus ends point everywhere, and they cancel. Working in step isn't enough. The cells must also stand in parallel.

**1.2** (a) No. It's a single cell, and spikes are too short to add up with others. (b) Yes. Many pyramidal cells, in parallel, in step, and near the skin. (c) No. The directions cancel, and in addition it's far away. (d) Yes, and it's even large. But it isn't the brain, it's the battery in the eyeball.

## 2. Windows

**2.1** (a) $8/1.5 = 5.3$ mm. (b) On the skin, the blur is about 3 cm wide, so no. On the brain, it's about 3 mm, so yes. (c) No. The blur arises on the way from the cortex to the skin. More electrodes only sample the same blurred hill more finely. (d) These areas can be told apart even through the blur. That's why the classic commands with a cap are left hand, right hand, feet and tongue, and not "thumb" and "index finger".

**2.2** One answer needs 15 s, so 4 per minute. The EEG could ask 20 questions in this time. The slow one can still be better for somebody who only needs a few answers a day, in a room full of electrical devices, or for whom gel and a cap are unpleasant.

## 3. Signals

**3.1** (a) −7.5, +13, +7.5 and −13. (b) To the right: $-7.5 - 7.5 = -15$, so 15 to the left. Upward: $13 - (-13) = 26$. The ratio is $26/15 = 1.73$, so the arrow points 60° upward from "left". Noa moves up and to the left (120°). (c) $20 - 15 = 5$ spikes per second. (d) Only 3.3 on average. Real spikes come as whole numbers and at random, so you count sometimes 1 and sometimes 6. In 100 ms, a single cell is a very rough instrument. You need many of them.

**3.2** (a) F4: front, right. Oz: back of the head, in the middle. P3: behind the centre, left. T7: left temple. (b) C3 for the right hand, Oz for the flickering light, Pz for the surprise.

**3.3** They see A = 10, B = 5 and C = 0. True with any reference: A is 5 µV above B, and B is 5 µV above C. "A has 12 µV" is only true together with "compared with the left ear".

## 4. Questions

**4.1** For example: (a) "Why does a rhythm get weaker when the area starts to work?" (b) "Why can EEG say exactly when something happened, but not where?" (c) "Somebody closes the eyes. Which rhythm changes, where on the head, in which direction, and why?" All three can only be answered with an explanation.

## 5. Raw data

**5.1** (a) A blink. No, a hill of 0.3 s consists mostly of frequencies above 1 Hz. (b) Muscles. No. (c) A slow drift from sweat or a cable. Yes. (d) The power line. No, for this you need a notch filter or a low-pass below it. (e) A channel without a connection, or the reference electrode itself. A filter can't help. Mark it as bad or leave it out.

## 6. Reference

**6.1** (a) C3: −28, the seven others: −20. (b) The mean is $(-28 - 140)/8 = -21$. So C3 has −7 and the others +1. The signal of C3 is part of the mean: an eighth of −8 is −1, and it's subtracted from everybody. (c) The sum is $-28 - 120 + 140 = -8$, so the mean is −1. C3 now shows −27, and the healthy electrodes −19. A single loose electrode has moved seven healthy ones by 20 µV. (d) First mark the bad channels, then calculate the average reference.

## 7. Epochs

**7.1** (a) Epoch 2 (Fp1: 190 µV), epoch 3 (Fp1: 105) and epoch 6 (C3: 135). (b) Left: 3 before, 2 after. Right: 3 before, 1 after. (c) The rule looks at the difference between the largest and the smallest value. That's only 60 µV. The offset of about 280 µV doesn't count, and a filter or a baseline removes it. (d) You could leave Fp1 out of the rule. Then blinks stay in the data, and a weak part of them also reaches C3 and C4. Or you remove the blinks with a method like ICA (project 11). Then you keep the epochs, but you may also take away a bit of brain signal.

**7.2** (a) The baseline is 8. So you get 2, 6 and 3. (b) The baseline is 36. You get −26, −22 and −25: it looks like a huge negative wave, although nothing happened after the beep.

## 8. ERD

**8.1** (a) C3: −45 %, C4: −10 %, Cz: 0 %. (b) C3 lies on the left, opposite the right hand, and it falls most. So the pattern fits. But it's only half of the proof: you also need the left hand, where C4 should fall more. (c) In percent, it's −45 and −40, almost the same. The size in µV² depends on the skull, the gel and the folds. (d) Both are a factor of 2, once downward and once upward. In decibels, it's −3 and +3.

**8.2** (a) ±40 ms and ±4 Hz. (b) 10 waves. Then the frequency is sharper, ±2 Hz, but in time you only see ±80 ms instead of ±40.

## 9. Averaging

**9.1** (a) $6/15 = 0.4$ for one epoch. For the average, $0.4 \cdot \sqrt{100} = 4$. (b) $(10/0.4)^2 = 625$ beeps. (c) 64 epochs are left: $0.4 \cdot 8 = 3.2$. You've lost 36 % of the epochs, but only 20 % of the SNR. (d) The noise isn't random compared with the beeps. For example, the beeps came at regular times, and the alpha rhythm fits into this pattern. Or a few epochs contain much more noise than the others.

## 10. The table

**10.1** (a) Yes. (b) No, the mean contains all epochs, also the later test epochs. (c) Yes, both numbers come from this epoch. (d) No, the baseline of the whole run contains the other epochs, even later ones. (e) No. It isn't a brain signal, and with arrows in blocks it can betray the answer. Keep it in the table as an identifier, but never as a feature.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) Zero. The plus end and the minus end are equally far away, and they cancel. (2) The same value with the opposite sign: a hill on one side, a valley on the other. (3) Set the derivative to zero: $x^2 + h^2 = 3x^2$, so $x = h/\sqrt{2}$. For 2 cm, that's 1.4 cm beside the source. (4) In the middle between them, where the voltage is zero. And you can even estimate the depth: hill and valley are $\sqrt{2} h$ apart, so $h = 3/1.41 = 2.1$ cm. The loudest electrode isn't above the source!

**1.4** (1) About $\sqrt{10000} = 100$. (My simulation gave 90 on average. The exact factor is 0.89.) (2) About 500, 2,400 and 7,000. (3) Hardly. With $\kappa = 0.1$, the most frequent phase is only about 20 % more frequent than the rarest one. The histogram looks flat, but the sum is already five times louder than without any order. (4) It's nothing like soldiers marching. A tiny common preference is enough. "In step" is a matter of degree, and the EEG is extremely sensitive to it.

**2.3** (1) One spot covers about 3 × 3 = 9 cm², so about 67. (2) $\sqrt{600/64} = 3.1$ cm and $\sqrt{600/256} = 1.5$ cm. (3) Two per 3 cm means a distance of 1.5 cm. So 256 electrodes are just enough, and 64 miss some details. (4) "The blur stays 3 cm wide. Your electrodes measure the same hill at more points." But they have a use: if some are loose, others stand beside them, and averaging neighbours reduces the noise of the single electrodes.

**2.4** (1) 80, 51 and 33 cells. (2) $\sqrt{100/33} = 1.75$. (3) $0.8^t = 0.3$ gives $t = \ln 0.3 / \ln 0.8 = 5.4$ years. (4) For example: how well it works on the first day and after five years, for how many patients, how often there were infections or bleedings, and what happens when the implant must be taken out. A mean value from the first month isn't enough for such a decision.

**3.4** (1) 30.6, 30.6, 30.6 and 9.4. (2) To the right: $10.6 + 10.6 + 10.6 = 31.8$ (the cell for "left" is 10.6 *below* its average, so it votes for "right", too). Upward: 10.6. The ratio is 0.33, so 18° instead of 45°. (3) Three of the four cells speak about "left or right", and only one about "up or down". The horizontal axis has more votes. (4) Count opinions per axis, not votes: divide the horizontal sum by 3 and the vertical one by 1. Then you get 10.6 and 10.6, so 45°. In general, you look for the direction that explains all rates best. That's a linear regression, and it's fair automatically.

**3.5** (1) The typical (median) error is 26°, so quite bad. (2) In my simulation: 26°, 13°, 6.6° and 3.2°. Four times as many cells halve the error. It's the root law from Section 9 again. (3) 400 ms. Only the total number of spikes counts, whether from more cells or from more time. (4) Time is the one thing you don't have when a glass is falling. So fast movements need many cells. With few cells, the movement is either slow or shaky.

**5.2** (1) None. 100 V is never reached. There's no error message because 100 is a perfectly valid number. (2) 100e-9 V is 0.1 µV. Every epoch is thrown out. (3) 100e-6. (4) The number of epochs before and after, and the typical peak-to-peak value of an epoch in µV. If "0 of 90" or "90 of 90" are rejected, something is wrong with the limit and not with the person.

**6.2** (1) Zero, because you've subtracted the mean. (2) Yes: it's minus the sum of the others. So only 63 channels are independent. The 64th one says nothing new. (3) Each row of the matrix adds up to zero, for example 2, −1, −1. So the product is (0, 0, 0). (4) There's a direction without any variance. The matrix has no inverse, or the computer divides by a tiny rounding error and returns nonsense. Ways out: leave one channel out, or use shrinkage, which adds a bit of variance to every direction. You could also reduce the data to 63 components with PCA.

**7.3** (1) Left: 25 early and 5 late ones, so 30. Right: 25 early and 20 late ones, so 45. (2) Left: $(25 \cdot 30 + 5 \cdot 10)/30 = 26.7$ %. Right: $(25 \cdot 30 + 20 \cdot 10)/45 = 21.1$ %. (3) Nothing. Both hands have the same ERD at every moment. But "left" now consists mostly of the early, attentive epochs. (4) The number of rejected epochs per class *and per half*. For a fair comparison, take the same number of early and late epochs from both classes, or compare the hands within each half.

**8.3** (1) "After the cue, the power falls evenly by about 80 % and stays low." (2) Practically none. Single trials show a few separate hills, at different times. (3) In my simulation, 61 % of the trials had no burst during the task, and 9 % had none before the cue. (The formula gives 66 % and 12 %. A few bursts from outside reach into the window.) (4) A single trial doesn't show "20 % of the rhythm". It shows a burst or none. A trial without a burst is probably "movement", but one in ten resting trials looks the same. That's an important reason why decisions after a single trial are often wrong, although the average looks so clear.

**8.4** (1) −40, +50 and −50 %. The mean is −13 %. (2) The means are 10.7 and 6.3, so −41 %. (3) The second epoch had a tiny baseline of 2. There, 1 µV² more is already +50 %. Its weight in the mean is as large as that of the third epoch, although it contains ten times less power. (4) −2.2, +1.8 and −3.0 dB. The mean is −1.2 dB, so about −23 %. The second epoch still counts, but it can't dominate as much any more. (5) The ratio of the means, −41 %, is the most stable one. Next to it: how you calculated it, and how widely it scatters between epochs or people.

**9.2** (1) All of it, 10 µV! Between two beeps, there are exactly ten waves, so every epoch starts at the same phase. (2) Now each epoch starts 0.3 waves later. After ten epochs, all phases have been there once, and the alpha is gone completely. (3) 1.9, 0.9 and 0.4 µV. Now the root law is true. (4) Real alpha drifts a little, so the effect is smaller, but it doesn't disappear. Recommendation: draw the intervals at random, from a range that's at least one alpha wave wide (100 ms). It costs nothing, and the person can't predict the beep either.

**10.2** (1) $1/\sqrt{4 \cdot 2} = 35$ %. For 13–30 Hz: $1/\sqrt{17 \cdot 2} = 17$ %. (2) The change is smaller than the spread of a single measurement. (3) No. The two hills overlap strongly. 70 % is about what you can expect from a single number. (4) Measure longer (slower answers). Use more electrodes, but only those with new information (more features per trial, project 09). Use the beta band in addition. Ask several times and combine the answers. Or train the person until the ERD becomes stronger.

## Extra hard

**1.5** (1) Power is amplitude squared, so the amplitude has halved. (2) 0.5 %. The other cells haven't stopped. They now work at their own time, and independent cells add up only like the root of their number. (3) The part in step is 500,000 units. The 99.5 million others give $2 \cdot \sqrt{99500000} = 20000$ units. Independent parts add up as squares: $20000^2$ is 0.16 % of $500000^2$. So twice the work of nearly all the cells changes the power by about one thousandth. Nobody can see this. (4) For example: "The signal gets weaker because the cells stop humming in step. Measurements of the blood supply show that the area works *more* during an imagined movement." (5) Blood signals (fNIRS, or an fMRI scanner): more fresh blood. Electrodes in the cortex: many cells change their firing rates, some up and some down, and on average rather up.

**3.6** (1) Lab 1: −2, 4, 8, 2. Lab 2: −10, −4, 0, −6. Lab 3 (mean 5): −5, 1, 5, −1. (2) "Negative at the front": it's the *positive* wave at Pz, subtracted from a place where nothing happens. "The back isn't involved": Pz shows zero because it's the reference. Compared with itself, everything is always zero. In truth, it's the centre of the event. (3) All differences between two electrodes: Pz − Fz is 10 in all three labs, and Cz − Oz is 2. (4) No. Add any number to all true values, and the three recordings stay exactly the same. The information isn't there. (5) Person 1 has 6 at Cz and 10 at Pz, person 2 has 6 at Cz and 2 at Pz. Lab 2 finds −4 and +4. The difference comes only from Pz. (6) The reference (and, for an average, which electrodes went into it), and the time window with the unit of the scale.

**7.4** (1) In the 200 ms before A, something is still going on that lifts the voltage by 3 µV, for example the answer to the previous picture. The correction subtracts these 3 µV from the whole epoch. Afterwards, A lies 3 µV below B, although the answers to A and B are equal. (2) The difference is constant from the first millisecond to the last. Real brain answers need time to begin, they rise and fall. Nothing in the brain starts at 0 ms. (3) The face causes a wave that lasts several hundred milliseconds. Part of it is still there in the baseline of A. (4) Plot both conditions *without* the baseline correction, including the time before the beep. If they differ before and not after, it's the baseline. Or take a baseline before the face, and compare again. The best way is a new experiment in which the same pictures come before A and B. (5) There's nothing wrong with the single epochs. They have normal sizes. The mistake is a small one that's the same in all of them. (6) Yes. A higher baseline makes the same task power look like a larger decrease. So A would seem to have a *stronger* ERD.

**8.5** (1) The amplitude is 1 before the drop and 0.71 after it. The share of the bell that already lies after the drop is $\Phi(t/80)$. So the mean is $1 \cdot (1 - \Phi) + 0.71 \cdot \Phi = 1 - 0.29 \Phi(t/80)$. (2) At −100 ms: $1 - 0.29 \cdot 0.106 = 0.969$, squared 0.94, so −6 %. At −50 ms: $0.923^2 = 0.85$, so −15 %. At 0 ms: $0.855^2 = 0.73$, so −27 %. (3) The whole "prediction" is explained by the smearing of the wavelet. A drop exactly at the cue gives the same figure. (4) Something clearly below −6 %, for example −20 % at −100 ms, if it's stable across people. Or an effect that's still there with shorter wavelets. (5) With a fixed rhythm of 4 s, people really can know when the next cue comes, and they prepare. So use random intervals. If the early drop disappears, it was preparation or smearing, and you have to separate these two by the size. (6) Larger. A filter that also runs backward carries the drop into the past as well.

**9.3** (1) The area is a sum over all time points, and the average is a sum over all epochs. You can swap the two sums. Each delayed wave has the same area, so the average has it, too. (2) Height times width stays the same: $10 \cdot 40 = 6 \cdot w$, so $w = 67$ ms. (3) $j = \sqrt{67^2 - 40^2} = 53$ ms. (4) "The patients' wave has the same area as that of the healthy people. Your data fit perfectly to an answer of normal size that comes at less regular times. The conclusion 'weaker' isn't supported." (5) For example, look for the highest point in every single epoch and take the mean of these heights. The new error: in a noisy epoch, the highest point is always too high, even if there's no answer at all. So do the same with the time before the beep and compare. (6) A speller can wait for a weaker answer by repeating more often. But for answers with changing delays, repeating helps less, because the average becomes flat. Then you need a decoder that also accepts delays, for example one with a wider time window.

**10.3** (1) D is fine: both hands and both sides, percentages, the number of people who show the pattern, and the decisions were made before. (2) The others:

- *A:* The blur on the skin is centimetres wide, and single cells are invisible.
- *B:* Less power means less step and not less activity.
- *C:* Averaging first cancels a rhythm that isn't tied to the cue. So nothing *can* be left.
- *E:* The average reference distributes the jumps to all channels. The electrode must be taken out before.
- *F:* The rule hits the left hand almost five times as often. What's left of this class is a special selection, and the reason is probably in the eyes.
- *G:* The SNR grows with the root: $3 \cdot \sqrt{2} = 4.2$.
- *H:* The epoch number isn't a brain signal.

(3) Calculate the power of every single epoch first, and then average the powers. (4) Train the decoder once without the epoch number, and once with *only* the epoch number. If the second one is also good, the order of the arrows was predictable. And keep whole runs together in the test.
