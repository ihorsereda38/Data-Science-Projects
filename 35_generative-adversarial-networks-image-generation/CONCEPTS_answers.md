# 35 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. −ln 0.9 = 0.11. With 0.5, it's 0.69: that's guessing.
2. In which direction, and how strongly, the loss changes if this weight is increased a little.
3. (32 + 2 · 1 − 4)/2 + 1 = 16, so 16 × 16.

## 1. The game

**1.1** (a) 20/80 = 25 %. (b) −ln 0.9 − ln 0.8 = 0.11 + 0.22 = 0.33. (c) −ln 0.2 = 1.61. (d) For example: both are getting better at the same speed; neither of them is learning anything any more; they're running around in circles; or the balance has been reached. (e) Not necessarily. Perhaps Ines is simply a bad judge. Only a *good* judge who has no idea any more would be a compliment for the machine.

## 2. From numbers to leaves

**2.1** (a) For example: z below 0.2 round, from 0.2 to 0.5 pointed, above 0.5 jagged. (b) 0 in Ines's turn, and 1 in the machine's turn. (c) 0.02 with ln(1 − D), and 0.98 with −ln D. So with the second one, the machine gets almost 50 times as strong a signal. (d) Only one thing: "everything above 1 is real". She wins at once, without learning anything about pictures, and then the machine can't learn anything from her either. (e) 64 · 128 + 128 = 8,320, and 128 · 784 + 784 = 101,136. Together 109,456.

## 3. Diagnosis

**3.1** (a) (1) Ines is far too strong. She's completely sure, and the machine gets no more useful hints. (2) Ines is clueless, although the pictures are bad. So she's too weak, or has hardly learned anything. (3) Mode collapse. (4) This looks healthy. (b) At most (1), because a loss of almost zero is an alarm. (2) and (4) have almost the same losses, but one is mush and the other one a success. (c) Otherwise, you don't know whether a picture is different because of the training or because of the other address. (d) Save the pictures and the machine regularly, measure quality and variety each time, and take the best state. With a GAN, the last one often isn't the best one.

## 4. Collapse

**4.1** (a) A: 25/95 = 26 %. B: 25/55 = 45 %. C and D: 100 %. (b) For C and D. But it doesn't make any of them, so it never gets this feedback. The gradient only says how the *existing* leaves should change a little. It doesn't say: "Far away from here, there's something completely different." (c) Machine 2, because Theo needs variety. The other one would be better if he needed three perfect leaves for a poster. (d) No. 16 different pictures can all belong to the same two kinds. Count the kinds, and look at many more.

## 5. Calming down

**5.1** (a) 0.9, 0.45 and 0. She's never completely sure about real leaves any more. (b) A: 1, 1, 1, 1, so 1.0. B: 2, 0, 0, 2, so also 1.0. B is the collapse. The distance notices that it isn't right, but not *which* disease it is. So one number is never enough. (c) The judge with log loss says "0 %" three times, because the lengths never overlap. The earth mover says 10, 5 and 1. Only the second one shows the machine that it's getting better. (d) The same seed for both, or better several seeds each. In my example, the same method brought between 3 and 6 kinds, just by chance.

## 6. Larger pictures

**6.1** (a) 7 → 14 → 28. That fits MNIST and Fashion-MNIST. (b) k = 4, p = 0, and s doesn't matter, because there's only one number to stamp (usually s = 1). (c) 2, 0, 4 and then, shifted by two, 1, 0, 2. Sum: 2, 0, 5, 0, 2. (d) 3, 2, 3, 2, … So yes, there can be a checkerboard, even if it's weaker than with a stamp of 3. (e) 128 · 64 · 16 + 64 = 131,136.

## 7. The walk

**7.1** (a) $\sqrt{256} = 16$, and halfway 16 divided by $\sqrt{2}$, so 11.3. (b) By $\sqrt{2} = 1.41$. (c) The first one jumps. It knows two islands, and perhaps it has learned pictures by heart. The second one has arranged its addresses in a smooth way. (d) No, it's unavoidable. A network can't jump, so it has to build something in between. It only becomes a problem if such in-between pictures are frequent. (e) In a fade, both pictures would be visible on top of each other, like a double exposure. In a real walk, the *shape* changes: a line moves, a loop closes.

