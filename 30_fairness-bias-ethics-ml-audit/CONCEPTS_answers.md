# 30 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. TPR = 40/50 = 80 %, FPR = 20/200 = 10 %, precision = 40/60 = 67 %.
2. Among all the people with a score of 0.3, about 30 % really have a problem. The same for all other scores.
3. $\sqrt{0.2 \cdot 0.8 / 25} = 0.08$, so about ±8 percentage points (one standard deviation).

## 1. Suspected by mistake

**1.1** (a) North 40/400 = 10 %, South 90/300 = 30 %. (b) North 40/100 = 40 %, South 50/200 = 25 %. (c) Honest people from South are suspected more often. In North, more real problems are overlooked, and the library pays for this. (d) North 84 %, South 72 %. The report would say "slightly worse in South". It wouldn't say that the honest people there are flagged three times as often. (e) The rate is 25 %, with an uncertainty of about 10 points. So the truth could easily be 10 % as well. You can't say it yet.

## 2. Definitions

**2.1** (a) Flagged: North 100/500 = 20 %, South 240/500 = 48 %. Precision: North 60/100 = 60 %, South 150/240 = 62.5 %. (b) Demographic parity: 28 points. Equalized odds: 20 points for the FPR and 15 for the TPR. Predictive parity: only 2.5 points, which could be noise. (c) 100 instead of 240. (d) Demographic parity (10 % everywhere) and equalized odds (TPR = FPR = 10 % everywhere). Not predictive parity, because its precision is the base rate of the group. (e) The sentence alone says nothing about whether the model is good for anything. Dice satisfy it as well.

## 3. Not everything at once

**3.1** (a) $0.1 \cdot 0.8 + 0.9 \cdot 0.1 = 0.17$ and $0.5 \cdot 0.8 + 0.5 \cdot 0.1 = 0.45$. (b) Difference 0.28, and $0.4 \cdot 0.7 = 0.28$. (c) No, it becomes larger: $0.4 \cdot 0.85 = 0.34$. (d) For demographic parity, it's the other way round. The better the model, the more clearly it shows the real difference between the base rates. (e) A model with TPR = FPR, for example "flag nobody". Its gap is zero, and it's useless.

## 4. Leaving out the group

**4.1** (a) No. Whoever always says "group A" already reaches 70 %. The AUC is better, because it doesn't depend on how large the groups are. (b) The feature gives away the group, but the risk model doesn't use it. So the gap has another source. (c) The gap has become much smaller, but the model has lost a large part of its ability (an AUC of 0.5 would be guessing). Whether this is worth it is a value judgment. (d) That the proxies are still there, and that now nobody can check the model any more. Better: don't give the information to the model, but keep it separately for the check. (e) For example, a good reason: the kind of tool. It has a direct influence on the risk, and this holds for everybody. An excuse: the distance to the library. It doesn't break any drills, it only says where somebody lives.

## 5. Repairing the data

**5.1** (a) 400/1000 = 40 %. (b) A: 240, B: 160. (c) A positive: 240/300 = 0.8. A negative: 360/300 = 1.2. B positive: 160/100 = 1.6. B negative: 240/300 = 0.8. (d) A: $300 \cdot 0.8 = 240$ of 600, so 40 %. B: $100 \cdot 1.6 = 160$ of 400, so 40 %. The sum is 1,000 again. (e) Other features are distributed differently in the groups, and the model uses them. (f) Then you test in the invented world. You want to know how the model works for the real people.

## 6. A price for unfairness

**6.1** (a) λ = 0: 240, 252 and 275, so the first. λ = 2: 280, 268 and 277, so the second. λ = 5: 340, 292 and 280, so the third. (b) 12 more mistakes for 12 points less: from λ = 1 on. (c) 23 more mistakes for 7 points: from λ = 3.3 on. (d) At first, people close to the threshold change sides, and there it hardly matters. Later, it has to be people where the model was very sure. (e) Then only the gap counts. The result would be a model that treats everybody the same, for example "flag nobody".

## 7. Thresholds

**7.1** (a) A: three, B: one. (b) For example 0.35. Then 0.8, 0.5 and 0.4 are flagged. (c) Before: one mistake (0.4 was overlooked), so 80 %. After: one mistake as well (0.5 is suspected wrongly), 80 %. The accuracy stays the same, but now somebody else has to bear the mistake. (d) 0.35 as well. Of the three harmless people, one is flagged: 33 %. (e) R by Q (smaller gap *and* higher accuracy). T by S (same gap, higher accuracy). P, Q and S remain.

