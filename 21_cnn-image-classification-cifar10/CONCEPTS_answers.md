# 21 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $20 \cdot 101 = 2{,}020$: 100 weights and one bias per neuron.
2. Learned by heart (overfitting).
3. 4, 5, 4. Three numbers, because the window fits in only three places.

## 1. The flat list

**1.1** (a) $100 \cdot 785 = 78{,}500$. With the colour photo, it's $100 \cdot 30{,}001$, so 3 million. (b) In each of the 16 columns, there are 12 possible beginnings. So 192 places. (c) 250 scratches for 192 places: about 1.3 per place. The flat network sees most places once or twice, and some never. It can't learn anything reliable from this. (d) Each weight belongs to one pixel. If you mix up the pixels, the network just learns the same weights in a different order. All the sums stay the same. (e) One in which the columns have no order, for example the customers in project 06: age, contract and price aren't neighbours of each other.

## 2. The layers

**2.1** (a) The first row is −3 and 6, the second −2 and 4. (b) The map has 4 × 4 numbers:

| | | | |
|---|---|---|---|
| 0 | −2 | 4 | −2 |
| 0 | −3 | 6 | −3 |
| 0 | −2 | 4 | −2 |
| 0 | −1 | 2 | −1 |

(c) Upper row: 0 and 6. Lower row: 0 and 4. (d) The whole map moves one column to the left along with the scratch. After the pooling, the 6 and the 4 are now on the left. The scratch has crossed the border between two squares. Pooling only swallows a movement *inside* of a square. (e) Both times 6. The global maximum doesn't care about the place at all.

**2.2** (a) $(64 + 4 - 5)/2 + 1 = 32.5$, rounded down 32. (b) $32 \cdot (9 \cdot 16 + 1) = 4{,}640$. No, the size of the photo doesn't matter. (c) $1 + 5 \cdot 2 = 11$. (d) Two layers: $2 \cdot 16 \cdot 145 = 4{,}640$. One layer: $16 \cdot (25 \cdot 16 + 1) = 6{,}416$. Also, there's one more fold in between, so the two layers can calculate more. (e) No. The field of view is only 10 pixels. With a third block, it's 22.

## 3. The maps

**3.1** (a) Nothing. The picture passes through unchanged. (b) It moves the picture by one pixel to the right, because each place gets the value of its left neighbour. (c) It gives 0 on even surfaces, and everywhere where the brightness only changes from top to bottom. It's large at vertical edges that are dark on the left and bright on the right, and strongly negative at the opposite edges. (d) For example, 2 on the diagonal, and −1 everywhere else. For a vertical line through the middle, you get $-1 + 2 - 1 = 0$.

## 4. The curves

**4.1** (a) A can't do it: only slightly better than guessing (1.39). Make it stronger, or train it longer. B has learned by heart: more brakes, more photos or augmentation. C is good: now only small improvements. (b) $1.39 = \ln 4$, so this is pure guessing with 4 kinds. The network has learned nothing at all. That looks like a mistake in the program: the blame doesn't arrive, the learning rate is wrong, or photos and labels no longer belong together. (c) Dropout and augmentation make only the *training* harder. And the training loss is often the average over the whole epoch, while the validation loss is measured at its end, when the network is already better. (d) The spread of each of these numbers is $\sqrt{0.9 \cdot 0.1/1000} = 0.95$ %. So 0.8 points are no proof. (e) He has used the test 30 times to choose. So it has become a validation set, and the best of 30 numbers is too good.

## 5. Invented pictures

**5.1** (a) Mirrored: yes, a vertical scratch stays vertical. Turned by 180°: yes, for the same reason. Turned by 90°: no, it swaps two kinds. A bit brighter: yes, the light does change in the factory. Strongly blurred: no, because a thin scratch disappears, and then the label is wrong. Enlarged by 10 %: yes. (b) She has to turn the label as well: "vertical" becomes "horizontal", and the other way round. (c) You can't tell, because the changed photos are harder. Calculate the loss of the finished network on the unchanged training photos. (d) Then copies of the same photo are in both piles. The validation photos are old friends, and the result is too good. First split, then change. (e) The flat list has separate weights for each place, so it needs examples at each place. The global maximum already doesn't care about the place, so there's less to learn from moved photos.

## 6. Batch normalization

