# 09 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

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

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) Healthy: $\sqrt{0.21/95} = 4.7$ points. Ill: $\sqrt{0.21/5} = 20$ points. (2) $\frac{1}{2}\sqrt{0.047^2 + 0.205^2} = 10.5$ points. Nearly all of it comes from the five ill people. (3) The variance is $\frac{1}{4} p(1 - p) (1/n_1 + 1/n_2)$. In the bracket, you can write $(n_1 + n_2)/(n_1 n_2)$. A test with $n$ people from two equal groups has the variance $p(1 - p)/n$. Compare both: $n = 4 n_1 n_2/(n_1 + n_2)$. For 95 and 5, that's 19. (4) 100 ill people. Then you have 95 and 105, and the test is worth about 200. With 100 more healthy people, it would be worth 19.5, so practically nothing would change. (5) 100 of the 600 flashes contain the letter. $4 \cdot 100 \cdot 500/600 = 333$. So whenever classes are rare, the number of the *rare* class decides how much you know.

**2.3** (1) Only the first trial of each block gets the wrong answer: 80 %. (2) 95 % for blocks of 20, and 50 % for a random order. The longer the blocks, the more "intelligent" the decoder looks. (3) 0 %. It's always wrong. But there *is* a leak: it has found the neighbour as well as before, and the neighbour's answer says everything about its own. A cleverer decoder would say the opposite and reach 100 %. So the leak depends on whether the neighbour's answer *tells* you something, not on whether it's the same. (4) Every left trial is early, and every right trial is late. "Left" and "early" are the same thing in these data. Whatever you leave out, a decoder may use the time instead of the hand, and no calculation can tell you which of the two it was. A mistake in the plan of an experiment can't be repaired afterwards. That's why the arrows must be mixed.

**2.4** (1) 31 windows. Two neighbours share 90 % of their data. (2) and (3) My result:

| Decoder | Windows shuffled | Trials together |
|---|---|---|
| k-NN | 81 % | 50 % |
| LDA | 56 % | 49 % |

With 32 channels, k-NN even reached 99.8 % with the shuffled windows, from pure noise. The more channels, the easier it gets to recognise a trial by its fingerprint. (4) The neighbour looks like me, because we share 90 % of the data. And its answer is my answer, because we come from the same trial. (5) It isn't forbidden. More windows can help a decoder to learn. But all windows of a trial must stay on the same side, and in a real recording whole runs must stay together. For the limit, you still have 100 observations and not 3,100. Cutting a cake into more pieces doesn't make more cake.

**3.3** (1) The spread is $50/\sqrt{n}$ points. Times 1.64, that's $82/\sqrt{n}$. (2) For 100 trials, you get 58.2 %, so 59 right answers. That fits. For 20 trials, you get 68 %, but the table says 75 %. With 20 trials, there are only steps of 5 points: 13, 14 or 15 right answers. The bell curve is smooth and doesn't know these steps. For few trials, count exactly. (3) $82/\sqrt{n} = 10$ gives $n = 67$. (4) About one half. The result lies above or below 60 % about equally often, and 60 % is the limit. (The exact value is 47 %, again because of the steps.) So about half of all people with a real 60 % would fail your test! (5) With 60 trials, a person with 60 % passes the limit in only 45 % of the cases. So you may write: "We couldn't show it with 60 trials." You may not write: "This person can't control the BCI." If you want to be able to say "no", plan enough trials before you start.

**4.3** (1) $\delta = 0$, because both means are 0. So the weight is 0, or in practice a tiny random number, and the accuracy is 50 %. LDA only looks at the means, and the difference isn't there. (2) $e^{-c^2/2} = \frac{1}{2} e^{-c^2/8}$. Take the logarithm: $\frac{3}{8} c^2 = \ln 2$, so $c = 1.36$. "Nearer to zero than 1.36" means "right". That's correct in 66 % of the cases, with a single value. (3) The mean of the squares is the variance: 1 and 4. Now there's a difference between the *means*, and LDA can work with it. (4) LDA believes that both clouds have the same shape. With the border at 2.5, nearly 100 % of the right trials are recognised, but only 90 % of the left ones. The class with the wide cloud suffers, because the border is too near to it. (5) The "left" values are like the "right" values, but multiplied by 4. The logarithm turns "times 4" into "plus 1.39", and a shift doesn't change the spread. Now both clouds have the same shape, and the border in the middle is right: 99 % and 98 %. That's why your feature table contains *log band power*, and neither the voltage nor the power itself.