## 8. Who decides

**8.1** (a) Eight. The single person pays for the false alarm, and the library (so everybody together) for the miss. (b) The miss: somebody is ill and isn't examined. So whether being flagged is good or bad decides which rate you have to look at. (c) Somebody decided what is being predicted, which mistake is the worse one, and for whom it must work well. All of this happened *before* the calculation. (d) All those which need the outcome for flagged people: precision, hit rate and false alarm rate. Only the flagged share is left.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) Hill 15 %, River 30 %. (2) That the risk is twice as high there. (3) In Hill, 850 loans were recorded as harmless. 150 of them really had a problem and were flagged. So 150/850 = 18 %. In River, it's 0 of 700. (4) Hill, because honest people there are supposedly suspected so often. In truth, the model found what the counter had overlooked. (5) With a sample: a part of the returned tools is checked by somebody who doesn't know where they come from.

**2.2** (1) Demographic parity: only the shares count, and nobody asks about the qualification. (2) Predictive parity: it begins with the alarm. (3) Equalized odds, more precisely the part with the hit rate. It begins with the truth ("would have passed"). (4) None of the three. (See Exercise 3.2.) (5) None of the three either. That's *individual* fairness: it compares two people, not two groups. Own thresholds per group violate it.

**2.3** (1) The standard deviation is $\sqrt{2 \cdot 0.2 \cdot 0.8/100} = 0.057$, so 5.7 points. (2) In 9 % of the cases. (3) 16, 11 and 3.5 points. (4) "This can easily be chance. With 60 people per group, such gaps appear all the time, even if the model is perfectly fair." But also: "It isn't proof of fairness either. Collect more data."

**4.2** (1) Long way: a real reason to quit. Connected with: people who live in cheaper areas. (2) Very close to quitting. Possibly connected with people who look after children or work in shifts. (3) No reason that has anything to do with sport. Connected with origin, sex and age. (4) Hardly a reason, connected with money. (5) No understandable reason, connected with the parents' home. For example, the order 2, 1, 4, 5, 3. There isn't only one right answer. What counts are your reasons. For feature 2, you'd have to know *why* somebody was missing.

**5.2** (1) 20 %, 40 % and 40 %. Together 300/1000 = 30 %. (2) A: 1.5 and 0.875. B: 0.75 and 1.167. C: 0.75 and 1.167. (3) The weight only depends on the base rate of the group. B and C have the same one. (4) $n_g P(y=1) + n_g P(y=0) = n_g$, because "expected" distributes the members of the group according to the overall share. (5) If all groups have the same base rate.

**6.2** (1) 0.1, then 0.15, then 0.175. (2) Towards 0.2, because there, the gap is exactly 0.05. The distance is halved each time. (3) 0.2 is reached in a single step. (4) 0.5, 0, 0.5, 0. The gap jumps between −0.10 and 0.15: once River is at a disadvantage, and once Hill. (5) From project 20, Section 6: the learning rate. If it's too small, it takes forever, and if it's too large, it jumps back and forth.

**7.2** (1) A by B, D by C and E, F by G. (2) B, C, E, G, H. (3) From B to C 0.25, from C to E 0.2, from E to G 1, from G to H 1.7. So it becomes expensive from E on. (4) B, C and E. Then the smaller gap of E is a good reason to take it. (5) Whoever does nothing already reaches 70 %. So G is only 5 points better than no model at all.

**8.2** (1) In my simulation, in 27 %. (2) In 47 %. (3) The estimate can only change with new loans, and there aren't any. A few unlucky cases at the beginning are enough, and they stay forever. (4) In 0.5 %. (5) One loan per week with a real risk of 30 %. That's the price for finding out the truth. It shouldn't be paid by the district that's under suspicion, but by everybody, because everybody benefits from correct decisions.

## Extra hard

