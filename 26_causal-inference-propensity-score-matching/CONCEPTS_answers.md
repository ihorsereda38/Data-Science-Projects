# 26 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $(20 \cdot 95 + 80 \cdot 130)/100 = 123$ minutes. Not the middle between the two, because the groups have different sizes.
2. The coin knows nothing about the people. So no property can influence it, and every property is spread equally on average, even the ones that nobody knows.
3. 50 %.

## 1. The naive comparison

**1.1** (a) With a guide: $(90 \cdot 200 + 10 \cdot 150)/100 = 195$. Without: $(10 \cdot 230 + 90 \cdot 160)/100 = 167$. So the guide seems to cost 28 minutes. (b) Beginners: −30. Experienced: −10. (c) Without a guide, the same people would have needed $(90 \cdot 230 + 10 \cdot 160)/100 = 223$ minutes. So the ATT is $195 - 223 = -28$. (d) $28 = -28 + 56$. The 56 minutes are the difference that was there anyway ($223 - 167$): with a guide, there are mostly beginners. (e) No. The photos are only taken on the way, so after the choice. They could be a step on the way: whoever has a guide stops more often for photos.

## 2. The score

**2.1** (a) 90 of 100 beginners had a guide, so 0.9. For the experienced hikers, it's 10 of 100, so 0.1. (b) Then almost all the scores are close to 0 or 1. So with the same score, there are hardly any people of both kinds, and nobody to compare with. (c) Age: in. Backpack: in. Breaks: out, they come afterwards. Weather in the morning: in, it influences both. Living next to the station: out, it only influences the choice. (d) The score describes how the *choice* was made. The result isn't allowed to take part, otherwise you'd build the answer into the comparison. (e) No. It only means that other features have balanced it out, such as a heavy backpack. In a pair, that's ugly. On average over many pairs, it cancels out.

## 3. Overlap

**3.1** (a) In the last three rows: 103 need a partner, but there are only 90. 61 and 29, and 19 and 7. In practice, some of them will take partners from the row above. (b) 2.7 times. So the result depends strongly on these 7 people: if one of them had a bad day, it counts several times. (c) For hikers with a score up to 0.8. In plain words: not for the oldest ones with the heaviest backpacks. (d) No. It's a rule, so there will never be anyone over 75 without sticks. (e) In each row, there'd be about the same number with and without, and all the scores would be close to 0.5.

## 4. Twins

**4.1** (a) 0.80 with 0.78, 0.60 with 0.62, and 0.35 with 0.38. For 0.95, the nearest one is 0.17 away, so there's no partner. (b) The differences are −11, −9 and −8, so −9.3 minutes on average. (c) With sticks: 121.5 on average, without: 111.5. So naively +10. The sign has turned around. (d) The person with 0.95. So your answer doesn't hold for people who are very likely to take sticks. (e) The common spread is $\sqrt{(121 + 169)/2} = 12.0$. Before: $9/12.0 = 0.75$. Afterwards: $0.4/12.0 = 0.03$.

## 5. The effect

**5.1** (a) ATT: −28. ATU: $(10 \cdot (-30) + 90 \cdot (-10))/100 = -12$. ATE: −20. (b) The first: the ATT, because the money was spent for these people. The second: the ATE. Or even better the ATU, because only for the people without a guide would anything change. (c) $12/\sqrt{64} = 1.5$, so from −12 to −6 minutes. (d) "The result holds only for the 70 % of the treated people for whom there was a counterpart. The others are …", with a description of who they are. (e) Yes. A medicine helps the seriously ill and harms the others through its side effects. If the doctors only give it to the seriously ill, the ATT is good and the ATU bad.

## 6. Other ways

**6.1** (a) Beginners with a guide: $1/0.9 = 1.11$, without: $1/0.1 = 10$. Experienced with: 10, without: 1.11. (b) With: $(100 \cdot 200 + 100 \cdot 150)/200 = 175$. Without: $(100 \cdot 230 + 100 \cdot 160)/200 = 195$. So −20, exactly the ATE. (c) Everyone with a guide counts once: 195. Without: beginners get the weight $0.9/0.1 = 9$, and experienced ones $0.1/0.9 = 0.11$. This gives $(90 \cdot 230 + 10 \cdot 160)/100 = 223$. So −28, the ATT. (d) They don't contradict each other. They answer two different questions: what did it bring these people, and what would it bring everyone? (e) $56^2/2{,}512 = 1.25$. So practically for one.

