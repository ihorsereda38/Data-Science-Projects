# B04 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $5 + 2 - 2 \cdot 2 = 3$.
2. Over the right motor cortex, so around C4. The left hand belongs to the right side of the brain.
3. It would carry the answers of the test trials into the features. Then the test only checks what you've already told the decoder.

## 1. Which mixture

**1.1** (a) (0, 1): 2 and 4.25, ratio 0.47. (1, −1): 1.25 and 1.25, ratio 1. (1, −0.5): 2.25 and 0.5625, ratio 4. (b) The powers are 9 and 2.25. Both are four times as large, so the ratio stays 4. (c) 1 becomes 0.5, and 1/4 becomes 0.2. A value of 0.5 means: this filter sounds the same on both evenings, so it's useless. (Both ends, near 1 and near 0, are useful.) (d) The sum has the rows (6.25, 5) and (5, 6.25). Multiplied by (1, 1), you get (11.25, 11.25), so 11.25 times the same direction. It's the strongest one, but both evenings have the same power there. Anna's loss is Ben's gain. (e) Nothing. The means of a rhythm are zero in both classes, so the difference $\delta$ is zero, and the accuracy is that of a coin.

## 2. From the recording to the filter

**2.1** (a) The rows are (10, 5) and (5, 6), and the trace is 16. Divided: (0.625, 0.3125) and (0.3125, 0.375). (b) Before the division, everything is four times as large. After it, nothing is different. (c) A hundred times more. CSP would find the direction in which the *drift* happens to differ between the classes. (d) The first three and the last three: 0, 1, 2 and 19, 20, 21. (e) No. A constant difference in the logarithm only means that the filters have another length. The factor is $e^{2.3}$, so about 10. An LDA moves its limit by the same amount and decides as before.

## 3. Filter and pattern

**3.1** (a) (1, −2). The fridge microphone hears less, and its weight has *doubled*. So the size of a weight doesn't even say how loud something is at this place. (b) $Cw = (10 - 9, 4.5 - 4.5) = (1, 0)$, and the power is 1. So the pattern is (1, 0), as before. Where Anna can be heard doesn't depend on the fridge. (c) For example: "The decoder uses the signal of electrode X. This may be because the activity is strong there, or because the electrode helps to remove a disturbance. Only the pattern shows where the activity can be heard." (d) The columns of the walls: (1, 0.5) for Anna and (0.5, 1) for Ben. Both microphones hear both, and so there's no minus.

## 4. The decoder

**4.1** (a) $\ln 1.6 - \ln 2.9 = -0.59$. It's negative, so it's a B evening. (b) The variances become four times as large. Both features rise by $\ln 4 = 1.39$. The difference stays the same, and so does the decision. That's a strong argument for the logarithm. (c) No. Microphone 1 now delivers $1.5$ times Anna plus $0.75$ times Ben. After the filter, $0.75 - 0.5 = 0.25$ of Ben are left. The ratio falls from 4 to 3.5. So one electrode that gets better or worse is enough to spoil a filter. (d) 43 of 72, so 60 %. (e) $22 \cdot 23/2 = 253$ numbers per matrix, so 506. The baseline doesn't have to estimate any filters at all. Only its LDA learns something: four means and three numbers for the covariance.

**4.2** (a) The limit. (b) The filter. The information no longer gets through. (c) The limit (and the weights of the LDA). The filters still fit.

## 5. The leak

**5.1** (a) Band-pass: yes, it's the same for all trials and learns nothing. Average reference: yes, it only uses a single moment. Z-scoring: strictly no, because it learns from the test trials. But it can't see the labels, so the damage is usually small. Choosing electrodes by their ERD: no, it looks at the labels. CSP: no, for the same reason. Trials above 100 µV: yes, if the rule was fixed before. But say how many you've thrown away, because a real BCI can't choose its trials. (b) With 5 electrodes, it's still 66 % instead of 50 %. That's 16 points from nothing, more than the advantage of most new methods. (c) For example: people with a paralysis who put their hopes in it, and researchers who try to beat or to repeat 78 % and lose a year. (d) Shuffle the labels and run everything again. An honest chain gives 50 %.

