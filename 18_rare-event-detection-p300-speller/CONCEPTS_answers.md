# 18 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 500 of 600, so 83.3 %.
2. By a factor of 3, the square root of 9.
3. 12 : 1, if the two hints are independent. The odds are multiplied.

## 1. The trap

**1.1** (a) 40 right alarms, 40 false alarms, 60 missed twitches, 460 right "no". (b) Accuracy $500/600 = 83.3$ %, recall 40 %, precision 50 %. (c) It's exactly the same as for the lazy program! One of them finds 40 twitches, the other one none, and the accuracy doesn't notice any difference. (d) The recall rises, the precision usually falls. (e) 90 %. The rarer the event, the better the lazy program looks.

## 2. The metrics

**2.1** (a) The 5 beats all five others, and the 2 beats three of them (1, 0 and −1). So $8/10 = 0.8$. (b) The order is **5**, 4, 3, **2**, 1, 0, −1. At the first twitch, the precision is $1/1$, and at the second one $2/4$. The mean is 0.75. (c) The ROC-AUC is still 0.8, because the share of won pairs stays the same. For the average precision: the 5 is still first, and the 2 is now in place 22, with the precision $2/22 = 0.09$. The mean is 0.55. (d) The average precision. With ten times as many rivals, there are ten times as many false alarms in front of the second twitch. (e) The share of the twitches: $2/7 = 0.29$ and $2/52 = 0.04$.

**2.2** (a) Of 360 calls, 60 have a twitch: 42 are found, and there are 30 false alarms. The precision is $42/72 = 58$ %. (b) 10 twitches, 7 of them found, and 35 false alarms: $7/42 = 17$ %.

## 3. Twins

**3.1** (a) 2,880 calls with 480 twitches. (b) 4 cards, 480 calls, 80 twitches. (c) With three: after 0.2, 0.4 and 0.6 s. The fourth one begins exactly when the piece ends. (d) The overlap is mostly solved, because only the calls at the edges of a round still have a neighbour in the other part. The mood isn't solved: other rounds of the same card are in the training data. (e) "It has seen the labels of the test calls. It chose the direction in which *these* twitches are largest. So the test is easier than reality." Learning isn't the same as deciding, but both can leak.

## 4. Balance

**4.1** (a) By 5. The odds are $0.3/0.7 = 0.43$, and with weights 2.14. That's a probability of 68 %. (b) Again the first one: 68 % against 56 %. The order stays. (c) 400. (d) Anywhere on the line between them, for example (4, 7) in the middle or (3, 8.5). Never beside the line. (e) The precision depends on the ratio of the classes. In reality, five of six calls are without a twitch, and there, it's 0.35 again. The test fold must stay as reality is.

## 5. The face

**5.1** (a) 20 means for 8 channels: 160 numbers. After xDAWN: $3 \cdot 20 = 60$. (b) Mouth with +1 and cheek with −2. (c) $a = 3$, $b = 2$, and it fits to the middle: $2 + 3 = 5$. (d) The pieces are (3, 5) and (5, 2), so the mean is (4, 3.5). The true twitch is (3, 2). (e) The filter needs to know when your card was called, so it learns from the labels. With few trials and many channels, it finds a direction in which the accidents of the test data also look like a twitch. "A little" isn't a size that one can check. So it goes inside the fold.

## 6. To the card

**6.1** (a) After one round, row 2. After three rounds, row 3, with a sum of 2.2. (b) Row 5 has 1.5, so the lead is 0.7. (c) No. 2 : 1 isn't certain at all, and there are four more rows. (d) It's a coin toss with a slight advantage: in the simulation, the right row was ahead in only 45 % of the cases after one round. (e) *How clearly* a row was ahead. A win by 0.1 counts as much as one by 3. And a row that's always second is forgotten, although it has collected a lot.

**6.2** (a) $0.9 \cdot 0.95 = 85.5$ %. (b) $\sqrt{0.95} = 97.5$ % each. (c) Twice the distance needs four times as many rounds: 16.

