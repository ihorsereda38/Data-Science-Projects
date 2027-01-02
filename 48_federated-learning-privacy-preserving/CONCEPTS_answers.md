# 48 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 2 − 0.1 · 0.5 = 1.95.
2. 5. The gradient of a batch is the mean over its photos.
3. Each tree also learns its own chance. In the mean, these mistakes largely cancel out, and what they have in common remains.

## 1. Floor and ceiling

**1.1** (a) (74 − 55)/(80 − 55) = 76 %. (b) The ceiling is far too low, because the centralized model hasn't finished learning. With 10 passes, it would have 80 %. So the comparison makes the federation look good that it isn't. (c) Mainly how good the model is for village One. Each village (or each kind) should count the same, or you report them separately. (d) "On which exam?" The 94 % apply to their own two kinds, and the 75 % as well. So at home, they're right, and alone is better. But if they also want to recognize what grows elsewhere, they only reach 19 % alone. (e) The floor: each village can test its own model with its own photos, and compare it with the common one.

## 2. The mean

**2.1** (a) 0.5 · 1 + 0.3 · 2 + 0.2 · 4 = 1.9. The simple mean would be 2.33. (b) The changed weights and the number of photos leave the village. The photos and the names of the mushrooms stay. (c) Each village also learns the chance in its own 200 photos, and each one learns a different one. In the mean, this cancels out, and what they all agree on remains. That's how a random forest works, too. (d) Its steps belong to an old model. In the mean, it pulls the others back to where they were three weeks ago. (e) You'd need hundreds of rounds, and every round costs post and waiting time. And the villages' computers would be bored in between.

## 3. Sorted cards

**3.1** (a) One or two. It gets two pieces, and with 200 photos per kind, each piece contains only one kind. By chance, both can be the same one. (b) About four times as many: 22 instead of 5 or 6. (c) In all three valleys, there are exactly the same 2,000 photos. They're only dealt out differently. (d) A weekly rhythm: on the weekend, the model gets better at boletes, and during the week, it forgets them again. (e) A difference in number, in look and in names.

## 4. Drift

**4.1** (a) Both times at 5. If all of them pull equally hard, the mean of the goals is also the common goal. The drift only leads to the wrong place if the strengths are different. (b) 2 − 2 + 0 = 0, so 0: they have nothing to do with each other. (2 + 2)/(√2 · √8) = 1: exactly the same direction. (c) Not for its own village. It has specialized, and forgotten everything else on the way. It's only bad as a part of the common model. (d) The steps are even worse than random ones. They partly work against each other: what one village learns, the next one undoes. (e) No. All of them calculate their gradient at the same place, and the mean is exactly the centralized step (Section 2.3).

## 5. Remedies

**5.1** (a) At 7.5, exactly in the middle, because the village and the leash are equally strong. (b) With μ = 0, it's plain FedAvg. With an enormous μ, nobody moves any more, and the model stays as it was at the beginning. (c) Exactly that: in this valley, the leash doesn't help, it only makes the beginning slower. And which values of μ you tested. That's a result, and not a failure. (d) First direction: 1, 1.5, 1.75. Second one: 1, −0.5, 0.75. What keeps going in the same direction adds up, and the back and forth is damped. (e) They measure with different yardsticks. After the same number of *rounds*, more passes are ahead. After the same amount of *practice*, fewer passes are ahead.

## 6. The bill

**6.1** (a) 1.2 million · 4 bytes = 4.8 MB per package. Times 2 directions, 20 clinics and 100 rounds, that's 19.2 GB. (b) Because after 60 rounds, each setting has reached a different quality. You can only compare prices for the same goods. (c) 0.25 · 1.2 = 0.3, so yes: it costs less than a third. But check whether the end result is still just as good. (d) 0.3 · 2.5 = 0.75, so a quarter less. But it takes 2.5 times as long until you're done. (e) From 1 to 2: 29 % less post and 43 % more practice. From 5 to 10: 18 % less post and 64 % more practice. So each further step is a worse deal.

## 7. Privacy

**7.1** (a) 2 · 0.41 − 0.5 = 32 %. (b) The first one not at all, the second one by a factor of 2, and the third one by a factor of 10. Afterwards, none of them is longer than 1. (c) The mean is short afterwards, but a single strange photo may still have determined its direction alone. Nobody knows how large the influence of *one* photo is, so nobody knows either how much noise is enough to hide it. (d) About 148. Something that happens in 1 of 1,000 cases without your photo may happen in up to 148 of 1,000 cases with it. So an observer can become quite sure that you're in the folder. (e) The first training also used the photos, and its result decided which model was released. So you have to count both, and that's up to ε = 4.

## 8. The recommendation

**8.1** (a) Tourists: the common model with momentum, because they meet all the kinds. The club at home: learn alone, or take the common one and practice some more. The clinics: a federation with noise, if the data are enough for a strict ε, and a contract on top of that. (b) The value of the weakest village (or kind), and the spread over several seeds. What it would reach alone is also helpful. (c) Its signal is weak, because only a few photos push in this direction, or because it's hard to recognize. But the noise is equally strong in all directions. So the weak signal drowns first. (d) Honestly: as things are now, it gets nothing out of it, and it pays for the post. It should only stay if the weighting changes, or if it gets its own copy to practice with.

