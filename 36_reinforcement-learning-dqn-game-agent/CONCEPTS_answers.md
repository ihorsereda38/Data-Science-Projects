# 36 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 1/(1 − 0.9) = 10.
2. First 7, then 8.5. The estimate gets closer and closer to 10.
3. The slope is −2 · (3 − 2) = −2. So the loss falls if q becomes larger: q should move up, towards 3.

## 1. The loop

**1.1** (a) 4/6 = 67 %. (b) 12 of 50 is 24 %. With 50 trips, the fluctuation is $\sqrt{0.17 \cdot 0.83 / 50}$, so about 5 percentage points. 24 is only 7 points away from 17, so yes, it fits. But it also shows that 50 trips are too few for a precise number. (c) (field 5, right, 1, end). (d) Truncated. Pepper hasn't reached anything. You stopped it. (e) The scale goes from 17 % (chance) to 89 % (perfect on wet ground). So Pepper has covered (60 − 17)/(89 − 17) = 60 % of the possible distance. Good, but not yet finished.

## 2. Values

**2.1** (a) The target is 0 + 0.9 · 0.8 = 0.72. New: 0.4 + 0.5 · 0.32 = 0.56. (b) The target is 1, because after that, it's over. New: 0.8 + 0.5 · 0.2 = 0.9. (c) Then the target for field 4 would be 0.9 · 0.9 = 0.81, and the new value 0.605, so larger than 0.56. If you go through a trip *backwards*, the news spreads more quickly. (d) 0.9² = 0.81 and 0.5² = 0.25. (e) The target is then 1 + 0.9 · 1 = 1.9. So the value ends up at 1.9 instead of 1, and all the fields before it become too large as well.

## 3. Exploring

**3.1** (a) 0.1, 0.15, 0.175. It gets closer and closer to 0.2. (b) In 10 % of the steps: it does something random in 20 %, and half of that is the better action. (c) On field 1, it goes right with a chance of 5 %. Then it reaches the station with a chance of 1/5. Together 1 %. (With the further attempts after coming back, it's still 1 %.) So it finds the station about once in 100 trips. (d) A random trip finds the station with a chance of 1/10, and the news has to creep over nine fields: at least 9 · 10 = 90 trips, in practice several times as many. (e) Because then it never uses what it has learned. And in large environments, chance hardly ever gets to the interesting places at all. To see them, you already have to be able to do something.

## 4. The network

**4.1** (a) 0.1 + 0.98 · 3.4 = 3.43. (b) Left: 3.43 − 2.9 = 0.53. Right gets no error at all, because Pepper didn't try it. (c) 0.1. After that, it's over. (d) 0.1 + 0.98 · 4.8 = 4.80. The time is up, but it isn't a real end. (e) 192 + 4,160 + 130 = 4,482, and the table has 20,000 numbers. More important is that the network transfers what it has learned to similar states. The table would have to visit every single field.

## 5. Stabilizing

**5.1** (a) Label 1.8, so w = 1 + 0.1 · 0.8 = 1.08. Then the label is 1.944, and w = 1.166. (b) The label stays at 1.8, so w ends up at 1.8. After one renewal, the label is 3.24, and w goes there. (c) The label for B is 0. B's value is 2w, so the error is twice as large as w itself, and it pulls w down. And B depends on w twice as strongly, so the correction has double the effect. (d) In 10,000 steps, 640,000 experiences are drawn. That's 64 for each one. (e) The label says about 0.9 · 1.5 = 1.35 instead of 0 (with γ = 0.9). It's then used for the next label, so the mistake is passed on from state to state.

## 6. The ablation

**6.1** (a) 24, 24, 18, 8. (b) A seems superfluous, and B important. (c) Without both, it's only 8. But A alone (that's "without B") reaches 18 on average. So A isn't useless. It can often stand in for B. (d) There's no run with about 18: three work very well, and two not at all. Show all five dots. The honest sentence is: "Without B, only 3 of 5 runs succeed." (e) The variants don't get the same number of steps. Then you're comparing computing speed and learning at the same time. Give them the same number of steps, and report the time separately.

## 7. The curve

**7.1** (a) Mean 20.5, median 30. The last trip doesn't say anything by itself, because there were two similar ones among the nine before it. (b) After 26 trips, so after about half the window. (c) Mean 19.5, median 24.5. Report all four: "Three of four runs reach about 25 seconds, and one fails." (d) Probably Y: its trips take 167 steps on average, so about 17 seconds. X only manages 33 steps, so 3 seconds. (e) Probably not. If the trips get longer, the values grow, and with them the errors. Look at the largest Q-value: as long as it stays below 5, everything's fine.

