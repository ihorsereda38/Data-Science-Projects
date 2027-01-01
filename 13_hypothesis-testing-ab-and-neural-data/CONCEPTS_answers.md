# 13 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The world in which nothing is there. That's why it can't tell you how probable this world is.
2. $\sqrt{0.2 \cdot 0.8 / 400} = 0.02$, so 2 points.
3. $20/\sqrt{100} = 2$ µV.

## 1. Planning

**1.1** (a) $7.85 \cdot (0.09 + 0.1131)/0.03^2 = 1771$ per page. (b) 6,690. Half the difference costs nearly four times as many visitors. (c) $2 \cdot 1771 / 200 = 18$ days. (d) 800 visitors per page. Solve for the difference: $\sqrt{7.85 \cdot 0.203 / 800} = 0.045$. So a rise of about 4.5 points, from 10 % to 14.5 %. That's almost half more, and hardly any page achieves it. (e) $(1.96 + 1.28)^2 = 10.5$ instead of 7.85, so by a factor of 1.34.

**1.2** All of them belong in the plan except (e), and even that one is better decided before: "from 2 points on, it's worth it". (d) is the one that's forgotten most often. If you decide about robots and staff after looking, you can push the result in both directions.

## 2. The test

**2.1** (a) The common share is $210/1200 = 0.175$. The standard error is $\sqrt{0.175 \cdot 0.825 \cdot 2/600} = 0.0219$, and $z = 0.05/0.0219 = 2.28$. (b) Yes, because 2.28 is larger than 1.96. Chi-squared is $2.28^2 = 5.2$. (c) $5.0 \pm 4.3$, so from 0.7 to 9.3 points. (d) For example: "On the new page, 20 instead of 15 of 100 visitors bought something. The true advantage is probably between 1 and 9 of 100."

**2.2** (a) W and X, because their intervals don't contain zero. (b) W: introduce it. X: real, but far too small, so don't. Z: even in the best case, it isn't worth it, so don't. (c) Y says: "We don't know anything yet. It could be a disaster or a triumph." Z says: "We know quite exactly that there's almost nothing." Only Y is a reason for more data.

## 3. Looking every day

**3.1** (a) The two looks share the first half of the data, so they often give the same alarm twice. It would be 5 % if the second look brought nothing new, and 9.75 % if the looks had nothing in common. (b) No. Nothing happens below 0.05, but everybody between 0.05 and 0.10 gets a second chance. So it must be larger than 5 %. (c) Continue until the second look. 0.04 is larger than 0.029. That's the price for being allowed to look. (d) "How was the number of people determined, and how often did you look?" The strange numbers 31, 47 and 52 look like "until it worked".

## 4. Many tests

**4.1** (a) Without a correction: the first six. Bonferroni with 0.005: the first two. (b) The limits are 0.005, 0.010, 0.015, 0.020, 0.025 and 0.030. The fifth one (0.021) is below its limit, and the sixth one (0.032) isn't. The later ones aren't either. So five discoveries. (c) On average, at most 5 % of them, so 0.25. Probably none, perhaps one. (d) With only seven tests, all limits rise, and 0.032 is now below $6/7 \cdot 0.05 = 0.043$. But the three tests were done. Whoever leaves them out because of their result hides how often the dice were rolled.

**4.2** (a) FWER. Every single wrong "yes" or "no" has consequences. (b) FDR. A few wrong candidates are no problem, because they're checked later. (c) FWER, because there's only one finding, and it must be right.

## 5. Waves per person

**5.1** (a) The baseline of the rare ones is 1, so 0, 0, 1, 5, 4, 2. The baseline of the frequent ones is −1, so 0, 0, 2, 1, 0, 0. The difference is 0, 0, −1, 4, 4, 2. (b) $10/3 = 3.3$ µV. (c) $18/\sqrt{36} = 3$ and $18/\sqrt{324} = 1$. Together $\sqrt{9 + 1} = 3.2$ µV. (d) $\sqrt{9 + 9} = 4.2$ µV. Throwing data away only does harm here. (e) Not from a single time point: 4 µV with a noise of 3.2 isn't much. The mean over the window is more reliable, because it averages over several points. But they're similar to each other, so you can't simply count them. And one person is one person.

