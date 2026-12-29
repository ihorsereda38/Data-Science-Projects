# 09 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. The 🔒 items are your milestones, so they have no answer in any file.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. There are 16 possible results. Four have exactly three heads, one has four: $5/16 = 31$ %.
2. Some splits are easy and some are difficult, for both models alike. In the difference, this common part cancels.
3. $1/(1 - 0.25) = 1.33$ on the diagonal, and $-0.5 \cdot 1.33 = -0.67$ beside it.

## 1. Promises

**1.1**
(a) All five pictures of a patient, so the patient is the group. Patients of all three hospitals may appear in both parts, because the hospitals aren't new.
(b) Three, one per hospital. You can train with two and test with the third, three times. Report the three numbers, but don't claim anything about "any hospital". Three observations are an impression, not a proof.
(c) 95 % accuracy and 50 % balanced accuracy.

## 2. Leaks

**2.1**
(a) No leak. The filter is fixed, so it learns nothing from the data.
(b) No leak, because the limit was fixed before. But treat new trials in the same way, and report how many you removed.
(c) Yes, but only the signals. The effect is usually small. Still, a real BCI doesn't know the mean of a session before the session is over. Use the mean of the training part.
(d) Yes, and of the worst kind: you've used the answers to remove exactly the errors.
(e) Yes, the answers. The test trials helped to choose the band. Section 6 shows the way out.

**2.2** The standard error is $\sqrt{0.75 \cdot 0.25/40} = 0.068$. Times 1.96, that's 13 points: from 62 to 88 %.

## 3. Coins

**3.1**
(a) $2^8 = 256$ results. Exactly 8: $1/256 = 0.4$ %. Exactly 7: $8/256 = 3.1$ %. Exactly 6: $28/256 = 10.9$ %.
(b) 7 or more: $9/256 = 3.5$ %, below 5 %. 6 or more: $37/256 = 14.5$ %, above. So the limit is 7 of 8, and your friend just passes it.
(c) One guesser stays below 7 with $247/256$. All five do so with $(247/256)^5 = 0.84$. So in 16 % of the cases, at least one of them looks like a magician. You've only heard about the best of five.

**3.2**
(a) $13/1000 = 0.013$.
(b) $1/20 = 0.05$. You've looked at 20 orders, the real one included. Even if they're all equally good, one of them has to be the best.

## 4. Decoders

**4.1**
(a) $1.33 - 0.67 = 0.67$ for each feature, so $w = (0.67, 0.67)$.
(b) $d^2 = 0.67 + 0.67 = 1.33$, so $d = 1.15$ and 72 %.
(c) Then $w = \delta$ and $d^2 = 2$, so $d = 1.41$ and 76 %.
(d) In Section 4.1, only C3 contained the difference. So C4 could be used to subtract the noise, without losing anything. Here, both features change in the same direction, and the common noise moves in this direction, too. If you subtracted one from the other, the difference would disappear together with the noise. Common noise hurts if it looks like the signal. It can be removed if it looks different.

**4.2**
(a) $192 \cdot 193/2 = 18528$.
(b) There are fewer trials than features, so in some directions the estimated variance is exactly 0. The inverse doesn't exist, and the weights would be nonsense. The formula for $\gamma$ notices how unsure the estimate is and chooses a large value.

## 5. Comparing

**5.1**
(a) The sizes are 1 to 8, so each size is also its rank. The minus signs are at 1 and 5: the sum is 6.
(b) 14 patterns: none; 1; 2; 3; 4; 5; 6; 1+2; 1+3; 1+4; 1+5; 2+3; 2+4; 1+2+3.
(c) $14/256 = 5.5$ % for one direction, 11 % for both.
(d) The second one. The test hasn't shown that the difference is zero. It has only shown that eight people aren't enough to rule out chance here.

## 6. Nested CV

**6.1**
(a) $6 \cdot (5 \cdot 5 + 1) = 156$.
(b) $\sqrt{0.65 \cdot 0.35/60} = 6.2$ points. The best of five lies 1.16 standard errors too high: $65 + 1.16 \cdot 6.2 = 72$ %.
(c) All five values are tested on the same trials. A large part of the luck is the same for all of them, and this part doesn't decide who wins.
(d) No. The electrodes were chosen with the answers of all six runs, so every judge has already taken part in a choice. The selection of the electrodes belongs into the outer training part.

## 7. Moving clouds

**7.1**
(a) Day 1: the border is one spread away from both means, so 84 % each. Day 2: the means are at 0 and 2. Half of the left trials lie above 0, so 50 %. Of the right trials, 98 % are recognised.
(b) The mean of all scores is 1. After subtracting it, the classes are at −1 and +1 again: 84 % each.
(c) The means of this day are 0 (left) and 2 (right). The mean of all scores is $0.2 \cdot 0 + 0.8 \cdot 2 = 1.6$. After subtracting it, left is at −1.6 (95 % recognised) and right at 0.4 (66 %). The cure has created a new error: the mean also contains *how often* each class occurred, not only the shift.

## 8. Calibration time

**8.1**
(a) For $n = 8$: $2p/n = 2$, so $\Phi(1/(2 \sqrt{3})) = \Phi(0.29)$, that's 61 %. For $n = 32$: $2p/n = 0.5$, so $\Phi(1/(2 \sqrt{1.5})) = \Phi(0.41)$, that's 66 %.
(b) $\Phi(0.5)$, so 69 %.
(c) There's no such number. The ceiling lies below 70 %.
(d) Make $d$ larger: better features, other electrodes, a longer time window, or several trials for one decision. Fewer useless features only bring the person closer to the ceiling, not above it.

## 9. Probabilities

**9.1**
(a) A: 4 of 5, because the third trial is wrong. B: 5 of 5.
(b) A: $(0.01 + 0.04 + 0.81 + 0.04 + 0.01)/5 = 0.182$. B: 0.16.
(c) The third one. A was very sure, and wrong. Without this trial, A would have 0.025 and would be far better than B. A single confident mistake is expensive.
(d) $1.39 + 1.39 - 0.85 = 1.93$, so 87 %.

## 10. Recommendation

**10.1**
- Trials of the same person, and even of the same run, are in both parts. So the number says nothing about new people or new days.
- It's the best of 12 settings, without a judge that stayed out of the choice.
- Students aren't patients.
- There are no values per person. Perhaps two people reach 99 % and three are at the level of a coin.
- There's no uncertainty and no comparison with other decoders.
- "Ready" needs more than an accuracy, for example the time per decision and the calibration time.