**6.1** (a) The mean is 4 and the spread 2.24: −1.34, −0.45, 0.45, 1.34. They're the same as in the text, because the distances are the same. (b) 0.32, 2.11, 3.89 and 5.68. (c) $\gamma = \sigma$ and $\beta = \mu$. (d) A single number is its own mean, so every $\hat{x}$ is 0. Then each channel only gives its $\beta$, no matter which photo it is. The network knows nothing about the photo any more. (e) $5 \cdot (1 - 0.9^{10}) = 3.26$. So after a very short training, the stored numbers aren't right yet. The test looks bad, although the training went well.

## 7. The brakes

**7.1** (a) One spread is 0.95 points. So 1.1, 1.8 and 2.4 points. (b) More photos. With four times as many, the luck is halved. Fewer settings help little: from 20 to 5, it only falls from 1.9 to 1.2. (c) The gap is gone, but both losses are higher. That's too much brake. Make the dropout weaker, or take it out. (d) No. The best value is at the edge, so 0.03 and 0.1 could be even better. (e) The simple one. 0.4 points are only half a spread.

## 8. The schedule

**8.1** (a) 0.33, 0.053 and 0.005. (b) $\ln 0.01/\ln 0.9 = 43.7$, so 44. (c) 0.1, 0.085, 0.05, 0.015 and 0. (d) The learning rate was probably divided by 10 there, and so the dance got smaller. The network hasn't suddenly discovered something new. (e) The noise of the gradient has a quarter of the variance, and so has the dance.

**8.2** (a) From the flat network to the CNN: 23 points. (b) The 4 points were measured on top of the augmentation. In another order, or without it, it could be a different number. And nobody knows how much the results scatter. (c) Either all the combinations, or the finished network with one change taken out each time (an ablation, as in project 19). Both with several starts.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) High, because neighbouring pixels usually have a similar brightness. (2) Calculate the correlation for each pair. Then look for an arrangement in the plane in which similar pixels lie close together. That's what MDS does (B06, Section 8). (3) Whether the picture is mirrored or turned. All the correlations would be the same. (4) The CNN knows from the beginning who's a neighbour of whom. The flat network would have to find this out from the data, and for this, it needs many more of them.

**2.3** (1) Three. The field of view is 10 after two blocks and 22 after three. (2) The maps have 24, 12 and 6 pixels per side after the blocks. The weights are $8 \cdot 10 = 80$, $16 \cdot 73 = 1{,}168$ and $32 \cdot 145 = 4{,}640$, together 5,888. (3) Flat list: $6 \cdot 6 \cdot 32 = 1{,}152$ inputs, so $5 \cdot 1{,}153 = 5{,}765$. Global pooling: $5 \cdot 33 = 165$. (4) 49 % and 3 %.

**3.2** (1) Exactly where you've put the pattern. (2) In my simulation with a pattern of plus and minus ones: always up to a spread of 0.5, in 91 % of the cases with 1, in 53 % with 1.5, and in 26 % with 2. (3) Twice as large means four times as many pixels, and so twice as much noise: with a spread of 2, it's still found in 96 % of the cases. (4) In B05, Section 7: the template of each washing machine is compared with the new recording. And in project 18: the decoder looks for the typical answer of the brain at each place in time.

**4.2** (1) The best value is 0.60 in epoch 5. The next five are all worse, so you stop after epoch 10 and take the weights of epoch 5. (2) Because of the noise. In epoch 6, it goes up, and in epoch 7 down again. (3) It's the smallest of many numbers that tremble, so part of it is luck. (4) The weights start small and grow during the training. If you stop early, they can't get far away from the start. So it has a similar effect to keeping them small.

**5.2** (1) In my simulation, it was 77 % without augmentation, 98 % with moving, and 50 % with the wrong turns, so pure guessing. (2) 99 %. Now there are even more useful examples. (3) With half of the labels wrong, there's no information left: 50 %. With a quarter, the network can still become almost perfect, because in each situation, the majority is right. With 3,000 photos, mine reached 98 %. (4) In training, wrong labels are noise, and noise averages out. In the test, each wrong label is counted as an error of the network. With a quarter of wrong labels, even a perfect network only gets 75 %.

**6.2** (1) The normalization removes the mean of each batch. But that's exactly where the difference between the kinds is! So the network can't learn to use it, and with mixed photos in the test, it behaves completely differently. (2) The mean lies exactly between the two numbers, and the spread is half of their distance. So one becomes 1 and the other −1. Only the order is left. (3) The dependence on the other photos. (That's layer normalization. You'll meet it in project 32.) (4) Where $\mu$ and $\sigma$ come from: the fixed values from the training, or an average of the last trials of this person. In no case from the single trial.

