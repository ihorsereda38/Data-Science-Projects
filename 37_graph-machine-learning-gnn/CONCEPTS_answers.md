# 37 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 5 × 5 = 25.
2. 2/√5 = 0.9.
3. In 80 % of these pairs, the positive case gets the higher score.

## 1. The network

**1.1** (a) Ayla 2, Ben 2, Chris 3, Dina 2, Emre 1. Mean 2.0. Check: five lines have ten ends, and 10/5 = 2. (b) Ayla: her two partners have danced with each other, so 1. Chris: 1 of 3 pairs, so ⅓. Dina: Chris and Emre haven't danced, so 0. (c) Two. (d) Four of five lines connect the same style, so 80 %. By chance, it'd be 0.6² + 0.4² = 52 %. (e) Most people have only one or two partners, and a few stars have hundreds. The stars pull up the mean.

## 2. Without the network

**2.1** (a) The accuracy is 45 %. The hit rate per style is 100 %, 0 % and 0 %, so 33 % on average. (b) With 40 columns and 24 examples, there's almost always a rule that fits by chance. It doesn't have to be true for anybody else. (c) Nothing. The difference of 3 points is smaller than what the choice of the 24 guests makes. Both need the same division. (d) The choice of the items has already seen the styles of the exam guests. That's a leak, even if the model itself is only trained with 24. Choose the items with the 24 only. (e) To be able to say *how much* better it is. Without this number, nobody knows what the network contributes.

## 3. Only the network

**3.1** (a) Salsa, with 2 to 1. The unknown ones don't vote. In case of a tie, you can decide by lot, or take the style that's more frequent overall. Whatever you do, write it down. (b) 0.26 · 75 + 0.74 · 47 = 54 %. (c) No, because her style is one of the exam questions. Her luggage is fine: Selma knows it from everyone. (d) 5 % right. Say the opposite, and it's 95 %. So even a terrible method can contain a lot of information. (e) The homophily. Here, it would be 5 % instead of the 50 % expected by chance.

## 4. Both together

**4.1** (a) Mean: (1 + 2)/2 = 1.5. GCN: 1 · 1/2 + 2 · $1/\sqrt{6}$ = 0.5 + 0.82 = 1.32. (b) Mean: (9 + 8 + 7)/3 = 8. GCN: 9/3 + 8/3 + 7 · $1/\sqrt{12}$ = 7.69. (c) They only listen to themselves, with the weight 1. So they're treated as in an ordinary network, without any help from others. (d) H is 400 × 40 and then 400 × 16. W is 40 × 16 and then 16 × 3. That's 656 + 51 = 707 weights. The number of guests doesn't matter, because everybody uses the same W. (e) Train the same network, but with Â as the identity matrix, so that everybody only listens to themselves. Everything else stays the same. What's missing then is the contribution of the graph.

## 5. The circle

**5.1** (a) After one round Ben and Chris (and herself), after two also Dina, and after three also Emre. (b) In the second round, Ayla takes one third each of what Ayla, Ben and Chris said after the first round. Ayla's share: ⅓ · (⅓ + ⅓ + ¼) = 0.31. It's the same for Ben, and for Chris too. Dina's share: only through Chris, ⅓ · ¼ = 0.08. (c) After two rounds, nothing at all. After three, 99 · 0.028 = 2.8 more. (d) 11, 101, 911. (e) Because for 32 guests, you need their partners, their partners' partners and the third circle as well. That's almost the entire network. That's why GraphSAGE takes samples.

## 6. Too much mixing

**6.1** (a) 8, 8, 6.5, 3.33, 1.5. Dina changes the most (+1.33), because Chris has a completely different taste. Ben doesn't change, since he's exactly in the middle of his group. (b) Whoever has many partners is heard more often. The weights are the number of partners plus 1: 3, 3, 4, 3, 2. This gives 87/15 = 5.8. (c) After 2 rounds: 2.7 times the noise, compared with 1.05 times after 16. So much better after 2. (d) It can't even fit what it's been shown. So it isn't overfitting. What's still open: are all the nodes alike in the last layer (over-smoothing), or does the gradient not arrive (hard to train)? Measure how different the nodes still are. (e) There, every row is calculated on its own. Nobody mixes the rows with each other.

## 7. Predicting lines