## 6. The unit

**6.1** (a) The mean is 2.5. The deviations are −0.5, 1, −1.5, 1.5 and −0.5. Their squares add up to 6, so $s = \sqrt{6/4} = 1.22$. $t = 2.5/(1.22/\sqrt5) = 4.6$ and $d = 2.5/1.22 = 2.0$. (b) $2.5 \pm 2.78 \cdot 0.55$, so from 1.0 to 4.0 µV. (c) $t = 2.04 \cdot \sqrt{20} = 9.1$. The same effect, but much more certain. (d) $\sqrt{1 + 100/25} = 2.2$, then $\sqrt{1 + 1} = 1.4$, then $\sqrt{1 + 0.25} = 1.1$ µV. With 2,000 tones, it would be 1.02. So these hours are wasted. It would be better to invite more people.

**6.2** (a) 400, because the sentence is about this one brain. (b) 12. (c) 1 per type of cap! Twenty people show that *this* cap B is better than *this* cap A. Maybe this cap A was simply an old one. (d) 54.

## 7. Flipping signs

**7.1** (a) 11.5. The largest possible sum is 14.5, with everything positive. (b) By $2 v$. From 14.5 to 11.5, there's room for 3, so the negative values may add up to 1.5 at most. The possible sets: none, {0.5}, {1}, {0.5 and 1}, {1.5}. So five. (c) $5/128 = 3.9$ % for one direction and $10/128 = 7.8$ % for both. (d) $2/2^N$: 1.6 %, 3.1 % and 6.3 %. With five people, this test can never become significant at 5 %, no matter how large the effect is.

## 8. All points at once

**8.1** (a) The first cluster: Fz 250 (2.4), Cz 250 (2.5), Cz 300 (2.9), Pz 300 (3.3), Pz 350 (3.8) and Pz 400 (2.6), with a mass of 17.5. The second one: Fz 450 alone, with a mass of 2.3. (b) $12/1000 = 0.012$ and $641/1000 = 0.64$. (c) Only 2.9, 3.3 and 3.8 remain. So the cluster has a mass of 10, and it begins at 300 instead of 250 ms. The small one is gone. (d) Then neighbouring points no longer belong together, and the accidental blobs fall into tiny pieces. The real cluster looks gigantic next to them, and $p$ becomes much too small.

**8.2** (a) $0.05 \cdot 8000 = 400$. (b) $0.05/8000 = 0.000006$. (c) 400 would be normal, and because of the blobs, 500 isn't unusual either. Without a correction, this map shows nothing.

## 9. Limits

**9.1** (a) Circular: the electrode was chosen because of the difference that's then tested. (b) Not circular. (c) Not circular, but only half of the people are left for the test. (d) The $p$ is fine, the $d$ is circular: the cluster is exactly the place where the effect looked largest, chance included. (e) Circular. The test trials have helped to choose the features. That's the leak from [project 07, Section 7](../07_feature-engineering-loan-approval/CONCEPTS.md).

## 10. Power

**10.1** (a) $\sqrt{9 + 324/9} = 6.7$, then $\sqrt{9 + 9} = 4.2$, then $\sqrt{9 + 1} = 3.2$ µV. (b) $d = 0.45$, 0.71 and 0.95. People: $7.85/0.2 + 2 = 41$, then 18, then 11. (Exactly: 42, 18 and 11.) (c) With endlessly many trials, $d = 1$, so $7.85 + 2 = 10$. (d) 648 against 3,564 trials. Both have the same power. So it depends on what's more expensive: inviting a person and putting on the cap, or the time in front of the screen. And on whether people can still concentrate after 324 rare events.