## 6. Few trials

**6.1** (a) On A evenings $(19 \cdot 1 + 101)/20 = 6$, on B evenings 1. The ratio is 6. (b) The one in the basement. One slammed door beats two drummers. (c) A normal evening has the share $1/7.25 = 0.138$, the one with the door $101/107.25 = 0.942$. The mean is $(19 \cdot 0.138 + 0.942)/20 = 0.178$, and the ratio is 1.3. Anna wins again, but the door can still be seen. (d) 1 on both kinds of evenings, so the ratio is 1. The median doesn't notice the door at all. (e) Pure noise gives 1.41 on average. So 1.5 doesn't prove anything. Shuffle the labels a few hundred times and see how often you find 1.5 or more, or test the filter on new trials.

**6.2** (a) $(4.25 + 2)/2 = 3.125$. (b) The rows are (4.025, 2) and (2, 2.225). (c) It shrinks from 2.5 to 2. With $\gamma = 1$, it would be 0, and both powers would be 3.125. Then every direction is equally loud, and CSP has nothing left to choose from.

## 7. Filter bank

**7.1** (a) "High" means A with a probability of 18/20 = 90 %, and "low" means B with 90 %. In both cases, 0.47 bits are left. So you learn 0.53 bits. (b) Nothing, 0 bits. (c) Band-pass filters, then CSP per band, log-variance, choosing features, LDA. Everything from CSP on is inside. The band-pass filters are fixed and may stay outside. (d) Both hear the same rhythm between 10 and 12 Hz. The measure looks at each feature alone, and doesn't notice that the second one repeats the first. (e) The first person has a clear rhythm around 10 Hz. In the second one, chance decides. Probably, there's no clear ERD in any band, so don't interpret the bands. And look whether the accuracy is above the limit of chance at all.

## 8. Bits

**8.1** (a) $1 - 0.722 = 0.28$ and $1 - 0.469 = 0.53$. The errors have been cut in half (from 20 to 10 %), and the uncertainty that remains depends on the errors. (b) 0.79 bits, 15 decisions per minute, so 11.9 bits per minute. (c) 8 seconds per decision: $0.53 \cdot 60/8 = 4.0$. A third more than that was printed. (d) At 50 %, it's 0. At 20 %, it's 0.28, as much as at 80 %. Whoever is wrong in 80 % of the cases tells you the truth if you turn the answer around. (If you find this in your own work, the labels are probably swapped.) (e) 95 %: 0.71 bits in 10 seconds, so 4.3 bits per minute. 85 %: 0.39 bits in 4 seconds, so 5.9. By ITR, the short window wins. For a wheelchair, an error in every seventh command is dangerous, so the long one. The ITR doesn't know what an error costs.

## 9. Benchmark

**9.1** (a) The mean is 4.0, and $d = 4.0/4.1 = 0.98$. (b) $16/512 = 0.03$. (c) For example: "In nine people, A was 4 points better than B on average (better in seven of nine, p = 0.03, sign flips), measured within sessions of one dataset." (d) You can't tell. An AUC of 0.85 typically belongs to an accuracy of about 77 %. So the two are probably about equal. (e) Not A. On other days, its advantage is gone, and this is exactly the use. Take the simpler one of the two.

---

# Part D — Answers to the optional exercises

## Optional exercises

**2.2** (1) The filters are (1, −0.5) and (−0.5, 1), and the ratios 4 and 0.25. With 20 evenings of 200 samples, you get 4.00 on average, with a scatter of 0.12. The direction is off by about 0.2 degrees. (2) With 20 samples, the direction is typically off by 0.6 degrees, sometimes by 2, and the ratio scatters by 0.4. That's still good, since there are only two microphones to choose from. (3) Almost none, about 0.00 ± 0.02. Its ratio is 1, and it stands in the middle of the list. (4) His ratio is 1, so he's in the middle as well. His filter is about (−0.33, −0.33, 1): it subtracts a third of the two others. CSP finds him, but he's useless for your question.