**5.2** (1) The mean is −1, so it recommends B. The median is +1.75, so it recommends A. (2) The minus is only at rank 8. $25/256 = 9.8$ % for one direction, 19.5 % for both. (3) The mean becomes +1.25 and now recommends A. The median and $p$ stay exactly the same, because −4 also has rank 8. (4) The test doesn't tell you how large the disaster is. A rank only knows "the largest difference". The mean answers: "What happens to the total over all people?" The median answers: "What will a typical person get?" Both questions are legitimate, but they aren't the same. (5) Look at person 8. Was a cable loose, or is there a reason that will come back in other people? With 53 %, this person can't use the BCI at all any more, while the seven others hardly notice their gain. A recommendation could be: "A for most people, but check it for each person, and keep B as a fallback."

**6.2** (1) 4.5 points. That's more than twice the real difference. (2) The better one wins if the luck doesn't turn the 2 points around: $\Phi(2/4.5) = 67$ %. (3) $0.67 \cdot 72 + 0.33 \cdot 70 = 71.35$ %. Blind choosing gives 71 %. So all the work brought only a third of a point. (4) $73.0 - 71.35$, so about 1.6 points. (5) They have the same cause: the luck of the measurement. It can turn the order around, and it makes the winner's number too high. With 16 times as many trials, the luck shrinks to a quarter, and the real difference of 2 points is larger than the luck. (6) Choosing the winner is right. It's better on average than any blind choice, and never worse. Only its *number* must not be reported. For the number, you need trials that didn't take part in the choice.

**7.2** (1) Person 1: both clouds have moved to the right by 1. They're at 0 and 2. Person 2: the clouds are closer together, or they've become wider. With 66 % on both sides, each centre is only 0.41 spreads away from the border, instead of 1. Person 3: the two clouds have changed places. (2) Person 1 is back at 84 % and 84 %. For persons 2 and 3, nothing changes, because the mean of all their scores was already 0. (3) It's the same for person 1 (0.92). Person 2 falls to 0.72, and person 3 to 0.08. (4) No. A decoder that says the opposite would be right in 84 % of the cases. Being worse than a coin is also information! The *direction* of the difference has turned around, for example because two cables were swapped. (5) The accuracy and the AUC:

| Accuracy | AUC | What it means |
|---|---|---|
| lower | the same | the border is in the wrong place |
| lower | lower | the clouds themselves overlap more |
| below 50 % | below 0.5 | the direction has turned around |

**8.2** (1) The distance of the two means stays 1, but the spread falls to $1/\sqrt{k}$. Measured in spreads, the distance becomes $\sqrt{k}$. (2) $\sqrt{k}/2 = 1.28$, so $k = 6.6$. You need 7 trials. (3) 63 seconds. That's fine for "yes or no?" when a patient can't speak in any other way. It's useless for steering a wheelchair. (4) For very large $k$, the variance stays at 0.2. So the distance never gets larger than $1/\sqrt{0.2} = 2.24$, and the accuracy never exceeds $\Phi(1.12) = 87$ %. The 90 % can't be reached any more. Repeating a trial helps only against the noise that is *different* each time. This is the floor from project 08.

**8.3** (2) In my simulation, 64 % of the curves touched 70 % at least once, although the true accuracy was only between 58 and 66 %, depending on the size. With ten sizes, you give the luck ten chances. (3) 27 %. The mean removes the luck of the training selection. But all curves of a person are tested with the same 60 trials, and *their* luck stays: about 6 points. So a person with easy test trials seems to get over 70 % at every size. (4) For example: "I take the mean of 20 selections. The goal is reached at the first size from which the curve stays above 70 % for *all* larger sizes. And I report the uncertainty of the test part." The rule must be there before the curve. Otherwise you choose the rule that gives the nicest result.