---

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) A −4, B +29, C +8 and D −1 points. The mean over the villages is +8. Per photo, it's (900 · (−4) + 40 · 29 + 300 · 8 + 260 · (−1))/1500 = −0.2. So the same federation is a great success or a small failure, depending on how you count. (2) A for sure, and D perhaps. (3) It becomes much smaller, because most of the photos came from A. Those who need the others the least are the ones who contribute the most. (4) For example its own copy for further practice, so that it doesn't lose anything. Or a say in decisions, money, or the recognition of kinds that A doesn't have itself. (5) With 50 photos, a result of 62 % is only accurate to ±13 points. So D can't know from this whether it has gained or lost. First test with more photos.

**2.2** (1) A: 3 − 1 = 2. B: cell 1 sees the 1 and cell 2 sees the 3, so 3 − 1 = 2. They're the same model, just with swapped cells. (2) In the mean, both cells look at both inputs with a weight of 0.5. And the output weights are (1 − 1)/2 = 0 and (−1 + 1)/2 = 0. So it always says 0! Two perfect models have become a useless one. (3) 48! That's a number with 62 digits. (4) At the beginning, each cell has the same small preference in all the villages. So it mostly grows in the same direction everywhere, and cell 5 stays cell 5. (5) 2, so exactly right. The order of the cells doesn't matter for this. But then you'd have to keep all ten models and ask all of them every time, and no common model is created with which the villages could continue to learn.

**3.2** (1) A: 0. B: (30 + 0 + 15 + 15)/2 = 30 %. C: (75 + 25 + 25 + 25)/2 = 75 %. (2) It's the share of its photos that the village would have to exchange in order to look like the whole valley. (3) 90 %, if a village only has a single kind. (4) In the second one. The eight are harmless, but the two extreme ones pull far away. A mean can't show this, so look at the largest distance as well. (5) Different looks, different names and different numbers of photos. It only counts how often each kind occurs.

**4.2** (1) At 8.0, 6.9 and 5.0. (2) With 50 steps, it's at 5.0 after the very first round, and stays there. With one step, it's at 2.0 after the first round, at 6.1 after five, and at 8.0 after about twenty. So the fast one is wrong, and the right one is slow. (3) At 6.9. With a small learning rate, the 50 steps don't get as far. Nobody has arrived yet, and so you can still see who pulls harder. (4) It gets closer and closer to 8, but very slowly: about 7.4 after 200 rounds and 7.9 after 1,000. At the beginning, you profit from the long walks, and at the end, from the small steps. (5) It's always 5, no matter how many steps they take. So it's not the different goals that do harm, it's the different strengths.

**5.2** (1) At the end, both forces are equal: a · (c − w) = μ · (w − s). So w = (a · c + μ · s)/(a + μ). (2) w − s = a · (c − s)/(a + μ). So it has covered the share a/(a + μ) of the whole way c − s. (3) With μ = 1: 1/2 and 4/5. With μ = 30: 1/31 = 3.2 % and 4/34 = 11.8 %. (4) With μ = 1, B walks only 1.6 times as far as A, although it's four times as strong. With μ = 30, it's 3.6 times. So with a tight leash, you can see the true strengths almost perfectly again, and the mean gets close to the right place. (5) Many more rounds. Or Wim makes larger steps with the mean.

**6.2** (1) 10,000 · 8 bytes = 80 kB instead of 4 MB, so 2 %. (2) There: 0.4 seconds in both cases. Back: before 4 seconds, and now 0.08. (3) From 24.4 to 20.5 seconds, so only 16 %. If the practice takes most of the time, smaller letters don't help much. (4) Small changes that always go in the same direction would be lost forever. It's better to remember them and add them in the next round. At some point, they're large enough to travel. (5) No. The largest changes are exactly the most revealing ones, for example "when in doubt, say 5 or 7".

**7.2** (1) A: 5 + 17 + 30 = 52. B: 8 − 17 + 6 = −3. C: 2 − 30 − 6 = −34. (2) 15. Every secret number occurs once with a plus and once with a minus. (3) Nothing. Without the masks, 52 could come from any number. (4) 49 instead of 13, because the masks 30 and 6 are left over. So real methods need an emergency plan for villages that drop out in the middle, and that's what makes them complicated. (5) No. 15 − 5 − 8 = 2. Here, only noise helps, so that even the exact sum doesn't reveal the single number.

**8.2** (1) 20/1,820 = 1.1 %. And 10 % if every village counts the same. (2) For example with the square root of the number: √20 = 4.5 and √200 = 14.1. This gives 4.5/(9 · 14.1 + 4.5) = 3.4 %. (3) In every round, nine villages practice: "this kind doesn't exist". One tenth can't win against that, and the 20 photos are soon learned by heart. (4) For example: its own copy for further practice, a few of its photos for everybody (if it agrees), Wim's momentum, or fewer passes per round, so that the others don't forget its kind so quickly. (5) The mushroom can also turn up in their forest, and their app would name a wrong kind with great certainty. Or: next year, *they* could be the small village with a new kind.

