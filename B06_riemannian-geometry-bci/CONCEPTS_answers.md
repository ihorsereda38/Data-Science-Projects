# B06 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $3/\sqrt{4 \cdot 9} = 0.5$.
2. 0. The two cancel each other out, because $\ln(4 \cdot 1/4) = \ln 1$.
3. The 3 lies in the direction (1, 1), so both sensors shake together. The 1 lies in the direction (1, −1), where they shake against each other.

## 1. Half and double

**1.1** (a) 212.5 % and 100 %. Only the geometric mean brings you back. (b) Both crossings have the determinant 9. The ordinary mean has the variances (5, 5) and the determinant 25. The mean of the ratios has (3, 3) and the determinant 9. (c) The first one: yes. The second one: no, with $w = (1, -1)$ the variance is $1 - 2 - 2 + 1 = -2$. The third one: no, with $w = (0, 1)$ it's exactly 0. This table lies on the edge of the world. (d) With differences: 9, 5, 1, −3, so the second step leaves the world. With ratios: 9, 5, 2.8, 1.5, and this can go on forever. (e) It's completely flat, just a line. The determinant is zero, so it lies exactly on the edge. One sensor is only a copy of the other one.

**1.2** (a) Variances $10/4 = 2.5$ and $4/4 = 1$, covariance $(2 + 2 - 1 - 1)/4 = 0.5$. (b) Yes: both variances are positive, and the determinant is $2.5 - 0.25 = 2.25$. (c) Mostly along sensor 1, and tilted a bit towards sensor 2 (by about 17°), because the two shake together slightly.

## 2. The distance

**2.1** (a) The ratios are 4 and $1/4$, so $\sqrt{1.39^2 + 1.39^2} = 1.96$. (b) Both ratios are 3: $\sqrt{2} \cdot 1.10 = 1.55$. (c) Doubled values mean four times the variance: A = (4, 4) and B = (16, 1). The ratios are still 4 and $1/4$, and the distance is still 1.96. (d) From (1, 4) to (16, 1): ratios 16 and $1/4$, so $\sqrt{2.77^2 + 1.39^2} = 3.10$. The change of the amplifier is now part of the distance. (e) Sensor 1 contributes $\ln 4 = 1.39$, and sensor 2 $\ln 10 = 2.30$. So the sensor that hardly moves at all determines the distance. Hanna doesn't want this. She should leave it out, or use shrinkage.

**2.2** Ordinary: (0.1, 0.5), (1, 3), (10, 15), (100, 140). With ratios: (100, 140) with 0.34, (10, 15) with 0.41, (1, 3) with 1.10, (0.1, 0.5) with 1.61. That's exactly the opposite order.

## 3. The middle

**3.1** (a) 7 and 4. (b) The arrows are −1.95, −0.56 and 0.83, with the mean −0.56. So you arrive at $7 \cdot e^{-0.56} = 4$, in a single step. (c) 255 and 15.9. (d) (2, 3). The determinants are 9 and 4, their geometric mean is 6, and $2 \cdot 3 = 6$. (e) If all ellipses have the same axes, for example if no crossing has a covariance. Then every direction is a problem with simple numbers.

## 4. The nearest mean

**4.1** (a) Left: $\ln(16/6) = 0.98$ and 0, so 0.98. Right: $\ln 3 = 1.10$ and $\ln 2 = 0.69$, so 1.30. It's the left lane. (b) Left: 10. Right: $\sqrt{4^2 + 2^2} = 4.5$. So it's the right lane. For the ordinary ruler, 6 is nearer to 2 than to 16. But in ratios, 6 is three times 2, and 16 is only 2.7 times 6. (c) Left: $\sqrt{0.41^2 + 1.39^2} = 1.44$. Right: $\sqrt{2.48^2 + 0.69^2} = 2.58$. It's still the left lane, but the crossing is now farther away from both. (d) Left gets $\ln 9 = 2.20$ in addition, and right only $\ln 4.5 = 1.50$. The distances are now 2.41 and 1.99, so the decision is "right lane". A chance difference in a useless sensor has turned it around. (e) $12 \cdot 13/2 = 78$ per class, so 156.

## 5. The map

**5.1** (a) The arrow has 1.39 and 0 on the diagonal and 0 beside it. The list is (1.39, 0, 0). (b) Relative to (2, 2), the crossing is (1, 4). So the arrow has 0 and 1.39 on the diagonal. (c) $\sqrt{3 \cdot 0.55^2} = 0.95$ instead of 1.10. So everything that the sensors do *together* counts too little, and the map is distorted. (d) 78, and with four bands 312. (e) A strong brake (regularization). With more numbers than crossings, a logistic regression could separate the training data perfectly by pure chance.