## 7. Enough

**7.1** (a) $(24 + 0.2 \cdot 20)/0.8 = 35.0$ s and $(32 + 0.05 \cdot 20)/0.95 = 34.7$ s. (b) $(24 + 12)/0.8 = 45$ s and $(32 + 3)/0.95 = 36.8$ s. With cheap errors, both are equally good. With expensive ones, take the slow and careful one. (c) Nora needs five attempts on average, and she apologizes four times: $(8 + 0.8 \cdot 20)/0.2 = 120$ s. (d) $e^3 = 20$ times. (e) Sometimes, the lead never becomes large, for example because you aren't paying attention. Without a maximum, Nora would be standing there tomorrow.

## 8. Speed

**8.1** (a) $4.2 \cdot 60/30 = 8.4$ with the pause, and $4.2 \cdot 60/25 = 10.1$ without it. (b) Both have 2.4. (c) A: $(15 + 0.4 \cdot 20)/0.6 = 38$ s. B: $(24 + 0.04 \cdot 20)/0.96 = 26$ s. So B is clearly better, although the number of right cards per minute is the same. Errors cost time, and they annoy people. (d) For example: "8 bits per minute on average (range 0.5 to 14). For two of ten people, the system doesn't work." (e) 15 rounds is a bad opponent that nobody would choose. Compare with the *best* fixed number, chosen on the same training data.

## 9. The recommendation

**9.1** (a) $6/0.6^2 \approx 17$ rounds. (b) For example: "A person who can write with this system needs about 30 seconds per correct letter. For two of our ten test persons, it was more than a minute." (c) A. B saves 2 seconds per letter, so one minute per day, but it costs 15 minutes more preparation. (d) "We haven't tested the system with patients. Their responses can be weaker and later, so the first session should measure how many repetitions they need." (e) For example: the person gets tired, and the twitch becomes weaker, so more rounds are needed. The gel dries, and the noise grows, with the same effect. Both lower the speed or the accuracy, and the numbers from the first ten minutes are too optimistic.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) A: 83.3 %, 0 %, not defined (no alarm). B: 16.7 %, 100 %, 16.7 %. C: says "yes" in one of six cases, so accuracy $5/6 \cdot 5/6 + 1/6 \cdot 1/6 = 72$ %, recall 16.7 %, precision 16.7 %. (2) A: $(0 + 100)/2 = 50$ %. B: $(100 + 0)/2 = 50$ %. C: $(16.7 + 83.3)/2 = 50$ %. (3) The balanced accuracy: all three are at 50 %, so exactly at the level of a coin. (4) A program that raises only one alarm in 600 calls, for the clearest twitch of all.

**2.3** (1) The two ROC curves lie on top of each other. The PR curves are completely different. (2) 0.76 for both, and 0.41 against 0.04. (3) With 20 twitches at 1 in 6, the ROC-AUC scatters by 0.06, and the PR-AUC by 0.10. (4) With few targets, a difference of 0.05 in the PR-AUC says nothing at all. So compare the same people with the same folds, and test across people.

**3.2** (1) The last three pieces of the training part reach into the test part. (2) Four calls, so a full second. (3) A zero-phase filter looks into the future. So every value also contains a bit of what comes later. The border is now as wide as the piece plus the length of the filter's memory. With a high-pass of 0.1 Hz, that can be ten seconds. (4) A few calls are enough if only the overlap is the problem. You need whole blocks if something lasts longer, such as the mood, the posture or the contact of the electrodes.

**4.2** (2) About 0.80. (3) About 0.50. (4) Slightly larger (0.82 in my simulation), because a copy in the test has a perfect twin in the training data, at distance zero. An invented point only has relatives. But both are far too much for pure noise.

