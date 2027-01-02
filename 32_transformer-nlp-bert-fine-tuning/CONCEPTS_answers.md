# 32 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 79 %. (e² = 7.39, divided by 1 + 1 + 7.39.)
2. The order of the words. So "not good" and "good, not …" look the same.
3. Precision 9/12 = 75 %, recall 9/15 = 60 %, F1 = 18/27 = 67 %.

## 1. Pieces

**1.1** (a) key + ##ring, key + ##s, key + ##bo + ##ard, un + ##lock + ##ed, lock + ##s. (b) "ring" begins a word, and "##ring" continues one. They can have different meanings, so each of them gets its own list of numbers. (c) After "key", no piece fits "chain". Then BERT marks the *whole* word as unknown. (d) 7 whole ones, 2 · 3 = 6 pieces, plus [CLS] and [SEP]: 15. (e) Advantage: fewer pieces per text, so more text fits into the limit, and it's faster. Disadvantage: 70,000 more rows of numbers have to be learned, and rare pieces are seen so seldom that the network hardly learns anything about them.

## 2. Attention

**2.1** (a) 2, 4, 3. (b) After dividing: 1, 2, 1.5. Shares: 19 %, 51 %, 31 %. (c) $0.19 \cdot 10 + 0.51 \cdot 20 + 0.31 \cdot 30 = 21.2$. (d) The word now looks at practically only one other word. It no longer mixes, and the gradient is almost zero, so it can hardly change its mind during training. (e) 400 and 40,000. Ten times longer, a hundred times more work.

## 3. Fine-tuning

**3.1** (a) Because the covered word is known. The text itself is the solution. (b) Knowledge of the language (after "the", there has to be a noun) and of the world (what do you need in the rain, and what fits into a bag). (c) $768 \cdot 2 + 2 = 1{,}538$. That's about 0.001 %. (d) 250. (e) Somebody who guesses between two classes has the loss ln 2 = 0.69. With 4.2, the model is very sure of something wrong before it has learned anything. Perhaps the head starts with values that are far too large, or it was created for many more than 2 classes.

## 4. The comparison

**4.1** (a) 2 points. (b) 100 disagreements, spread 5. (c) 60 is 10 more than the expected 50, so 2 spreads. That's just at the limit: quite likely, but not proven. (d) 600 to 400, with a spread of 15.8. That's 6.3 spreads, so very clear. (e) You only know that "A with 40 attempts" beats "B without attempts". Maybe B would have won with the same effort.

## 5. Labels

**5.1** (a) red B-THING, backpack I-THING, and O, keyring B-THING, left O, in O, Oberlind B-PLACE. (b) red B-THING, back I-THING, ##pack ignored, and O, key B-THING, ##ring ignored, left O, in O, ober B-PLACE, ##lind ignored. (c) The same, but ##pack and ##ring get I-THING, and ##lind gets I-PLACE. (d) The seventh label lands on the seventh piece, so on "left". (e) Hardly. The loss falls anyway, because the network learns the nonsense as well as it can. You notice it when you print the pieces and labels side by side.

## 6. Counting finds

**6.1** (a) Precision 6/9 = 67 %, recall 6/10 = 60 %, F1 = 12/19 = 63 %. (b) 4. Two of them were found too short, and two not at all. (c) The model that always says O reaches 85 %. So 92 % sounds great, but it's only 7 points more than finding nothing at all. (d) 8 hits: F1 = 16/19 = 84 %. So always say how strictly you count. (e) Macro 0.6, micro about 0.84. Report both, together with the separate values. One number alone hides the problem with type B.

## 7. Learning rate

**7.1** (a) 2e-5 with 3 passes. (b) 50 % is guessing. The steps were so large that the knowledge was destroyed in the first pass already, and the model always gives the same answer. That's forgetting. (c) It learns the training texts by heart, with all their coincidences. (d) With larger steps, it gets to the best place faster, and also past it. (e) "2e-5: 91 on average (90 to 92). 1e-4: 90.3 (90 to 91). The difference isn't larger than the fluctuation between the seeds. So we can't say which one is better."

## 8. Frozen or not