## 11. The text

**11.1** For example: (1) the epochs are the unit and not the 14 people, (2) "proved", (3) "recognises" is an interpretation, (4) no size, no direction, no interval, (5) "p < .05" instead of the exact value, (6) the start of an effect can't be read from such a test, (7) "no effect" instead of "not significant", (8) the window was chosen from the same data, (9) nobody knows at which electrode the test was done, and whether anybody was excluded.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) With $n$ visitors in total, 50/50 gives $4/n$, and 10/90 gives $10/n + 1.11/n = 11.1/n$. (2) 2.8 times as many. (3) The old page then has 9,900 visitors. $1/1100 + 1/9900 = 0.00101$ instead of $2/1100 = 0.00182$. So the test is better, because nobody was taken away. The small group sets the limit, but a larger second group never harms. (4) If the new page could do damage, or if there are far more visitors than needed anyway.

**2.3** (1) Observed: $a$, $n - a$, $b$, $n - b$. Expected: with $p = (a+b)/(2n)$, in both groups $np$ buyers and $n(1-p)$ others. (2) $a - np = (a - b)/2$, and in the other fields it's the same with plus or minus. So always half the difference. (3) Each field gives $(b-a)^2/4$ divided by its expected number. Two fields have $np$, and two have $n(1-p)$. The sum is $\frac{(b-a)^2}{2} \cdot \frac{1}{n p (1-p)}$. And $z^2 = \frac{(b-a)^2/n^2}{2 p (1-p)/n}$ is the same. (4) When squaring. +40 and −40 look the same afterwards.

**2.4** (1) It's flat: each value between 0 and 1 is equally frequent. That must be so, because "below 0.05" has to happen in 5 % of the cases, "below 0.2" in 20 %, and so on. (2) 80 %, that's what the plan was for. (3) Without an effect in 1.0 % of the experiments, with one in 2.7 %. So less than three times as often. (4) It's weak evidence. Such a value is only a little more typical for a world with an effect than for one without. A $p$ below 0.01 is different: 59 % against 1 %.

**3.2** (1) 48 % with daily looks, and 30 % with one look at the end. (With 1,092 visitors per page, the test was too small for 2.5 points.) (2) About 6.6 points instead of 2.5. (3) Around 12 points. So early, $z$ can only be large if chance helps enormously. The earlier the stop, the greater the exaggeration. (4) Each of them was stopped at its luckiest moment. Some had no effect at all, and the others a much smaller one. The sum of the lucky moments isn't in the bank account.

**4.3** (1) All of them, 100 %, because nothing is real. (2) 0. (3) The average of zeros and ones is the share of ones. So it's exactly the probability of at least one discovery. In this world, FDR and FWER are the same number, and so Benjamini–Hochberg also keeps the 5 % for "at least one". (4) The FWER. A single false one is enough for it, no matter how many right ones stand next to it. For the FDR, one false one among 30 is only 3 %.

**4.4** (1) About 17 of 20 real ones, and $80 \cdot 0.05 = 4$ false ones. (2) and (3) From my simulation:

| | Real ones found | False ones | Share of false ones | At least one false |
|---|---|---|---|---|
| no correction | 17.0 | 4.0 | 18 % | 98 % |
| Bonferroni | 6.3 | 0.04 | 0.6 % | 4 % |
| Benjamini–Hochberg | 12.2 | 0.6 | 4 % | 42 % |

(4) "Not found" isn't "not there". A strict net lets many real fish through.

**5.2** (1) 3, 4, 4, 4 and 3 µV. (2) Only half as high, and 350 instead of 200 ms wide. (3) The heights are the same. The only difference is the width: 200 instead of 350 ms. In the single curves, you see it at once: four high triangles at different places, or four low ones at the same place. (4) The mean from 200 to 550 ms. Each triangle lies completely inside, so its area counts, and the time of the peak doesn't matter. At 375 ms, the values would be 2, 6, 6 and 2, although all four people have equally strong waves.