**7.1** (a) There are 3 · 4 = 12 pairs. 0.9 wins 4 times, 0.7 wins 3 times, and 0.4 also wins 3 times. 10/12 = 0.83. (b) Ayla–Dina and Ben–Dina (through Chris), and Chris–Emre (through Dina). (c) 0.8 · 1,150 = 920 right ones, and 0.1 · 78,650 = 7,865 false ones. 920/8,785 = 10.5 %. (d) No! They also have to be missing in Â. Otherwise, their ends are still mixed with each other. (e) In a shuffled network, there's nothing to learn. So 0.5 should come out. If it's more, there's a leak somewhere, and you find it without knowing where it is.

## 8. Architectures

**8.1** (a) 5,001 for the GCN, and 11 for GraphSAGE. (b) 2.718/(2.718 + 1) = 73 % and 27 %. (c) For GraphSAGE. It has learned a rule for summarizing a sample of partners, and this rule works for everyone. (d) You can't tell from that. The difference is 0.9, and the spread is four times as large. Calculate the ten differences on the same divisions.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) Most people guess much too low for the second one. (2) Lottery: mean 4, median 4, largest about 12, and practically nobody with 15 or more. Fame: mean 4, median 2, largest about 80, and about 27 guests with at least 15. (3) With logarithmic axes, the second distribution is almost a straight line, and the first one falls off steeply. (4) About 5 for the lottery and about 11 for fame. (5) The second one: new papers cite papers that are already famous. You can recognize it by the long tail: the median is clearly below the mean, and there are a few extreme stars.

**2.2** (1) A: 74 ± 3.5. B: 76 ± 3.1. (2) Hardly. The difference of 2 is smaller than both spreads. (3) 2, 1, 3, 1, 3: mean 2, spread 1. B is ahead every time. That's much more convincing. (4) Sometimes, the 24 known guests are typical, and then it's easy for everybody. Sometimes, they're strange. Then it's hard for both. (5) "On five identical divisions, B was 2 ± 1 points better than A, and was ahead in all five."

**3.2** (1) 5 % and 95 %. (2) The partner's role is the opposite of mine in 95 %, and their other partner's role is the opposite of theirs in 95 %. Twice the opposite is the same again: 0.95² + 0.05² = 90.5 %. So two steps away, the network has strong homophily! (3) Both get 0.5. So you can't distinguish them any more. One single layer has wiped out everything. (4) It passes on "me: 1, the others: 0" and "me: 0, the others: 1". These are two different lists, and the next layer can learn from them that the others are the opposite. (5) Homophily: friendships and age. Heterophily: buyers and sellers on a flea market.

**4.2** (1) Mean: 2, 2, 2, 1.5. Sum: 4, 8, 4, 3. Maximum: 3, 3, 2, 3. (2) Mean: Anna, Boris and Carla. Sum: Anna and Carla. Maximum: Anna, Boris and David. (3) The sum for "how much altogether", for example the number of dances. The mean for "what are they like", for example the style. (4) 10, 20, 8 and 9: all four are different. (5) The sum then no longer sees only "how much", but also how it's made up. With a suitable transformation, a sum can distinguish *all* collections of partners. That's the idea of the *graph isomorphism network* (GIN).

**5.2** (1) 11, 101, 911, 8,201. (2) The partners of partners often know each other (clustering), so many are counted twice. And some guests are on islands. Also, a typical guest has only 4 partners. (3) In step k, 4k new crossings are added, in the shape of a diamond. 1 + 4 · (1 + 2 + … + k) = 1 + 2k(k + 1). (4) In 1, it grows by a factor of 9 in each round, and in 3 only like k². So rather in the city: there, a few layers see only the immediate neighborhood. (5) 1 + 10 + 100 = 111, no matter how large the network is.

**6.2** (1) The difference falls by about a sixth per round. The noise falls to less than half in the first round, and then more and more slowly. (2) After about 6 rounds. (3) From 63 % to about 96 % after 10 rounds. It stays there for a surprisingly long time, because the small difference that's left still has the right sign. After 40 rounds, it's 83 %. (4) Smaller, only about 2 rounds, and the accuracy never gets above about 69 %. With every round, more wrong partners are mixed in, so the difference disappears much faster. (5) Now nothing disappears any more: the difference stays at about 1.3, and the accuracy at about 77 %, no matter how long you mix. So it's safe, but it never reaches the 96 % either, because everyone's own noise is added again in every round.

**7.2** (1) 8,785 suggestions, and 920 of them are right: 10.5 %. (2) 690 + 787 = 1,477 suggestions, and 690 are right: 47 %. (3) Model 2. It finds fewer real pairs, but almost every second suggestion is right. (4) The AUC summarizes *all* the thresholds. For suggestions, only the top end of the list counts. (5) For example the share of right ones among the five best suggestions per guest (*precision at 5*).