## 8. The exam

**8.1** (a) To ±1 second (8/√64). (b) You can't tell. The difference is 1.5, and its own uncertainty is $\sqrt{1 + 1} = 1.4$. (c) During the training, 5 % of the actions are random, and on a ridge, this leads to falls. (d) For example: throw the leaves back out, and collect them again.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) The mean of (k − 1)/6 and (k + 1)/6 is k/6, and at the ends, it's 0 and 1. (2) One step is always taken, and then Pepper is on the left or on the right neighbor, each with a chance of one half. From there, it takes E(k − 1) or E(k + 1) more steps on average. (3) The mean of (k − 1)(7 − k) and (k + 1)(5 − k) is k(6 − k) − 1. Plus 1, it fits. (4) 5 steps and 9 steps. (5) In a row, there are only two directions, and one of them is right. In a garden with ponds, there are many wrong ways, and almost every one of them ends the trip before the station. So the chance falls with every step.

**2.2** (1) $\gamma^4 = 0.2$, so below γ = 0.67. (2) $\gamma^4 = 0.5$, so below 0.84. (3) The station: 0.656 − 0.05 · (1 + 0.9 + 0.81 + 0.729 + 0.656) = 0.45. The old plug: 0.2 − 0.05 = 0.15. (4) 0.656 − 4.095 c = 0.2 − c gives c = 0.147. (5) With γ, both questions are the same one: is 10 more than 11 · γ? Thirty more days multiply both sides by the same number. So somebody like this values "today" in a special way. In psychology, this is called *hyperbolic discounting*.

**3.2** (2) Share of the runs that go right:

| Free fields | D = 50 | 100 | 200 | 400 |
|---|---|---|---|---|
| 3 | 94 % | 100 % | 100 % | 100 % |
| 5 | 43 % | 80 % | 97 % | 100 % |
| 7 | 6 % | 25 % | 73 % | 97 % |
| 9 | 0 % | 5 % | 30 % | 76 % |

(3) About 35, 100, 200 and 400. So two more fields need about twice as many trips. (4) The estimate gives 12, 30, 56 and 90. What's really needed is 3 to 4 times as much. So it's a lower limit, as it says in the text. (5) Pure chance never gets there. You need smaller rewards along the way, examples from a person, or a smarter kind of curiosity.

**4.2** (1) 0.1. Right would be 0.1 + 0.98 · 5 = 5.0. (2) For the same state, sometimes 5.0 and sometimes 0.1. It learns the mean. (3) V = 0.1/(1 − 0.98 · 299/300) = 4.30. Only one label in 300 is wrong, and nevertheless, the value is 14 % too low, because the mistake is passed on through all the labels. (4) 1.9 instead of 5. So the value is completely wrong. (5) If the time is part of the task, as in a game with two halves. But then the remaining time has to be part of the state.

**5.2** (1) Fewer than two. Then the diary only contains one or two situations, and it's as if you learned directly again. (2) 64 times in both cases. The larger diary doesn't change the *number*, but the *mixture*: the experiences are from more trips, and some of them are older. (3) 6,000 of 30,000, so 20 %. (4) Good: they also show bad states that Pepper hardly ever gets into any more. If it forgets them, it falls again. Bad: they take up space, and describe the behavior of a beginner. (5) 0.3 per batch. You could draw them more often, for example according to the size of the error (*prioritized replay*).

**6.2** (1) The camera 1 minute, and the bumper 2. So both seem superfluous. (2) The camera 19, and the bumper 20. (3) One of them is enough, for example the cheaper one. But you do need one. (4) Taking away: each seems to be worth 20. Adding: each seems to be worth 1. Together they bring 21, so neither 40 nor 2. They only work *together*, and then you can't divide the merit between them. (5) 2⁵ = 32. Then test the full version, every version without one part, the version without all of them, and those pairs that you suspect could stand in for each other.

**7.2** (1) After 6, 26 and 50 trips. (2) After half the window, rounded up a little. (3) Already *before* the collapse, half a window earlier. That's strange, because the curve then knows the future. For a report afterwards, that's fine, but not for an alarm during the training. (4) With 10 trips, there's a visible dent of almost 3 seconds. With 50, it's about 0.5, and with 100, 0.3. (5) Dots in a light color, over them an average of 20 to 50 trips, and the width of the window in the caption.