**6.3** (1) It rises. (2) In my simulation: 11 %, 36 % and 55 %. The test on 12 numbers stays at about 5 %. (3) The true variance is $(\sigma_b^2 + \sigma_w^2/n)/N$. So $t$ is too large by the factor $\sqrt{1 + n \sigma_b^2/\sigma_w^2} = \sqrt{1 + n/100}$: 1.2, 2.2 and 3.3. With 400 trials, it's enough if the true $t$ is above $1.96/2.2 = 0.88$, and this happens by chance in 38 % of the cases. (4) The false alarms become more frequent. The additional trials show more and more clearly that *these* 12 people aren't exactly at zero on average. That's true, but nobody asked.

**6.4** (1) A: $4 + 400/400 = 5$. B: $4 + 400/40 = 14$. (2) $14/5 = 2.8$. Ten times as many trials deserve only 2.8 times the weight. (3) 10 to 1 if all people are equal, because then only the trials count. 1 to 1 without noise, because then each person is exactly one clean number. (4) The variance of the simple mean is $(5 + 14)/4 = 4.75$, and that of the best one 3.7. So the simple one is a bit worse, but still right on average. I'd keep it as long as the numbers of trials aren't extremely different. It's easy to explain, and the weights don't depend on two estimated numbers.

**7.2** (1) The mean is 2.9, and the standard deviation about 6. $t = 2.9/(6/\sqrt{10}) = 1.5$, so $p = 0.16$. (2) The person raises the mean, but the spread even more. The t-test concludes from the one giant that all values wobble enormously. (3) All ten are positive, so it's the largest possible sum. Only it and its mirror image reach it: $2/1024 = 0.002$. (4) Look at the raw data. Twenty times the usual size sounds like a loose electrode or a wrong unit. And decide about excluding them by a rule that would also have applied to a person with −20.

**8.3** (1) About 160 on average, but between 36 and 324 in nine of ten experiments. (2) The mean stays at 160. But the distribution becomes very narrow (about 140 to 180), and the points lie scattered. (3) Probably yes. It usually shows one or two large, smooth islands. (4) In the smooth one. There, 3,200 points contain perhaps only a hundred independent ones, but Bonferroni divides by 3,200.

**9.2** (1) See the table: the more people, the earlier. (2) Yes, if an accidental blob lies directly before the effect and grows together with it. In my simulation, this happened in fewer than 1 % of the cases. (3) It moves from about 275 to 300 ms. The brain hasn't changed, only your line. (4) They had different numbers of people, a different amount of noise or a different limit. Each of these moves the start.

**9.3** (1) Ten people: $2.8/\sqrt{8} = 1.0$. Twenty people: $2.8/\sqrt{18} = 0.66$. (2) With $d = 0.8$, the power is 62 % with ten people and 92 % with 20. In addition, the window chosen by only ten people is often not the best one. (3) Each of the two tests is clean on its own, because the window always comes from the others. But the two halves may choose different windows, so you're testing two different things. And the mean of two p-values isn't a p-value. You'd need a rule for combining them, and you'd have to fix it in advance. (4) If there are no earlier papers and the question really is about *one* window, for example for a clinical measure that others will use. If you only want to know whether there's something somewhere, the cluster test uses all 20 people.

**10.2** (1) Rule of thumb: for 80 %, you'd need 33 people. With 12, it must be much less. The simulation says 35 %. (2) 0.9 on average, so almost twice as much as the truth. The smallest one is 0.64: with 12 people, only an overestimated $d$ can be significant at all! (3) $7.85/0.81 + 2 = 12$ people. So your real power is 35 % again, and you'll probably "fail to replicate". (4) Small studies report large effects and large studies small ones. In a picture of $d$ against the number of people, one corner is empty: small studies with small effects. They were done, but never printed.

## Extra hard

