# 20 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $p - y$: the probability minus the truth (project 06, Section 3).
2. $AB$ has 5 rows and 2 columns. $BA$ doesn't exist, because 2 and 5 don't fit together.
3. Larger. The loss falls if the weight rises.

## 1. The forward pass

**1.1** (a) For the first bed, "too dry" is silent, and "too wet" is 2.5. The score is $2 - 5 = -3$, so 5 %. For the second one, "too dry" is 0.5, the score is 1, so 73 %. (b) The score is positive as long as the two differ by less than 1. (c) A strip along the diagonal, between two parallel lines: water = warmth + 1 and water = warmth − 1. (d) $e$ to the power gives 7.39, 2.72 and 0.37, together 10.48. So 70.5 %, 25.9 % and 3.5 %. If the third was right, the loss is $-\ln 0.035 = 3.35$. (e) $20 \cdot 7 = 140$ in the first layer and $4 \cdot 21 = 84$ in the second, together 224. The tables have the shapes 6 × 20 and 20 × 4.

**1.2** (a) Nothing. The factor $e^5$ appears above and below. (b) $-\ln 0.25 = 1.39$. (c) The second table is lying on its side: one row per neuron instead of one column. It has to be transposed.

## 2. The backward pass

**2.1** (a) "too dry" is 0 and "too wet" is 1. The score is $2 - 2 = 0$, the probability 50 %, and the loss $-\ln 0.5 = 0.69$. (b) Score: $0.5 - 0 = 0.5$. Both detectors: $0.5 \cdot (-2) = -1$. (c) In front of the score: 0 for "too dry", $0.5 \cdot 1 = 0.5$ for "too wet", and 0.5 for the bias. In front of "too dry": 0 and 0. In front of "too wet": $-1 \cdot 0 = 0$ for the warmth and $-1 \cdot 1 = -1$ for the water. (d) "too dry" was silent, so its gate is closed, and no blame gets through. "too wet" was active, but the warmth is 0. A screw that's multiplied by zero changes nothing if you turn it. (e) The weight of "too wet" becomes −2.05, the bias 1.95, and the weight of the water 1.1. So "too wet" is now 1.1, and the score is $1.95 - 2.05 \cdot 1.1 = -0.31$. The network says 42 % instead of 50 %.

**2.2** (a) $2 \cdot 3 + 5 \cdot (-1) = 1$. So $z$ also grows by 0.1. (b) The third one: if several paths meet, you add up. (c) At every neuron of the first hidden layer. It sends its value to all the neurons of the second one, so it gets blame back from all of them.

## 3. The check

**3.1** (a) True: $3 \cdot 4 = 12$. One-sided: $(9.261 - 8)/0.1 = 12.61$. Two-sided: $(9.261 - 6.859)/0.2 = 12.01$. (b) 5.1 % and 0.083 %. With $h = 0.01$, the first one becomes ten times as small (0.5 %), and the second a hundred times (0.0008 %). (c) The third derivative is zero, so there's no error term. Or directly: $(w + h)^2 - (w - h)^2 = 4wh$, and divided by $2h$, that's exactly $2w$. (d) A factor of 2. And it can only be in the very last step for this layer, where the blame is multiplied by the values. If the blame itself were wrong, all the layers in front of it would be wrong too. (e) Whether one of the neurons is very close to its fold for one of the examples. Try a smaller wiggle, or other examples.

## 4. The training