## 8. Measuring

**8.1** (a) A: 2² + 0 = 4. B: 0 + 3² = 9. (b) A makes everything a little too large, but with the right variety. B has the right average, but far too little variety: a collapse. (c) You can't say that. With few pictures, the FID is always too large. Calculate yours again with 50,000 pictures. (d) Very good! The best possible value is 9, so only 2 are really due to your model.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 40/50 = 0.8, 30/60 = 0.5, 20/40 = 0.5 and 10/50 = 0.2. (2) For real leaves 0.60, for artificial ones also 0.60, together 1.19. (3) She's better than guessing by 0.19, because the machine doesn't make the shapes as often as nature does. (4) For shape 1: here, Ines says 80 %. So it will make more of this shape, and fewer of shape 4. That's the right direction. (5) A worse one. "80 %" and "51 %" would both be "real" for her, and the machine wouldn't know which shape is missing the most.

**2.2** (1) For example: if z is below 0, then 4, otherwise 11, plus a little noise. Half of all z lie below 0. (3) In between, at 5 to 10 cm, where nature has no leaves at all. (4) With 7.5 + 3.5 · tanh(c · z), it's about 1 % for c = 50, 11 % for c = 5, 26 % for c = 2 and 49 % for c = 1. (5) It can only approximate separate groups. A few leaves always land on the bridge in between. To make the bridge thin, it needs very steep places, so large weights, and they're hard to learn.

**3.2** (1) Selected by whom, and how? Show the first ones, or a random grid. (2) The loss depends on the opponent. And even a good measure doesn't "quadruple" like that. (3) With new addresses, the pictures would also look different without any training. (4) 16 are too few, and different pictures can belong to the same kind. (5) That sounds like copying. Show the most similar training pictures next to them. (6) Equal losses don't mean anything. The two have different tasks.

**4.2** (1) $0.9^{20} = 12$ %. (2) 1.2 kinds. With 100 pictures, practically none (0.0003). (3) No, that's perfectly normal with 20 pictures. (4) 44. (5) You'd expect 100 ± 9. So 30 is no coincidence: kind 7 is being neglected, although it hasn't disappeared. That's a partial collapse.

**5.2** (1) A: 1.0. B: 0, because the order doesn't matter. C: (4 + 2 + 1 + 5)/4 = 3.0. (2) A: none right, C: none right, B: all. So A and C would be equally bad, although A is very close. (3) B is perfect, and A is usable. C is a collapse. (4) Move the constant value a little to the right. It gets further away from all the leaves on the left, and closer to all those on the right. As long as there are more on one side, it's worth moving there. So the best place is where both sides are equally large. (5) Points in a plane have no order. Then you have to look for the best way of pairing them up, and even with four leaves, there are 24 possibilities.

**6.2** (1) 1 → 4 → 8 → 16 → 32 → 64. (2) 819,200; 2,097,152; 524,288; 131,072; 3,072. (3) The second one, from 512 to 256. So most of the weights are where the picture is still tiny. (4) (4 − 1) · 2 − 2 + 3 = 7, not 8. (5) After every layer except the last one.

**7.2** (1) 1.25 ± 0.66, 2.74 ± 0.70 and 9.97 ± 0.71. The length grows, but the fluctuation stays the same. (2) About 1 in 100,000. (3) The length falls from 10 to about 7.1 in the middle, and rises again. (4) It stays at about 10 all the time. (5) No. With two numbers, lengths between 0 and 3 are all common, so the middle isn't empty.

**8.2** (1) Half of the leaves 6 cm, the other half 12 cm: mean 9, spread 3. (2) At once: two needles instead of a hill. (3) 9 ± 5. Its highest point is at 9 cm, exactly where nature has no leaves at all. (4) For example the earth mover's distance, a comparison of the histograms, or counting the kinds with a classifier. (5) It's one single number that notices both missing quality and missing variety, and everybody uses it. So results can be compared, as long as the number of pictures is the same. But it's not a proof.