## 6. The virtual sensor

**6.1** (a) Both have 10. So for the ordinary covariance, the two crossings are the same. (b) A: $1 + 0 + 4 + 0 + 2 = 7$. B: $-2 + 0 - 2 + 0 + 2 = -2$. (c) A has the rows (6, 7) and (7, 10), B has the rows (6, −2) and (−2, 10). They only differ in the field "virtual and real". (d) Six sensors, so $6 \cdot 7/2 = 21$. (e) "Every test crossing with a clack then contains a bit of itself in the prototype. And the product of a crossing with itself is always positive. So exactly these crossings get a bonus that no new crossing will ever get." With few target crossings, this is a lot.

## 7. From week to week

**7.1** (a) Three times the values are nine times the variance: left (8, 18), right (2, 72). (b) Week 1: (4, 4). Week 2: (4, 36). (c) In both weeks: left (2, 0.5), right (0.5, 2). (d) To the left middle: $\ln(18/2) = 2.20$. To the right middle: $\sqrt{1.39^2 + 0.81^2} = 1.61$. So the right lane seems closer, and that's wrong. (e) The middle is now (5.7, 25.5), and the left crossing becomes (1.41, 0.71). It's still closer to "left" (0.49) than to "right" (1.47). But before, it was 0 and 1.96. So the lead has melted from 1.96 to 0.98, and with some noise, left crossings will now be taken for right ones more often.

## 8. The picture

**8.1** (a) Yes. It's a triangle with a right angle, because $9 + 16 = 25$. (b) The table of distances is the same for every map that's been turned or mirrored. (c) Nothing follows from this. The size of an island in t-SNE has no meaning. Calculate the mean distance within each week instead. (d) The two methods promise different things. Perhaps the picture has only changed because the method has. (e) Crossings from different weeks are no farther apart than those from the same week. So the week has disappeared as a difference. It doesn't tell you whether you can separate the lanes.

## 9. The report

**9.1** (a) $24/9 = 2.7$ points, better for 7 of 9 people. (b) For example: "The first method was 2.7 points better on average (from −2 to +8, better for 7 of 9 people). With nine people, this can still be chance (p = 0.07)." (c) The trials of one person aren't independent. His test answers the question whether these nine people would show the same again with more trials. It says nothing about new people. (d) The limit is $0.05/6 = 0.008$. So: "There's a hint of a difference, but it isn't proven, considering that we made six comparisons." (e) Not A. At home, every day is a new session, so what counts is the accuracy across sessions.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) 10.9 and 1.6. Nine values lie below both. But the ordinary mean is eleven times as large as a typical crossing. (2) $(\sqrt{a} - \sqrt{b})^2 \ge 0$, so $a + b \ge 2 \sqrt{a b}$. They're equal only if $a = b$. (3) It's large if the trials differ by large factors, for example with artifacts, or with directions that are strong in one class and weak in the other one. If all trials are similar, both means are nearly the same. (4) $2^{10} = 1024$.

**2.3** (1) By about 0.2, 2 and 20, so always by 20 % of the true value. (2) By 0.20 in all three cases. (3) The scatter is halved, to 0.10. It follows the rule $\sqrt{2/n}$. (4) With the ordinary ruler, the same noise looks a hundred times as large at a strong sensor as at a weak one. With ratios, noise has the same size everywhere. So a distance of 0.5 means the same everywhere.

**3.2** (1) All three have the determinant 4. The ordinary mean has the rows (2.5, 0.5) and (0.5, 2.5) and the determinant 6. (2) The rows (2.05, 0.47) and (0.47, 2.05). The determinant is 4. (3) The rows (2.04, 0.42) and (0.42, 2.04). The determinant is 4 as well. (4) The ordinary mean and the Riemannian one move along exactly. "Logarithm, mean, back" doesn't: it gives the rows (2.11, 2.74) and (2.74, 5.46), but it should be (2.05, 2.52) and (2.52, 5.04). So this middle depends on how the sensors are mixed.

**4.2** (1) In my simulation: 97 % with two sensors, 95 % with 4, 91 % with 8, 85 % with 16, and 81 % with 24. (2) With 300 crossings, it's 92 % at the end. So about half of the loss came from middles that were estimated badly. The other half stays, because the wind of the *new* crossing is part of its distance. (3) The logistic regression loses less: 92 % with 80 crossings, and 96 % with 300. It can learn to ignore the wind. Its loss comes from the weights that it has to estimate from few crossings, and that disappears with more data. (4) For example: choose sensors or frequency bands in the training data, or use a few good spatial filters first. Then only useful directions are left.