**3.3** (1) Let $S$ be the sum of all standardised values up to now, with $m$ values, so $z = S/\sqrt{m}$. With 100 times as many data: $z_\text{new} = \frac{S + R}{\sqrt{100 m}} = 0.1 z + \frac{R}{\sqrt{100 m}}$. $R$ comes from $99 m$ new values, so its spread is $\sqrt{99 m}$, and the second term is $\sqrt{0.99} = 0.995$ times a fresh standard bell. (2) At worst, the old one was at −1.96 and pulls by −0.196. So $u \gt (1.96 + 0.196)/0.995 = 2.17$ is always enough. That has a probability of 1.5 %. In the same way, $u \lt -2.17$ is always enough for the other side. So the chance is at least 3 % at every look. (3) Each $u$ comes only from data that weren't there before. So the probability that nothing happens in $k$ looks is at most $0.97^k$. (4) This goes to zero. So with probability 1, the line is crossed at some point. Whoever looks even more often sees all these moments and some more. (5) The proof is slow on purpose, because it only needs *some* chance each time. Your simulation shows that a few dozen ordinary looks are already enough for a rate of about 30 %. (6) The limit must grow with the number of looks (slowly: with endless looks like the square root of a double logarithm). The price: at each single moment, the test is less sensitive, so you need more data for the same power.

**4.5** (1) The limits for 20 tests are 0.0025, 0.005, 0.0075 and 0.01. No p-value is below its own one. So nothing. (2) The 80 strong ones take ranks 1 to 80. The four next ones have the limits 0.0405, 0.041, 0.0415 and 0.042. The fourth one (0.04) is below 0.042. So all four count as discoveries. (3) The limit $t$ may be as large as 5 % of the number of discoveries allows. The 80 sure ones at the back of the head have bought this generosity. (4) No. 84 discoveries, and at worst, 4 of them are false: 4.8 %. The promise is kept. (5) It doesn't say *where* the false ones are. All false ones could lie at the front of the head, so that 100 % of the discoveries there would be wrong. "On this map, about one point in twenty is false, and probably not one of the strong ones." (6) Decide before looking which tests belong to one question, and correct separately for each question. Bonferroni can't be tricked like this: more tests make its limit *stricter*. But it can be tricked in the other direction, by hiding tests.