## Extra hard

**2.3** (1) The gradient in village k is $a_k (w - c_k)$. After one step, it's at $w - \eta a_k (w - c_k)$. The weighted mean is w − η times the weighted mean of the gradients, and that's exactly the gradient of the common loss. (2) $c_k + (1 - \eta a_k)^2 (w - c_k) = w - 2 \eta a_k (w - c_k) + \eta^2 a_k^2 (w - c_k)$. (3) The first two terms are the same for both. In the third one, the federation has the mean of $a_k^2 (w - c_k)$. The centralized model has the mean of the a times the mean of $a_k (w - c_k)$. And a mean of products isn't the product of the means. (4) If all $a_k = a$, you can take a out of both expressions, and both times, a² times the mean of $w - c_k$ remains. (5) In this small world, different goals do no harm. What does harm is that the villages pull with different *strengths*. In the sorted valley, that's extreme: for the question "is this a chanterelle?", a village without chanterelles has almost nothing to say, and another one has a lot.

**4.3** (1) One step brings the distance to the goal from $w - c_k$ to $(1 - \eta a_k)(w - c_k)$. After K steps, it's multiplied by $q_k = (1 - \eta a_k)^K$. (2) $w = \sum_k p_k (c_k + q_k (w - c_k))$. Collect everything with w on one side:

$$w = \frac{\sum_k p_k (1 - q_k) \cdot c_k}{\sum_k p_k (1 - q_k)}$$

(3) q is 0.9⁵ = 0.590 for A, and 0.6⁵ = 0.078 for B. So w = 0.922 · 10/(0.410 + 0.922) = 6.9. (4) For K = 1, $1 - q_k = \eta a_k$: everybody counts according to their strength, and that's the right place (8.0). For very large K, all the $q_k = 0$: everybody counts the same, no matter how hard they pull (5.0). (5) Then $1 - q_k$ is approximately $K \eta a_k$, and the K and the η cancel out. You're at the right place again, for every K. So the rule is: start with a large learning rate, and make it smaller over the rounds. Then you get both, the fast beginning and the right end.

**7.3** (1) $z_j$ contains $W_{ij}$ with the factor $x_i$, and $b_j$ with the factor 1. So according to the chain rule, the gradients are $d_j x_i$ and $d_j$. (2) Divide by 0.2: the photo is (3, −1, 2). With a cell that outputs 0, all the gradients are 0, and he learns nothing from it. (3) If there's a cell that is awake for only one of the two photos. Then it only contains this one, and the division works again. With many cells and few photos, there's almost always one. (4) No. Clipping multiplies all the numbers by the same factor, and in the division, it cancels out. Only the noise helps. (5) The simple division doesn't work any more, because now many gradients from different places are mixed. But there are cleverer methods that try out photos until the same weights come out. And the last list still gives away the kinds. So it's harder, but not safe.

**7.4** (1) "Did it": q + (1 − q)/2 = (1 + q)/2. "Didn't do it": (1 − q)/2. The ratio is (1 + q)/(1 − q), and ε is its logarithm. Check: with q = 0.5, it's ln 3. (2) Solved for q, it's (e^ε − 1)/(e^ε + 1). So 0.24, 0.46 and 0.76. (3) p = (y − (1 − q)/2)/q. So every uncertainty in y is magnified by 1/q: 4.1 times at ε = 0.5, and only 1.3 times at ε = 2. (4) (0.762/0.245)² = 9.7, so about ten times as many. Strict protection needs a large crowd. (5) 5 · ε, because the factors are multiplied: with q = 0.5, it's 3⁵ = 243. After five times "yes", you're almost certainly caught. The training is the same: in each step, the noise is drawn anew, and with enough steps, it averages out. That's why each step costs a part of the budget. (Each photo only takes part in some of the steps, and that makes it cheaper.)

**8.3** (1) D is fine. It says what's protected (a recording), names both numbers, counts all the steps, and shows the price for the weakest as well. It also compares with the floor. (One more question would be good: what about patients with several recordings? They're protected less.) (2) The others:

- *A:* The packages can give away a lot, see (3).
- *B:* The ceiling hasn't finished learning. A federation that's better than all the data in one place is usually a sign of an unfair comparison.
- *C:* The best of 200 rounds is also the luckiest one. Decide beforehand which round counts, or take the mean of the last ones.
- *E:* You have to clip each recording on its own. Otherwise, nobody knows how large the influence of a single one is, and the ε is invented.
- *F:* Six attempts against one. Two points may also be the luck of the winner. Both need the same amount of tuning, and several seeds.
- *G:* Only the post is halved. See (4).
- *H:* With different starts, the cells are in a different order, and the mean destroys what they've learned.

(3) Pieces of a recording, with which you could perhaps even recognize the person. And from the last layer, how many seizures there are in this hospital. (4) The post: half. And the practice: 10 passes times half as many rounds, so five times as much. Whether that's "efficient" depends on what's expensive.