**5.2** (1) Moment 1: $a = 4$. Moment 2: $b + a = 10$. Moment 3: $c + b = 8$. Moment 4: $c = 2$. Moments 5 to 7: $a = 4$, $b = 6$, $c = 2$. (2) $a = 4$, $b = 6$, $c = 2$. (3) The pieces are (4, 10, 8), (10, 8, 2) and (4, 6, 2), so the mean is (6, 8, 4). Every value is too large by 2. (4) Then each moment contains $a + b + c$ (except at the edges), so always the same number. From one equation, you can't get three unknowns. So the order of the flashes must be random, and the distances between the flashes of the target have to vary.

**6.3** (2) Draw the curves for $d = 0.5$, 1 and 2 against $d \sqrt{k}$. They lie on top of each other. (3) It becomes much flatter: after 5 rounds 38 % instead of 66 %, and after 15 rounds 70 % instead of 97 %. (4) If the noise is slow, for example with drifts of the electrodes, or if the person isn't paying attention for a whole minute. Then repetitions that follow each other closely don't bring independent hints.

**7.2** (1) At a lead of about 2, with 31 seconds. At 1, it's 38 seconds, and at 4, it's 36. (2) About 7 of 38 seconds, so 18 %. (3) The limit scatters between 1.5 and 3, but it only costs about one second on average, because the valley is flat. What's really wrong is the promise: on the 30 cards, the time looked about three seconds better than it was. (4) In my simulation, it became smaller, from 18 % to 12 %. That's surprising at first. But the very difficult cards run until the maximum and are often still wrong then. With such cards, an earlier "I give up" is part of a good rule.

**8.2** (1) 12, 13, 20 and 36. (2) With $m$ rows and $n$ columns, $m \cdot n$ is fixed. We have $(m + n)^2 = (m - n)^2 + 4 m n$, so the sum is smallest if $m = n$. (3) In the same time, each card gets only 4 calls instead of 12 for each row and 12 for each column. Besides, it has 35 rivals instead of 5. (4) For calling single cards (1 of 36 instead of 1 of 6). There, each answer is stronger, but it comes less often. So there's an optimum somewhere between, and one has to measure where it is.

## Extra hard

**2.4** (1) Of all calls, the share $\pi r$ are right alarms, and $(1 - \pi) f$ are false ones. Precision is right alarms divided by all alarms. (2) The ROC curve consists of the pairs $(f, r)$. Both are calculated within one class, so $\pi$ doesn't appear. The precision contains $\pi$. (3) The precision is 50 % if $\pi r = (1 - \pi) f$, so $f = 0.5 \pi/(1 - \pi)$. For $1/6$: $f = 0.10$, and the border has to be 1.28 scatters above zero. Since a recall of 50 % means that the border is at $d$, we need $d = 1.28$. For $1/100$: $f = 0.005$ and $d = 2.57$. So twice the distance. (4) Move the border from top to bottom. Each time it passes a non-target, the curve moves to the right by one step, and the height at that point is the share of targets above this non-target. So the area is the mean, over all non-targets, of the share of targets that lie above it. That's exactly the probability of a won pair. (5) B recognizes 30 % of the targets with absolute certainty and knows nothing about the others. Its PR curve begins with a long piece at 100 % precision. In numbers, with $\pi = 1/6$: ROC-AUC 0.65, PR-AUC 0.48. A has two bell curves with the distance 0.7: ROC-AUC 0.69, PR-AUC 0.31. (6) Probably B. If you add up honest log-odds, a single certain recognition decides everything, and after 10 rounds, it has happened with a probability of $1 - 0.7^{10} = 97$ %. With A, the right row is ahead in only 81 % of the cases. So neither of the two areas is the right measure here. What counts is the *evidence per call*.

