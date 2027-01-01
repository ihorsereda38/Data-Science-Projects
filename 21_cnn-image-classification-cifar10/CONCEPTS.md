# 21 — Concepts: What does a picture look like to a network? (CNNs)

Companion to [the brief](21_cnn-image-classification-cifar10.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

A convolutional network is the network from project 20 with one additional idea: the same small detector slides over the whole picture. You need [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md), above all Section 2 (who's to blame), Section 6 (the learning rate) and Section 8 (the brakes). The sliding itself is something you've already met in [B01, Section 4](../B01_signals-dsp-fundamentals/CONCEPTS.md).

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
| 1 Flat baseline | What gets lost in a list of pixels? | neighbours, places, number of weights | 1 |
| 2 Basic CNN | What does each layer do? | sliding filters, sizes, pooling, field of view | 2 |
| 3 Feature maps | What does a filter see? | edges, blur, random filters | 3 |
| 4 Diagnosis | What do the curves tell you? | can't do it, learned by heart, good | 4 |
| 5 Augmentation | Where do more pictures come from? | changes that don't matter | 5 |
| 6 Batch norm, depth | How do you keep a deep network calm? | normalizing in between, two modes | 6 |
| 7 Brakes | Which brake, and how strong? | tuning, luck of the best | 7 |
| 8 Schedule | When should the steps get smaller? | noise, decay, cosine | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1, 2.2 | – | **Milestone 2** |
| 3 | §3 | – | 3.1 | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | 8.2 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A layer has 100 inputs and 20 neurons. How many numbers does it have?
2. ✏️ Your network's loss is 0.01 in training and 2.5 for new data. What's the name of this illness?
3. ✏️ Calculate the moving average of 1, 4, 7, 4, 1 with a window of three. How long is the result?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| CNNs, step by step | Stanford CS231n, course notes (free online) | "Convolutional Neural Networks" and "Neural Networks Part 2 and 3" |
| Sizes, padding, stride in pictures | Dumoulin & Visin, *A guide to convolution arithmetic* | the first half, with the animations |
| Training recipes | Andrej Karpathy, the blog post *A Recipe for Training Neural Networks* | all of it |
| Batch normalization | Ioffe & Szegedy (2015), then Santurkar et al. (2018) | the two abstracts: they disagree about why it helps |

---

# Part B — Concepts

**The example.** Pia works in a factory for floor tiles. A camera above the conveyor belt takes a small grey photo of each tile. Her program should sort them into four kinds: *fine*, *vertical scratch*, *horizontal scratch* and *stain*. The photos are noisy, they only have 16 × 16 pixels, and a fault can be anywhere on the tile. I've let a computer draw thousands of such photos.

---

## 1. What gets lost in a list of pixels?

*prepares **Milestone 1***

### 1.1 A network that doesn't know neighbours

**The question.** The network from project 20 wants a list of numbers. So Pia puts the 16 rows of the photo one after the other into a list of 256 numbers. What gets lost?

Nothing at all, if you count the numbers. But the network no longer knows which pixels are *neighbours*. For it, pixel 1 and pixel 2 have as much to do with each other as warmth and water.

You can prove this with a cruel experiment. Mix up the pixels of all photos, always in the same way. For us, the pictures are now nothing but noise. What does the network say? I've tried it: 35 % right before, 35 % after. It didn't even notice! If a method doesn't care whether you destroy the picture, it has never used the picture.

### 1.2 Every place is a new world

And 35 % is terrible, because guessing already gives 25 %. Why is it so bad, although it has 16,708 weights and gets all 3,000 training photos right?

Think of a vertical scratch in the third column. The network learns: if these five pixels are dark, it's a scratch. Now a scratch appears one column further to the right. These are five completely *different* pixels, with different weights. So the network has to learn this from the beginning, for each place separately. For this, it would need many photos for every place.

Here's the experiment that shows it best. I trained with 2,000 photos in which the faults are only in the *left* half, and then tested with faults in the right half:

| Network | Fault on the left (as in training) | Fault on the right |
|---|---|---|
| flat list | 42 % | 26 % |
| sliding filters, then a flat list | 94 % | 28 % |
| sliding filters, then "seen anywhere?" | 96 % | 91 % |

The flat network falls to pure guessing. It has never understood what a scratch *is*. The last line is where this document leads. And the one in the middle has a surprise for you in Section 2.5.

### 1.3 The bill

There's also a practical problem. A photo in colour with 64 × 64 pixels has $64 \cdot 64 \cdot 3 = 12{,}288$ numbers. If the first layer has 128 neurons, it needs 1.57 million weights. Just for the first layer! And each of them has to be learned from somewhere.

**In BCI:** the same happens with a flat list of EEG samples. If the brain's answer comes 20 milliseconds later, it's in completely different columns.

**🔒 Milestone 1 — your baseline.** How many weights does the first layer of your flat network need? What do you expect in comparison with the digits from project 20, and why are these pictures harder for a flat network? (Think about where the object is, and how it's turned and coloured.) Which two networks are you comparing later: is the number of weights similar, or the time for training?

**A reviewer would ask:** "How would your flat network perform if you mixed up all the pixels?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) A grey photo has 28 × 28 pixels, and the first layer has 100 neurons. How many numbers does this layer need? And with a colour photo of 100 × 100 pixels? (b) In how many different places can a vertical scratch of 5 pixels lie in a photo with 16 × 16 pixels? (c) 1,000 training photos contain 250 vertical scratches. How many are there per place, on average? What does this mean for the flat network? (d) Explain why mixing up the pixels doesn't change anything for the flat network. Use the weights in your explanation. (e) Name a data set in which a flat list is *not* a disadvantage.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What does each layer do?

*prepares **Milestone 2***

### 2.1 A small window that slides

**The question.** How do you build a detector that finds a scratch no matter where it is?

Build it once, make it small, and then slide it over the whole photo. This small detector is called a **filter** or **kernel**. Here's one with 3 × 3 weights that looks for vertical lines. It likes the middle column, and it dislikes the two columns next to it:

| | | |
|---|---|---|
| −1 | 2 | −1 |
| −1 | 2 | −1 |
| −1 | 2 | −1 |

Put it on a 3 × 3 piece of the photo, multiply each weight by the pixel below it, and add everything up. Then move one pixel further. If a vertical scratch (pixels with the value 1) lies exactly under the middle column, you get $2 + 2 + 2 = 6$. If it lies under one of the outer columns, you get −3. On an even surface, you get 0, because the nine weights add up to 0. And for a horizontal scratch, also 0.

All the answers together form a new picture, the **feature map**. It doesn't show the tile any more, but *where* this kind of line is. As a formula:

$$M_{ij} = \sum_{a} \sum_{b} F_{ab} P_{i+a, j+b}$$

$P$ is the photo, $F$ the filter, and $M$ the map. The two sums go over the 3 × 3 places of the filter. So it's only the weighted sum of a neuron, but each neuron sees just nine pixels, and all of them *share the same nine weights*. That's the whole idea. It has two consequences:

- **Few weights.** Nine and a bias, instead of one per pixel.
- **One lesson for all places.** If a scratch on the left teaches the filter something, it also knows it on the right.

And nobody has to invent these filters. Like all other weights, they're found by going downhill.

### 2.2 How large is the map?

A 3 × 3 filter fits into a row of 16 pixels at 14 places. So the map is a bit smaller than the photo. If you don't want this, you first put a frame of zeros around it (**padding**). And if you want it much smaller, the filter jumps by two pixels instead of one (**stride**). In general, for each direction:

$$\text{new size} = \frac{n + 2p - k}{s} + 1$$

Here, $n$ is the old size, $k$ the size of the filter, $p$ the width of the frame, and $s$ the jump. If it doesn't come out even, you round down. For 64 pixels with $k = 3$, $p = 1$ and $s = 1$, you get 64 again.

### 2.3 Many filters, many channels

One filter finds one thing. So you use several, for example 8. Then you get 8 maps, which are put on top of each other like transparent sheets. These sheets are called **channels**. A colour photo already begins with three of them: red, green and blue.

The next layer slides over this stack. Its filters go through *all* the sheets at once, so a 3 × 3 filter on 8 channels has $3 \cdot 3 \cdot 8 = 72$ weights and one bias. That way, it can combine things: "a vertical line here *and* a horizontal one there". So 16 such filters have $16 \cdot 73 = 1{,}168$ numbers. Notice that the size of the photo doesn't appear in this calculation at all.

### 2.4 Pooling: "somewhere around here"

Between the layers, there's often **pooling**. Cut the map into squares of 2 × 2 pixels, and keep only the largest number of each. The map is now half as wide and half as high.

What does it mean? The large number says "there's a line". After the pooling, you still know *that* there's one in this square, but not exactly where. So if the scratch moves by one pixel, often nothing changes. The network pays with precision, and gets calmness for it.

### 2.5 From the maps to an answer

At the end, you need four numbers, one per kind of tile. There are two ways:

- **A flat list.** You put all the remaining maps into one list, and a normal layer follows. But then there's a separate weight for each place again! That's the surprise in the table of Section 1.2. The filters had found the scratch on the right as well. But the last layer had only learned what to do with scratches on the *left*.
- **One number per map.** You take the maximum (or the mean) of each complete map. So the question is only: has this filter found something *anywhere*? This is called **global pooling**.

![Line chart of the accuracy against the number of training photos. The flat list stays between 26 and 35 percent. Sliding filters followed by a flat list rise from 33 to 94 percent. Sliding filters with one number per map start at 74 and reach 96 percent.](img/learn.svg)

With 100 photos, the third network is already better than the first one with 3,000, and it has only 1,316 weights. That's what it's worth to build the right knowledge *into* a network: "the place doesn't matter."

But careful: here, it's true. If you look for a face, it does matter whether the eyes are above the mouth. Then the last layers must still know where something is.

### 2.6 How much does a neuron see?

A neuron after the first 3 × 3 layer sees 3 × 3 pixels of the photo. A neuron in the second one sees 3 × 3 neurons of the first, and these together see 5 × 5 pixels. This is its **receptive field**, its field of view. Pooling makes it grow faster, because afterwards, neighbours in the map are two pixels apart.

| After | Field of view |
|---|---|
| 3 × 3 filter | 3 |
| pooling | 4 |
| 3 × 3 filter | 8 |
| pooling | 10 |
| 3 × 3 filter | 18 |
| pooling | 22 |

There are two rules behind this. Each layer adds $(k - 1)$ times the current distance between neighbours. And each pooling doubles this distance.

Why is it important? A neuron can't find anything that's larger than its field of view. If a scratch has 20 pixels, and the last neurons only see 8, they can never see the whole scratch. They only see pieces.

**In BCI:** here, the window slides over *time*. A filter with 64 samples that slides over an EEG channel is exactly the FIR filter from B01, Section 7. Only the weights aren't calculated from a desired band, but learned. And a filter over all electrodes at one moment is a spatial filter, like CSP. But electrode 5 and electrode 6 aren't always neighbours on the head! So a small window that slides over the *list of electrodes* makes no sense.

**🔒 Milestone 2 — your network.** Draw a table with one row per layer: the size of the maps, the number of channels, the number of weights, and the field of view. Where are most of the weights? How large is the field of view at the end, compared with the objects in your pictures? For each layer, write one sentence in your own words: what would be missing if you took it out? (You can check it: take it out.)

**A reviewer would ask:** "Which part of your network still depends on where the object is?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — A photo has 4 × 4 pixels. In the third column, the upper three pixels are 1, and everything else is 0. (a) Calculate the map with the vertical filter from Section 2.1, without a frame. (b) Do it again with a frame of zeros. How large is the map now? (c) Calculate the 2 × 2 pooling of the map from (b). (d) Move the scratch one column to the left, and repeat (b) and (c). What has changed in the map, and what after the pooling? (e) What's the result of the global maximum for both photos?

**✏️ Exercise 2.2** · *Milestone 2 · core* — (a) How large is the map of a 5 × 5 filter on 64 × 64 pixels with $p = 2$ and $s = 2$? (b) How many weights and biases do 32 filters of the size 3 × 3 on 16 channels have? Does this depend on the size of the photo? (c) Calculate the field of view after five 3 × 3 layers without pooling. (d) Two layers of 3 × 3 see as much as one of 5 × 5. Compare the number of weights, with 16 channels everywhere. What's the second advantage of the two layers? (e) Your scratches are up to 20 pixels long. Is a network with "3 × 3, pooling, 3 × 3, pooling" enough?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.3 and 🔥 2.4 (Part D).

---

## 3. What does a filter see?

*prepares **Milestone 3***

### 3.1 The same tile, three views

**The question.** What does such a map look like for a real photo?

![Four small grey pictures. The photo of a tile with a vertical scratch, a horizontal scratch and a stain. The vertical filter only shows the vertical scratch, the horizontal one only the horizontal scratch. The blur filter shows all three, but soft, and with much less noise.](img/filters.svg)

Each filter answers its own question. The vertical one nearly erases everything that isn't a vertical line, even the stain. The blur filter (nine times 1/9) is a small average: the noise becomes smaller, but the edges get soft as well.

How do you read the weights of a filter? Three rules help:

- **If they add up to 0,** the filter ignores even surfaces and only reacts to *changes*.
- **If they're all positive,** it's a kind of average, so it smooths.
- **Look for the pattern.** A filter reacts most strongly to a piece of the picture that looks like the filter itself.

The last rule is worth remembering. For pieces with the same brightness, a weighted sum is largest when the weights and the pixels have the same pattern.

### 3.2 What do random filters do?

You could think that a filter with random weights is useless. But it isn't! It also reacts more strongly to some patterns than to others. With many random filters, there's always something useful among them, and the layers behind can choose. So a network can get quite good results even if you never train the first layer.

If you do train it, you'll often find lines in different directions, and blobs of colour in the first layer. Nobody has told it to. Lines are simply the most useful small thing that one can find in pictures.

💡 In mathematics, a convolution flips the filter first (B01, Section 4). The frameworks don't do that. Strictly speaking, they calculate a *cross-correlation*. For a learned filter, it doesn't matter: the network would just learn the flipped one.

**In BCI:** the learned time filters of an EEG network can be shown as a spectrum: which frequencies do they let through? And the spatial ones as a map of the head. If you find the 10 Hz rhythm over the motor areas, you can trust the network more.

**🔒 Milestone 3 — your feature maps.** Which filters do you choose by hand, and what do you expect from each one before you look? What's different with the random ones? If you show maps of your trained network: do you take the first layer or a deeper one, and what makes the deeper ones so hard to read? How do you scale the brightness, so that the pictures can be compared?

**A reviewer would ask:** "What would this map look like for a picture with nothing in it?"

**✏️ Exercise 3.1** · *Milestone 3 · quick* — (a) What does a filter do that has only a 1 in the middle and zeros everywhere else? (b) And one with a 1 in the middle of the left column, and zeros everywhere else? (c) The weights of a filter are −1, 0 and 1 in each of its three rows. On which pictures does it give 0, and where is it large? (d) Design a 3 × 3 filter for diagonal lines from the upper left to the lower right. What does it give for a vertical line?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. What do the curves tell you?

*prepares **Milestone 4***

### 4.1 Three pictures

**The question.** The training is over. The network is right in 62 % of the cases. What should Pia do now: more layers, more photos, or more brakes?

The final number doesn't tell her. The *curves* do. She needs two of them: the loss in training, and the loss with photos that the network has never learned from (the **validation set**).

![Three line charts of the loss over 2,500 steps. Left, the loss of training and new photos both stay near 0.9. In the middle, the training loss falls to zero, and the one for new photos rises to more than 3. On the right, both fall and stay close together near 0.1 to 0.2.](img/curves.svg)

- **Left: it can't do it** (underfitting). Both losses are high and close together. This network had only one single filter. Photos don't help here, and brakes do harm. It needs more filters, more layers, or simply more time.
- **Middle: learned by heart** (overfitting). In training, it's perfect, and for new photos, the loss *rises*. This one had only 300 photos. Now more photos, more brakes, or augmentation (Section 5) help.
- **Right: good.** Both are low, and the gap is small. It's the same network with the same 300 photos as in the middle! Only the training was different. Section 5 shows how.

So the order is always the same. First look at the *training* loss. If it's high, make the network stronger. Only if it's low, look at the gap, and make the brakes stronger.

### 4.2 How certain is a validation number?

Suppose that your validation set has 2,000 photos, and the network is right in 80 % of them. How much does this number tremble by chance? It's like 2,000 coin tosses, so the spread is $\sqrt{0.8 \cdot 0.2/2000} = 0.9$ %. So whoever celebrates an improvement by 0.5 points is celebrating the noise.

One more trap: the loss and the accuracy can move in different directions. In the middle picture, the loss gets worse and worse, but the accuracy stays at 48 %. The network isn't wrong more often, it's only more *sure* when it's wrong.

### 4.3 Three piles

You need three groups of photos: one for **training**, one for **validation** to make all your decisions, and one for the **test**. The last one is opened *once*, at the very end. If you decide after each look at the test which change to keep, then it has become a second validation set, and your final number is too good.

**In BCI:** with EEG, there's an additional question: what does "new" mean? New trials from the same person, or a new person? In the middle picture, the second curve would be far worse for new people.

**🔒 Milestone 4 — your diagnosis.** Which of the three pictures do you see? Write down the evidence: two numbers and where you read them. From which epoch on is the network getting better only in training? Which change do you suggest first, and why this one? How large is your validation set, and so the noise of your number?

**A reviewer would ask:** "Would one more epoch help or harm? How can you tell?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — Five networks after the training, for a task with 4 kinds: A has the losses 1.20 (training) and 1.22 (validation), B 0.02 and 1.90, C 0.25 and 0.31, D 1.39 and 1.39, E 0.60 and 0.35. (a) Give a diagnosis for A, B and C, and one remedy for each. (b) D isn't simply "too weak". What's special about the number 1.39, and what do you suspect? (c) How can E be *better* with new photos than in training? Name two harmless reasons. (d) Your validation set has 1,000 photos, and the accuracy is 90 %. Two networks differ by 0.8 points. What do you say? (e) Somebody tries out 30 networks, looks at the test each time, and reports the best one. What's wrong?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. Where do more pictures come from?

*prepares **Milestone 5***

### 5.1 A moved scratch is still a scratch

**The question.** Pia has only 300 photos. The network learns them by heart and gets 48 % right. She can't take any more photos. What can she do?

She can *invent* some. If you move a photo by two pixels, it still shows the same fault. The same if you mirror it. For the network, though, it's a completely new list of numbers. So in every step of the training, each photo gets a small random change. That's called **data augmentation**.

What happened with the 300 photos?

| Training with 300 photos | Training | New photos |
|---|---|---|
| unchanged | 100 % | 48 % |
| moved and mirrored by chance | 98 % | 95 % |
| also turned by 90° | 75 % | 73 % |

From 48 % to 95 %, without a single new photo! What's the trick? You've told the network something that it didn't know: *the place doesn't matter*. With unchanged photos, it would have needed about 3,000 of them to find this out on its own.

### 5.2 The one question

And why is the third line so much worse? If you turn a vertical scratch by 90°, it's a *horizontal* scratch. But the label still said "vertical". So Pia has given wrong lessons to her own network.

So there's only one question that you have to ask for each change: **does the right answer stay the same?** No computer can answer this for you. You have to know your subject. A mirrored cat is a cat. A mirrored "b" is a "d". A 6 that's turned upside down is a 9.

There's a second, softer question: *can such a picture occur in reality?* Tiles that are upside down do occur on the belt, photos in pink don't. Changes that never occur cost learning time and bring nothing.

### 5.3 Only in training

The validation photos and the test photos stay unchanged. They should show how well the network works on *real* photos.

This has a strange effect on your curves. The training is now harder than the exam, because every photo is changed. So the training loss may be *higher* than the validation loss. This isn't a mistake. But then you can't read the gap from these two curves any more. If you want to compare fairly, calculate the loss of the finished network on the *unchanged* training photos as well.

And: what's moved or cut must also be filled up at the edges. With zeros, or with a mirror image? The network can see such an edge too.

**In BCI:** augmentation is popular there, because trials are rare. You can move the window by a few milliseconds, add a bit of noise, or switch off an electrode. You may even mirror the head, and so swap left and right! But then you have to swap the labels "left hand" and "right hand" as well. It's the same mistake as with the turned scratch.

**🔒 Milestone 5 — your changes.** Ask the one question for each of the three changes in your task, and for each of your ten classes. Where could it go wrong? How strong should each of them be? Look at 20 changed pictures yourself: would you still recognize them? How do you measure the gap fairly, if the training pictures are changed?

**A reviewer would ask:** "Is the gap smaller because the network knows more, or because the training got harder?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Which of these changes are allowed for Pia's four kinds of tiles: mirrored left to right, turned by 180°, turned by 90°, a bit brighter, strongly blurred, enlarged by 10 %? Explain each in half a sentence. (b) Turning by 90° would be useful after all. What would she have to change? (c) Loss in training (with changes) 0.42, validation 0.30. Is the network overfitting, underfitting, or can't you tell? What do you calculate? (d) A colleague first creates 10 changed copies of each photo, and *then* splits them into training and validation. What's the problem? (e) Why does moving the photos help the network with the flat list at the end much more than the one with the global maximum?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. How do you keep a deep network calm?

*prepares **Milestone 6***

### 6.1 A moving floor

**The question.** Pia builds a deeper network with six layers. Suddenly it hardly learns at all. With a smaller learning rate, it creeps, and with a larger one, everything explodes. Why are deep networks so nervous?

You know one reason from project 20, Section 7: every layer makes the signal a bit louder or quieter, and this adds up. With good starting weights, it's fine at the beginning. But the weights change during the training, and so do the signals. Each layer stands on a floor that the layers below are moving all the time.

**Batch normalization** puts a stop to this. After each layer, you look at the numbers of one channel in the current batch, and bring them to the mean 0 and the spread 1:

$$\hat{x} = \frac{x - \mu}{\sigma}$$

Here, $\mu$ is the mean of this channel in the batch, and $\sigma$ its standard deviation. An example with four photos: one channel gives 2, 4, 6 and 8. The mean is 5 and the spread 2.24. So it becomes −1.34, −0.45, 0.45 and 1.34.

But perhaps the network *needs* another mean. So it gets two screws to choose it itself: $y = \gamma \hat{x} + \beta$. Both of them are learned like all other weights. So nothing is forbidden. It's only that the normal state is now a calm one.

### 6.2 What does it bring?

I trained the network with six layers for 480 steps, with and without normalization:

| Learning rate | Without | With |
|---|---|---|
| 0.01 | 44 % | 60 % |
| 0.1 | 63 % (26 to 86) | 95 % (93 to 96) |
| 1 | 25 % (guessing) | 48 % |

Two things stand out. With normalization, it learns much faster. And look at the numbers in brackets: without it, the result depends on the luck of the starting weights. One of the four starts ended at 26 %, another one at 86 %. With it, all four are about the same.

Why does it help? People still argue about this. The first explanation was the moving floor. Later experiments say that it's more about the shape of the valley: it gets smoother, so you can take larger steps (project 20, Section 6.1). It's an honest example of something that works better than it's understood.

### 6.3 The price: neighbours in the batch

Something strange has happened here. The answer for one photo now depends on which *other* photos are in the batch! If the fourth photo gives 20 instead of 8, then the first one becomes −0.85 instead of −1.34, although nobody has touched it.

In training, this acts like a little noise, and it even brakes a bit. But in use, it would be unacceptable. Pia's camera takes one photo after the other, so there's no batch. That's why the layer keeps a running average of $\mu$ and $\sigma$ during the training, and uses these fixed numbers later. So there are two modes again, as with dropout. Whoever forgets to switch gets bad results that depend on the batch size.

And with very small batches, $\mu$ and $\sigma$ are so noisy that it does more harm than good.

### 6.4 Why deeper at all?

More layers mean a larger field of view, more folds, and steps that build on each other: from lines to corners, from corners to shapes. But each layer also makes the way back for the blame longer. That's why very deep networks usually have detours around their layers ($y = x + f(x)$, exercise 2.3 in project 20). They're called residual connections.

**In BCI:** the running average was learned from the training people. A new person has a different mean and a different spread, and so the fixed numbers don't fit. It's the same problem as in B06, Section 7, and the same remedy helps: calculate $\mu$ and $\sigma$ anew for each person. That needs no labels at all.

**🔒 Milestone 6 — your comparison.** What exactly do you change between the two runs, and what stays the same? "Converges faster": how do you turn this into a number (for example, the steps until a certain loss)? Do you compare with the same learning rate, or with the best one for each network? Which one is fairer, and which question does each of them answer? If you change the depth and the normalization at the same time, how many runs do you need to keep their effects apart?

**A reviewer would ask:** "How do the results scatter between different starts, with and without it?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) A channel gives 1, 3, 5 and 7 for four photos. Normalize these numbers. (b) The screws have learned $\gamma = 2$ and $\beta = 3$. What comes out? (c) How would $\gamma$ and $\beta$ have to be, so that the layer has no effect at all? (d) You forget to switch to the second mode, and then test the photos one by one. What does $\hat{x}$ become for each channel that has only one number in the batch? What does the network still know then? (e) The running average starts at 0, and each step moves it 10 % of the way to the current value. The true mean is 5. Where is it after 10 steps? What does this mean for a test after a very short training?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Which brake, and how strong?

*prepares **Milestone 7***

### 7.1 Brakes add up

**The question.** You know weight decay and dropout from project 20, Section 8. Now there's also augmentation, and a bit of braking by the batch normalization. Does Pia need all of them?

Each brake reduces the gap, but together they can be too much. Then the training loss stays high, and you're in the left picture of Section 4. So don't switch on everything at once. Start with the one that fits your data best. That's usually augmentation, because it brings *knowledge* and doesn't only restrain. Then add others, as long as the validation loss still falls.

Where does dropout belong? A sliding filter has few weights, and every one of them sees thousands of places in each step. It hardly needs a brake. But a flat layer at the end often has most of the weights of the whole network. So dropout mainly goes there.

### 7.2 Searching costs honesty

How strong should the brakes be? You try several values and take the one with the best validation result. But each attempt is also a lottery ticket.

Suppose that 20 settings are all *equally* good, with a true accuracy of 80 %. With 2,000 validation photos, each measurement trembles by 0.9 points (Section 4.2). The best of 20 such numbers is on average 1.9 spreads above the truth. So you'd report 81.7 % for something that's worth 80 %. You haven't improved anything by these 1.7 points. You've only chosen the luckiest number. (Project 17, Section 9.1.)

It follows that:

- the validation number of the winner is always a bit too good,
- a small lead isn't a reason to choose a complicated setting,
- and you need the test set, which has never taken part in any choice.

### 7.3 How to search

For two brakes, you have two knobs. Three rules save a lot of time. Try the values in factors: 0.0001, 0.001, 0.01. Don't use a strict grid but random combinations (project 08, Section 7), because often only one of the two knobs matters. And look at the edge: if the best value is the largest one that you've tried, you haven't searched far enough.

**In BCI:** there, the validation sets are tiny, often with only 50 trials. So the luck of the best is much larger: with 50 trials and 80 %, one spread is 5.7 points. Whoever tries out 20 settings there can "find" 10 points.

**🔒 Milestone 7 — your search.** Which brakes are already active in your network from Milestones 5 and 6? Which values do you try, and how many runs can you afford? By how many points would the best of these runs look too good, if all of them were equally good? Which curve shows you that you've braked too hard?

**A reviewer would ask:** "How many settings did you try before this one?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) The best of 5 equal settings is 1.2 spreads too good on average, the best of 20 is 1.9, and the best of 100 is 2.5. Your validation set has 1,000 photos, and the accuracy is about 90 %. How many points is this each time? (b) You want to halve this luck. Would you rather use fewer settings or more validation photos? (c) Training loss 0.55, validation 0.56, and before you added the dropout, it was 0.20 and 0.38. What's happened, and what do you do? (d) You try the weight decays 0.0001, 0.001 and 0.01, and 0.01 is the best. Are you finished? (e) Two networks: the simple one has 84.1 %, the one with four brakes 84.5 %, with a spread of 0.8. Which one do you take?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 (Part D).

---

## 8. When should the steps get smaller?

*prepares **Milestone 8***

### 8.1 Dancing around the lowest point

**The question.** The loss has stopped falling, but the network isn't perfect yet. Why doesn't it reach the lowest point?

Because of the noise. Each batch gives a slightly different gradient (project 20, Section 4.2). Near the lowest point, the true gradient is almost zero, so the noise decides where the next step goes. So the network dances around the lowest point and never gets there. How wide is this dance? It depends on the size of the steps.

Let's calculate it for the simplest valley, $L = \frac{1}{2} w^2$, where every gradient has a random error with the spread 1. One step is $w \leftarrow (1 - \eta) w - \eta \epsilon$, where $\epsilon$ is this error. After many steps, the variance $V$ no longer changes, so it must be the same before and after the step:

$$V = (1 - \eta)^2 V + \eta^2$$

If you solve this for $V$:

$$V = \frac{\eta}{2 - \eta}$$

For small steps, that's about $\eta/2$. So if you halve the learning rate, you halve the variance of the dance. But small steps also need much longer to get there. With $\eta = 0.5$, you've covered 99 % of the way after 7 steps, and with $\eta = 0.01$ only after 458.

So you want both: large steps at the beginning to get there, and small ones at the end to come to rest.

![Line chart of the distance from the best loss over 60 steps. With large steps, it falls quickly and then stays at 0.17. With small steps, it falls slowly to about 0.4. With steps that get smaller, it falls quickly and continues to about 0.02.](img/steps.svg)

### 8.2 Two recipes

**Step decay:** after a fixed number of epochs, the learning rate is divided by 10. In the curves, you often see a sudden drop at this moment. The dance has become smaller.

**Cosine:** it falls smoothly along half a wave:

$$\eta_t = \frac{\eta_0}{2} \left( 1 + \cos \frac{\pi t}{T} \right)$$

$\eta_0$ is the learning rate at the beginning, $t$ the current step, and $T$ the total number of steps. At the beginning, the cosine is 1, so you get $\eta_0$. In the middle, it's 0, so you get half. At the end, it's −1, so you get 0. It changes slowly at both ends and quickly in between. And you don't have to choose the moments of the steps.

What did it bring for Pia's tiles?

| Learning rate | Loss, new photos | Right |
|---|---|---|
| fixed, 0.003 | 0.144 | 95.2 % |
| fixed, 0.03 | 0.133 | 96.1 % |
| 0.03 with step decay | 0.115 | 96.3 % |
| 0.03 with cosine | 0.109 | 96.7 % |

It helps, but it's no miracle. In the last rows, it's the fine work that's improved, not the basic ability.

### 8.3 A fair comparison

Be careful with the comparison "with a schedule" against "without". Two things have to be fair. First, both need the same number of steps. Second, the fixed learning rate must be a *good* one. Against a badly chosen fixed value, every schedule looks brilliant. In the valley from the picture, the best fixed learning rate for 60 steps is 0.06. It gets down to 0.018, and so it's even slightly better than the schedule! The schedule's real advantage is another one: you don't have to know this value in advance.

### 8.4 The end of the project

Now you have several networks in one table. The last step is the test set, and it's used once. Before you open it, write down which network you've chosen. Then the test number is the one that you report, even if another network would have been better by chance.

**In BCI:** schedules are common there as well. But the number of steps is small, because the data sets are. Then the choice of the learning rate matters much more than the shape of its curve.

**🔒 Milestone 8 — your schedule.** Which fixed learning rate do you compare with, and how did you find it? Draw the learning rate over the epochs next to the loss: where do you see an effect? "Faster" and "better at the end" are two different claims. Which of them do your curves show? And for your final report: which single change brought the most, and would this be the same if you had added the changes in a different order?

**A reviewer would ask:** "Did the schedule win, or did the fixed learning rate lose?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) Calculate $V = \eta/(2 - \eta)$ for $\eta = 0.5$, $0.1$ and $0.01$. (b) How many steps does it take with $\eta = 0.1$ until only 1 % of the distance is left? (c) $\eta_0 = 0.1$ and $T = 100$. Calculate the cosine learning rate for the steps 0, 25, 50, 75 and 100. (d) In your curve, the loss drops suddenly after epoch 30. What could have happened there, and what hasn't? (e) You quadruple the batch size. What happens to the variance of the dance, if the learning rate stays the same?

**✏️ Exercise 8.2** · *Milestone 8 · quick* — Your table: flat network 45 %, basic CNN 68 %, with augmentation 76 %, with batch normalization 80 %, with schedule 82 %. (a) Which step brought the most? (b) "Batch normalization is worth 4 points." Why is this sentence too simple? (c) What would you have to do to find out what each change is worth on its own?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 🔥 8.3 and 🔥 8.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why doesn't a flat network notice if you mix up all the pixels? (§1)
2. Which two advantages does it have that all places share the same weights? (§2)
3. What does pooling give up, and what does it get for it? (§2)
4. Why can a CNN with a flat list at the end still fail if the object is in a new place? (§2)
5. What's the field of view, and why must it be large enough? (§2)
6. What does it tell you if the weights of a filter add up to 0? (§3)
7. Training loss high, validation loss just as high: what do you change? (§4)
8. Which one question decides whether an augmentation is allowed? (§5)
9. Why can the training loss be higher than the validation loss? (§5)
10. Why does batch normalization need two modes? (§6)
11. Why is the best of many validation results too good? (§7)
12. Why should the steps be large first and small later? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The puzzle.** Somebody gives you 10,000 photos whose pixels were all mixed up in the same way. You'd like to undo it.

1. Two pixels were neighbours in the original. What do you expect for their correlation over all photos?
2. Describe in words a method that puts the pixels back into an order that makes sense.
3. What can't you find out this way? (Think of mirrored pictures.)
4. What does this tell you about the knowledge that a CNN has from the beginning, and a flat network doesn't?

**✏️ Exercise 2.3** · *Milestone 2 · optional* — **The builder.** Design a network for grey photos with 48 × 48 pixels and 5 kinds. Use only 3 × 3 filters with a frame, 2 × 2 pooling, and one last layer.

1. The field of view should be at least 20 pixels at the end. How many blocks of "filter, pooling" do you need?
2. Use 8, 16, 32 … channels. Make a table with the size of the maps and the number of weights.
3. How many weights does the last layer have with a flat list, and how many with global pooling?
4. Which share of all the weights is in the last layer in both cases?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **The filter that finds itself.** Create a 30 × 30 picture with random noise. Put a small 5 × 5 pattern of your choice at one place.

1. Slide the pattern itself over the picture as a filter. First subtract the mean of the pattern from it. Where's the largest value?
2. Make the noise stronger and stronger. Up to which strength do you still find the pattern?
3. Use a pattern that's twice as large. By how much can the noise grow now?
4. This is called a matched filter. In which BCI project have you already met the idea?

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **Early stopping.** You stop as soon as the validation loss hasn't improved for 5 epochs, and you take the weights of the best epoch.

1. The validation losses are 1.2, 0.9, 0.7, 0.62, 0.60, 0.63, 0.61, 0.64, 0.66, 0.65. After which epoch do you stop, and which weights do you take?
2. Why not stop immediately when the loss rises for the first time?
3. Why is the best validation loss a bit too good (Section 7.2)?
4. What's the relationship between stopping early and a brake such as weight decay?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **The wrong lesson.** Draw small photos of 12 × 12 pixels with a vertical or a horizontal line of 4 pixels, and some noise. Train a small CNN with 100 of them.

1. Compare: no augmentation, moving by chance, and turning by 90° *without* changing the label.
2. Now turn them by 90° and change the label as well. What happens?
3. What's the best accuracy that's still possible if half of all training labels are wrong by chance? And if only a quarter is?
4. Why is (3) so different from the case in which the network is *tested* with wrong labels?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Who's in my batch?** A network with batch normalization sorts photos.

1. In training, each batch contains only photos of one single kind, because nobody shuffled them. What does the network learn, and what happens in the test?
2. The batch has only 2 photos. Show that after the normalization, a channel can only have the values 1 and −1 (if each photo gives one number).
3. There are other kinds of normalization: one of them uses the mean of all channels of *one* photo. Which problem from Section 6.3 disappears?
4. You want to use the network for an online BCI that gets one trial at a time. What do you have to decide?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **The budget.** You can afford 24 runs. Each of them takes 10 minutes.

1. Compare three plans: 24 settings with one start each, 8 settings with three starts, and 3 settings with eight starts. What can each of them find out?
2. Two settings really differ by 1 point, and different starts scatter by 0.7 points. How many starts do you need per setting to see the difference, if the spread of the difference should be at most 0.5 points?
3. A cheaper way: start many settings, stop the bad half after a short time, and continue with the rest. What can go wrong?
4. Which of the plans would you take, and why?

## Extra hard

**🔥 Exercise 2.4** · *Milestone 2 · extra hard* — **Everything that respects the place.** A *shift* $S$ moves a row of numbers by one place: $y = Sx$ means $y_i = x_{i-1}$ (at the end, it begins again at the front).

1. A layer is linear if it can be written as $y = Ax$. What does it mean in words if $AS = SA$?
2. Show: if $AS = SA$, then $A_{i+1, j+1} = A_{i, j}$ for all places. So the matrix has the same numbers along each diagonal.
3. Conclude: a linear layer that treats all places equally *is* a sliding filter. There's no other way.
4. Show that a 2 × 2 maximum pooling (with a jump of 2) does *not* respect a shift by one pixel. Find an example with four numbers.
5. So is a CNN with pooling really indifferent to the place? What does your result say about photos that are moved by a single pixel?

<details>
<summary>Hint</summary>

For 2, write out the entry in row i+1 and column j of both products. For 4, try a single bright pixel and a pair of bright pixels.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **The weight that can't grow.** A layer with the weights $w$ is followed by batch normalization, so the output is $\text{BN}(w^T x)$.

1. Show that the output doesn't change if you multiply $w$ by a positive number $c$.
2. So the loss fulfils $L(cw) = L(w)$. Show that the gradient with respect to $w$ is then always perpendicular to $w$.
3. Show with this that each step of gradient descent makes the length of $w$ larger (or leaves it the same).
4. Show that the gradient at $cw$ is $1/c$ times the one at $w$. What does this mean for the effective step size while $w$ is getting longer?
5. Weight decay shrinks $w$ again, but the output doesn't depend on the length at all! So what does weight decay really do in such a layer?

<details>
<summary>Hint</summary>

For 2, take the derivative of L(cw) = L(w) with respect to c, at c = 1. For 3, use Pythagoras.

</details>

**🔥 Exercise 8.3** · *Milestone 8 · extra hard* — **The best schedule.** In the valley $L = \frac{1}{2} w^2$ with the noise from Section 8.1, let $E_t$ be the average of $w^2$ after $t$ steps.

1. Show that $E_{t+1} = (1 - \eta)^2 E_t + \eta^2$.
2. Which $\eta$ makes $E_{t+1}$ as small as possible, if you know $E_t$? Show that the result is $\eta = \frac{E_t}{1 + E_t}$.
3. Put it in, and show that $\frac{1}{E_{t+1}} = \frac{1}{E_t} + 1$.
4. So how does $E_t$ fall, and how does the best learning rate fall with $t$? Start with $E_0 = 9$, and compare the result after 60 steps with the values in Section 8.1 and 8.3.
5. The best schedule turns out to be $\eta \approx 1/t$. Where have you seen this before? (Hint: which learning rate turns gradient descent on $\frac{1}{2}(w - x_i)^2$ into the calculation of an ordinary average?)

<details>
<summary>Hint</summary>

For 2, take the derivative with respect to the learning rate. For 5, the average of t numbers can be updated from the average of t − 1 numbers.

</details>

**🔥 Exercise 8.4** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about photos of 6 kinds of screws is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The CNN has 40 times fewer weights than the flat network. That's why it's faster."
>
> **B.** "We mirrored the photos left to right, so that we'd have more training data. Two of the six kinds are screws with a left-hand and a right-hand thread."
>
> **C.** "The validation accuracy was 91.2 % with augmentation and 88.0 % without (3 starts each, scatter 0.4). We chose the version with augmentation, and opened the test set once: 90.6 %."
>
> **D.** "The training loss (0.50) is higher than the validation loss (0.41). So the network is underfitting, and we doubled the number of layers."
>
> **E.** "The network recognizes screws anywhere in the picture, because a CNN doesn't depend on the place. All training photos had the screw in the middle."
>
> **F.** "With batch normalization, we could use a learning rate that was 10 times as large. Without it, this learning rate led to guessing. So batch normalization improves the accuracy by 70 points."
>
> **G.** "We tried 60 settings. The best one had 93.1 % in validation. We expect this accuracy in the factory."
>
> **H.** "The cosine schedule reached 92 %, and a fixed learning rate of 0.5 only 60 %. This shows how important schedules are."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For D: which two numbers would you need to decide this?
4. For E: how would you test the claim in ten minutes?

<details>
<summary>Hint</summary>

Ask for each sentence which fair opponent is missing, and what the network has really seen.

</details>