**9.2** (1) In the first group, $(35 \cdot 0.04 + 15 \cdot 0.64)/50 = 0.22$. In the second one, $(10 \cdot 0.36 + 40 \cdot 0.16)/50 = 0.20$. Together 0.21. (2) The honest numbers are 0.7 and 0.2. They cost $0.7 \cdot 0.3 = 0.21$ and $0.2 \cdot 0.8 = 0.16$, so 0.185 on average. The overall share is 0.45, and it costs $0.45 \cdot 0.55 = 0.2475$. (3) A share $q$ of the trials costs $(p - 1)^2$, and the rest costs $p^2$. So the mean is $q(1 - 2p + p^2) + (1 - q)p^2 = p^2 - 2pq + q$. That's $(p - q)^2 + q - q^2$. The second part can't be changed by anything you say. The first part is zero only for $p = q$. So with this score, honesty is always the cheapest strategy.

(4)

| Part | Value |
|---|---|
| Knowing nothing | 0.2475 |
| Discount for the two groups | −0.0625 |
| Penalty for dishonest numbers | +0.025 |
| Sum | 0.21 |

The discount is $0.2475 - 0.185$, and the penalty is $0.21 - 0.185$. So this decoder separates the trials quite well, but it exaggerates in both groups. The penalty can be repaired without a better decoder: you only have to translate its numbers. (5) With $p$, you pay $0.7(1 - p) + 0.3p = 0.7 - 0.4p$ on average. The cheapest choice is $p = 1$. A decoder that is trained or chosen with this score learns to say 100 % whenever something is a bit more probable than its opposite. The square is what makes honesty pay.

**9.3** (1) $0.7^2 = 49$ %, $0.3^2 = 9$ %, and 42 %. (2) Only the first two cases end the round. Among these, $0.49/(0.49 + 0.09) = 84$ % are right. (3) Each round has two trials and ends with 58 %. So you need $2/0.58 = 3.4$ trials on average. (4) It reaches the 84 % of the five fixed trials with 3.4 trials. A fixed number wastes trials when the answers have been clear for a long time, and it stops too early when they aren't. The flexible rule gives each decision as many trials as it needs. (5) Answers for different sides cancel in the odds. Only the lead of three remains: $(0.7/0.3)^3 = 12.7$, so 93 %. After 9 to 6, you know exactly as much as after 3 to 0. What counts is the difference, not the length of the way. (It takes 6.4 trials on average. A majority of 9 fixed trials reaches only 90 %.)

## Extra hard

**3.4** (1) 0 %. If you take out a left trial, there are 9 left and 10 right ones among the others. So the decoder says "right". It's the same for every trial. It's *always* wrong, and it still knows nothing. (2) If $k$ is 0 or 1, the training data contain more left trials, so the decoder says "left" four times and is right $k$ times: 0 or 1. If $k$ is 3 or 4, it says "right", and it's right $4 - k$ times: 1 or 0. For $k = 2$, both are equally frequent, and it's right twice, whatever the coin says. (3) $(0.25 \cdot 1 + 0.42 \cdot 2 + 0.25 \cdot 1)/4 = 33$ %. (4) Stratified parts, with 2 left and 2 right trials each. Then $k = 2$ always. (5) When you take trials out, the rest leans to the other side. So a decoder that hardly finds anything in the signals, but knows the frequencies, lands *below* 50 %. I tried it with LDA and two features of pure noise: 41 % on average with leave-one-out, and 50 % with stratified parts. So "knows nothing" isn't always 50 %! The test: shuffle the answers and run the whole program again, many times. If the mean of the shuffled results is also around 40 %, the cause is the calculation and not the brain.