**5.2** (1) The table with $r$ and $-r$ on the diagonal. Both are $\sqrt{2} r$ away from the centre. (2) The difference of the arrows has the rows $(r, -r)$ and $(-r, -r)$. Its length is $\sqrt{4 r^2} = 2 r$. (3) 0.999, 0.93 and 0.85. (4) Two ellipses with the same axes, for example the variances $(e^5, e^{-5})$ and $(e^{-5}, e^5)$. Along common axes, the world isn't curved at all.

**6.2** (1) 6, then 4, then 1. So with a delay of only two moments, the entry has almost disappeared. (2) It becomes flatter and wider. The mean of the three versions is (0, 0.33, 1, 1.33, 1, 0.33). (3) For example: several virtual sensors with shifted prototypes, or finding the best shift for each training crossing before taking the mean. (4) Their P300 is often later, and its timing varies more from trial to trial.

**7.2** (1) 71 % and 98 % in my simulation. (2) 85 %, 94 %, 97 % and 98 %. About 10 are enough with two sensors. (3) It's 89 % instead of 98 %. (4) For example: let the classifier guess the lanes, calculate the middle of each *guessed* lane, and use the middle between these two for re-centering. Then repeat it. So both lanes count equally, no matter how frequent they are. The danger: if the first guesses are bad, the method confirms its own errors.

**8.2** (1) It's shifted, turned, and perhaps mirrored. All distances are right. (2) About 0.8. So the map shows the rough order of the distances, but single ones can be quite wrong. (3) Only statements about near neighbours are safe. The number, the shape and the size of the islands change. (4) Yes, t-SNE with a small perplexity. It makes little islands out of a cloud without any groups. MDS shows a round cloud.

**9.2** (1) If there's no difference, every sign is a coin toss. The most extreme result is "all plus" or "all minus", with the probability $2 \cdot (1/2)^n$. (2) Six people ($2/64 = 0.03$), and eight people ($2/256 = 0.0078$). (3) At least as extreme are: all plus, and all plus except for the smallest one, and the same two with the signs changed. That's 4 of 512 cases, so 0.0078. (4) For most readers, the range. It shows how large the effect is, and for whom it doesn't exist. The p-value only says whether chance alone could do this.

## Extra hard

**2.4** (1) $B^{-1} A$ is the inverse of $A^{-1} B$, so its eigenvalues are $1/\lambda_i$. Their logarithm is $-\ln \lambda_i$, and the square is the same. (2) Now the product is $A B^{-1}$. It has the same eigenvalues as $B^{-1} A$, so again $1/\lambda_i$. So it doesn't matter whether a method works with the covariance or with its inverse. With the ordinary ruler, it would. (3) All eigenvalues of $A^{-1} c A$ are $c$, so the sum is $n (\ln c)^2$. With 8 sensors, a vehicle that's twice as heavy ($c = 4$) is $\sqrt{8} \cdot 1.39 = 3.9$ away from the same vehicle without a load. That's far more than the difference between the lanes. (4) Subtract the mean of all $\ln \lambda_i$ from each $\ln \lambda_i$ before squaring. Or divide each matrix by its determinant to the power of $1/n$, so that all ellipses have the same area. (5) "The distance is only zero if both are equal." Now $A$ and $3A$ have the distance zero. (6) Put on the glasses of A. Then A is the circle, and B is an ellipse $D$ with the strengths $\lambda_i$. Halfway lies $D^{1/2}$ with the strengths $\sqrt{\lambda_i}$. Without the glasses:

$$G = A^{1/2} \left(A^{-1/2} B A^{-1/2}\right)^{1/2} A^{1/2}$$

From the circle to $D^{1/2}$, each logarithm is half as large, so the distance is 1. From $D^{1/2}$ to $D$, the ratios are $\sqrt{\lambda_i}$ again, so it's 1 as well.

**3.3** (1) The trace of an arrow is $\ln \det(M^{-1/2} C_i M^{-1/2}) = \ln \det C_i - \ln \det M$. The sum of all arrows is zero, so the sum of their traces is zero too. So $\ln \det M$ is the mean of all $\ln \det C_i$. (2) With the same axes, every arrow only has entries along these axes: $\ln(c/m)$ for each of them. The sum is zero if $\ln m$ is the mean of the $\ln c$, separately for each axis. That's "logarithm, mean, back". (3) $\det((A + B)/2) = \det A \cdot \prod (1 + \lambda_i)/2$, and the geometric mean of the determinants is $\det A \cdot \prod \sqrt{\lambda_i}$. From exercise 1.3, we know that $(1 + \lambda)/2 \ge \sqrt{\lambda}$, and that they're only equal for $\lambda = 1$. So they're equal only if A = B. (4) An estimate that's too small by a factor of 2 moves the logarithm as far down as one that's twice too large moves it up. But relative to the *true* value, the estimates are balanced in the ordinary sense and not in the logarithm. So the mean logarithm is too small. For one variance from 10 values, the factor is already 0.90. With 8 sensors and only 20 values, the thin directions of each ellipse are estimated much too thin, and the effect grows. (5) If you believe that there's *one* true ellipse and all differences are estimation errors, take the ordinary mean. The errors average out. That's why an LDA does it for its noise covariance. If the trials really differ by factors (other vehicles, other contact, artifacts), take the Riemannian one.