**4.1** (a) $\ln 5 = 1.61$. (b) $1200/50 = 24$ steps per epoch, so 192. (c) The noise is halved, and there's only a quarter of the steps. (d) $40 \cdot 0.01 = 0.4$. (e) The network isn't fresh, because it still has the weights from an earlier run. Or the loss is divided twice by the batch size: with 80 examples, 1.61 becomes 0.02. (A leak in the inputs is *not* an explanation. Before the first step, the network couldn't use it yet.) (f) The learning rate: make it 3 or 10 times as small.

## 5. The framework

**5.1** (a) The tape: $a = x \cdot x = 9$, $b = 2x = 6$, $y = a + b = 15$. Backwards: $y$ has 1, $a$ and $b$ also have 1. $x$ gets $3 + 3$ from $a$ (it's used twice there), and 2 from $b$. Together 8. And $2x + 2$ is 8 too. (b) 2, 3 and 2. The third step is wrong: the true gradient is −1, and the program uses +2. (c) 98.2 % and 1.8 %. The softmax of 0.982 and 0.018 is 72 % and 28 %. The network can't express certainty any more. With two answers, it never gets past 73 %, so the loss can't fall below 0.31. That's how you recognize this mistake: the loss gets stuck at a strange value. (d) For example: "With three starts each, both got about 97.2 % on average. The difference is much smaller than the scatter between the starts."

## 6. The knobs

**6.1** (a) $2/4 = 0.5$ is the limit, and $1/4 = 0.25$ gets there in one step. (b) The factor is 0.6, so 1.8, then 1.08, then 0.65. (c) The factor is $1 - 0.4 \cdot 0.04 = 0.984$. It takes $\ln 0.1/\ln 0.984 = 143$ steps. (d) An input with numbers ten times as large makes its direction a hundred times as steep. Then it dictates a tiny learning rate, and all the other directions creep. With equal scales, the steepness is similar everywhere. (e) With a batch of 512, the network has made only a sixteenth of the steps. Compare with the same number of steps or the same time, and look for a good learning rate for each of them.

**6.2** (a) The second series. The first three values are practically the same experiment. (b) Two are enough to *describe* the strip, but not to *find* it reliably. It's a problem of the training, not of the size. (c) A smaller learning rate, or a larger batch.

## 7. The start

**7.1** (a) $\sqrt{2/50} = 0.2$ and $\sqrt{2/200} = 0.1$. (b) $\sqrt{100 \cdot 0.15^2/2} = 1.06$ per layer. After 30 layers, that's $1.06^{30}$, so almost 6. (c) 0.25, 0.105 and 0.0025. After five layers, $0.105^5 = 0.000013$ is left. (d) The signal is already tiny before the first layer, so all sums are nearly zero. And because the gradient of a weight is the blame times the input, the first weights hardly move. Remedy: bring each electrode to the mean 0 and the spread 1, with the numbers from the training data. (e) No. The weights are already different, so the neurons calculate different things and get different blame.

## 8. The brakes

**8.1** (a) $0.2 \cdot 0.005 = 0.001$, so 0.1 % per step. After 1,000 steps, 37 % is left. (b) 48, and they're multiplied by $1/0.75 = 1.33$. (c) Without dropout, it's 6. In the first case, $2 \cdot (1 + 0) = 2$, and in the second one $2 \cdot (2 + 3) = 10$. So a single step can be far off, but on average over all coin tosses, it's 6 again. (d) B, because it has the lowest loss in validation. C has the smallest gap, but it's bad at both. (e) The answer is a bit different each time.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) $\text{ReLU}(x) - 2 \text{ReLU}(x - 1) + \text{ReLU}(x - 2)$. At $x = 3$, for example, it gives $3 - 4 + 1 = 0$. (2) $\text{ReLU}(x - 3) - 2 \text{ReLU}(x - 5) + \text{ReLU}(x - 7)$. (3) Nine, plus a constant. One starts the first piece, and each of the eight points in between needs one bend. (4) Only that such weights *exist*. Not that the training finds them, and not how the curve behaves between the points. And with many inputs, you'd need an astronomical number of tents.

**2.3** (1) Two paths lead from $y$ to $x$: one through the layer and one around it. So the blame of $x$ is the blame of $y$ times $(1 + f'(x))$. (2) The complete blame of $y$. (3) Without the detour, $0.5^{10} = 0.001$. With it, $1.5^{10} = 58$. So now it rather grows, and that's why such networks usually start with small weights in the layers. (4) The blame always has a free way to the front. And a layer that hasn't learned anything yet does no harm, because it just passes on its input.

**3.2** (1) The slopes are 1 and 2. (2) One-sided: about 0.00000001, with an error of $5 \cdot 10^{-9}$. Two-sided: about 0.000003, with an error of around $10^{-12}$. (3) With 7 digits: about 0.0003 (error 0.0002) and 0.003 (error 0.00001). (4) The derivative of $h^2 + \varepsilon/h$ is zero if $2h = \varepsilon/h^2$. So $h = (\varepsilon/2)^{1/3}$. With $\varepsilon = 10^{-16}$, that's 0.000004, and with $6 \cdot 10^{-8}$, it's 0.003. Both fit.

**4.2** (1) $1.39 = \ln 4$: it hasn't learned anything at all. The learning rate is much too small, all weights are zero, or the blame doesn't arrive. Test: look at the size of the gradient in each layer. (2) The starting weights are too large: the network begins with strong and wrong opinions. Test: look at the scores before the first step. (3) These two don't go together. 25 % is pure guessing with 4 answers, so the accuracy is probably calculated wrongly, for example with answers in a different order. Test: calculate it by hand for ten examples. (4) The order is the same in each epoch, or the data are even sorted. At the end of an epoch, the network has adapted to the last examples. Test: shuffle before every epoch.

**5.2** (1) $ab = -2$, $s = ab + c = 1$, $s^2 = 1$, $L = 1 + b = 0$. (2) $L$ and $s^2$: 1. $s$: $2s = 2$. $ab$ and $c$: 2. So $a$ gets $2 \cdot b = -2$, $c$ gets 2, and $b$ gets $2 \cdot a + 1 = 5$. (3) Two blames arrive at $b$: 4 through the product, and 1 directly from the end. You add them. (4) $L$ is 0.54 for $b = -0.9$, and −0.46 for $b = -1.1$. So $1.0/0.2 = 5$. It's exact, because $L$ is a parabola in $b$.

**6.3** (1) From 0.02 on. That's $2/100$, as the rule says: the steepest direction decides. (2) About 270. (3) About 60 to 75, and this works for many learning rates, from 0.005 to 0.03. (4) In the steep direction, the steps go to and fro, and in the memory, they cancel. In the flat direction, all gradients point the same way, and they add up, as with a ball that rolls faster and faster.

**7.2** (1) For $c = 1.41$, so $\sqrt{2}$. That's He. With $c = 1$, only 0.0009 was left, and with $c = 2$, the signal was 680 times as large. (2) tanh never gives more than 1. With a large $c$, the neurons are all at the edge instead, where the slope is almost zero. So the blame vanishes. (3) The size is always about 0.5, because a sigmoid gives numbers between 0 and 1. But the differences between the examples had fallen below 0.00000002 in all cases. (4) In the end, both kinds of plants look the same. A signal with a good size can still be without any information.

**8.2** (1) 100 % in training, and 49 % with new examples. (2) With 0.01, it still learns all of them by heart. The loss with new examples falls from 3.4 to 1.3, but the accuracy stays at 50 %. With 0.1, it only gets 68 % in training, and the loss with new ones is 0.72. (3) With dropout, it also reaches 100 % in training. (4) Such a paper shows nothing. And somebody who always says "50 %" has a loss of 0.69. So a network that has learned nonsense by heart is *worse* than one that knows nothing, because it's sure of itself.

## Extra hard

**2.4** (1) From the loss: $500 \cdot 500 + 500 \cdot 1000 = 750{,}000$. From the inputs: $500 \cdot 500 \cdot 1000 + 500 \cdot 1000$, so about 250 million. That's more than 300 times as much. (2) At the loss, there's only one number. So on the way back, you carry a single row with you, and not a whole table. (3) If there are few inputs and many results. For example, you want to know how one single screw changes a thousand measurements. (4) The values in front of every weight, and which gates were open. That grows in proportion to the number of layers, and to the batch size. (5) Keep only the values of every tenth layer, for example. On the way back, calculate the missing ones again from there. This costs about one more forward pass.

**6.4** (1) From the second formula: $\eta u_t = w_{t-1} - w_t$. Put this into the first one: $w_{t+1} = w_t - \beta(w_{t-1} - w_t) - \eta a w_t$. Sorted, that's the claim. (2) $r^2 - (1 + \beta - \eta a) r + \beta = 0$. The product of the two solutions is $\beta$. (3) Two conjugate complex numbers have the product $\lvert r \rvert^2$. So $\lvert r \rvert = \sqrt{\beta}$, no matter how large $a$ is, as long as the solutions are complex. (4) $\ln 0.1/\ln(99/101) = 115$ steps and $\ln 0.1/\ln(9/11) = 11.5$, so 12 steps. (5) Without memory, the number of steps grows with $\kappa$, so about 11,500. With memory, it grows with $\sqrt{\kappa}$, so about 115.

**7.3** (1) An input sends its value into all $n_{\text{out}}$ neurons. So its blame is a sum of $n_{\text{out}}$ products: weight times blame, and half of them are zero because the gate is closed. The variances add up to $n_{\text{out}} s^2/2$ times the squared size. (2) $s^2 = 2/n_{\text{out}}$. Both directions fit only if the layer has as many inputs as neurons. (3) Each layer has the factor $n_{\text{out}}/n_{\text{in}}$: $\frac{500}{1000} \cdot \frac{250}{500} \cdot \frac{125}{250} \cdot \frac{10}{125} = 0.01$. So the blame at the front is a tenth as large as at the end. (4) Everything in between cancels, and $n_{\text{last}}/n_{\text{first}}$ is left. So it's one fixed factor that doesn't get worse with more layers. That's harmless. (5) It's one divided by the mean of $n_{\text{in}}$ and $n_{\text{out}}$. The 2 comes from this mean. The formula was made for functions that don't cut off half of the signal.

**8.3** (1) The mean is $(1 - p) \cdot \frac{1}{1-p} = 1$. The average of $m_i^2$ is $\frac{1}{1-p}$, so the variance is $\frac{1}{1-p} - 1 = \frac{p}{1-p}$. (2) The average of the square is the square of the average plus the variance. The average of the prediction is the one without dropout. And because the coin tosses are independent, the variances of the parts add up: each has $w_i^2 x_i^2 \frac{p}{1-p}$. (3) Like weight decay. But here, each weight has its own brake, and it's stronger if the input is large. (4) Weight decay pulls the weight towards zero, because it's seldom needed. Dropout hardly brakes it at all, because $x_i^2$ is nearly always zero. So rare but important inputs may keep a large weight. (5) The model now needs a weight that's ten times as small. With weight decay, the punishment becomes a hundred times as small. With dropout, $w_i^2 x_i^2$ stays the same, so nothing changes.

**8.4** (1) B. $\ln 8$ is 2.08. So the start is right, and learning by heart shows that the program can learn at all. (2)
- *A:* The loss can also fall with a wrong gradient. The check has found something, and now it has to be explained.
- *C:* With such a tiny wiggle, the result consists almost only of rounding errors.
- *D:* With 256, there were 16 times fewer steps, and the learning rate fits only one of the two.
- *E:* It was one run each. A difference of 0.7 points can come from the start alone.
- *F:* A small gap isn't the goal. Perhaps the network is now bad at both.
- *G:* Without folds, twenty layers are the same as one.
- *H:* That's the twins from Section 7.1: they all had the same start.

(3) With the same number of steps or the same time, with a learning rate that was searched for each batch size, and with several starts. (4) It's enough if the direction is roughly right, or if the other layers learn correctly and make up for the wrong one.