**8.2** (1) 25, 11, 56 and 8 %. (2) With equal scores, everyone gets 25 %, so it's the ordinary mean. With ten times larger scores, Chris gets 99.97 % and only listens to himself. (3) GAT: 7.2. Equal shares: 6.5. So Dina no longer pulls him down as much. (4) The shares of a softmax are never negative. The smallest possible one is "not at all". (5) The ranking depends on chance, although the result is equally good. So such a sentence can't be justified with one training run. At the very least, show the shares over many seeds.

## Extra hard

**1.3** (1) A guest with d partners is at the end of d lines. So they're drawn in proportion to d. If you weight each d with d, you get $\text{E}[d \cdot d]/\text{E}[d]$. (2) $\text{E}[d^2] = \mu^2 + \sigma^2$. Divided by μ, that's $\mu + \sigma^2/\mu$. (3) Only if σ = 0, so if everyone has the same number of partners. (4) Squares: 4 + 4 + 9 + 4 + 1 = 22, divided by 10: 2.2 instead of 2.0. At the festival, the spread is huge because of the stars, so the partner has 15.7 on average. (5) Choose random people, and ask each of them for the name of *one* of their contacts. Then vaccinate this contact. So you hit the stars without knowing the network.

**4.3** (1) Every guest sees the same thing: two partners and themselves, all with the same list and all with the same degree. So for everybody, the same thing comes out. (2) If all the lists are equal after k layers, then the situation is exactly the same as at the beginning. So they're also equal after k + 1 layers, and in both networks with the same numbers. (3) No. The sum is the same everywhere as well (three times the same list). And attention gives equal shares if all the lists are equal. (4) The clustering coefficient (1 in the triangles, 0 in the ring), or the number of components (2 and 1). (5) For example, give each guest the number of triangles as an additional feature: then somebody has to know beforehand what's important. Or random numbers as names: then everything can be distinguished, but the result depends on the lot.

**6.3** (1) In the new sum, $w_i \cdot x_i^{\text{new}}$ is exactly the sum of x over guest i and their partners, because $w_i$ cancels out with the mean. If you add this up over all guests, each $x_j$ appears once for j themselves and once for each of their partners, so $w_j$ times. That's the old sum. (2) The sum of $w_i x_i$ divided by the sum of $w_i$: 87/15 = 5.8. (3) Let the groups be at +m and −m. A guest sees 1 + dh times +m and d(1 − h) times −m. Divided by 1 + d: $m \cdot \frac{1 + d(2h - 1)}{1 + d}$. (4) The factor is 5/6 = 0.83, and $0.83^4 = 0.48$. So after about 4 rounds. (5) With h = 0.5, the factor is 1/6: the partners don't say anything about the group, and the difference is gone almost at once. With h = 0.2, it's −⅓: the groups swap their signs in every round and shrink at the same time. That's heterophily.

**7.3** (1) Both lists contain completely different random numbers. Each product of independent numbers with the mean 0 is 0 on average. (2) Both lists are divided by d + 1. The one of i contains $x_i$ and $x_j$, and so does the one of j. So per number, $x_i^2 + x_j^2$ remains, which is 2 on average. With F numbers and the division by (d + 1) twice, you get the formula. (3) Each entry of a mixed list has the variance 1/(d + 1). A product of two of them fluctuates by about 1/(d + 1), and with a sum of F products, it's √F times as much. (4) On the relation between both: $2 \sqrt{F}/(d + 1)$. Here, it's 1.7. The AUC is then about 0.88, and measured was 0.86. (5) The signal grows with √F, even with pure noise. So in the case of a leak, more features always help. Test it with shuffled lines before you're happy.

**8.3** (1) D. Three methods on the same 20 divisions, with the spread, and a comparison in pairs. (2)
- *A:* Without this model, nobody knows what the network contributes.
- *B:* In pictures, the field grows slowly, and here it explodes. After a few layers, everybody hears everybody, and over-smoothing begins.
- *C:* The transfers from the exam were part of the mixing. That's the leak.
- *E:* Half a point on a single division is chance.
- *F:* That's heterophily. The neighbors vote for the wrong side.
- *G:* In everyday life, real pairs are very rare. Then the same model makes many more false suggestions.
- *H:* A few giant accounts pull up the mean. The typical account has far fewer partners. You need the median for that.

(3) Shuffle the transfers, and repeat everything. If the AUC is clearly above 0.5, it's a leak. (4) Turn the vote around, or look two steps away: who else transfers money to the same victims?