**8.1** (a) 0.26 GB, and with gradients and Adam 1.06 GB. (b) Every time through the base: $5{,}000 \cdot 10 \cdot 0.02$ s = 1,000 s, almost 17 minutes. Saved: 100 s once, and then half a second for all the passes together. (c) 5,000 · 768 · 4 bytes = 15 MB. (d) It can't destroy any knowledge, because the base doesn't change. And the head alone is a logistic regression: a valley with a single lowest point.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) h+a and a+t 14 times each, t+h 5, t+s 3, c+h 2. (2) h+a (14), ha+t (14), t+hat (5), hat+s (3). (3) New: ha, hat, that, hats. The words are written as that, hat, hats and c + hat. (4) c + hats. This looks tidy, but it's not what the word means: a chat has nothing to do with a hat. The method only knows frequencies. (5) Each word would become a piece of its own. Then you'd have a list of words again, with all its disadvantages.

**2.2** (1) 2, 8 and about 28. (2) The product of two such numbers has the variance 1. For d independent summands, the variances add up to d, so the spread is the root of d. (3) With dividing about 32 %, without about 87 %. (4) The gradient of softmax contains p · (1 − p). If p is almost 1, it's almost 0. The word has made up its mind before it has learned anything, and it can no longer correct itself.

**3.2** (1) 750 steps, 75 of them warm-up. (2) 1.2e-5, 3e-5 and 0. (3) A steep climb, and then a long, even descent. (4) Calculate the gradients of four small batches, take their mean, and only then take one step. (This is called *gradient accumulation*.) (5) Four times as many steps with more noise in each of them. The learning rate and the timetable no longer fit, so you'd have to look for them again.

**4.2** (1) BERT 0.8 · 94 + 0.2 · 84 = 92 %, the simple model 88 %. (2) On the long texts, BERT is *worse* than the simple model: 84 % to 88 %. (3) For example: cut the text into several parts and take the mean of the answers; use a model that can read longer texts; use the simple model for the long ones. (4) Take the last 512 pieces, or a part from the beginning and a part from the end. (5) Yes, if only short texts occur in later use as well, and if you say so clearly.

**5.2** (1) "O I-T O" (it continues without having begun), "B-T I-P" (it changes the type in the middle) and "I-T I-T" (no beginning). (2) Turn the first I into a B: "O B-T O", "B-T B-P", "B-T I-T". (3) They get different F1 values for the same model. So use a well-known tool, and name the rule. (4) Don't judge every word alone, but the whole sequence, and give impossible transitions such as "O, then I" no points at all. Then look for the best sequence. (A so-called *CRF* does this.)

**6.2** (1) People 360/390 = 0.92, places 160/200 = 0.80, organizations 8/30 = 0.27. (2) 0.66. (3) 264 hits, 300 found, 320 existing: 528/620 = 0.85. (4) Whoever processes many documents and only cares about the total number of mistakes takes micro. Whoever is interested in organizations takes macro, or better the separate value. If somebody only shows micro, ask for the rest. (5) Organizations rise to 16/34 = 0.47. Macro rises by 0.07 to 0.73, and micro only by 0.01 to 0.86.

**7.2** (2) In my simulation, the distance falls from 2.5 to 1.8 in about 20 to 50 steps. After that, it rises again, because the model is now learning the noise. (3) From 7.5, it only falls to about 4.2. 40 examples aren't enough for 50 weights. In the directions that no example shows, the school knowledge remains the only source. (4) After about 400 steps. (5) With little data: few steps, watch the validation, and stop early.

**8.2** (1) One pass forward takes 300 s, and with training 900 s. Times 20 passes and 10 heads: 50 hours. (2) Almost 17 hours. (3) 300 s once, and 80 s for all the heads together: a bit more than 6 minutes. (4) If you change the texts, the tokenizer, the maximum length or the base. (5) With augmentation, each text looks a little different in every pass, so the saved numbers no longer fit. You'd have to save several versions of each text.

## Extra hard

