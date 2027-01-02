# 43 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. It quickly loses what it had learned before. The steps are so large that the old knowledge is overwritten.
2. All the rows are multiples of one single row.
3. 0.69 and 4.6.

## 1. Before the training

**1.1** (a) At temperature 0, always "room". When drawing, something else comes in about 10 of 100 cases. (b) 5 · 60 · 8,000 = 2.4 million words per day, and you pay for each one. (c) The table and the 30 words are behavior. The entrance fee and the opening hours are knowledge. (d) Almost nothing. With 20 questions, each of the two values can easily be 20 points off. (e) The best of 15 was also lucky with these 50 questions. Greta needs fresh questions for the number that she reports.

## 2. The dataset

**2.1** (a) The losses are 0.11, 0.69, 0.22 and 0. The mean is 0.255. (b) Nobody can predict what a visitor will ask. But if you know the question, the answer is almost certain. (c) The question, because 40 of the 50 words belong to it. So they can hardly see whether the answers are getting better. (d) The end sign is missing in the examples, or the mask doesn't count it. So the guide has never practiced stopping. (e) At temperature 0, always "Ahoy!", because that's the more frequent one. When drawing, "Hello," comes in about one of ten answers.

## 3. LoRA

**3.1** (a) 4,194,304 weights. LoRA needs 4 · (2,048 + 2,048) = 16,384, and that's 0.39 %. (b) The rows are (2, 0, 1), (4, 0, 2), (0, 0, 0) and (6, 0, 3). All of them are multiples of (2, 0, 1). (c) No. The third row would have to be a multiple of (1, 2), for example (3, 6). (d) One of the two strips is filled with zeros at the beginning. So the side path gives exactly 0. (e) With LoRA: the giant once, plus ten small files. Without it: ten complete giants.

## 4. When to stop

**4.1** (a) 50 %. (b) It has learned the examples by heart, and it can hardly use any of it for new ones. (c) For example: the learning rate is far too small, the strips aren't being trained at all, or the mask covers the answer. (Or the texts really can't be predicted any better. Then 1.9 is already the best value.) (d) 75 steps. Look at the practice exam about every 15 to 25 steps, so three to five times per pass. (e) The loss also counts how *sure* the model is. It has become more and more sure of things that nobody can know, such as the exact wording. That's expensive for the loss, but the checklist doesn't ask about it.

## 5. The knobs

**5.1** (a) With rank 4, 0.0001 gives 0 %, but 0.003 gives 84 %. They didn't test LoRA, they tested a rate that was too small. (b) From 16/8 = 2 to 16/32 = 0.5. The side path becomes four times quieter. (c) The means are 82 and 85 %, but within each group, the values already differ by 6 to 7 points. So you can't decide this with three seeds. Take the smaller one, because it's cheaper, or repeat it more often. (d) The step was too large and jumped out of the valley. Divide the rate by 3 to 10. It also helps to start with very small steps. (e) What matters is the *factor*. With 0.0001, 0.0003 and 0.001, you cover a whole power of ten. With 0.0001, 0.0002 and 0.0003, you stay in one corner.

## 6. The comparison

**6.1** (a) Nothing yet. An 8 to 4 or something more extreme happens in 39 % of the cases, even if both are equally good. (b) Nobody told the base model what you want. Of course it can't guess that it should sound like Finn. The strongest opponent is the best prompt. (c) Ask again with the order swapped. If it then prefers the *other* one in 60 %, it only likes the first place. (d) No. It helped to choose, so its result is too good. You need questions that were never used for a decision. (e) No. A friendly wrong answer sends the visitor into the wrong room. Report both values separately, and say what's more important for the task.

## 7. Three ways

**7.1** (a) First the instruction, with one or two examples. (Many programs can also force a fixed format.) Only if it isn't right often enough: training. (b) A note, because the answer changes every day. (c) A note as well. Only then can the guide name the page, and you can check it. (d) First the instruction: "You're talking to an eight-year-old." If that's too unreliable, train it with both kinds of examples. (e) That's forgetting. Nobody told the guide anything new about these rooms. But the lesson bent the same weights that also hold the rooms.

## 8. Forgetting

**8.1** (a) 0.0003 or 0.001. The highest style value (94 % at 0.01) costs almost everything else, and it's only 4 points more than at 0.001. (b) Because it's so similar to the lesson: the same exhibits, almost the same words in the question. Adding looks completely different. (c) You can't tell. If three questions got worse and none got better, this happens in 25 % of the cases by pure chance. Take more questions. (d) They show the guide where the new habit does *not* apply. Without them, it sees only examples in which every answer begins with "Ahoy!". So how should it know?