**8.2** (1) It mows the same small square again and again. (2) It drives around a little, goes back to the plug, drives around a little… (3) It points the camera at the sky, or stands on the terrace. (4) It works at night when nobody's looking, or doesn't mow at all, because nobody complains about a quiet robot. (5) There's no perfect one. A good answer names the loophole and a check for it, for example: "1 point for each square meter that had tall grass before and has short grass now."

## Extra hard

**2.3** (1) Let a₁ be the larger of the a, and max(a) ≥ max(b). Then max(a) − max(b) ≤ a₁ − b₁, because max(b) is at least b₁. So the difference is at most |a₁ − b₁|. The other case works in the same way. (2) In both calculations, r is the same. Only the max over the next field differs, by at most e according to (1). Then it's multiplied by γ. (3) $0.9^n = 0.01$ gives 44 rounds, and with 0.99, it's 459. (4) With a table, you can correct each number on its own. With a network, one correction moves other values as well, and they can become worse. So "the largest error shrinks" is no longer guaranteed. (5) With γ = 1, the error doesn't shrink. And without an end, the sums can become infinite.

**3.3** (1) Left: 1 + 0.5 · (0.2 − 1) = 0.6. Right: 1 + 0.5 · (0.9 − 1) = 0.95. So it goes right from now on. (2) Everything that it hasn't tried yet has the value 1, and so it looks better than everything it has tried. Every try is a disappointment. So it goes on to the next unknown thing, until it knows everything. (3) It doesn't toss coins. It goes *purposefully* to where it hasn't been yet. The curious one often wanders back and forth over fields that it already knows. (4) No. "Left" has 0.6 in its table, and "right" about 0.66. So it never looks there again. Its curiosity is used up. The Pepper with ε = 0.05 goes left by mistake in every fortieth trip or so, and finds out. (5) A network transfers. If it's corrected downwards in a few places, it also lowers the values in places that Pepper has never seen. Then the unknown doesn't look attractive any more.

**5.3** (1) The label is 2γw, and the error is 2γw − w. So w becomes $w + \alpha (2 \gamma - 1) w$. It grows for γ > ½. (2) With the share 1 − p, the change is $\alpha (2 \gamma - 1) w$. With the share p, the error is 0 − 2w, and it's multiplied by the slope 2, so the change is $-4 \alpha w$. Together: $\alpha w \left( (1 - p)(2 \gamma - 1) - 4 p \right)$. (3) $p \gt \frac{2 \gamma - 1}{2 \gamma + 3}$, so with γ = 0.9 from 1/6 on. A few honest experiences from B are enough to heal everything. (4) By 2γ = 1.8 each time. So it still explodes, only more slowly. (5) In a table, B has a number of its own. It doesn't change if you correct A. So the ingredients are: labels from your own guesses, values that depend on shared weights, and a mixture of experiences that doesn't fit. In books, this is called the *deadly triad*.

**7.3** (1) 65 %, 24 % and 12 %. So in more than a third of such papers, the better method doesn't win. (2) 88 %, 7 % and 5 %. (3) Nobody. With three runs, this happens by chance. The mistake is the certainty with which both of them write about it. (4) At least 3 of 10: 83 %. So with this trick, even the bad method almost always looks perfect. (5) For example: "Number of runs fixed beforehand, at least ten. All of them are shown."

**8.3** (1) D. Several runs with median and range, a comparison with the old schedule, an exam without exploration, on new hours. (2)
- *A:* Nobody knows what chance achieves. Perhaps it's 1 %, and then 12 % is already a success.
- *B:* The loss isn't a grade. What counts is the waiting time in the exam.
- *C:* After 20 episodes, it knew *a* good solution, and now it'll never find a better one.
- *E:* That isn't optimism but an explosion.
- *F:* A window of 500 episodes is so wide that it can hide setbacks. It can't prove that there aren't any.
- *G:* The best of ten runs shows how lucky you can be.
- *H:* The reward has been taken literally: no cars, no punishment.

(3) From 1/(1 − 0.99) = 100 on. (4) For example the waiting time of all the cars that *want* to cross, including those that turn around, and a maximum for the red phase. A loophole: if cars are only counted from a certain point on, a traffic jam behind it becomes invisible.