**1.3** (1) Greedy takes "una", then ##b and ##l. Now an "e" is left, and there's no piece for it. So the whole word becomes unknown! But un + ##able would have worked. (2) For example, the word "abcdef" with the list ab, abc, ##cdef, ##d, ##e, ##f. Greedy: abc + ##d + ##e + ##f. Better: ab + ##cdef. (3) Give each position j the smallest number of pieces with which you can reach it. The start has 0. For each j, look at all earlier positions i for which the piece from i to j is in the list, and take the smallest value plus 1. At the end, go back along the best way. (4) One for each pair i, j, so $n(n + 1)/2$. (5) The greedy way is faster, and the model was trained with exactly this way of cutting. It doesn't have to be the best one, only always the same one. And frequent words are one single piece anyway.

**2.3** (1) With swapped rows, Q becomes PQ and K becomes PK. Then the product is $P Q K^T P^T$. So the rows *and* the columns are swapped. (2) Softmax works within each row, so it doesn't mind: $P S P^T$. Times PV gives $P S P^T P V = P S V$, because $P^T P$ is the identity. That's the old result with swapped rows. (3) The sum of all the rows is the same, so the network can't tell who bites whom. (4) The key is the word's own position. The query has a large number c at the position *before* its own, and 0 everywhere else. Then the comparison with the predecessor is c, and with all the others 0. (5) For n words, the share is $e^c/(e^c + n - 1)$. With 10 words and 99 %, c has to be about 6.8 (before dividing by the root, larger by this factor). The first word has no predecessor, so it looks at all of them equally.

**6.3** (1) 80/110 = 0.727. (2) About $(80 + 2p)/111$. (3) $\frac{80 + 2p}{111} \gt \frac{80}{110}$ means $110 \cdot 2p \gt 80$, so $2p \gt 80/110$. That's the current F1. In general, with a on top and b at the bottom, the b cancels out in the same way. (4) Too strict. F1 is at most 1, so half of it is at most 0.5. With an F1 of 0.3, it's worth naming a candidate from 15 % on. (5) Go through the list from the top, and keep the expected F1 in mind. Name each candidate as long as its probability is larger than half of this value. Then stop: all the following ones are even less sure. (This is a good approximation if the probabilities are honest, see project 09, Section 9.)

**7.3** (1) With $u = w - w_0$, the first part becomes $\Vert (y - X w_0) - X u \Vert^2$, and the penalty $\alpha \Vert u \Vert^2$. That's ridge regression for u with the target $y - X w_0$. In words: look at what the old weights still get wrong, and fit a *small* correction to it. (2) For α = 0, the normal regression, and the school knowledge no longer matters. For a very large α, nothing changes at all. With $w_0 = 0$, it's Ridge from project 12. (3) Each step changes w by $\eta (x^T y - \lambda w) = \eta \lambda (\hat{w} - w)$. So the distance to the solution is multiplied by $1 - \eta \lambda$ every time. After t steps, $(1 - \eta \lambda)^t$ of it is left. (4) For large λ, both are almost 1: the data show this direction clearly, so it's fully corrected. For small λ, both are almost 0: the old value stays. (5) Few steps with a small step size correspond to a large α (roughly $\alpha \approx 1/(\eta t)$). Both only change what the new data clearly show, and leave the rest as it was learned at school.

**8.3** (1) C. The same letters, only the disagreements are compared (45 more than expected, with a spread of 9), the same effort for both, and the costs are mentioned. (2)
- *A:* With 144 heads, there's always one that fits. And attention to two words doesn't prove that the model understands anything.
- *B:* Different letters, from different years. The difference could come from the letters.
- *D:* Most words aren't names. So the accuracy per word hardly says anything about names.
- *E:* The learning rate is about 50 times too large. That's forgetting, and it isn't BERT's fault.
- *F:* A training loss of almost zero means that it knows the letters by heart. The validation should have decided.
- *G:* A new head alone needs larger steps. With 2e-5, it has probably hardly learned anything. The same setting isn't automatically fair.
- *H:* Every model has learned with its own list. With a different one, all the numbers point to the wrong pieces.

(3) 0 %. A model that always says "not a name" also labels 97 % of the words correctly. (4) Look for the best learning rate and the best number of passes for each version separately, on the validation data and with the same number of attempts. Then compare the best settings, with several seeds.