**5.3** (1) A coin reaches 400 on average, with a spread of $0.5 \cdot \sqrt{800} = 14$. The 464 lie 4.5 spreads above it. A coin does that three times in a million. Together, the eight weak results are very strong. (2) $7 \cdot 50 + 100 = 450$. That's 3.5 spreads, and a coin does it twice in ten thousand. (3) Yes. If nobody can control the BCI, then all trials are coin tosses, and it doesn't matter whose they are. So this time you *may* count the trials. (4) Only "At least one person isn't a coin". In lab 2, this is the whole truth: one person is perfect, and seven can't do anything. The calculation has refuted "nobody can do it". The opposite of that isn't "everybody can do it". (5) Count people. In lab 1, eight of eight are above 50 %. If the sign were a coin toss for each of them, this would happen in $1/256 = 0.4$ % of the cases. So there's something that most people share. In lab 2, one person is above 50 % and seven are exactly at 50 %. That says nothing about people in general. (For "Is A better than B?", think it through again yourself. That's your Milestone 5.)

**5.4** (1) Two things scatter, and they're independent. The true accuracy of this person differs from the mean of all people: variance $10^2 = 100$. And the measurement with $n$ trials has its own luck: variance $50^2/n$. (2) One trial takes 9 seconds, so 30 minutes are worth 200 trials, and 40 hours are worth 16,000. $N = 16000/(200 + n)$. (3) Put $N$ into the variance. Then $(100 + 2500/n)(200 + n)$ must be as small as possible. Multiplied out, that's $22500 + 100n + 500000/n$. The derivative is zero for $n^2 = 5000$, so $n = 71$. That means $N = 59$ people, and 41 minutes per person, 11 of them with trials. The standard error is $\sqrt{(100 + 35)/59} = 1.5$ points. (4) $\sqrt{(100 + 1.8)/10} = 3.2$ points, with the same 40 hours. After 1,400 trials you know these ten people very exactly, but there are only ten. (5) One trial per person, with 16,000 people. A single trial tells you nearly nothing about a person. But you didn't ask about this person! In the mean, both kinds of luck are divided by the number of people, and every new person brings a new piece of both. (6) With 71 trials, you know each single person only to within 6 points. That's far too inexact to say who can do it. For this question, you'd need fewer people with many more trials. So the question comes first and the plan second.

**6.3** (1) $\sqrt{0.75 \cdot 0.25/200} = 3.1$ points. The results contain skill and luck, so their variance is $4 + 9.4 = 13.4$, and their spread is 3.7 points. (2) $75 + 2.5 \cdot 3.7 = 84$ %. (3) $4/13.4 = 30$ %. Every result is "75 + skill + luck". Look at all teams that lie 9 points above the mean. Some of them are really good, but most of them were mainly lucky, because luck varies more than skill here. On average, 30 % of the lead is skill. So the winner is truly at $75 + 0.3 \cdot 9 = 78$ %, and in the next competition it will show about 78 % and not 84 %. In my simulation, the best team won only 13 % of the competitions. (4) The variance of the luck must fall to 1, because $4/(4 + 1) = 80$ %. From $0.1875/n = 0.01^2$ follows $n = 1875$ trials. (5) The test trials now take part in the choice: only papers that beat the record on *these* trials get published. So the record rises even if no method gets better, and the methods slowly adapt to the luck of these trials. If you read "new record on data set X", ask for a result on a second data set.

**7.3** (1) The personal parts point in random directions, so their mean is nearly zero. The decoder learns $w = c$. For a new person, the useful part is $c^\top(c + u) = 1$ on average, and the length of $w$ is 1. So the accuracy is $\Phi(1/2) = 69$ %. (2) $\Phi(1.5/2) = 77$ %. (3) $2.25/(2\sqrt{2.25 + 20/n}) = 0.5$ gives $\sqrt{2.25 + 20/n} = 2.25$, so $n = 7.1$. From about 8 trials per class, the own data win. So a thousand strangers are worth 7 own trials per class, about two minutes of recording! (4) $a = 0.125/(0.125 + 2/n)$. For $n = 7$, that's $0.125/0.411 = 0.30$. With few trials, $a$ is small and you trust the strangers. With many, it goes to 1. That's shrinkage once more. (5) The useful part is $c^\top \delta + a \cdot u^\top \delta = 1 + 1.25a$. The squared length of $w$ is $1 + a^2(1.25 + 20/n)$. Because of the choice of $a$, the bracket is $1.25/a$, so the length is $1 + 1.25a$, too. Divide the useful part by twice the root of this, and you get the formula.