**1.3** (1) Hill $0.8 \cdot 0.1 + 0.2 \cdot 0.5 = 18$ %, River $0.2 \cdot 0.1 + 0.8 \cdot 0.5 = 42$ %. (2) Against unfair: with the same tool, everybody is treated the same. For unfair: in the end, River pays more than twice as often. (3) The tool is a *step on the way*: district → tool → flag. Whoever wants to know the total effect mustn't hold it fixed. Whoever considers the tool a good reason may do so. If a third cause were behind both (for example, old houses that need repairs), you'd have to ask whether it's fair to make people pay for that. (4) Hill: ladders 10 %, drills 50 %, half of each: 30 %. River: ladders 20 %, drills 60 %, 75 % ladders: also 30 %. (5) One number per group can create a gap or hide it. Always look at the important subgroups, too. (Project 16, Section 6.3: that's Simpson's paradox.)

**3.2** (1) $p \cdot \text{TPR} + (1-p)(1-\text{FPR})$. (2) Rearranged: $(1 - \text{FPR}) + p (\text{TPR} + \text{FPR} - 1)$. This is independent of p if TPR = 1 − FPR. (3) The model recognizes people with a problem just as well as people without one. (4) Hill: $0.2 \cdot 0.7 + 0.8 \cdot 0.8 = 78$ %. River: $0.4 \cdot 0.7 + 0.6 \cdot 0.8 = 76$ %. Hill, because the model recognizes the harmless people better, and there are more of them in Hill. (5) For the same flagged share, you need TPR = FPR, and for the same accuracy TPR = 1 − FPR. Together, both would have to be 50 %: a coin.

**4.3** (1) Rarely: $(40 + 50)/500 = 18$ %. Often: $(200 + 10)/500 = 42$ %. It flags all those who borrow often. (2) Hill: TPR 200/240 = 83 %, FPR 200/560 = 36 %. River: TPR 10/60 = 17 %, FPR 90/140 = 64 %. So in River, it flags almost exactly the wrong people. (3) In Hill the frequent ones, in River the rare ones. River: TPR 50/60 = 83 %, FPR 50/140 = 36 %. Both districts are now treated equally well. (4) In terms of the results, the one that knows the district. Against it: two people with the same borrowing behavior are treated differently, only because of where they live. In many areas, that isn't allowed. (5) It learns an average rule, and 80 % of the people come from Hill. Whoever is in the minority gets a rule that was made for others.

**7.3** (1) FPR 20 %, TPR 65 %. (2) No. With the same FPR, more problems are found in A. So the model is still better there. (3) Mix this method with pure chance at 20 %, which gives the point (20 %, 20 %). $65 w + 20 (1-w) = 60$ gives $w = 8/9$. So in every ninth case, you roll the dice. (4) Nobody has gained anything. B is treated exactly as before, and A worse on purpose. This is called "leveling down". (5) Improve the model for B: collect more data from there, and find features that say something about these people. Until then, state openly that it works worse for B.

**7.4** (1) Flagging: $(1-s) \cdot 50$. Not flagging: $s \cdot 80$. (2) From $s = 50/130 = 0.385$ on. The group doesn't appear in it. (3) Per person $130 \cdot 0.45 - 50 = 8.50$ €, so together 850 €. (4) Not flagging costs $130 s - 50$ more than flagging. Above 0.385, this is positive, and below it's negative. If the threshold is higher, people with a positive value aren't flagged any more. If it's lower, people are flagged for whom flagging is the more expensive choice. Both add up to something positive. (5) First, that 50 and 80 € describe the whole damage, for everybody. But 50 € is a lot for some and little for others, and the feeling of being suspected doesn't appear at all. Second, that the score is calibrated to the *truth*, and not to distorted records.

**8.3** (1) B. Rates per group, with the number of people and an interval, and a cautious conclusion with a next step. (2)
- *A:* Proxies can contain the sex. And nobody has checked it.
- *C:* If the base rates differ, no useful model can satisfy all three. The size of the network doesn't matter.
- *D:* Nothing is said about the accuracy, about the other definitions, or about the noise. Something always gets worse, or it has to be shown that it doesn't.
- *E:* The same accuracy can consist of completely different mistakes.
- *F:* Chosen and checked on the same data. With 40 tries, one of them always looks good.
- *G:* "Can be predicted" doesn't mean "is used". They'd have to leave out the postal code and compare.
- *H:* The theory proves that you have to choose, not *what*.

(3) For example, two groups of 100 with 50 problems each. Group 1: 12 harmless people are suspected, and no problem is overlooked. Group 2: nobody is suspected, and 12 problems are overlooked. Both 88 %. (4) The accuracy before and after, the other fairness numbers, and the uncertainty or the number of people.