**5.3** (1) The twitch and the noise are independent, so their covariances add up. The one of $a \cdot s(t)$ is $a a^T$, since $s$ has the power 1. (2) With $v = C^{1/2} w$, the ratio is $(v^T C^{-1/2} a)^2/(v^T v)$. That's the squared length of $C^{-1/2} a$ times the squared cosine of the angle between the two vectors. It's largest if $v$ points in the direction of $C^{-1/2} a$, so $w = C^{-1} a$. (3) $C N^{-1} a = a (a^T N^{-1} a) + a = a (1 + a^T N^{-1} a)$. So $C^{-1} a$ is $N^{-1} a$ divided by a number. (4) $w = (0.585, -0.526)$, so in the direction of $(1, -0.9)$. The ratio is $0.585$, and with the first channel alone, it's $1/9 = 0.111$. That's more than five times as much. The second channel doesn't know the twitch, but it knows the *noise* of the first one. So it gets a negative weight and subtracts it. (5) An LDA finds $N^{-1}$ times the difference of the means, so the same direction. (6) With exactly known covariances, the same filter again! The power with a twitch is $C$, without it $N$, and the largest ratio of the two also lies at $N^{-1} a$. But then, CSP only uses the power of the filtered signal. It forgets the sign, the shape and the moment of the twitch. That's the information that makes a single weak twitch recognizable at all.

**7.3** (1) Mean: $d (d - 0) = d^2$. Variance: $d^2 (1 + 1) = 2 d^2$. (2) After $k$ rounds, the sum has the mean $k$ and the spread $\sqrt{2 k}$. For 95 %, the mean must be 1.645 spreads above zero: $\sqrt{k/2} = 1.645$, so $k = 5.4$, in practice 6. (3) The sum is the log-odds. If you stop at $\ln 19$, the odds are 19 : 1, so 95 %. (4) $0.95 A - 0.05 A = 0.9 \cdot 2.94 = 2.65$. Divided by the mean of 1 per round: about 2.65 rounds. So only half of the fixed number. (5) The sum jumps in large steps. At the stop, it isn't exactly at $A$, but usually well above it. So there's more evidence than demanded, more rounds and fewer errors. With a weaker twitch, the steps are smaller, and the estimate fits better. (6) The system is faster on average, but its rhythm is irregular. Some letters take a long time, and the person doesn't know why. So it should show how far it is.

**8.3** (1) Wrong letters in the same row or column: $2 r (1 - r)$. All wrong letters: $1 - r^2 = (1 - r)(1 + r)$. The ratio is $2 r/(1 + r)$, and for $r = 0.9$, it's 95 %. (2) Larger. If you know that an error almost always lies in the same row or column, even a wrong letter tells you a lot. Exactly: two channels with 6 options and 90 % each, so $2 \cdot 1.88 = 3.77$ bits. The formula for 36 options with 81 % gives 3.49. (3) For example: letters in the same row or column should be such that a mistake is noticed at once. So vowels shouldn't stand in a row with other vowels, and "delete" shouldn't be a neighbour of anything important. (4) Add $\ln 10 = 2.3$ to the sum of the E. That's worth about two rounds. (5) If the person really wants the "O", it has to make up for this disadvantage, and that needs about two more rounds. For rare names and foreign words, the system becomes slower or wrong. So the language model should never be so sure that the brain can't overrule it.

**9.2** (1) F. The limit comes from other people, there's a fair opponent, the pause is included, and it says for how many people it's true. (2)
- *A:* 84.5 % for single flashes is hardly more than "always no" (83.3 %). It says nothing about letters.
- *B:* First invented, then split. The test contains relatives of the training data.
- *C:* The ROC-AUC doesn't notice how many rivals there are. With 100 letters, the PR-AUC and the letter accuracy are lower.
- *D:* 0.001 is chance. Weights hardly change the order anyway.
- *E:* The limit was chosen on the test data, so the ITR is too optimistic.
- *G:* Nobody can write without the pause. And without it, the decision about the best number of rounds is also different.
- *H:* Nothing was tested with patients. Their responses may be weaker, later, or different.

(3) Shuffle the labels at the very beginning and run everything again. If the result is far above 0.5, there's a leak. (4) About 20 %. In our simulation, a camera with 84 % found the card in one of five cases after one round.