**7.2** (1) 24 settings with one start: a wide search, but you can't tell quality from luck. Three settings with eight starts: a precise comparison, but perhaps the good setting isn't among them. Eight with three is in between. (2) The difference of two means has the spread $0.7 \sqrt{2/n}$. For at most 0.5, you need $n = 4$. (3) Settings that learn slowly at first and are better in the end are thrown out too early, for example small learning rates. (4) There's no single right answer. A good one: first many short runs, then the best two or three with several starts.

## Extra hard

**2.4** (1) It doesn't matter whether you first move the input and then calculate, or first calculate and then move the output. So the layer treats all places equally. (2) The entry of $AS$ in row $i+1$ and column $j$ is $A_{i+1, j+1}$. The one of $SA$ is $A_{i, j}$. If the matrices are the same, so are these. (3) Then there's only one number $a_d$ per diagonal, and the output is $y_i = \sum_d a_d x_{i-d}$. That's a filter with the weights $a_d$ that slides over the row. (4) For example, (0, 1, 1, 0) gives (1, 1). Moved by one place, it's (0, 0, 1, 1), and this gives (0, 1). If the pooling respected the movement, there would still be two ones. (5) Not completely. It's only indifferent to movements by 2 pixels, and after three poolings only to those by 8. So a movement by a single pixel can change the answer. Augmentation helps against this.

**6.3** (1) $w^T x$ is multiplied by $c$, and so are its mean and its spread in the batch. In the quotient, $c$ cancels. (2) The derivative of $L(cw)$ with respect to $c$ is $w^T \nabla L(cw)$. Because $L(cw)$ doesn't depend on $c$, it's 0. At $c = 1$, this says: the gradient is perpendicular to $w$. (3) With Pythagoras: $\Vert w - \eta g \Vert^2 = \Vert w \Vert^2 + \eta^2 \Vert g \Vert^2$. That's never smaller than before. (4) Take the derivative of $L(cw) = L(w)$ with respect to $w$: $c \nabla L(cw) = \nabla L(w)$. So with longer weights, the gradient is smaller, and the step is also smaller in comparison with $w$. Together, the effective step size falls with $1/\Vert w \Vert^2$. (5) It keeps the length of $w$ in check, and so the effective learning rate. In such a layer, it isn't a brake for the model but a knob for the step size.

**8.3** (1) $w_{t+1} = (1 - \eta) w_t - \eta \epsilon$. The error is independent of $w_t$ and has the mean 0, so the squares add up. (2) The derivative is $-2(1 - \eta) E_t + 2 \eta$. It's zero for $\eta = E_t/(1 + E_t)$. (3) Then $1 - \eta = 1/(1 + E_t)$, and $E_{t+1} = \frac{E_t + E_t^2}{(1 + E_t)^2} = \frac{E_t}{1 + E_t}$. Turned over: $\frac{1}{E_{t+1}} = \frac{1}{E_t} + 1$. (4) So $E_t = 1/(1/E_0 + t)$: it falls like $1/t$, and so does the learning rate. After 60 steps, $E = 0.0166$, and the loss is half of it: 0.008. The best fixed learning rate reached 0.018, and the cosine 0.020. (5) With $\eta = 1/t$, each step is $w \leftarrow w + (x_t - w)/t$. That's exactly how you update an average with a new number. So the best schedule simply averages over all the noisy gradients.

**8.4** (1) C. Three starts, the scatter is given, the choice was made in validation, and the test was opened once. (2)
- *A:* Fewer weights don't mean less work. Each weight is used at every place.
- *B:* A mirrored right-hand thread is a left-hand thread. So the labels of two kinds are wrong.
- *D:* With augmentation or dropout, the training loss may be higher. That alone doesn't show underfitting.
- *E:* The network has only seen the middle. With a flat list at the end, it depends on the place, and nobody has tested it.
- *F:* The learning rate fits only one of the two. Without normalization, a smaller one would have been much better than guessing.
- *G:* That's the best of 60, so it's partly luck. And the test set is missing.
- *H:* 0.5 is simply a bad fixed learning rate. The opponent was weak.

(3) The loss of the finished network on the *unchanged* training photos, and the loss that's possible at all (or at least the one of a larger network). (4) Move the objects in the test photos to the edges, and draw the accuracy against the distance from the middle.