**5.3** (1) Before a rare tone, there's always a frequent one. Every rare tone is followed by a frequent one. So of 90 frequent tones, 10 come directly after a rare one, which is 1/9. (2) At $350 - 500 = -150$ ms, so in the middle of the baseline. (3) For the rare tones, the previous one never has an extra wave: 0. For the frequent ones, it has one in 1/9 of the cases: $5/9 = 0.56$ µV. So the difference is −0.56 µV. (4) The baseline contains the wave $D$ from 300 to 500 ms of the previous tone. Its mean is 3 µV, so the difference wave has a mean of $-3/9 = -0.33$ µV there. Subtracting −0.33 raises *everything* by 0.33 µV. Your P300 comes out about 11 % too large. (5) No. It's the same in every person and with every tone. Averaging only helps against chance. (6) In the experiment: a truly random order, or longer and varying pauses. In the analysis: use only those frequent tones that come after a frequent one. Then both averages have the same past. (By the way, in a P300 speller the same row usually doesn't flash twice in a row either. So check the order of your own data.)

**7.3** (1) $-0.9 + 0.9 = 0$. On average, there's no effect. (2) $0.9^{10} = 35$ %. Then all ten are equal and negative. Sign flips: $p = 2/1024 = 0.002$. The t-test has a standard deviation of 0, so $t$ becomes infinite. (3) At least 35 % instead of 5 %, for both tests. (4) The symmetry. The mirror image has 90 % at +1 and 10 % at −9. That's a completely different distribution. So for a person with −1, the result +1 was never possible. (5) Then the two names are only labels. If you had swapped them for a person, exactly the same brain activity would have given the opposite difference. So +3 and −3 are equally probable for *each* person, whatever strange noise they have. Nothing else is needed. (6) It rejects "the names don't matter, for nobody" (or more generally: the differences are symmetric around zero). If people have real effects in both directions that cancel exactly on average, this isn't the same as "the mean is zero". In practice, this matters with few people and a very skewed distribution, so look at the single values. With many people, the mean behaves like a bell curve again, and the difference becomes small.

**8.4** (1) $5 \cdot 0.05 = 0.25$. (2) At least one: about $1 - 0.95^5 = 23$ %. It grows with the number of accidental clusters per map. (3) Yes. My maps had 2.5 clusters on average, which gives about 12 %. (4) In a world without an effect, the real labelling has the same probability as every flipped one. So the largest mass of the real map has the same chance for every rank among all the flips. With a probability of 5 %, it's among the top 5 %. If *any* cluster on the map gives a false alarm, then certainly the largest one does. So "at least one false alarm" happens in exactly these 5 %. (5) In "the same probability". If the names don't matter, you may swap them for a whole person. But if you flip single time points, you create curves that no brain could produce. Then the real map isn't one of many equals any more. (6) The list says how heavy even the *largest* accidental cluster usually is. A cluster above this limit is unusual for any accidental one, whatever its rank on the map. For the second cluster, this is a little too strict, because it's compared with the largest ones. It's never too generous.

**10.3** (1) $T = N (a + b n)$ with $a = 2700$ s and $b = 10$ s. The variance is $V = (\sigma_b^2 + \sigma_w^2/n)/N$. (2) $N = (\sigma_b^2 + \sigma_w^2/n)/V$, so $T = \frac{1}{V} (\sigma_b^2 + \sigma_w^2/n)(a + b n)$. Multiplied out, only two parts depend on $n$: $\sigma_b^2 b n$ and $\sigma_w^2 a / n$. The derivative $\sigma_b^2 b - \sigma_w^2 a / n^2$ is zero for $n^2 = \sigma_w^2 a / (\sigma_b^2 b)$. (3) The root of this is the formula. It doesn't depend on the variance that you need, and so not on the size of the effect or the number of people either. (4) $n = 10 \cdot \sqrt{270} = 164$ rare tones. With 10 seconds each, that's 27 minutes of listening. That's realistic, but tiring. (5) The minimum is flat in the middle and steep outside: with 40 tones, 56 % more time in total, and with 600, about 45 % more. (6) Both push it down. Tired people have more noise in the late trials, so these are worth less. And with the quick cap, a new person is cheap: $10 \cdot \sqrt{300/10} = 55$ tones.

**11.2** (1) B. The words "roughly" and "most pronounced" describe what was seen without claiming a tested limit. The last sentence says it openly. (2) The others:

- *A:* A second look that wasn't planned. The 0.04 isn't an honest 0.04.
- *C:* The start of a cluster depends on the number of people and on the noise. And nobody has tested a *difference* between the groups.
- *D:* "Not significant" with 14 people isn't "no reaction". The interval is missing.
- *E:* The epochs aren't the unit. The tiny $p$ says something about these 14 people, and nothing about the population.
- *F:* The electrode was chosen because of its large difference. So 2.3 is too large.
- *G:* $40 \cdot 0.05 = 2$. That's exactly what chance delivers.
- *H:* See (4).

(3) Measure the latency of each person, for example the time at which half of the wave's area is reached. Then compare the two groups with a test that uses one number per person. (4) For a given number of people, the observed effect and $p$ contain the same information: $d = t/\sqrt N$, and $p$ is calculated from the same $t$. So the observed power is only $p$ in other clothes. At exactly $p = 0.05$, the observed effect lies exactly on the limit, and then about half of the repetitions would lie beyond it: 50 %. For a larger $p$, it's even less. So a negative result always has an observed power of about 50 % or less, and 62 % is impossible.
