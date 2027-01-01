# 20 — Concepts: A network built by hand

Companion to [the brief](20_neural-networks-mnist-digit-classification.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

Neural networks have only one new idea, and it's smaller than its reputation: many simple parts in a row, and a rule that says how much each part was to blame for a mistake. From earlier projects, you need logistic regression and its gradient ([project 06, Section 3](../06_logistic-regression-customer-churn/CONCEPTS.md)) and Ridge ([project 12, Section 3](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md)).

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it first |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Forward pass | What does a network calculate? | detectors, folds, softmax, shapes | 1 |
| 2 Backward pass | Who's to blame, and how much? | chain rule, walking backwards | 2 |
| 3 Gradient check | Is my formula right? | wiggling, rounding errors | 3 |
| 4 Training | How does it learn? | first loss, batches, loss curves | 4 |
| 5 Framework | Does the machine do the same? | automatic derivatives, two kinds of "the same" | 5 |
| 6 Three knobs | What does each knob do? | learning rate, batch size, width | 6 |
| 7 Start and fold | Why does it matter where you begin? | twins, size of the signal, vanishing gradient | 7 |
| 8 Brakes | Understood, or learned by heart? | weight decay, dropout, the gap | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | 2.2 | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | 6.2 | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A logistic regression has the score $z$, the probability $p = \sigma(z)$ and the log loss. What's the derivative of the loss with respect to $z$?
2. ✏️ $A$ has 5 rows and 3 columns, and $B$ has 3 rows and 2 columns. Which shape does $AB$ have? And $BA$?
3. ✏️ The derivative of the loss with respect to a weight is −3. Should the weight become larger or smaller?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Everything here, with patience | Michael Nielsen, *Neural Networks and Deep Learning* (free online) | Chapters 1 to 3 |
| Backpropagation in pictures | 3Blue1Brown, videos on neural networks | the two about backpropagation |
| Automatic derivatives, from zero | Andrej Karpathy, the video lecture about *micrograd* | all of it |
| Starting weights | He et al. (2015), *Delving Deep into Rectifiers* | Section 2.2 |
| The textbook | Goodfellow, Bengio & Courville, *Deep Learning* (free online) | Chapters 6 to 8 |

---

# Part B — Concepts

**The example.** Tomas has a greenhouse with many small beds. For each plant, he writes down two numbers: how *warm* it is there, and how much *water* it gets. Both are measured as the distance from normal: −2 means very cool or very dry, 0 is normal, and +2 very hot or very wet. A plant grows well if the water fits the warmth. In a hot bed with little water, it dries out. In a cool bed with a lot of water, it rots.

---

## 1. What does a network calculate?

*prepares **Milestone 1***

### 1.1 Why one line isn't enough

**The question.** Tomas wants to predict from the two numbers whether a plant will grow. Can a logistic regression do this?

It draws one straight line: on one side, it says "grows", on the other, it says "dies". But look at his plants:

![Scatter plot of plants over warmth and water. The plants that grow lie in a diagonal strip in the middle. Above it, with too much water, they rot. Below it, with too little water, they dry out.](img/strip.svg)

The good plants lie in a strip in the *middle*. No single line has all of them on one side. In my simulated greenhouse, a model with one line was right in only 45 % of the cases, so it was no better than guessing.

What would help? *Two* lines, one on each side of the strip. And something that combines them.

### 1.2 Neurons are detectors

Let's build this by hand. The first detector is called "too dry". It measures how much the warmth ($x_1$) exceeds the water ($x_2$). If it doesn't, the detector stays silent and says 0:

$$h_1 = \max(0, x_1 - x_2)$$

Cutting off everything below zero has a name: **ReLU**. You can think of a sheet of paper that's flat on one side and rises on the other, with a fold in between. The second detector is called "too wet", and it looks the other way: $h_2 = \max(0, x_2 - x_1)$.

Now we need the answer. It starts with an optimistic 2, and each detector takes points away:

$$z = 2 - 2 h_1 - 2 h_2$$

The sigmoid turns this score into a probability, as you know it from logistic regression. Let's try it:

| Warmth | Water | too dry | too wet | Score | grows |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 2 | 88 % |
| 2 | 0 | 2 | 0 | −2 | 12 % |
| −1 | 1 | 0 | 2 | −2 | 12 % |
| 1 | 0 | 1 | 0 | 0 | 50 % |

That's a complete neural network. The detectors are called **hidden neurons**, and several of them next to each other form a **layer**. Each neuron has one weight per input (here 1 and −1) and a constant, the **bias** (here 0 for the detectors, and 2 for the answer).

In a real network, nobody tells the neurons what to detect. They find it out themselves. Section 2 shows how.

### 1.3 Without the fold, everything collapses

Is the ReLU really necessary? Let's leave it out. Then the detectors just pass on their sums, so $h_1 = x_1 - x_2$ and $h_2 = x_2 - x_1$. The answer becomes $z = 2 - 2(x_1 - x_2) - 2(x_2 - x_1) = 2$. Always! The two cancel each other.

That's no accident. A sum of sums is only a sum again. You can stack a hundred layers without a fold, and they can't do more than a single one: draw one line. Only the fold makes several layers worth it. And with enough folds, you can bend a flat sheet into almost any shape. (This is the universal approximation theorem in one sentence. It doesn't say how many folds you need, or whether the training finds them.)

### 1.4 More than two answers

Tomas also wants to know *why* a plant will die. So there are three answers: "grows", "dries out" and "rots". Then the last layer has three neurons, and each gives its answer a **score**. Let's say that the scores are 1, 3 and 0.

How do these become probabilities? They must be positive, and add up to 1. This takes two steps. First, $e$ to the power of each score: 2.7, 20.1 and 1. Now they're all positive. Then divide by their sum, 23.8. That makes 11 %, 84 % and 4 %. This is the **softmax**:

$$p_k = \frac{e^{z_k}}{\sum_j e^{z_j}}$$

Here, $z_k$ is the score of the answer $k$, and the sum goes over all answers. If you add the same number to all scores, nothing changes, because the same factor appears above and below. That's useful in practice: $e^{1000}$ is too large for a computer. So you first subtract the largest score from all of them.

The loss is the one from project 06: minus the logarithm of the probability that the network gave to the *right* answer. If the plant did dry out, the loss is $-\ln 0.84 = 0.17$. If it rotted, it's $-\ln 0.042 = 3.2$. This is called **cross-entropy**.

### 1.5 Many plants at once

Nobody feeds in the plants one by one. You write them into a table $X$: one row per plant, and one column per measurement. The weights of a layer become a table too: one row per input, one column per neuron. Then a single matrix multiplication calculates all the sums for all the plants.

The shapes have to fit together like dominoes: (plants × 2) · (2 × 8) = (plants × 8). If they don't fit, you've made a mistake. If they do fit, it can still be wrong, but you've excluded many mistakes.

How many numbers does a network have? Each neuron has one weight per input and one bias. So 2 → 8 → 3 has $8 \cdot 3 + 3 \cdot 9 = 51$.

**In BCI:** the inputs aren't warmth and water, but for example the power of 22 electrodes in several bands. A detector there could be "the power falls on the left *and* rises on the right".

**🔒 Milestone 1 — your forward pass.** Which shape does each table have on the way from the image to the ten probabilities? How many numbers does your network have, and which layer has most of them? Which property must every row of the output have? And with which tiny network, with weights that you set by hand, can you check your code against a result on paper?

**A reviewer would ask:** "What does your softmax do with scores as large as 1,000?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Use the network from Section 1.2. (a) Calculate the probability of "grows" for a bed with the warmth −2 and the water 0.5, and for one with 1.5 and 1. (b) How far may the water be away from the warmth, so that the network still says more than 50 %? (c) Draw the area in which it says "grows" into a sketch with the two axes. (d) Calculate the softmax of the scores 2, 1 and −1. What's the loss if the third answer was right? (e) A network has 6 inputs, 20 hidden neurons and 4 answers. How many numbers does it have, and which shapes do its two weight tables have?

**✏️ Exercise 1.2** · *Milestone 1 · quick* — (a) All three scores become larger by 5. What happens to the probabilities? (b) The network gives the right answer 25 %. What's the loss? (c) Your computer refuses to multiply a table of the shape 32 × 64 by one of the shape 10 × 64. What has probably happened?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 (Part D).

---

## 2. Who's to blame, and how much?

*prepares **Milestone 2***

### 2.1 Turning one screw

**The question.** A bed has the warmth 2 and the water 0.5. The network says 27 % for "grows". But the plant grew wonderfully! So something in the network is wrong. It contains nine numbers. Which of them should change, and in which direction?

Think of every number as a screw. Turn one of them a tiny bit, and watch how much the loss changes. The ratio of these two changes is the **derivative** of the loss with respect to this screw. If it's positive, turning up makes things worse, so you turn down. All the derivatives together are called the **gradient**.

You could do exactly this: turn each screw one after the other, and calculate the loss each time. With nine screws, that's fine. But with 100,000, you'd need 100,000 forward passes for a single step of learning. There's a far better way.

### 2.2 Gears

Let's follow one screw on its way to the loss. We take the weight of the warmth in the detector "too dry". It's 1 at the moment. Suppose that you turn it up by 0.01:

1. The detector rises by 0.02, because the weight is multiplied by the warmth, which is 2. *Factor 2.*
2. The score falls by 0.04, because the detector counts −2 in the answer. *Factor −2.*
3. The loss rises by 0.029. From project 06, you know that the factor is here $p - y$, so $0.27 - 1 = -0.73$.

Together: $2 \cdot (-2) \cdot (-0.73) = 2.92$. So if you turn the screw up by 0.01, the loss rises by about 0.029. That's all that the **chain rule** says: with gears in a row, you multiply the ratios.

### 2.3 Walking backwards

Now the second weight in the same detector, the one of the water. Its first factor is 0.5 instead of 2, and everything after it is *the same*: $0.5 \cdot (-2) \cdot (-0.73) = 0.73$. So you'd calculate the same product again and again.

That's the trick of **backpropagation**. Start at the loss and walk backwards. At each place, write down one number: how strongly does the loss change if the value *here* changes? Let's call it the **blame** of this place.

| Place | Its blame | How it's calculated |
|---|---|---|
| score | −0.73 | $p - y$ |
| too dry | 1.46 | −0.73 times the weight −2 |
| too wet | 1.46 | −0.73 times the weight −2 |

And now every screw is easy: the blame at its end, times the value at its beginning.

| Screw | Gradient | How it's calculated |
|---|---|---|
| too dry → score | −1.10 | −0.73 · 1.5 |
| too wet → score | 0 | −0.73 · 0 |
| bias of the score | −0.73 | −0.73 · 1 |
| warmth → too dry | 2.92 | 1.46 · 2 |
| water → too dry | 0.73 | 1.46 · 0.5 |
| warmth → too wet | 0 | the gate is closed |
| water → too wet | 0 | the gate is closed |

What does "the gate is closed" mean? The detector "too wet" was silent for this plant. If you turn its screws a tiny bit, it's still silent. So nothing changes, and the gradient is zero. The fold lets the blame through if the neuron is active, and blocks it if it's silent.

So there are only four rules:

1. **Through a weight:** multiply by the weight.
2. **Through a fold:** multiply by its slope. For a ReLU, that's 1 (active) or 0 (silent).
3. **If several paths meet:** add up their blames.
4. **For a screw:** the blame at its end times the value at its beginning.

One walk forwards and one walk backwards give you *all* the derivatives, no matter whether there are nine or a hundred million.

### 2.4 The step

The gradient points uphill. So you go the other way, by a small step:

$$w \leftarrow w - \eta \frac{\partial L}{\partial w}$$

Here, $w$ is a screw, $\frac{\partial L}{\partial w}$ its gradient, and $\eta$ (eta) the **learning rate**, for example 0.1. So the weight of the warmth goes from 1 to 0.71, the weight of "too dry" from −2 to −1.89, and the bias from 2 to 2.07. After this single step, the network says 60 % instead of 27 % for this bed, and the loss has fallen from 1.31 to 0.51.

In words: the detector "too dry" has become less sensitive, because it gave a false alarm. What this step *doesn't* tell you is whether it was good for the other beds. That's why you average over many plants (Section 4).

**In BCI:** this rule is the reason why networks can learn directly from the raw EEG. If every step from the signal to the answer has a slope, the blame can travel back to the very first filter. Then the filter itself becomes a screw. That's how EEGNet learns its filters.

**🔒 Milestone 2 — your derivation.** Five steps, in this order:

1. The end: what's the derivative of the cross-entropy with respect to each *score*, if there's a softmax in between? Try it with two answers first. What must come out, if you compare it with project 06?
2. One layer further back, for a whole table of images: you have the table of blames, and the table of values in front of the weights. Which one do you have to transpose, so that the result has exactly the shape of the weights?
3. Where do the gradients of the biases come from?
4. Which tables from the forward pass do you need again? So what must your forward pass keep?
5. Build the greenhouse network from Section 1.2 in your code, with two answers whose scores are 0 and $z$. Do you get the numbers from the tables above?

**A reviewer would ask:** "Where does the number of images come into your formulas, and why exactly there?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — A bed has the warmth 0 and the water 1, and the plant died ($y = 0$). Use the original network from Section 1.2. (a) Calculate the two detectors, the score, the probability and the loss. (b) Walk backwards: what's the blame of the score and of both detectors? (c) Calculate the gradients of the two weights and of the bias in front of the score, and of all four weights in front of the detectors. (d) Two of the zeros in (c) have different reasons: one weight has a closed gate, and the other one doesn't. Which reasons are these? (e) Take one step with the learning rate 0.1. Which probability does the network give now?

**✏️ Exercise 2.2** · *Milestone 2 · quick* — A number $x$ goes into two places: $a = 3x$ and $b = -x$. Then $z = 2a + 5b$. (a) Use the rules to calculate by how much $z$ changes if $x$ grows by 0.1. (b) Which of the four rules did you need for this that isn't necessary with a single chain? (c) Where in a network with two hidden layers does this happen?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. Is my formula right?

*prepares **Milestone 3***

### 3.1 The wiggle

**The question.** A wrong gradient usually doesn't crash the program. The network just learns a bit worse, and you never find out why. How can you be sure?

With the slow way from Section 2.1! Turn one screw a little, and measure the change of the loss. It's much too slow for learning. But as a test, it's perfect, because it needs no derivation at all:

$$\frac{L(w + h) - L(w)}{h}$$

Here, $h$ is the size of the wiggle. For our screw and $h = 0.01$, this gives 2.940. Your formula said 2.924. Close, but not the same. It gets much better if you wiggle in *both* directions:

$$\frac{L(w + h) - L(w - h)}{2h}$$

Now you get 2.9241 instead of 2.9242. Why is this so much better? The loss isn't a straight line, it's curved. If you only go to the right, the curve pulls the value up, and this error gets into your result. If you go in both directions, the curve pulls up on both sides by the same amount, and it cancels in the difference. Only a much smaller error is left.

In formulas (Taylor): $L(w + h) = L + h L' + \frac{h^2}{2} L'' + \frac{h^3}{6} L''' + \dots$ With $-h$, only the odd terms change their sign. So in the one-sided version, $\frac{h}{2} L''$ is left as an error, and in the two-sided one only $\frac{h^2}{6} L'''$. If $h$ becomes ten times as small, the first error shrinks by a factor of 10, and the second by a factor of 100.

### 3.2 Not too small

So let's take $h = 0.000000000001$? That's a bad idea:

![Line chart of the relative error of both versions against the size of the wiggle. Both errors fall at first, the two-sided one much faster. From about 0.000001 on for the two-sided version, and 0.00000001 for the one-sided one, they rise again, because rounding takes over.](img/wiggle.svg)

From a certain point on, the error *grows* again. A computer only stores about 16 digits. If two numbers are almost equal, their difference consists only of the last few digits, and these are rounded. Then you divide by the tiny $h$, and blow up this rounding error.

With two-sided wiggles and 16 digits, something around 0.00001 is good. But frameworks usually calculate with only 7 digits (`float32`). There, the best result that I could reach was an error of one in 100,000, and with $h = 0.000001$, it was already 2 %. So for the check, always switch to double precision (`float64`).

### 3.3 What counts as equal?

Compare the difference with the size of the numbers themselves. This is the **relative error**: the difference, divided by the larger one of the two absolute values. Below 0.000001, your formula is right. Above 0.001, it's almost certainly wrong. And often the size tells you what's wrong: 0.5 means that a factor of 2 is missing, and 2 that the sign is wrong.

Two things can trick you:

- **The fold.** If a detector is extremely close to its fold, the wiggle reaches across it. Then the two values differ, although your formula is right. So if one out of fifty screws fails, look at whether this has happened.
- **Chance.** If something in the network throws dice (Section 8.3), the loss is different each time. Switch it off for the check.

And there's a limit: the check compares your gradient with *your* loss. If the loss itself is calculated wrongly, the check will happily confirm the right gradient of the wrong function.

**In BCI:** you can test nearly everything that you write yourself in this spirit: with a second way that's slow but simple.

**🔒 Milestone 3 — your check.** Which screws do you test: from which layers, weights and biases, how many? Which precision does your data have, and which one your weights? Why is a network right after the start not always the best one to test? Now build in a mistake on purpose: does your check find it?

**A reviewer would ask:** "Has your check ever found a mistake?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Let $L(w) = w^3$ at $w = 2$. Calculate the true derivative, the one-sided and the two-sided value for $h = 0.1$. (b) Calculate the two relative errors. Which ones do you expect for $h = 0.01$? (c) Why is the two-sided version *exactly* right for $L(w) = w^2$, no matter how large $h$ is? (d) In your check, all the weights of the second layer have the relative error 0.5, and all others 0.00000001. What kind of mistake do you look for, and where? (e) One of 60 screws has the relative error 0.3, and all others are fine. What do you check first?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How does it learn?

*prepares **Milestone 4***

### 4.1 The loss before the first step

**The question.** You start the training, and the first line says: loss 2.7. Is this good or bad?

You can know this in advance! A fresh network has no idea. So it should give every answer roughly the same probability. With Tomas's three answers, that's 1/3, so the loss is $-\ln(1/3) = \ln 3 = 1.10$. With $K$ answers, it's $\ln K$.

If your first loss is much larger, the network starts with strong opinions that are wrong. Then the starting weights are usually too large (Section 7). And if it's much *smaller*, you should be suspicious. How can it know something before it has learned anything?

### 4.2 A handful at a time

Which plants do you use for a step? With all of them, the gradient is exact, but one step takes long. With a single plant, it's fast, but perhaps this one plant was an exception. So you take something in between: a **batch** of, for example, 32 plants. The next step gets the next 32. When all plants have had their turn, one **epoch** is over. Then you shuffle them and begin again.

How noisy is such a gradient? It's an average, so the noise falls with $\sqrt{B}$, where $B$ is the number of plants in the batch. I measured it in the greenhouse: with 16 plants, the error was about as large as the gradient itself. With 64, it was half as large, and with 256 a quarter. So four times as much work only halves the noise. That's why small batches are so popular: many slightly wrong steps are better than a few exact ones.

One detail is important: it must be the **mean** over the batch, and not the sum. With the sum, 32 plants push 32 times as hard. That's the same as a learning rate that's 32 times as large. Nothing crashes, and you only wonder why the training is so nervous. The opposite happens too: whoever divides twice by 32 is crawling.

### 4.3 Reading the curve

| What you see | What it can mean |
|---|---|
| It trembles, but falls | Normal: every batch is different |
| It stays flat from the beginning | Learning rate too small, or the gradient doesn't arrive |
| It falls, then it shoots up or says NaN | Learning rate too large |
| It falls to a value and then no further | The network is too small, or the learning rate is now too large |

And there's a test that saves hours. Before you start a long training, take only 20 plants, and let the network learn them **by heart**. If your program is right, the loss must fall to almost zero. In my simulation, it reached 0.0015 after 3,000 steps. If it doesn't work, there's a mistake somewhere, and you've found out in ten seconds.

**In BCI:** this test is even more valuable with EEG, because there, a network that learns nothing looks the same as a data set in which there's nothing to learn. With the test, you can tell the two apart.

**🔒 Milestone 4 — your training.** Calculate your first loss before you run it. Does it fit? What do you draw: the loss of each batch, an average, or the loss on a fixed set of images? How do you make sure that images and answers are shuffled together? When do you stop? And what would the laziest program get on your data (see project 18)?

**A reviewer would ask:** "Did you first show that it can learn 20 images by heart?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Which loss do you expect at the start with 5 answers? (b) There are 1,200 plants, the batch size is 50, and you train for 8 epochs. How many steps are this? (c) You go from batches of 25 to batches of 100. What happens to the noise of the gradient, and what to the number of steps per epoch? (d) Your program forgot to divide by the batch size of 40. The learning rate is 0.01. Which learning rate does it really use? (e) The first loss with 5 answers is 0.02. Name two possible explanations. (f) The loss falls until step 300, then it's NaN. What do you change first?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. Does the machine do the same?

*prepares **Milestone 5***

### 5.1 The tape

**The question.** In a framework such as PyTorch, you only write the forward pass. Then you call `backward()`, and all the gradients are there. Where do they come from?

It does exactly what you did in Section 2. While it's calculating forwards, it writes a list, like a tape: "this number was made from those two, by multiplication." For each kind of step, it knows the factor for the way back. At the end, it plays the tape backwards and multiplies and adds up the blames.

So it doesn't wiggle, because that would be slow and inexact. And it doesn't derive one big formula on paper either. This third way is called **automatic differentiation**.

Three things surprise everybody once:

- **Gradients pile up.** The framework *adds* new gradients to the old ones. So you have to clear them before every step.
- **The softmax is often already inside the loss.** The usual loss for classification wants the raw scores. If you add a softmax at the end of your network, it's calculated twice. The network still learns, only worse.
- **There are two modes,** one for training and one for using it. Section 8 explains why.

### 5.2 Two kinds of "the same"

**Exactly the same.** Copy your starting weights into the framework, give the same batch to both, and take one step. Then all numbers must agree to about six digits. If they do, your program is right. That's nearly a proof. (Be careful with the shapes: some frameworks store the weights with one row per *neuron* instead of one column.)

**The same on average.** If both start with different random weights, they'll never have exactly the same result. In the greenhouse, twelve networks with the same structure were right in 98.6 % to 99.5 % of the cases. So if your program gets 98.7 % and the framework 99.2 %, this means nothing at all. To compare them, you need several starts on each side.

**In BCI:** papers about decoders often report improvements of one or two points. If each network was trained only once, perhaps they've only compared the luck of two starts.

**🔒 Milestone 5 — your comparison.** Write a list of everything that has to be equal: layers, starting weights, batches, learning rate, loss, number format, and what else? Which of the two kinds of "the same" do you test first? If the numbers differ after one step, how do you find out in which layer it happens?

**A reviewer would ask:** "How much do two runs of the *same* program differ?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Let $y = x \cdot x + 2x$ with $x = 3$. Write the tape: which steps does the framework note down, with which values? Play it backwards. What's the derivative? (b) You forget to clear the gradients. The true gradients of three steps are 2, 1 and −1. Which ones does your program use, and which step goes in the wrong direction? (c) The scores are 4 and 0. Calculate the softmax, and then the softmax of the result. What has happened to the first answer? (d) Your program gets 97.1 %, 97.4 % and 97.2 % with three starts, and the framework 97.5 %, 97.0 % and 97.3 %. What do you write?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. What does each knob do?

*prepares **Milestone 6***

### 6.1 The learning rate: how large are the steps?

**The question.** The learning rate is the most important knob. What exactly happens if it's too large or too small?

Take the simplest valley that there is: $L = \frac{a}{2} w^2$. Its lowest point is at $w = 0$, and $a$ says how steep the walls are. The gradient is $a w$. So one step does this:

$$w \leftarrow w - \eta a w = (1 - \eta a) w$$

So each step multiplies the distance from the lowest point by the same factor, $1 - \eta a$. And now you can see everything:

| $\eta a$ | Factor | What happens |
|---|---|---|
| 0.1 | 0.9 | It creeps: after 20 steps, 12 % of the way is still left |
| 1 | 0 | Perfect: one step, and you're there |
| 1.9 | −0.9 | It jumps to the other side each time, and still creeps |
| 2.1 | −1.1 | Every jump is larger than the one before: it explodes |

So the limit is $\eta \lt 2/a$. The steeper the valley, the smaller your steps must be.

A real network has many directions at the same time. Some are steep, others are flat. The steepest one dictates the learning rate, and in the flat ones, you then creep. That's why the inputs should have the same scale. When I gave the greenhouse network the raw numbers (20 degrees, 3,000 millilitres), it was right in about half of the cases, with each of four learning rates. With scaled inputs, it got 99 %.

In the greenhouse, all learning rates between 0.1 and 3 were fine, 0.003 was too slow, and 10 didn't work at all. So the good range is wide. Search for it in factors of 3 or 10, and not in steps of 0.01.

### 6.2 The batch size: how noisy are the steps?

I trained the same network for 30 epochs with four batch sizes:

| Batch size | Steps | Loss at the end |
|---|---|---|
| 1 | 30,000 | 0.040 |
| 10 | 3,000 | 0.038 |
| 100 | 300 | 0.136 |
| 1,000 | 30 | 0.321 |

So large batches are bad? Look at the second column first. The large batch had only 30 steps! Maybe it isn't worse, but only not finished yet. Whoever compares batch sizes has to decide what's kept equal: the epochs, the steps, or the time on the clock. And the three can give three different winners.

Besides, the knobs are connected. A large batch has a quieter gradient, so it can take a larger learning rate. If you turn only one knob, you may see a disadvantage that would disappear with the other.

### 6.3 The width: how many detectors?

In theory, two hidden neurons are enough for the greenhouse, as in Section 1.2. But does the training find them? I tried each size with twelve different starts:

| Hidden neurons | Average | Worst start |
|---|---|---|
| none | 45 % | 29 % |
| 1 | 70 % | 60 % |
| 2 | 86 % | 59 % |
| 3 | 96 % | 67 % |
| 4 | 99 % | 99 % |
| 16 | 99 % | 99 % |

With two, it works in some of the runs, and in others it gets stuck. For example, both detectors may start on the same side of the strip, and neither of them ever moves to the other side. With a few more, there's nearly always one that starts in a good place. That's one reason why networks are built larger than necessary. The price is the danger of learning by heart (Section 8).

**In BCI:** the data sets are small, so the networks for EEG have few numbers on purpose. And every knob that you turn has to be chosen *inside* the cross-validation (project 09, Section 6).

**🔒 Milestone 6 — your three series.** Which values do you try for each knob, and why in factors? What stays fixed while you turn one? What do you put on the horizontal axis for the batch sizes, and how does this choice influence your conclusion? How many starts do you need per setting, so that you can trust the differences? For each knob, write one sentence: does it change the speed, the end result, or the noise?

**A reviewer would ask:** "Would the order be the same if all runs had had the same number of steps?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — A valley has the steepness $a = 4$. (a) What's the largest possible learning rate, and which one would reach the lowest point in one step? (b) Start at $w = 3$ with the learning rate 0.1. Where are you after one, two and three steps? (c) In a second direction, the steepness is only 0.04. You use the learning rate 0.4. How many steps does it take until a tenth of the distance is left in this direction? (d) The steepness grows with the *square* of the size of an input. Why does it help to bring all inputs to the same scale? (e) "Batch size 512 is worse than 32: after 5 epochs, the loss is higher." What do you answer?

**✏️ Exercise 6.2** · *Milestone 6 · quick* — (a) You have time for three runs. Which learning rates do you try: 0.01, 0.02 and 0.03, or 0.001, 0.01 and 0.1? (b) A network with two hidden neurons fails in 5 of 12 starts. Is two too few? What do you say? (c) The loss trembles strongly, but on average it still falls. Name two knobs that calm it down.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.3 and 🔥 6.4 (Part D).

---

## 7. Why does it matter where you begin?

*prepares **Milestone 7***

### 7.1 Twins

**The question.** The training needs a starting point. Why not simply give all weights the same number?

I tried it out. A greenhouse network had four hidden neurons, and all of them started with the weights 0.5 and 0.5. Also, all four had the same weights towards the answer. After 3,000 steps, the four neurons had these weights:

| Neuron | Warmth | Water |
|---|---|---|
| 1 | 0.604 | 0.666 |
| 2 | 0.604 | 0.666 |
| 3 | 0.604 | 0.666 |
| 4 | 0.604 | 0.666 |

They've learned something, but they're still exactly the same, down to the last digit. The network was right in 63 % of the cases, like one with a *single* hidden neuron. The other three were a waste. And it would have stayed like this for a million steps.

Why? That's the riddle for your milestone, and the four rules from Section 2.3 are all you need. The remedy is easy, though: the starting weights must be *different*, and the simplest way to get different numbers is chance.

### 7.2 Loud and quiet signals

So the weights are random. But how large should they be? Every layer makes the signal louder or quieter. If a layer leaves 70 % of it, then after ten layers, only $0.7^{10} = 3$ % are left.

![Line chart with the typical size of a number in the layers 0 to 10, for four sizes of the starting weights. With 0.20 it grows, with 0.14 it stays the same, with 0.10 it falls slowly, and with 0.01 it falls to a trillionth.](img/layers.svg)

How do you find the right size? Let's calculate it. A neuron adds up $n$ products: weight times input. The weights are random, with the mean 0 and the variance $s^2$. For independent random numbers with the mean 0, the variances add up. So the sum has the variance $n s^2$ times the average of the squared inputs. Then the ReLU cuts off the negative half, and on average, half of the squared size is lost. So each layer multiplies the squared size of the signal by

$$\frac{n s^2}{2}$$

To keep the size, this factor must be 1. This gives

$$s^2 = \frac{2}{n}$$

That's the **He initialization**, where $n$ is the number of inputs of the neuron. With 100 inputs, it's $s = 0.14$. In the picture, this is the perfectly flat line. And you can see how sensitive it is: with 0.10 instead of 0.14, only 3 % of the signal is left after ten layers.

If there's no cutting in half, as with the function tanh, you take $1/n$, or a compromise between the way there and the way back: $2/(n_{\text{in}} + n_{\text{out}})$. This one is called **Xavier** or Glorot.

### 7.3 The way back

The blame also has to travel through all the layers, and at each fold, it's multiplied by the slope. With a ReLU, the slope is 1 or 0. But older networks used the sigmoid in all layers. Its slope is $\sigma(z)(1 - \sigma(z))$. That's at most 0.25, in the middle, and almost 0 at the two ends.

So after ten layers, at most $0.25^{10} = 0.000001$ of the blame is left. In my simulation, it was 0.0000005. With ReLU and He, all of it arrived. This means that the first layers learn a million times more slowly than the last ones. It's called the **vanishing gradient**, and it's the main reason why nobody uses the sigmoid inside of networks any more. (At the very end, for a probability, it's still right.)

The ReLU has its own illness. If a neuron is silent for *every* plant, then no blame gets through to it, and so it will never change again. It's **dead**. This can happen after a step that was much too large.

**In BCI:** an EEG in volts has numbers around 0.00001. For a network, that's a signal that has vanished before it has even reached the first layer. So scale it first, for example with the mean and the spread from the training data.

**🔒 Milestone 7 — your experiments.** First the twins: follow the four rules from Section 2.3 for two neurons that have the same weights in front *and* behind. What's the same for both, step by step? Then set *all* weights to zero, as your task says. Is this the same problem, or is there a second one on top? Write down which gradients are zero in the very first step, and which aren't. Then ReLU against sigmoid: your network isn't deep. How large do you expect the difference to be, and what could you measure, apart from the accuracy, that shows it better?

**A reviewer would ask:** "Did it fail because the weights were *equal* or because they were *zero*? How do you know?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) What's the spread $s$ of the He initialization for a neuron with 50 inputs, and for one with 200? (b) All layers have 100 inputs, and somebody chooses $s = 0.15$ instead of 0.14. By which factor does the signal grow per layer, and after 30 layers? (c) Calculate the slope of the sigmoid at $z = 0$, $2$ and $6$. What's left of the blame after five layers if all neurons are at $z = 2$? (d) You give a network an EEG in volts, and it learns nothing. Explain this with Section 7.2, and name a remedy. (e) Is it a problem if all *biases* start with zero?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Understood, or learned by heart?

*prepares **Milestone 8***

### 8.1 The gap

**The question.** Tomas now has 300 plants with ten measurements each. Eight of them have nothing to do with the growth, for example the number of the bed. And in 5 % of his notes, he made a mistake. A network with 64 hidden neurons gets every single one of these 300 plants right. Is it good?

![Three line charts of the loss over 6,000 steps, for training and for new plants. Without a brake, the training loss goes to zero, and the one for new plants falls at first and then rises to almost 1. With a good brake, both stay low. With too much brake, both stay at about 0.5.](img/gap.svg)

Look at the left picture. The loss in training goes down to zero. For new plants, it only falls for the first 300 steps. Then it rises again, to more than twice the value. From there on, the network isn't learning anything about plants any more. It's learning these 300 notes by heart, with all their mistakes.

Interestingly, it isn't wrong much more often: 82 % right at step 300, and 81 % at the end. But it's more and more *sure*, even when it's wrong, and the logarithm in the loss punishes this hard.

### 8.2 Brake 1: shrink every weight a little

You know this brake from Ridge (project 12): large weights cost something extra, $\frac{\lambda}{2} \sum w^2$. What does this do in a single step? The gradient of this term is $\lambda w$. So the step becomes

$$w \leftarrow (1 - \eta \lambda) w - \eta \frac{\partial L}{\partial w}$$

First, every weight shrinks a bit, and then it learns as before. Whoever isn't needed for anything slowly disappears. That's why it's called **weight decay**. With $\eta = 0.1$ and $\lambda = 0.01$, a weight loses 0.1 % per step. After 693 steps without any use, half of it is left.

### 8.3 Brake 2: switch off some neurons

**Dropout** is stranger. In each step of the training, every hidden neuron is switched off with the probability $p$, by chance. So no neuron can rely on a certain partner, because this partner may be missing in the next step. Each one has to be useful on its own.

But if half of the neurons are missing, only half as much arrives at the next layer. To keep the size right, the others are multiplied by $1/(1 - p)$, so by 2 in this case.

And later, when a new plant arrives? Then all of them are there, and nothing is multiplied. So the network has two modes, one for training and one for using it. Whoever forgets to switch gets an answer with dice in it.

There's another way to see it. Each step trains a different, smaller network. In the end, you use something like the average of all of them. So dropout is a relative of the random forest (project 08, Section 6).

### 8.4 Which one helps?

| Brake | Loss in training | Loss, new plants | Right, new plants |
|---|---|---|---|
| none | 0.006 | 0.96 | 81 % |
| none, stopped at step 300 | 0.22 | 0.45 | 82 % |
| weight decay 0.01 | 0.16 | 0.38 | 86 % |
| weight decay 0.03 | 0.30 | 0.35 | 89 % |
| weight decay 0.1 | 0.47 | 0.50 | 87 % |
| dropout 0.5 | 0.13 | 0.56 | 86 % |
| weight decay 0.01 and dropout 0.2 | 0.19 | 0.36 | 87 % |

Look at the line with the weight decay of 0.1. There, the **gap** between the two losses is the smallest of all: 0.03. And still, it isn't the best network. So a small gap isn't the goal! The goal is a low loss for *new* plants. A network that always answers "no idea" has no gap at all.

And don't forget: the strength of the brake is a knob too. You choose it with validation data, and the test data stay closed until the very end.

**In BCI:** with 200 trials per person, a network is always in the left picture. That's why EEG networks use strong dropout, and why a simple LDA with shrinkage is so hard to beat. So first the simple model, then the network, and a fair comparison between them (project 09, Section 5). If the network doesn't win, that's a result too.

**🔒 Milestone 8 — your brakes.** Does your network have a gap at all? If not, a brake can't show anything: how do you create a situation in which it learns by heart? Which strengths do you try, and on which data do you choose between them? Which numbers do you report: the gap, the loss, the accuracy? And for how many starts?

**A reviewer would ask:** "Is the gap smaller because the network got better on new images, or because it got worse on the old ones?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) With $\eta = 0.2$ and $\lambda = 0.005$, how much does a useless weight shrink per step, and what's left of it after 1,000 steps? (b) A layer has 64 neurons and a dropout of 0.25. How many of them are active on average, and by what are they multiplied? (c) A neuron adds up the four values 2, 1, 0 and 3, all with the weight 1. Calculate the sum with a dropout of 0.5, if the first and the last one are missing, and if the two in the middle are missing. Compare with the sum without dropout. (d) Three networks have these losses for training and validation: A 0.02 and 0.60, B 0.25 and 0.31, C 0.55 and 0.56. Which one do you take, and why not C? (e) You've forgotten to switch off the training mode before the test. What do you notice if you ask the same image twice?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2, 🔥 8.3 and 🔥 8.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why can't a network without folds do more than a single line? (§1)
2. What does the softmax do, and why may you subtract the same number from all scores? (§1)
3. What's the chain rule, in the picture of the gears? (§2)
4. Why do you walk backwards and not forwards? (§2)
5. When does a neuron get no blame? Name two situations. (§2, §7)
6. Why is the two-sided wiggle better, and why mustn't it be too small? (§3)
7. Which loss do you expect before the first step? (§4)
8. Which test shows within seconds whether your program can learn at all? (§4)
9. What does a framework write down during the forward pass? (§5)
10. From which learning rate on does it explode, and why? (§6)
11. Where does the 2 in the He initialization come from? (§7)
12. Why is a small gap not the goal? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **The tent.** You have one input $x$ and as many ReLUs as you like.

1. Build a tent: 0 up to $x = 0$, then rising to 1 at $x = 1$, falling to 0 at $x = 2$, and 0 from there on. You need three ReLUs.
2. Now a tent between 3 and 7 with the height 2.
3. With such tents next to each other, you can copy any curve. How many ReLUs do you need for a curve through 10 points, connected by straight lines?
4. What does this construction *not* say about training?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **The detour.** In some networks, a layer gets a second path around it: $y = x + f(x)$.

1. How does the blame of $x$ depend on the blame of $y$? Use the four rules.
2. What arrives at $x$ if the layer $f$ is completely silent, so its slope is 0?
3. Ten ordinary layers each have the slope 0.5. What's left of the blame at the front? And what if each of them has a detour?
4. Why has this small change made networks with a hundred layers possible?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **The valley of the errors.** Calculate the derivative of $\sin x$ at $x = 1$ with wiggles from 0.1 down to 0.0000000000001. The true value is $\cos 1$.

1. Draw the relative error for the one-sided and the two-sided version, both axes logarithmic. Read off the slopes of the two straight parts.
2. Which $h$ is best for each of them, and how small does the error get?
3. Repeat it with `float32`.
4. The error is roughly $h^2$ from the curve plus $\varepsilon/h$ from rounding, where $\varepsilon$ is the last digit that the computer stores. Derive the best $h$ for the two-sided version. Does it fit?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **The doctor.** Four networks for a task with 4 answers come to your practice. Give a diagnosis and one test for each.

1. The loss starts at 1.39 and is still at 1.39 after 2,000 steps.
2. The loss starts at 24 and falls quickly to 1.4. Then it continues normally.
3. The loss falls to 0.3, but the accuracy in training is 25 %.
4. The loss falls in a sawtooth pattern: within each epoch a bit down, and at the start of each epoch a jump up.

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Play the tape.** Let $L = (ab + c)^2 + b$ with $a = 2$, $b = -1$ and $c = 3$.

1. Write down all the steps of the forward pass with their values.
2. Walk backwards, and give the blame of each value. What are the derivatives with respect to $a$, $b$ and $c$?
3. $b$ is used in two places. Where do you see this on the way back?
4. Check the derivative with respect to $b$ with a two-sided wiggle of 0.1.

**💻 Exercise 6.3** · *Milestone 6 · optional* — **The long valley.** Let $L = \frac{1}{2}(w_1^2 + 100 w_2^2)$, and start at (1, 1).

1. Find out by trial from which learning rate on it explodes. Compare this with the rule from Section 6.1.
2. How many steps do you need with the best learning rate until $L \lt 0.001$?
3. Now add a memory (momentum): $u \leftarrow 0.9 u + \text{gradient}$, and $w \leftarrow w - \eta u$. How many steps do you need now?
4. Draw the two paths over $w_1$ and $w_2$. What does the memory do in the steep direction, and what in the flat one?

**💻 Exercise 7.2** · *Milestone 7 · optional* — **Loud and quiet.** Send random numbers through 20 layers with 200 neurons each, without any learning. The weights have the spread $c/\sqrt{200}$.

1. Try $c$ between 0.8 and 2 with ReLU. For which $c$ does the signal keep its size? Compare with He.
2. Do the same with tanh. Why doesn't the signal explode there, even with a large $c$?
3. Now with the sigmoid. The size looks good for every $c$! But now send 50 *different* examples through it, and measure how much they still differ at the end.
4. What does (3) mean for a network that should tell apart two kinds of plants?

**💻 Exercise 8.2** · *Milestone 8 · optional* — **Learning nonsense.** Create 200 examples with 20 random inputs, and toss a coin for every answer. So there's nothing to learn.

1. Train a network with 64 hidden neurons. Which accuracy does it reach in training, and which one with new examples?
2. Add a weight decay of 0.01, and then of 0.1. What changes in training, and what with new examples?
3. Try dropout instead.
4. What does this experiment tell you about a paper that only reports the accuracy in training? And what about the loss with new examples?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **From the front or from the back?** A network has 1,000 inputs, two hidden layers with 500 neurons each, and one loss. Written as matrices, the derivative of the loss with respect to the inputs is a product: (1 × 500) · (500 × 500) · (500 × 1,000). (We ignore the folds.)

1. How many multiplications does it take if you begin at the loss? And if you begin at the inputs?
2. Explain with this why everybody walks backwards.
3. Invent a situation in which walking *forwards* would be cheaper.
4. Walking backwards has a price, though: memory. Which numbers must be kept until the way back, and how does this grow with the number of layers?
5. You have only a tenth of this memory. How could you still calculate the gradient? What does it cost?

<details>
<summary>Hint</summary>

Multiplying a table a × b by one b × c costs a · b · c multiplications. For 5, think about which values you could calculate a second time.

</details>

**🔥 Exercise 6.4** · *Milestone 6 · extra hard* — **Why memory is so fast.** In the valley $L = \frac{a}{2} w^2$, momentum does this: $u_{t+1} = \beta u_t + a w_t$ and $w_{t+1} = w_t - \eta u_{t+1}$.

1. Show that $w_{t+1} = (1 + \beta - \eta a) w_t - \beta w_{t-1}$.
2. Try $w_t = r^t$. Which quadratic equation does $r$ have to fulfil? What's the product of its two solutions?
3. Show: if the two solutions are complex, both have the absolute value $\sqrt{\beta}$. So then the speed doesn't depend on the steepness $a$ any more!
4. The steepness lies between 1 and 100. Without momentum, the best factor per step is $99/101$. With momentum, one can reach $9/11$. How many steps does each of them need until a tenth is left?
5. The first number contains $\kappa = 100$, the ratio of the steepest to the flattest direction, and the second one $\sqrt{\kappa} = 10$. What does this mean for a valley with $\kappa = 10{,}000$?

<details>
<summary>Hint</summary>

For 3, the product of two conjugate complex numbers is the square of their absolute value.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **There and back.** A layer has $n_{\text{in}}$ inputs and $n_{\text{out}}$ neurons with ReLU. The weights have the variance $s^2$.

1. Repeat the calculation from Section 7.2 for the blame on the way *back*. Through how many weights does the blame of one input come? Show that the squared size is multiplied by $n_{\text{out}} s^2/2$.
2. So for which $s^2$ does the blame keep its size? When can both directions be right at the same time?
3. A funnel has the widths 1,000 → 500 → 250 → 125 → 10. Each layer uses $2/n_{\text{in}}$. What's the total factor for the squared size of the blame, from the end to the front?
4. Show that in general, only the first and the last width matter. Is the vanishing gradient a danger here?
5. Xavier takes $2/(n_{\text{in}} + n_{\text{out}})$. Which compromise is this, and why is the 2 above the line not from the ReLU here?

<details>
<summary>Hint</summary>

For 1, every input sends its value into all neurons of the layer, so its blame is a sum over all of them.

</details>

**🔥 Exercise 8.3** · *Milestone 8 · extra hard* — **Dropout in disguise.** A linear model predicts $\hat{y} = \sum_i w_i x_i$. During training, every input is switched off with the probability $p$, and the others are multiplied by $1/(1-p)$. So input $i$ becomes $m_i x_i$, where $m_i$ is either 0 or $1/(1-p)$.

1. Calculate the mean and the variance of $m_i$.
2. Show that the average of the squared loss $(y - \sum_i w_i m_i x_i)^2$ over all coin tosses is the squared loss without dropout plus $\frac{p}{1-p} \sum_i w_i^2 x_i^2$.
3. Which brake from Section 8.2 does this look like? What's the difference?
4. An input is almost always zero. What does weight decay do with its weight, and what does dropout do?
5. What happens if you multiply an input by 10 before the training: does the weight decay change? And dropout?

<details>
<summary>Hint</summary>

The average of a square is the square of the average plus the variance. The coin tosses of different inputs are independent.

</details>

**🔥 Exercise 8.4** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about a network that sorts photos of leaves into 8 kinds is fine. Find it, and explain for each of the others what's wrong.

> **A.** "Our gradient check failed for a few weights, but the loss fell during the training. So the gradient is right."
>
> **B.** "The loss started at 2.08, as expected for 8 kinds. Before the real training, we checked that the network can learn 16 photos by heart (loss 0.002)."
>
> **C.** "We checked the gradient with a wiggle of 0.0000000000001, so that the result is especially exact."
>
> **D.** "Batch size 16 is better than 256: after 10 epochs, the loss was 0.4 instead of 0.9. Both used the learning rate 0.01."
>
> **E.** "Our own program reached 91.2 %, and the framework 91.9 %. So the framework calculates more exactly."
>
> **F.** "With the strongest weight decay, the gap between training and validation was only 0.01. So we chose this network."
>
> **G.** "Twenty layers without an activation function are better than one, because the network is deeper."
>
> **H.** "All neurons of the first layer had the same weights after the training. This shows that they all found the most important feature."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For D: how would you repeat the experiment?
4. For A: how can the loss fall although the gradient is wrong?

<details>
<summary>Hint</summary>

Ask for each sentence whether a faulty program could have written it as well.

</details>