## Extra hard

**1.3** (1) The derivative is $a/D - b/(1 - D)$. Setting it to zero gives $D = a/(a + b)$. (2) The sum over all shapes of $a \ln \frac{a}{a + b} + b \ln \frac{b}{a + b}$. (3) For a = b, both logarithms are ln ½. The a add up to 1, and so do the b. That gives −2 ln 2 (the 1.39 with a minus sign). (4) With $m = (a + b)/2$, the sum is $-2 \ln 2 + \text{KL}(a \Vert m) + \text{KL}(b \Vert m)$. Both KL divergences are at least 0, and are only 0 if a = m = b. (5) That Ines is perfect at every moment, and that the machine can produce *every* distribution and is moved there directly. In reality, both have a limited number of weights, learn in small steps and see only a finite number of leaves.

**4.3** (1) The second leaf has to differ from one, the third from two: $(1 - \frac{1}{M})(1 - \frac{2}{M}) \cdots$. With $1 - x \approx e^{-x}$, this is $e^{-(1 + 2 + \dots + (N - 1))/M}$, and the sum is about $N^2/2$. (2) $23^2/730 = 0.72$, and $e^{-0.72} = 0.48$. So twins with about 50 %. (3) $N^2/(2M) = \ln 2$, so M = 1,600/1.39 = about 1,150. (4) The machine can only make a small part of the variety in the data. It's a collapse, even if each grid looks colorful. (5) Too low, if you mean *all* the leaves that are possible at all: frequent leaves lead to twins more quickly. So it's rather an "effective number" of leaves.

**5.3** (1) (1; 0.1), (0.99; 0.2), (0.97; 0.299). (2) $(t - \eta s)^2 + (s + \eta t)^2 = (1 + \eta^2)(t^2 + s^2)$. The mixed terms −2ηts and +2ηts cancel out. (3) The point circles around the balance, and moves further and further away. After 100 steps, the distance has become $1.01^{50} = 1.64$ times as large. (4) With $t' = -s$ and $s' = t - c s$, the derivative of $t^2 + s^2$ is $-2ts + 2s(t - cs) = -2 c s^2$. That's never positive, so it spirals inwards. (5) Ines isn't allowed to become steep. This dampens the swinging, like a shock absorber. It's the gradient penalty.

**7.3** (1) Each $z_i^2$ has the mean 1 and the variance 3 − 1 = 2. They're independent, so both add up. (2) For the squared length, it's $\sqrt{2d}/d = \sqrt{2/d}$, and for the length itself half of that. With d = 100, that's 7 %, and it gets smaller and smaller. (3) The density is highest at 0, but there's almost no *space* there. At the distance r, the space grows like $r^{d-1}$. Density times space has its maximum close to $\sqrt{d}$. (4) The scalar product has the mean 0 and the variance d, so it's about ±√d. Divided by the lengths (together d), the cosine is only about ±1/√d. (5) $\Vert (a + b)/2 \Vert^2 = (\Vert a \Vert^2 + \Vert b \Vert^2 + 2 a \cdot b)/4 \approx (d + d + 0)/4 = d/2$.

**8.3** (1) E. It tests the real benefit, on real data from new patients, several times, and it also names a simple opponent. (2)
- *A:* The loss only says who has the upper hand. Perhaps the discriminator got better.
- *B:* Eight hand-picked ones of 5,000 prove nothing at all.
- *C:* With fewer heartbeats, the FID is always larger. And "twice as bad" can't be read from it anyway.
- *D:* A judge who's completely sure is a bad teacher, because there's no slope left.
- *F:* The GAN has seen the test patients. Its artificial heartbeats carry their features into the training.
- *G:* "Very similar to each other" is the description of a collapse.
- *H:* A network can't jump, so it builds something between any two heartbeats, whether it exists in nature or not.

(3) The GAN brings 3 points, and noise, which costs nothing, brings 2. The difference of 1 point is as large as the fluctuation. So the effort probably isn't worth it here. (4) First divide the patients, and then train the GAN only with those for the training. The whisperer was the GAN itself.