**2.3** (1) CSP mostly finds the wave, because by chance it was a bit higher on one kind of evening. The best ratio is only about 1.3 instead of 4, and the accuracy 61 %. (2) Everything is as it was: 4, 0.25 and nearly 100 %. (3) The best ratio is about 1.5, and the accuracy on new evenings of the same kind is 100 %. But the decoder doesn't hear the drummers at all. If the wave is larger on the *B* evenings, the accuracy falls to 0 %. (4) The first result looks bad, so you search for the error. The second one looks perfect, and you publish it. It's the mistake with blocks: the class and the time of the recording can't be told apart.

**4.3** (1) 3.2 and 1.45. (2) With 0.7, it falls from 96 to 94 %. With 0.9, to 92 %. (3) You get 96 % back, as if nothing had happened. Both tracks now contain both drummers, but "track 1 minus track 2" is still a clean sign for the kind of evening. It has only become smaller, and the LDA has to adapt its weights and its limit. (4) About five evenings per class. With 22 electrodes, a new CSP has to estimate more than 500 numbers instead of six. And what leaks in there are often strangers, who aren't in any of your tracks, so a new LDA helps less than it does here.

**5.2** (1) About 66, 82, 94 and 97 %. (2) 50 % everywhere. (3) 94, 86, 79 and 71 %. It disappears very slowly. Even with 320 evenings, 20 points are invented. (4) No, it stays at about 93 %. In a longer evening, the lucky difference becomes smaller, but the scatter of an evening also becomes smaller, and by the same factor. Only *more evenings* help. That's another reason to count trials, and not samples.

**6.3** (1) Best: 1.62, 1.41, 1.27, 1.18, 1.13. Worst: 0.61, 0.71, 0.79, 0.85, 0.89. (2) I called Anna the winner if more than half of the (squared) weights belonged to her microphone. With 5 evenings per class, this happened in 13 % of the simulations, with 10 in about half, with 20 in 90 %. (3) Her real filter is there from the beginning, but chance covers it up. If somebody has a weak ERD, more trials help much more than a better classifier. And with 10 trials, a map without a visible motor cortex doesn't mean that the person can't do it.

**6.4** (1) Direction 2, with a ratio of 3 against 2. (2) Direction 1: $(0.9 \cdot 4 + 0.2)/(0.9 \cdot 2 + 0.2) = 3.8/2.0 = 1.9$. Direction 2: $0.254/0.218 = 1.17$. Now direction 1 wins. (3) There's almost no signal there. What's left in such a corner is mostly noise from the sensors, a rest of muscle activity or what the average reference has left behind. And small numbers are the first to be wrong by a factor of 1.5. (4) If the true signal is very weak but clean, for example a deep source or a high frequency. Then shrinkage covers up exactly what you're looking for. That's why you choose $\gamma$ with a cross-validation.

**7.2** (1) About 68 %. (2) 50 %. (3) Outside, it rises to about 78 %. With more tickets, the best ones are luckier. Inside, it stays at 50 %. (4) A little: about 61 % instead of 50 %. But "only ten" is still 11 points from nothing. The number of candidates counts, no matter whether a program or a human has looked at them.

**8.2** (1) $2 - 1.36 = 0.64$ bits. (2) $H = 0.88$, so $2 - 0.88 = 1.12$ bits. (3) The true one, almost twice as large. The formula believes that after an answer, all three other directions are still possible. In truth, "left" or "right" is already settled to one pair, and that alone is worth a whole bit. (4) The confusion matrix.

## Extra hard

**1.2** (1) $C_A = M D_a M^\top$ and $C_B = M D_b M^\top$, with the powers on the diagonals. (2) $C_A w = M D_a e_k = a_k M e_k$, and $C_B w = b_k M e_k$. Both are multiples of the same column of $M$, and one is $a_k/b_k$ times the other. That's the eigenvalue. (3) They are the true ratios of the sources, no matter how thick the walls are or where the microphones stand. That's why you may compare eigenvalues between people and days, but not filters. (4) No. Both have the same eigenvalue, and then every mixture of the two is a solution as well. ICA doesn't need different powers, but sources whose values aren't bell-shaped. (5) Step 2: with more sources than electrodes, there's no filter that hears only source $k$. CSP still gives the mixture with the best ratio. But it's a compromise, its ratio lies between the true ones, and now it does depend on the walls.