**4.3** (1) One time point $x$ contributes $-\frac{1}{2}(\ln \det C_k + x^T C_k^{-1} x)$ plus a constant. Added up over all time points, the second part is $T \cdot \text{tr}(C_k^{-1} C)$. (2) The best possible value is reached for $C_k = C$, and the trace is $n$ then. The difference to it, divided by $T/2$, is $\text{tr}(C_k^{-1} C) - n - \ln \det(C_k^{-1} C)$. The trace is the sum of the $\lambda_i$, and the logarithm of the determinant is the sum of the $\ln \lambda_i$. So each direction contributes $\lambda_i - 1 - \ln \lambda_i$. (3) With $\lambda = e^x$, it's $e^x - 1 - x = x^2/2 + x^3/6 + \dots$ Twice that is nearly $x^2 = (\ln \lambda)^2$. So as long as a crossing isn't too far away from the middles, MDM does almost the same as the best classifier. (4) For $\lambda = 4$: 3.23 and 1.92. For $\lambda = 1/4$: 1.27 and 1.92. The likelihood finds "too loud" much worse than "too quiet". For MDM, both are equally bad. (5) For example: the real ellipse is different in every trial, so the trials scatter much more than the formula thinks. Time points aren't independent of each other. And a hammer blow makes $\lambda$ huge: then the likelihood grows with $\lambda$, but MDM only with $(\ln \lambda)^2$, so one artifact doesn't decide everything.

**7.3** (1) For every candidate $N$, the distance from $N$ to $W C_i W^T$ is the same as the one from $W^{-1} N W^{-T}$ to $C_i$. The sum of the squares is smallest if $W^{-1} N W^{-T} = M$, so $N = W M W^T$. (2) Write $K = W M W^T$. Then $U U^T = K^{-1/2} W M^{1/2} M^{1/2} W^T K^{-1/2} = K^{-1/2} K K^{-1/2}$, and that's the identity. (3) Week 2 gives $K^{-1/2} W C W^T K^{-1/2}$. Insert $C = M^{1/2} C' M^{1/2}$, and you can read $U$ on the left and $U^T$ on the right. (4) For example, if only the amplifiers have changed ($W$ is diagonal with positive entries) and the middle $M$ is diagonal as well. Then everything commutes, and $U$ is the identity. (5) Because of the symmetry, the middle of the week is the same as before. So re-centering changes nothing at all, and $U$ is the swap itself. The left lane now looks like the right one. A classifier that was right in 95 % of the cases is now right in 5 %. So a result far below chance isn't bad luck. It's a hint at swapped cables or labels. (6) Calculate the middle of each lane from the few labelled crossings, and look for the rotation that brings them as close as possible to the middles of week 1. This is called Procrustes alignment.

**9.3** (1) D. It only uses the past and no labels, it says for how many people it's true, and it also reports the case in which the method doesn't help. (2)
- *A:* That's swelling. The larger determinant comes from the ordinary mean, not from an amplified signal.
- *B:* After the average reference, one direction has no variance at all. So no pair has a meaningful distance.
- *C:* The test session has helped to draw the map. Even without labels, that has to be in the paper.
- *E:* Only the middle is the same now. A rotation may be left over, and the classes can lie in different directions.
- *F:* The gaps between islands in t-SNE have no meaning.
- *G:* Two things are different: the method and the frequency band. So nobody knows what the 4 points come from.
- *H:* Nine people are nine values, not 1,800.

(3) The true variance in the direction (1, 1, …, 1) is zero. The computer gets a rounding error instead, which is sometimes slightly negative, and there's no logarithm of a negative number. For the other pairs, the distance contains the ratio of two rounding errors. That's a random number, and on another computer, it would be a different one. (4) Two bridges. On the first one, the left lane has (2, 0.5) and the right one (0.5, 2). On the second one, the sensors are mounted the other way round, so it's exactly the opposite. Both have the circle as their middle, but each needs the opposite decision. With brains, it's rarely so extreme, but the direction between the two classes is different for everybody.