---

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) For T = 0.5, the squares are 0.36, 0.09 and 0.01, so 78, 20 and 2 %. For T = 2, the roots are 0.77, 0.55 and 0.32, so 47, 33 and 19 %. (2) Close to 0, the most probable word gets everything. At very large values, all the words become equally likely, and the answer is a word salad. (3) 0.95¹² = 54 %. A long answer needs many good draws in a row. (4) Close to 0 for the room, because there's exactly one right answer. Higher for the story, for example 0.8, because otherwise it's the same one every time. (5) Then you're comparing two temperatures and not two models. Give both the same one, and with T = 1, also draw several times.

**2.2** (1) The end sign E is missing. The guide learns never to stop. (2) The A is in the wrong place. So "ahoy !" belongs to the question and is covered by the mask. The guide learns to answer *without* "ahoy". (3) The room is wrong. It learns this mistake, and on top of that, that its own knowledge isn't valid any more. (4) That's the old, boring style. Such examples teach it to switch back and forth. (5) The word "ahoy" itself, so the beginning of the answer. And that's the most important word, because everything after it follows from it.

**3.2** (1) Per layer 4 · 4,194,304 + 2 · 16,777,216 = 50,331,648. Times 24, that's about 1.21 billion. (2) 24 · 2 · 8 · 4,096 = 1,572,864, so 0.13 %. (3) 24 · 8 · (4 · 4,096 + 2 · 10,240) = 7,077,888, so 0.59 %. (4) 3.1 MB and 14.2 MB. Both fit into an e-mail, and the giant needs 2.4 GB. (5) From r = 1,024 on. Then r · 4,096 is already as much as the whole table.

**4.2** (1) After pass 3, so after 150 steps. But between pass 2 (1.12) and pass 3 (1.09), there's hardly a difference, so 100 steps would have been fine as well. (2) The training loss is the mean over the whole pass, including the bad steps at its beginning. The practice exam is taken at the end, when the guide is already better. (3) e^(−1.09) = 34 %, and at the end, e^(−1.64) = 19 %. (4) They have to train again and stop after pass 3. Next time, save the strips after each pass. With LoRA, that's only a few megabytes. (5) More, and above all more *different* examples. And less freedom: a smaller rank, or a smaller learning rate.

**5.2** (1) Two large values (about 107 and 91), and then a sudden drop to about 2. All the others are noise. (2) There's no drop at all. The values fall evenly from about 20. So you can't leave out anything there. (3) About 57 % with one direction, and almost 100 % with two. More don't bring anything else. (4) The noise values are about 20 now, but the two real ones still stand out clearly. They only hold 68 % of the squares, though, and with 20 directions it's 84 %: you're copying more and more noise. (5) A small rank simply has no room for chance. It can only keep what many examples have in common. So it's a brake, similar to regularization in [project 12](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md).

**6.2** (1) 40 of 50, so 80 %. (2) The first one in 82 % of the cases, and the second one in 78 %. By chance, they'd agree in 0.82 · 0.78 + 0.18 · 0.22 = 68 %. (3) (0.80 − 0.68)/(1 − 0.68) = 0.38. (4) The 80 % look good only because almost everything is a "yes". The two have only covered a good third of the way from chance to perfect. So the criterion is too vague. (5) For example: "begins with Ahoy", "contains at least one more word from our list of sailors' words", "has at most 20 words".

**7.2** (1) 6 million words per day, so 6 € per day and about 2,190 € per year. (2) A tenth of it: 0.60 € per day, 219 € per year. (3) After seven days. (4) 52 · 40 = 2,080 €, and the note still costs 219 €. (5) For example: writing and checking the examples, the evaluation after *each* training, a computer that the trained model runs on (it's often more expensive per word than a ready-made one), and building and maintaining the search for the notes.

**8.2** (1) Before: 100 %. After the training: 0.80 · 90 + 0.15 · 0 + 0.05 · 50 = 74.5 %. With other questions: 68.8 + 13.8 + 4.5 = 87.1 %. (2) The one without other questions, because it has 90 % for rooms instead of 86 %. So she would have chosen the worse one. (3) No. One percent disappears in the mean, no matter how dangerous the mistake is. Test this question separately, in many wordings, and demand 100 %. Even better: catch it beforehand and give a fixed answer that doesn't come from a language model. (4) You want to see at least one mistake with a probability of 95 %. So 0.92ⁿ has to be smaller than 0.05, and that's the case from 36 questions on. (5) For example 20 from each area, and the emergency questions on top of that. With 80 : 15 : 5, you'd only have three questions about "something else", and you'd notice almost nothing there. You can still weight the results with 80 : 15 : 5 afterwards.

## Extra hard

**2.3** (1) Before: (30 · 2.0 + 10 · 0.4)/40 = 1.6. After: (30 · 2.0 + 10 · 0.1)/40 = 1.525. (2) The loss of the *answer* fell from 0.4 to 0.1, so by three quarters. The questions, which nobody can predict, cover it up. (3) The whole answer comes when each of its words comes: $p_1 \cdot p_2 \cdots p_n$. The logarithm of this is the sum of the ln p, and that's −n times the mean loss. So the product is $e^{-n \ell}$. Before, that's e⁻⁴ = 1.8 %, and after, e⁻¹ = 37 %. (4) The loss of the questions can only fall this much if the model knows them by heart. So it's spending its strips on something that you don't need, and it'll probably know the answers by heart as well. The sum hides this and looks like a success. (5) If the model is supposed to learn the texts themselves, for example the language of old ships' logs, without any questions. Or if it's supposed to come up with questions.

**3.3** (1) $(B Q)(Q^{-1} A) = B (Q Q^{-1}) A = B A$. So infinitely many pairs of strips describe the same change, and not every one of the r(m + n) knobs gives you something new. (2) Q has r² free numbers that don't change anything. So r(m + n) − r² = r(m + n − r) remain. With rank 1, 4 rows and 6 columns, that's 9 instead of 10. Check: you can multiply one strip by 2 and divide the other one by 2. That's exactly the one knob too many. (For a table with 4,096 rows and columns and r = 8, it's 65,472 instead of 65,536. So it hardly matters.) (3) In the first step, the gradient for B is $G A^T$, and it isn't zero. So B starts to move. The gradient for A is $B^T G = 0$, so A stays where it is. From the second step on, B isn't zero any more, and both move. (4) Then both gradients are zero, and they stay zero forever. Nothing is ever learned. (5) Then B · A is a random change from the beginning. The guide starts out confused and first has to get rid of this noise, before it can learn anything.

