# 11 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. (5, 2), and then (12, 6). The second result is $6 \cdot (2, 1)$: it has the same direction, only six times longer. So (2, 1) is an eigenvector.
2. 13. Without a correlation, the variances simply add up.
3. It removes the interference completely, because every channel loses the same value.

## 1. PCA

**1.1** (a) Sum: $(10 + 10 + 2 \cdot 6)/2 = 16$. Difference: $(10 + 10 - 12)/2 = 4$. (b) $16/20 = 80$ %. (c) The start has 10. Step 1: $C$ times (1, 0) is (10, 6), with the length 1 that's (0.857, 0.514), and the variance is 15.3. Step 2: (0.750, 0.662), variance 15.95. It's already close to 16. (d) Now the difference has 16 and the sum 4. When one electrode goes up, the other one goes down. For example, they lie on the two sides of a source whose field points from one to the other. Or the reference has been calculated from both.

**1.2** (a) Three for 90 % (that's 95 %), and two for 80 % (85 %). (b) In nV, the numbers are 1,000 times larger and the variance a million times. The first component is now this one electrode, with practically 100 %. PCA believes every number as it is. It doesn't know units.

**1.3** (a) $\lambda = s^2/(n-1)$: $900/100 = 9$ and $100/100 = 1$. So the first component has 90 %. (b) Both. It's the same axis, only with the arrow at the other end. The scores have the opposite sign, too, so the product is the same.

## 2. Components

**2.1** (a) First subtract the mean: (5, 5). Score 1: $0.8 \cdot 5 + 0.6 \cdot 5 = 7$. Score 2: $-3 + 4 = 1$. (b) $(3, 1) + 7 \cdot (0.8, 0.6) = (8.6, 5.2)$. The mistake is (−0.6, 0.8), and its length is 1. That's exactly score 2. (c) $(8.6, 5.2) + 1 \cdot (-0.6, 0.8) = (8, 6)$. Nothing is lost. (d) 2, the variance of the score that's always left out.

## 3. t-SNE

**3.1** (a) 2 and 4. (b) $2^{1.36} = 2.6$. "I have four acquaintances, but one of them gets most of my time. It feels like two or three friends." (c) $0.3 \cdot \ln 10 = 0.69$ and $0.03 \cdot \ln 0.1 = -0.07$. It avoids tearing friends apart. Strangers side by side cost nothing. (d) Every point gets its own $\sigma$, so that it has the same number of neighbours. In a loose group, $\sigma$ is simply larger. After that, both groups look the same to the algorithm.

**3.2** (a) Not true. The size was made equal by the separate $\sigma$. (b) Not true. The long tail makes large distances free of charge. (c) Mostly true. That's what the method is made for. Still, check it with another perplexity. (d) Not true. The position on the paper has no meaning. It would be unreliable if *other points* were together in an island.

## 4. ICA

**4.1** (a) $A$ has the rows (2, 1) and (1, 1). Its columns are (2, 1) for source 1 and (1, 1) for source 2. Their scalar product is 3, so they aren't perpendicular. PCA couldn't find them. (b) Subtract the second equation from the first one: $s_1 = x_1 - x_2$. Then $s_2 = x_2 - s_1 = 2 x_2 - x_1$. So $W$ has the rows (1, −1) and (−1, 2). (c) $s_1 = 2$ and $s_2 = 1$. (d) The first column divided by 10, the second one times −1: $A'$ has the rows (0.2, −1) and (0.1, −1). It gives exactly the same measurements. No measurement at these electrodes can decide.

**4.2** (a) The fourth power is always 1, so $1 - 3 = -2$. That's the smallest value there is. (b) $(16 + 16)/8 - 3 = 1$. (c) $(81 + 81)/18 - 3 = 6$. The rarer and larger the jumps, the larger the kurtosis. So (c) looks most like an eye signal with blinks.

## 5. Maps

**5.1** (a) Each row gives $1 + 4 \cdot 0.6 = 3.4$. So the eigenvalue is 3.4, and that's 68 %. (b) The first row gives $1 - 0.6 = 0.4$, the second one $-0.4$, and the others 0. So the eigenvalue is 0.4, and all four remaining ones are the same. Check: $3.4 + 4 \cdot 0.4 = 5$. (c) In the direction (0, 0, 0, 1, −1), "4 minus 5". The rank is 4. (d) "The first component contains 68 % of the variance of these five channels. They're strongly correlated, for example because the skull blurs every signal." About the activity of the brain, the number says nothing.

## 6. The eye

**6.1** (a) 1: blinks. 2: alpha rhythm of the visual area. 3: the temple muscle, or this electrode itself. 4: probably a brain rhythm (theta) from the front, maybe with a bit of the eye. (b) Only number 1, without any doubt. (c) No. It has nothing to do with the eyes, and its correlation is small. The EOG witness only finds eyes. (d) For removing it: the correlation is clearly above that of numbers 2 and 3. Against it: the map is in the middle and not at the edge, and a spectrum with a peak is typical for the brain. The EOG electrodes hear the front of the brain, too. I'd keep it, and write down the decision. And I'd check whether the result changes if it's removed.

**6.2** (a) $32^2 \cdot 30 = 30720$ samples, so 123 s, about two minutes. (b) No. The signal doesn't contain more information just because you look at it twice as often. Neighbouring samples are almost equal. The rule of thumb counts samples at a usual rate.

## 7. Cleaning

**7.1** (a) The eye parts are 200, 50 and 12.5. Clean: 10, −4 and 7.5 µV. (b) From 25 % to 4 %. (c) $2 \cdot 0.6 = 1.2$ µV, and $(1.2/9)^2 = 1.8$ %. (d) 12 (or 11 after an average reference). "What exactly did each of these ten components show? How much power between 8 and 30 Hz is gone at C3 and C4?" Removing ten components isn't the safe side. It's the destructive one.

## 8. Decoding

**8.1** (a) 76 and 69. The differences are 9, 5, 8 and 6, so 7 on average. (b) The difference is compared within the same fold. An easy run is easy for both. The four differences lie between 5 and 9, always in the same direction. (c) The eyes knew the answer. 69 % is the honest number for somebody whose eyes may not help. (Name the 76 % as well and say where the difference comes from.) (d) The eyes know nothing, so the cleaning has removed brain signal. Look at the removed components again. Perhaps one of them had a peak at 10 Hz. Then clean more gently and repeat the comparison, but don't choose the components by the accuracy.

## 9. Trials

**9.1** (a) $9/16 = 56$ % person, $1/16 = 6$ % hand, $6/16 = 38$ % noise. (b) Islands of people, and inside every island a mixture of both colours. (c) Within one person, the first share is gone. Then the hand has $1/7 = 14$ % instead of 6 %, so a structure may become visible that was hidden before.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.4** (1) Electrode B, with $4/5 = 80$ % of the variance. (2) The offset adds $10^2 = 100$ to A: the matrix has 101 and 4 on the diagonal. (3) Electrode A, with $101/105 = 96$ %. (4) It describes the offset, so *where* the cloud lies and not how it's spread. With pictures, the first "component" then looks like the mean picture, and it explains suspiciously much.

**1.5** (1) $\ln 100 / \ln \lambda_1$: 2.6, 6.6 and 48 steps. (2) My program needed 4, 8 and 48 (the median over 50 starts). It's slightly more because the start can be unlucky. (3) You get a different direction every time. All directions in the plane of the two eigenvectors are equally good, and the start decides. (4) If two components explain almost the same share, their exact directions are an accident. With new data, they may be rotated or swapped. Only the plane that they span together is reliable.

**2.2** (1) 30. (2) 3. The noise has the same strength in all directions, so you keep three of 30 parts and lose 90 % of it. (3) It's gone. Its direction has the variance 1.5, hardly more than the noise, and it isn't among the first three. (4) The noisy channel has more variance than the strongest signal. PCA puts it in first place. So you keep the noise and throw away the signal with the variance 5. The method only works if the noise is equally strong everywhere.

**2.3** (1) 64,000. (2) 10,000 scores, ten components with 64 numbers each and the mean picture: $10000 + 640 + 64 = 10704$. That's six times less. (3) $64 n \gt 10 n + 704$, so from 14 pictures on. (4) In pictures of digits, neighbouring pixels are similar, and some never change. So a few patterns are enough. Random dots have no patterns. There, all 64 directions are equally important.

**3.3** (1) With 3: dozens of small clumps and threads. With 30 and 100: one round, even cloud. (2) With 3. (3) Each point only cares about its three nearest neighbours. Everybody has three nearest neighbours, even in pure noise. So small groups form everywhere, and the large order is missing. (4) Another perplexity. Or the same map for noise with the same spread and the same correlations. If the noise makes the same islands, the islands mean nothing.

**4.3** (1) The spread is 1.71, and the mean of the fourth powers is 1.73, so $k = -1.27$. (2) −0.63 and about −0.13. (3) $k/n$. With equal weights $1/\sqrt{n}$, each of the $n$ signals contributes $k/n^2$. (4) Almost perfectly bell-shaped. There, ICA has nothing to hold on to. What it finds well are a few strong sources that stand out from the crowd, such as blinks.

**4.4** (1) For example (3, 4, 0), (1, 2, 2) and (0, 1, 3). (2) No. Two numbers can't determine three. Infinitely many combinations fit. (3) Yes! The cloud consists of three lines: horizontal (only source 1), vertical (only source 2) and diagonal (only source 3). The directions are the three patterns. (4) ICA on EEG gives as many components as there are channels, although there are many more sources. It works for sources that are strong, or that are rarely active at the same time as others. The rest shares a few mixed components.

**5.2** (1) The loose electrode, with $10000/12900 = 78$ %. (2) A single point, and everything else is white. (3) Nothing. The first component is already enough for 75 %, and it contains only the cable. (4) The loose cable can't dominate any more. But now a channel with almost no signal counts as much as a good one, and its noise is blown up. In addition, you lose the information *where* the signal is strong. It's better to find bad channels first.

**5.3** (1) No change of sign (one hill), one change (two halves), two changes (the middle against both ends). (2) 58, 20 and 8 %. (3) All components have about the same share (around 8 %), and the curves look random. They're different every time. (4) The same analysis for noise that's as smooth as their data. A front–back pattern appears there, too. They'd have to show that their time course is connected with something, for example with the task.

**6.3** (1) Most people say: about zero. (2) Typically 0.41, and in 39 % of the cases above 0.5. (3) 0.02, as expected. (4) The position changes slowly. Whoever is far to the right now will still be there 50 steps later. So the 1,000 positions contain only a handful of really new values. With five points, a large correlation by accident is normal. Keep this picture in mind if you see two slow curves that "clearly belong together".

**6.4** (1) $\sum_k h_k A s(t-k) = A \sum_k h_k s(t-k)$. The matrix doesn't depend on $k$, so you can pull it out of the sum. (2) The filter is linear, and it's the same for all channels. (3) Front and back electrodes now contain differently filtered sources. No single matrix fits any more. (4) The mixing matrix changes in the middle. ICA looks for *one* matrix for the whole recording and finds a compromise that's right for neither half. Often, the jump itself then becomes a component.

**7.2** (1) Exactly the brain part $b$. (2) $0.2 \cdot 0.3 = 6$ % of the frontal brain activity. At C3, this isn't dramatic. (3) $0.8 \cdot 0.3 = 24$ %. Near the eyes, the method costs a quarter of the frontal signals. (4) ICA separates the eye from the brain before it subtracts anything, so the brain part in the EOG channel doesn't matter as much. The regression needs only one number per electrode. It works from the first minute, and it can be done live in every sample.

**8.2** (1) "Blink means left, no blink means right." Correct: 40 % of the left trials and 80 % of the right ones, so 60 %. (2) Hardly. A blink is a slow hill at the forehead. (3) Count the blinks per class. 40 against 20 % is obvious. (4) The moment of a blink can still be recognised if the removal wasn't perfect: a small rest at the front, or a hole where brain signal is missing. And people who blink also do other things, for example move the forehead muscle.

**9.2** (1) In my simulation, 65 %, as predicted. (2) 56 %. The limit between left and right lies at another place for every person. (3) 65 % again. The offset was the only problem, and it's gone. (4) You needed *all* the trials of this person, also the future ones, and both hands equally often. In the first minute, a BCI has neither.

## Extra hard

**1.6** (1) The shadow is $(w^\top x) w$, and the rest is perpendicular to it. Pythagoras: $\lvert x \rvert^2 = (w^\top x)^2 + \lvert \text{rest} \rvert^2$. Take the mean over all moments. The left side is the total variance, and it doesn't depend on $w$. So if the variance of the shadow becomes larger, the mean squared distance must become smaller by the same amount. Both searches have the same winner. (2) The slope is the covariance divided by the variance of A: $2/5 = 0.4$. It's flatter than the component. (3) A from B: $A = (2/2) \cdot B$, so a slope of 1 in the same picture. The component lies between the two. (4) The first one: vertical distances (mistakes in B). The second one: horizontal distances (mistakes in A). PCA: the shortest distance to the line, perpendicular to it. (5) The two regressions move along: their slopes become 4 and 10, and converted back, that's 0.4 and 1 again. The component has the slope 9.85 now, so converted back 0.985 instead of 0.5. It's a different line. "Perpendicular" and "length" depend on the units. (6) The feature with the larger numbers decides the result. Features with different units must be scaled first, and the way you scale them is a decision that you have to name.

**3.4** (1) "Six types": a small perplexity makes islands even from noise. "Type 4 differs most": distances between islands mean nothing. "Healthy people are more alike": the size of an island means nothing either, and every island is made equally dense. (2) Everybody cares about five neighbours. With 75, everybody has almost all others as neighbours. Then the map shows hardly any groups at all. (3) For example: the patients differ evenly in age and in the severity of the disease, without any gaps. Or there were six recording days or six clinics with different devices. Then the islands are real, but they aren't types of the *disease*. (4) Several perplexities and seeds. The same map with simulated patients without groups. Clustering in the original data and not on the map, with a check of its stability. Colouring by clinic, day, age and medication. And the best one: do the types appear again in new patients? (5) The positions were calculated with *all* 80 people, also with those who were later in the test folds. So the test people have helped to make the features. For a new patient, there's no position: t-SNE moves points, but it doesn't learn a rule that could be applied to somebody new. That's why there's no `transform`. The 93 % describe a method that nobody can use. (6) To have an idea. "There might be groups, let's check" is a good result of a map. It's the beginning of an analysis and not the end.

**4.5** (1) Write out $(c s_1 + d s_2)^4$. Terms with an odd power of a source have the mean zero. What's left is $c^4 m_1 + 6 c^2 d^2 + d^4 m_2$ with the fourth moments $m = k + 3$. Subtract $3 = 3 (c^2 + d^2)^2 = 3 c^4 + 6 c^2 d^2 + 3 d^4$. The middle terms cancel, and $c^4 k_1 + d^4 k_2$ remains. (2) $3 (c^4 + d^4) = 3 (1 - 2 c^2 d^2)$. It's 3 if $c$ or $d$ is zero, and smallest for $c^2 = d^2 = 1/2$: 1.5 at 45°. (3) $3 c^4 = 1.2 d^4$, so $\tan^4 \theta = 2.5$ and $\theta = 51.5°$. There, a peaky and a flat signal cancel exactly, but the mixture isn't a bell. Every bell has the kurtosis 0, but not everything with kurtosis 0 is a bell. (4) With two bells, the kurtosis is 0 at every angle. There's nothing to find. With one bell ($k_2 = 0$), it's $c^4 k_1$. The maximum is at source 1, and source 2 is then simply what's left. So one bell is allowed. (5) Whitening already solves the part that the correlations can answer. Before, a 2 × 2 matrix has four unknown numbers. Afterwards, only a rotation is missing, and that's one angle. (6) The jump to the fourth power is 6.25 million. Even divided by 10,000 samples, that's 625, a hundred times more than any real source. ICA will deliver this jump as its clearest "source", with a map that shows only this electrode. So remove such moments before you learn.

**5.4** (1) 31: the replaced channel contains nothing new. Then 30: the average reference removes the pattern "all channels equal", and this pattern was still possible, because the weights add up to 1. Then 28. (2) For whitening, it divides by the spread in every direction, and in two directions, that's practically zero. It blows up rounding errors and then looks for "sources" in them. Often you get two components that look alike or strange. Ask for 30. (3) The broken channel goes into the mean, and the mean is subtracted from all 31 healthy ones. Afterwards, everybody carries a small part of the disturbance. Replacing channel 8 doesn't take it out any more. (4) In the empty directions, the variance isn't exactly 0, but about $10^{-17}$, a rounding error. The inverse is its reciprocal. The LDA now gives these directions a gigantic weight. Its decision depends on rounding errors. (5) It can learn *who* was recorded: in some directions, person 1 has exactly nothing, and person 2 has a little. If one group (for example the patients) needed more cleaning, the decoder can recognise patients by their preprocessing, without using the brain at all. (6) Reduce everybody to the same number of directions, for example 28, which costs a bit of signal for the good recordings. Or use shrinkage, which adds a little variance to every direction. It costs a bit of accuracy of the covariance. Or work with the same few channels for everybody, which costs the other channels.

**8.3** (1) A: the eyes alone reach 78 %, and the removed part 76 %. So the eyes knew the answer, and 66 % is what the brain adds on its own. B: the eyes know nothing (52 %), but the removed part knows a lot (71 %). Brain signal was thrown away. C: neither the eyes nor the removed part know anything, and 71 against 74 is within the uncertainty. Nothing happened. (2) For B. Look at the removed components: map, time course, spectrum. Keep the one with brain in it, or learn ICA with more data so that eye and brain separate better. Then repeat it, with a rule that was fixed before. (3) For a person who can move the eyes well, it may be useful, but then an eye tracker is simpler and better. For a person who can't move the eyes, it's worthless. The paper must say "uses eye movements" and mustn't say "brain control". (4) Each version was chosen because of its test result. Such a maximum is always too good. Decide on one rule for everybody before. (5) Raw about 100, only EOG about 100, only the removed part about 100, cleaned about 50 (or a little more if a rest of the eyes remains). (6) For example: the arrows always appear exactly in the centre and are very small, or a sound or a letter gives the command. Kim looks at a fixed point, and the eye channel is checked live. In half of the blocks, "X" means left, and in the other half, it means right.

**9.3** (1) D is fine. It says on which data ICA was learned, by which rule the components were chosen, and that the eyes alone already know a lot. And it reports the lower number. (2) The others:

- *A:* PCA components are perpendicular by force. Smooth noise gives the same maps.
- *B:* Distances between islands mean nothing.
- *C:* "Strange" isn't a criterion, and almost half of the directions are gone. "Cleaner" isn't a measurement.
- *E:* The number of components was chosen by the test result. 81 % is too good.
- *F:* See question 4.
- *G:* After the average reference, only 29 directions are left. The 30th component consists of rounding errors.
- *H:* Variance isn't information about the task. The largest direction can be useless for the decoder.

(3) Repairable: C (report the loss at C3 and C4 between the blinks), E (choose the number with an inner cross-validation), G (ask for 29), H (test the decoder with and without this component). To be deleted: A and B, because the method can't show that in principle, and the conclusion in F. (4) The eye channel also hears the front of the brain. If nothing at all is left in common, this part of the brain has been removed, too. The perfect zero is rather a sign that too much was taken away.