## 7. Balance

**7.1** (a) Age: good. The backpack is still too different with 0.18, and the group size has become worse with 0.12. This can happen, because the pairs were only chosen by their score. Next: a square or a combination in the model for the score, or a narrower caliper, and then look again. (b) With 60 instead of 1,000 people, even a large difference is no longer significant. The p-value has changed because of the number of people. The SMD would show whether the difference itself has become smaller. (c) The SMD says 0. But in the second group, there are both very young and very old people. Show the distributions.

## 8. The limits

**8.1** (a) The people with sticks look $0.15 \cdot 20 = 3$ minutes faster than they should. So the effect looks too good. (b) About −9 minutes. (c) All four use the same table. If the cause is missing there, it's missing for all four, and they're all wrong by about the same amount. (d) The sticks can't have caused that. So the groups still differ in something that isn't measured, and the result at the top probably contains this difference, too. (e) A coin that decides who gets sticks.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) The forecast: a common cause. (2) Tired arms: an effect of the sticks that comes afterwards. It doesn't belong in there. (3) The poster: only choice. (4) The guest book: a common effect of sticks and time. (5) The dog: only result. (6) You have to adjust for the forecast. The dog is allowed, and makes the estimate calmer. The arms and the guest book would do harm. The poster doesn't help and costs precision. (It's even valuable for another method: because it works like a small coin, it's called an *instrument*.)

**2.2** (1) and (2) In my simulation, the average was −10.0 in all three cases. B and C aren't common causes, so you don't need them. (3) The scatter was 1.3 with A, 2.4 with A and B, and 0.9 with A and C. (4) B pushes the scores towards 0 and 1. There's less overlap, and the weights get larger. C explains a part of the time, so less chance remains in it. That's why "the more features, the better" is wrong.

**3.2** (1) Because nothing is known about 10 % of the people. It may be quite different for them, and they're usually the extreme ones. (2) Between $0.9 \cdot (-12) + 0.1 \cdot (-40) = -14.8$ and $0.9 \cdot (-12) + 0.1 \cdot 20 = -8.8$. (3) Between −20.4 and −2.4. So with a worse overlap, you quickly know very little. (4) For example, a few such people without sticks, or a good reason why the effect can't be worse for them than for the others.

**4.2** (1) 0.50 with 0.51, and 0.52 with 0.40. The sum is $0.01 + 0.12 = 0.13$. (2) 0.52 with 0.51, and 0.50 with 0.40: 0.11. (3) Both take 0.51: 0.02. But now, one single person decides both comparisons. (4) In both cases, the second person stays alone. And it's a different one each time! So even the question depends on the order. (5) The same score can come from quite different people. What counts in the end is the SMD of each feature.

**5.2** (1) 13 minutes, the ATT. His customers are the ones who took sticks. (2) For the 100 people without them. They'd save 7 minutes on average. (3) Half of the people took sticks: $0.5 \cdot (-13) + 0.5 \cdot (-7) = -10$. (4) All three can change, because they're averages over different people. Only the effects within the age groups stay the same. (5) The average effect can't simply be carried over. You need the effects for the subgroups, and the mix of people in the new country.

**6.2** (1) The weights are 2, 2, 2 and 50. The average is $(672 + 9{,}000)/56 = 172.7$ minutes. (2) For 1.25 people. (3) 112 minutes. So a twisted ankle has moved the result by an hour. (4) $(672 + 1{,}800)/16 = 154.5$. You've bought calmness, and you've paid with a bias, because rare people now count too little. (5) From the far left. There's almost nobody with sticks there.

**7.2** (1) 0, because both groups have the average 50. (2) A: 100.5 minutes. B: the 20-year-olds need 112.5 and the 80-year-olds 124.5, so 118.5 on average. (3) 18 minutes, although the sticks do nothing. (4) The square of the age, or the distance from 45. Its average is completely different in the two groups. (5) For a straight line. Then only the average of the age matters.