**5.3** (1) The squares are 64, 16, 4, 1, 1 and 0.25, in total 86.25. One direction holds 74 %, two hold 93 % and three hold 97 %. (2) The sum of squares of D is the sum over all pairs (i, j) of $s_i s_j$ times $(u_i \cdot u_j)(v_i \cdot v_j)$. For i ≠ j, the u are perpendicular to each other, so their product is 0 and the term disappears. For i = j, both products are 1, and $s_i^2$ remains. (3) Exactly the sum of the squares that you left out: $s_{r+1}^2 + s_{r+2}^2 + \dots$ And no other table of rank r comes closer. (That's the theorem of Eckart and Young.) (4) For it: the large directions lower the loss the fastest, so they're learned first. Against it: LoRA never gets to see D. It looks for a small loss on the examples, and not for a small distance to D. Many different changes give almost the same answers, and a direction with a small singular value can be important for the answers. (5) At most 3 + 2 = 5, and at least 3 − 2 = 1. You can't rely on it. Both changes were practiced separately, each of them on the unchanged model. If they act on different directions, it often works surprisingly well. If they pull on the same ones, they disturb each other. So test it.

**6.3** (1) If the trained answer is better, it's first and is recognized in 90 %. If it's worse, the old one is second, and is recognized in only 70 %. So in 30 %, the judge wrongly takes the trained one. Together: $0.9 q + 0.3 (1 - q) = 0.3 + 0.6 q$. (2) 60 %, although nobody is better. (3) If the trained one is second: $0.7 q + 0.1 (1 - q) = 0.1 + 0.6 q$. The mean of both is $0.2 + 0.6 q$. With q = 0.5, that's exactly 50 %, so nobody has an advantage any more. But the judge still makes mistakes, and that's why every difference looks smaller than it is: 10 points more in q only give 6 points more here. (4) q = (0.62 − 0.2)/0.6 = 0.7. (5) No, because the long answer is long in both places. Take the same answers and make a longer version of each one, with filler words but without any new content. Then let the judge compare the long and the short version, in both orders. A fair judge would say 50 %. What's above it is the effect of the length.

**8.3** (1) D is fine. It uses new doctors, the strongest opponent, a comparison letter by letter (41 to 15 happens by chance in less than 0.1 % of the cases), and somebody has read the ones that got worse. (2) The others:

- *A:* Without an instruction, the base model doesn't know what it's supposed to do. The opponent has to be the best prompt.
- *B:* That's knowledge, and it changes. See (3).
- *C:* That can also mean that it knows the examples by heart. Without the loss on new dictations, the number says nothing.
- *E:* A guess instead of a test. A high rank costs memory, and with few examples, it learns more of the noise by heart.
- *F:* Two habits at once: the judge comes from the same family, and it always saw the same one in first place. Besides, nobody checked whether it agrees with doctors.
- *G:* Letters are exactly what it was trained on. What it has forgotten, you only see in the questions that *don't* appear in the training.
- *H:* Two things were changed at the same time. See (4).

(3) Doses change, and a trained model can't tell you which list a number comes from. It also invents numbers that sound right. So: put the current list next to it as a note, show the source in the letter, and let a doctor check every dose. (4) In the first run, the factor α/r is 2, and in the second one, it's 0.5. So the side path was four times quieter. A third run with rank 32 and α = 64 would have the same factor as the first one. Only then do you see what the rank does.