| Trials per class | Strangers | Own | Mixture |
|---|---|---|---|
| 7 | 69 % | 69 % | 72 % |
| 80 | 69 % | 76 % | 76 % |

With 7 trials, the mixture is as good as the own decoder with 14. So it halves the calibration time. With 80 trials, nobody needs the strangers any more. (My simulation gave the same values, up to one point lower.) (6) For people whose personal part points against the common one, for example the person in Section 7.2 whose feature goes up instead of down. Then the strangers' decoder is worse than a coin. The mixture can still learn it, but it needs more own trials.

**9.4** (1) The errors have the variance $2/n$ in each of the $p$ features. They're independent of $\delta$, so on average $\lvert w \rvert^2 = d^2 + 2p/n = 1 + 40/20 = 3$. (2) It expects $\Phi(\sqrt{3}/2) = \Phi(0.87) = 81$ %. With the formula from Section 8.1, it reaches $\Phi(1/(2\sqrt{3})) = 61$ %. (3) The logarithm of the ratio of the two curves is $\frac{(z + M/2)^2 - (z - M/2)^2}{2V}$. The squares cancel, and $\frac{2zM}{2V} = zM/V$ remains. (4) It would be honest for $M = V$. The decoder believes that both are $\lvert w \rvert^2$. In new trials, the variance really is $\lvert w \rvert^2 = 3$. But the means are only $w^\top \delta = d^2 = 1$ apart, because the errors in $w$ separate nothing. So $M/V = 1/3$, and it exaggerates by the factor 3. (5) "90 %" means log-odds of 2.2. A third of it is 0.73, and that's 67 %. In my simulation, 68 % of the trials with "88 to 92 %" were right. (6) The share $d^2/(d^2 + 2p/n)$. With many features and few trials it's small, and with many trials it goes to 1. Platt scaling finds it: a logistic regression with the score as its only column has the slope $M/V$. In my simulation, the slope was 0.33. By the way, neither the ranking nor the accuracy changes by that. The decoder doesn't get better, it only gets honest.

**10.2** (1) D is fine. It names the size of the difference, how many people agree, and a test that counts people. The others:

- *A:* The limit for 120 trials is 70 right answers. A coin reaches 68 or more in 8.5 % of the cases.
- *B:* With shuffled answers, there's nothing to find. So a mean of 56 % shows that the program has a leak. Find it first. Until then, the 64 % mean nothing, and you can't simply subtract the 6 points.
- *C:* The 240 trials of one person share this person's preferences. "People in general" needs people as the unit, so $n = 12$.
- *E:* That's the best of 20, chosen with the same trials that judge it. The choice belongs into an inner loop.
- *F:* "Within one day" says nothing about the next day, and healthy people in a lab say little about patients at home.
- *G:* The decoder simply says "right" too often, so the border is in the wrong place. See (3).
- *H:* A large weight means "useful in the mixture". The electrode may only help to subtract common noise.
- *I:* A decoder that says 1 % or 99 % at random also has a mean of 50 %. You have to check the honesty group by group.

(2) There are $2^{12} = 4096$ patterns of plus and minus. Only one has no minus at all, and for both directions that's $2/4096 = 0.0005$. With one minus at the smallest difference, it would be $4/4096 = 0.001$. (3) The left cloud lies 0.13 spreads on the *wrong* side of the border, and the right one 1.48 spreads on the right side. So they're $1.48 - 0.13 = 1.35$ spreads apart. With the border in the middle, both would be 0.68 spreads away from it: 75 % for each class. That's the value from F. Nothing has disappeared overnight. The clouds have only moved, by 0.8 spreads.