**8.2** (1) 80, 40 and 20 points. (2) $0.3 \cdot 12 = 3.6$ minutes. (3) Even a hidden cause that's as strong as the strongest known one explains less than half of the result. It would have to be more than twice as strong. (4) Because nobody can guarantee that there isn't such a strong one. But now the reviewer has to name one, instead of only saying "something".

## Extra hard

**1.3** (1) With sticks: 250 fit ones and 200 others. Without: 250 and 100. (2) With: $(250 \cdot 90 + 200 \cdot 130)/450 = 107.8$. Without: $(250 \cdot 100 + 100 \cdot 140)/350 = 111.4$. So only −3.7 minutes instead of −10. (3) At the start, both groups were the same. At the hut, they aren't any more: the sticks have brought slower people to the top who would otherwise have given up. You only look at those who arrived, and arriving is a common effect of sticks and fitness. (4) Fit: $90 - 100 = -10$. Others: $130 - 140 = -10$. For this, you have to know everybody's fitness. In reality, you often don't. (5) If a better decoder helps weaker people over the 70 %, they're included in its average, and with the worse decoder, they aren't. Then the better decoder can look worse. So evaluate everybody who started.

**2.3** (1) Of type A, $n_A p$ people have sticks, and $n_A (1 - p)$ don't. The same holds for B. The share of A among those with sticks is $\frac{n_A p}{(n_A + n_B) p} = \frac{n_A}{n_A + n_B}$. Without sticks, $1 - p$ cancels instead of $p$, and the result is the same. (2) The calculation works for any number of types. Among people with the same score, all measured features are distributed equally with and without sticks. (3) With the scores 0.2 and 0.6 and 100 people each: 20 and 60 have sticks, so the share of A is 25 %. Without sticks, it's 80 and 40, so 67 %. (4) Then people with different true scores end up in the same group, and the shares don't match. You can see that in the balance of the features. That's why the SMD is the real test of your model. (5) In the first step. For a hidden property, people with the *same* x have different chances. So p isn't the same for both types.

**6.3** (1) It corrects the model with the errors that it makes for the people with sticks. Rare people count more. (2) If m is right, then $Y - m(x)$ is pure chance with the mean 0. Multiplied by any weight that depends only on x, the mean stays 0. (3) Of many people with the score e, the share e has sticks. So the average of $T(Y - m)/e$ is $e \cdot (\bar{Y}_1 - m)/e = \bar{Y}_1 - m$. Together with m, this gives $\bar{Y}_1$, and m has disappeared. (4) The corrections: 20 young people with $(95 - 120)/0.2 = -125$, and 80 older ones with $(130 - 120)/0.8 = 12.5$. The sum is $-2{,}500 + 1{,}000 = -1{,}500$, so −7.5 per person for 200 people. $120 - 7.5 = 112.5$. Correct! (5) Against a hidden cause, against a missing overlap, and against two wrong models at once.

**8.3** (1) You expect 50, with a spread of 5. So 4 standard deviations. (2) The one with the larger chance has the odds Γ : 1, so the probability Γ/(1 + Γ). In the worst case, it's always the faster one. (3) $p = 0.6$: you expect 60 with a spread of 4.9. So 2.04 standard deviations. (4) At $p = 0.62$, so Γ = 1.63. (5) For example: "A hidden property would explain the result only if it made people about 1.6 times as likely (in odds) to take sticks, and if it also almost always made them faster." That's a medium-strong result. For comparison: in smoking and lung cancer, the value is about 6.

**8.4** (1) F. It says for whom the result holds, shows the balance and the uncertainty, names the most dangerous missing cause, and calculates how strong it would have to be. (2)
- *A:* Participants are perhaps more motivated or already had better grades. That's the naive comparison.
- *B:* With such a high AUC, there's hardly any overlap.
- *C:* More studying may be exactly what the course causes. It's a step on the way, and adjusting for it removes a part of the effect.
- *D:* With 40 pairs, hardly anything becomes significant. The SMDs are missing.
- *E:* One could be the ATT and the other the ATE.
- *G:* All three use the same table. What's missing there is missing for all of them.
- *H:* There was nobody to compare with. The 11 points come from the extended line, not from data.

(3) Harmless: different questions (ATT and ATE). Worrying: a few huge weights, or a bad overlap. (4) $0.4 \cdot 10 = 4$ points, so about the whole effect. That's right.