**3.2** (1) For electrode $i$, the error $E(x_i - a_i s)^2$ is smallest at $a_i = E(x_i s)/E(s^2)$. Above the line, that's $E(x x^\top) w = Cw$, and below it, $w^\top C w$. (2) $E((x - a s) s) = Cw - a \cdot w^\top C w = 0$. (3) If $Cw$ is a multiple of $w$, so if $w$ is an eigenvector of $C$. For *all* filters, this is only true if the electrodes are equally loud and have nothing in common. In EEG, they never do. (4) With $C_A$: $(3, 1.5)/2.25$. With $C_B$: $(0.75, 0.375)/0.5625$. Both are (1.33, 0.67). The filter hears only Anna, so the pattern is her way through the walls, (1, 0.5), and it doesn't matter how loud somebody plays. (The factor 1.33 is there because the filter hears her with the strength 0.75.) (5) Only the formula. It multiplies by $C$ and never divides by it.

**6.5** (1) $(1 + w^\top E_A w)/(1 + w^\top E_B w) \approx 1 + w^\top (E_A - E_B) w$ for a $w$ of the length 1. The largest value of the last part is the largest eigenvalue. (2) $(1 + \sqrt{p/n})^2 - 1 \approx 2\sqrt{p/n}$. The difference of two independent errors has twice the variance, so its scatter is $\sqrt{2}$ times as large. (3) Multiply both: $1 + 2 \sqrt{2p/n}$. (4) 1.52, 1.37, 1.26, 1.18 and 1.13. It fits perfectly from 20 trials on. With 5 trials, the errors aren't small any more, and the formula is too kind. (5) Neighbouring samples are similar. What counts is about $2BT$: $2 \cdot 22 \cdot 3 = 132$ for the broad band and only 24 for the narrow one. With 20 trials per class, pure noise reaches 1.26 in the broad band and 1.6 in the narrow one. So in a filter bank, every single CSP is much luckier, and there are nine of them. It needs shrinkage and an honest choice even more.

**8.3** (1) $d = \ln r \cdot \sqrt{BT}$ for one feature, and $\sqrt{2}$ times as much for two. (2) 72, 79, 87 and 95 %. (3) 2.8, 3.9, 4.5 and 4.2 bits per minute. The best window is about 4.5 seconds, with 89 % and 4.6 bits per minute. (4) 8.4, 7.8, 6.8 and 5.3: the shorter, the better. Near 50 %, the bits are about $2.9 (P - 0.5)^2$. Since $P - 0.5$ grows with $\sqrt{T}$, the bits grow with $T$. Half the window gives half the bits, in half the time. So the formula doesn't punish tiny decisions, as long as a decision costs no time. (5) The best window becomes *shorter*, about 2.5 seconds, and you get 8.9 bits per minute, twice as much. So training the person can be worth more than a new decoder. (6) That the ERD is there at once and equally strong in each trial. In reality, it takes about a second to build up, and a tired trial is weak from beginning to end. A longer window doesn't average that out. So real curves flatten earlier.

**9.2** (1) E. The authors only move the limit. What comes back with this was a shift, and what's still missing has another cause, for example filters that no longer fit. Without labels, that's also allowed in real use, as long as only past trials are used and both classes are equally frequent. (2)
- *A:* A weight isn't a source. Fp1 is above the eyes. The filter probably subtracts blinks there. Look at the pattern.
- *B:* CSP sees the labels. With many electrodes and few trials, this alone can give over 90 % with pure noise.
- *C:* See (3).
- *D:* Without the cue and the break, the shortest window always wins.
- *F:* An AUC and an accuracy can't be compared. An AUC of 0.84 belongs to an accuracy of about 76 %. And the data was different, too.
- *G:* The winner of 20 bands is lucky. The choice belongs inside, and the report needs new trials.
- *H:* One cough can produce such a ratio all by itself.

(3) Two or three from each end, and the number is chosen by cross-validation. The ones in the middle have a ratio near 1, so they sound the same for both hands. They only add noise. (4) The power of this filter for every single trial, one dot per trial. If one dot stands far above all others, it was the cough. And then the pattern: does it look like the motor cortex?
