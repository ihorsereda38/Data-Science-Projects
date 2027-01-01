# 12 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The derivative is $2 (b - 3) + 2 b = 0$, so $b = 1.5$. The rent $b^2$ has halved the 3.
2. The single coefficients become shaky and may even get the wrong sign. The predictions hardly suffer, as long as new rows look like the old ones.
3. Because in reality, the new rows don't exist yet when you build the model. If they help to calculate the mean and the spread, the test is no longer a test of something new.

## 1. Columns

**1.1** (a) 12 numeric ones, $3 + 4 + 4 + 6 + 25 = 42$ dummies, 8 squares and $8 \cdot 7 / 2 = 28$ products. Together 90. (b) 1.3 rows per column. That's very little. (c) Without rent, it's exactly the error of this one flat. The model has learned a single flat by heart.

## 2. Too much freedom

**2.1** (a) $25/49 = 51$ %. The squared error grows by $1 + 25/24 = 2.0$. (b) 92 % and $1 + 45/4 = 12$ times. (c) 49 columns and the intercept are 50 free numbers for 50 flats. The model hits every price exactly, so R² is 100 %, and the formula for new flats divides by zero: the error has no limit any more. (d) The sum question ("is it large?") gets the sensible answer $820 - 818 = 2$. The difference question ("is the balcony larger than usual?") has hardly any data, and the model answers with a huge number. For a flat with an unusually large balcony, the price would be completely wrong.

## 3. Ridge

**3.1** (a) $150/50 = 3$, $150/100 = 1.5$ and $150/500 = 0.3$. (b) For $\alpha = 10$: $2 \cdot 90/100 = 1.8$ and $6 \cdot 10/20 = 3$. For $\alpha = 90$: $2 \cdot 90/180 = 1$ and $6 \cdot 10/100 = 0.6$. (c) $0.9 + 0.5 = 1.4$, and $0.5 + 0.1 = 0.6$. (d) In the second one. It has little strength, so a small accident is divided by a small number and becomes large. A large value in a quiet direction is suspicious, and Ridge shrinks exactly this one most.

**3.2** (a) The Lasso takes the *mean* error of the 200 flats, and Ridge takes the sum. So the same number 100 is a gigantic rent for the Lasso. They've compared a normal Ridge with a strangled Lasso. (b) Multiply the Elastic Net formula by $2n$: the sum of the squared errors plus $n \alpha b^2$. So $200 \alpha = 100$, and $\alpha = 0.5$.

## 4. Lasso

**4.1** (a) Area: $S(1.0, 0.1) = 0.9$. Rooms: $0.8 - 0.9 \cdot 0.9 = -0.01$, and $S(-0.01, 0.1) = 0$. Then the area sees 1.0 again and stays at 0.9. Finished. (b) From $\lambda = 1.0$ on, the strongest connection. (c) Area: 0.96. Rooms: $0.8 - 0.9 \cdot 0.96 = -0.064$, so $S = -0.024$. It's negative: "With the same area, more rooms make the flat slightly cheaper." (d) From 1 down to about 0.05, the coefficient is zero. Then it becomes negative and falls steeply to −0.53. So the rooms only come in when the rent is almost gone, and then with a sign that nobody believes at first.

**4.2** (a) Not true. It wasn't needed next to the others at this rent. (b) True, in most cases. Lasso understates on purpose. (With strong twins, a coefficient can also be too large, because it speaks for both.) (c) Not true. Ridge has exactly one solution even then. It just doesn't throw anything out.

## 5. Twins

**5.1** (a) L1: 3, 3 and 5. L2: 9, 3 and 17. (b) Lasso doesn't care about the difference between the first and the second one. Ridge takes the second one. Nobody takes the third one. (c) $0.5 \cdot 3 + 0.25 \cdot 9 = 3.75$ and $0.5 \cdot 3 + 0.25 \cdot 3 = 2.25$. It shares as well. (d) For the predictions, it's no problem, because both columns say the same. For the report, it's a serious one: the result would change every month, although nothing has changed in the city. Write "the area, with or without the balcony".

## 6. Choosing the rent

**6.1** (a) 0.1 with 24.0. (b) The limit is $24.0 + 1.0 = 25.0$. The strongest rent below it is 1 with 24.6. You win a model with 23 instead of 84 columns, and its error isn't clearly larger. (c) The winner stood at the edge of the grid. The valley could have gone on. (d) $k = 4/(4 + 4) = 0.5$. Before: 4. After: $0.25 \cdot 4 + 0.25 \cdot 4 = 2$. So half of the error is gone.

**6.2** (a) A leak: the test rows have helped with the mean and the spread. With a scaler, the damage is small, but the test isn't clean any more. (b) No leak. That's the right way. (c) A serious leak. The best of many test results is always too good. (d) The test data stay clean. Only the inner folds have seen each other a little. That's tolerable for a scaler, and wrong for a step that uses the prices, such as a choice of the best columns.

## 7. Selection

**7.1** (a) In $57 + 46 - 4 = 99$ runs. So write: "the area (with or without the balcony) was chosen in 99 of 100 runs". Counted alone, each of the twins looks like a coin toss. (b) It's a useless column, and it still got in 33 times. So everything up to about 40 is at the level of pure noise. The colour of the door is, too. (c) 71 is clearly above the noise, but far from certain. I'd report it as "possible". To find out more: more flats, or a separate analysis that was planned for exactly this question. (d) Lasso understates every coefficient on purpose. Take a linear regression with few, well-chosen columns, and report the interval as well (project 04).

## 8. Comparison

**8.1** (a) The interval contains zero. The data don't show a clear winner. (b) It was fitted to exactly these rows, and with 236 columns, it can also fit their noise. The fall to 0.41 shows it. (c) Lasso: as good as the others, and somebody only has to collect 41 instead of 236 pieces of information.

## 9. BCI bridge

**9.1** (a) $\nu = 6.0/4 = 1.5$. The new values are $0.8 \cdot 4.0 + 0.3 = 3.5$, then 1.5, 0.68 and 0.32. (b) Before: $4.0/0.02 = 200$. After: $3.5/0.316 = 11$. (c) All directions get 1.5, so they all count the same. Then the decoder only compares the distances to the two class means. (d) 320 features, and 100 trials can fill at most 99 directions after the mean has been subtracted. So at least 221 eigenvalues are zero. With $p/n = 3.2$, the others lie between about $(1 - 1.79)^2 = 0.6$ and $(1 + 1.79)^2 = 7.8$.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 0.98. (2) −2, −1, 0, 1, 2 and the squares 4, 1, 0, 1, 4. The correlation is 0: for every increase on the right, there's an equal one on the left. (3) $a + b x + c x^2$ can be written with $x = z + 3$: $(a + 3b + 9c) + (b + 6c) z + c z^2$. So each curve exists in both versions. (4) Because the rent looks at the coefficients, and they're different in the two versions. In the first one, a harmless curve may need two huge coefficients that cancel, and it pays a lot for them. In the second one, it's cheap.

**2.2** (1) 10, 51 and 92 %. (2) The formula says 1.1, 2.0 and 12. My simulation gave 1.1, 2.1 and 15 on average, and for 45 columns, it jumped between 4 and 40. Close to the limit, the error is so unstable that a mean says little. (3) How much R² the table gets from its *width* alone. If the real R² isn't clearly above it, there's nothing in the data. (4) Ask for the number of rows and columns and calculate $p/(n-1)$. If a paper reports a training R² of 0.6 with 30 rows and 15 columns, noise alone gives 0.52.

**3.3** (1) Row $j$ has the prediction $\sqrt{\alpha} b_j$ and the price 0. The squared error is $\alpha b_j^2$, and the sum is $\alpha \sum b_j^2$. That's exactly the rent. (2) An ordinary regression minimises the squared errors of *all* rows. For the real ones, that's the usual sum, and for the invented ones, it's the rent. Together, that's Ridge. (3) "Here's a flat in which only this feature was unusual, and the price was completely average." So each of them claims that its feature has no effect. (4) For scaled columns, $\sum x^2$ equals the number of flats. So if you have many more flats than $\alpha$, the invented opinion is outvoted.

**3.4** (1) Very small: about 3 for the area and 0 for the rooms, but shaky. Very large: both close to zero, and almost equal. (2) In my simulation, the rooms went from −0.1 (no rent) to 0.3, 1.2 (at $\alpha = 10$) and 1.0 (at 100), and then to zero. So the curve first climbs, and then it falls. (3) The difference direction is quiet. It's switched off first. As soon as it's gone, both twins must have the same value, so the area gives some of its weight to the rooms. Only later does the loud sum direction shrink, and both fall together. (4) The rooms only take over a part of the area's work, because the model can't tell the two apart any more. The sum of both says more than each of them alone.

**4.3** (1) 0.95 and 0.045, then 0.910 and 0.081, then 0.877 and 0.111. (2) Area: $1 - 0.9 \cdot 0.24 = 0.784$, minus 0.05 is 0.73. Rooms: $0.95 - 0.9 \cdot 0.74 = 0.284$, minus 0.05 is 0.23. Both stay (up to rounding). (3) Each step only hands a bit of weight to the other one. With $r = 0.99$, it takes even longer, because the two are almost interchangeable. With $r = 0$, one round is enough: nobody takes anything away from the other. (4) 0.995, 0.991 and 0.988, and in the end 0.974. The sum belongs to the loud direction, which is settled at once. The ping-pong happens in the quiet one.

**4.4** (1) The understatement: without rent, the chosen coefficients are right on average. (2) They were tiny, because the rent had kept them small. Now they're set free and become shaky, about 0.11 in size. (3) The ten real ones got better, from 0.31 to 0.39. But 18 useless ones got worse, and together, they weigh more. (4) Use a *stronger* rent for choosing, so that hardly any useless columns get in, and little or no rent afterwards. Both values are chosen with cross-validation, as a pair. (5) The columns were chosen because they go along well with exactly these prices. After such a selection, even noise looks significant. It's the winner of a search again.

**5.2** (1) and (2) All points lie along the line "first plus second is about 2" (with rent about 1.8). Without rent, they're spread widely along it. With Ridge, they're crowded around the middle. With Lasso, they're spread, and about 40 % sit at the ends, where one coefficient is zero. With Elastic Net, they're near the middle again. (3) Hardly anything changes! The twins are 98 % identical, so the data can't show who was really important. Ridge and Elastic Net still share equally, which is wrong now. Lasso chooses the right one more often, but far from always. (4) It finds the *group*. Which members are really important is a question that these data can't answer, no matter with which method.

**6.3** (1) Put $s^2 = \sigma^2 / \sum x^2$ in and multiply numerator and denominator by $\sum x^2 / b^2$: $\sum x^2 / (\sum x^2 + \sigma^2/b^2)$. So $\alpha = \sigma^2 / b^2$. (2) No, it only depends on the noise and on the size of the effect. So 50 would be right again. But its effect becomes ten times weaker, because $\sum x^2$ has grown tenfold. (3) Yes, it gets smaller. With more flats, the accidental connections of useless columns become weaker, like $1/\sqrt{n}$. So a lower threshold is enough. (4) For Ridge, the value can be taken over. For Lasso, it would be too large for the full data. Tune on the full training data, or check again.

**6.4** (1) In my simulation: between 46 and 147, a factor of 3. (2) The true errors were between 3.39 and 3.62. Without any rent, it was 3.59. So the unluckiest choice was as bad as no rent at all. (3) 22, with an error of 3.34. None of the 30 runs found it. (4) Repeat the cross-validation with several random splits and take the mean of the error curves. Or fix a rule that doesn't chase the exact minimum. And report a region and not a point.

**7.2** (1) The zero only says: if you already know the air quality, the distance adds nothing. The park may well be the *reason* for the good air. If it disappears, the air gets worse, and so do the prices. (2) Probably the distance to the park, because it's now the cleaner measurement of the same thing. And nothing has changed in the city. (3) The Lasso answers: "Which columns are enough for a good prediction?" The mayor asked: "What happens if I change something?" (Project 26 is about this question.) (4) "Features that aren't in the list may still be important. They only contain nothing that the others don't already tell us."

**8.2** (1) A: $24 + 45 = 69$ €. B: $4.60 + 46.80 = 51.40$ €. C: $1.20 + 57 = 58.20$ €. (2) $120 c + 45 = 23 c + 46.8$, so $c = 1.9$ cents. (3) No. Even in the best case, A saves $1.3 \cdot 3 = 3.90$ €, and it costs 19.40 € more. (4) For example: missing values that somebody has to ask for, a column whose meaning changes, more places for mistakes, and a form that customers don't want to fill in.

**9.2** (1) Formula: 0.25 to 2.25, then 0.09 to 2.9, then 0.01 to 3.7. Simulated: 0.26 to 2.15, 0.10 to 2.8 and 0.01 to 3.5. (2) 21 values are zero (one more than $50 - 30$, because the mean was subtracted), and the largest one is about 4.9. (3) With the spectrum of pure noise with the same number of trials and features. In noise, too, the first directions are always larger than the others. They only "stand out" if they're above this curve. (4) Between 0.94 and 0.99, so almost 1. The simple matrix "same variance everywhere, no correlations" is the truth here. So the formula is right to trust it almost completely.

## Extra hard

**3.5** (1) The probability of the prices is proportional to $e^{-\text{SSE}/(2 \sigma^2)}$, and that of the coefficients to $e^{-\sum b^2 / (2 \tau^2)}$. The negative logarithm of the product is $\text{SSE}/(2\sigma^2) + \sum b^2/(2\tau^2)$. Multiply by $2 \sigma^2$: $\text{SSE} + (\sigma^2/\tau^2) \sum b^2$. That's Ridge with $\alpha = \sigma^2/\tau^2$. (2) "Most" means about two spreads. $400/25 = 16$. The sceptic has $400/1 = 400$. (3) $\alpha = 0$: every coefficient is equally believable, even a million. $\alpha \to \infty$: you're certain that nothing has an effect, and no data can convince you. (4) The negative logarithm must be proportional to $\lvert b \rvert$, so the curve is $e^{-\lvert b \rvert / c}$, a tent with a sharp tip (Laplace). In the middle, it's higher than the bell, and far outside as well. So Lasso thinks: "most coefficients are almost nothing, but a few may be large". Ridge thinks: "all are of medium size". (5) The zeros come from *asking for the most probable point*. At the tip, the curve has a kink, and the top of the product often gets stuck exactly there. If you took the mean of all plausible values instead, there wouldn't be a single exact zero. (6) SSE is a sum over all flats and grows with their number. The rent stays the same. So with enough flats, the data decide alone.

**4.5** (1) Each column is a vector with 45 entries. More than 45 such vectors are always linearly dependent. So there are weights $v$, not all zero, with which these columns add up to zero. (2) Nothing: $X (b + t v) = X b + t \cdot 0$. (3) The rent is $\sum \lvert b_j + t v_j \rvert$. Without a change of sign, that's a straight line in $t$ with the slope $\sum \text{sign}(b_j) v_j$. If the slope weren't zero, you could make the rent smaller by going a little to one side, and the error would stay the same. Then $b$ wouldn't have been the best solution. (4) At some point, a coefficient reaches exactly zero. Up to there, neither the error nor the rent has changed. So you have an equally good solution with one column less. Repeat this until only 45 are left. (5) The sum of squares isn't a straight line but a curve, and it has exactly one lowest point. Every step away from it costs something. So Ridge keeps all 576. (6) You can find at most 45 of the 60. You'd notice it by a list of selected features that's about as long as the number of trials, and by a list that changes completely with other trials.

**5.3** (1) Equally, $B/m$ each. The rent is $m \cdot (B/m)^2 = B^2/m$. So the group only pays an $m$-th of the rent, as if $\alpha$ were divided by $m$. (2) One copy: $10/(10 + 10) = 0.5$. Two: $10/(10 + 5) = 0.67$. Ten: $10/(10 + 1) = 0.91$. (3) No. The absolute values add up to $B$, however you split. But nobody can say which copy gets the weight. (4) All these columns contain the area in some form. They aren't exact copies, but they're related. So "area" gets a discount from Ridge, and a feature that appears only once pays the full price. The table decides in advance what's easy to learn. (5) It shrinks the right side more than the left one. The weights look as if the left side were more important, although the brain shows the same on both sides. (6) Take the mean of twins first (then you lose the small differences between them). Or give the groups different rents, so that each group pays the same (then you have to define the groups yourself). Or choose electrodes that are evenly distributed.

**6.5** (1) The error is $(1-k)^2 b^2 + k^2 s^2$. The derivative $-2 (1-k) b^2 + 2 k s^2 = 0$ gives $k = b^2/(b^2+s^2)$. Put it in: $\frac{s^4 b^2 + b^4 s^2}{(b^2+s^2)^2} = \frac{b^2 s^2}{b^2+s^2}$. That's always smaller than $s^2$. (2) The error is a parabola in $k$ with its lowest point at $k = b^2/(b^2+s^2)$. At $k = 1$, it's $s^2$. Since a parabola is symmetric, it has the same value again at the mirror point $2 b^2/(b^2+s^2) - 1 = (b^2-s^2)/(b^2+s^2)$. In between, it's lower. For $b = 1$ and $s = 0.5$: from 0.6 to 1. (3) You'd have to know how large $b$ is. For a very strong effect, the region is tiny. Whoever shrinks by 20 % "to be on the safe side" can make a well-measured coefficient much worse. (4) Sum: $(1-k)^2 \sum b^2 + k^2 p s^2$. It has the same form as before, so the same solution. (5) $\sum b^2$ is about $\sum c^2 - p s^2$. So $k = (\sum c^2 - p s^2)/\sum c^2 = 1 - p s^2/\sum c^2$. Here: $1 - 10/40 = 0.75$. (That's almost the famous rule by James and Stein. They take $p - 2$ instead of $p$.) (6) On average, the *total* error falls, and the meaning of the numbers doesn't matter for that. But for the coefficient 5 with $s = 1$, the error is now $0.25^2 \cdot 25 + 0.75^2 = 2.1$ instead of 1. The group wins, and the strong individual pays. So think about who belongs in one group before you shrink together.

**9.3** (1) Between 40 and 54 trials, the accuracy *falls*, although there are more data. Then it rises again. (2) Each of the two class means costs one trial. With 52 trials, there are exactly 50 free ones for 50 directions. The covariance matrix has no zeros any more, but its smallest eigenvalue is almost zero. LDA divides by it, so one accidental direction gets a gigantic weight. (3) A direction that's left out has the weight 0. It's ignored. That's wrong, but harmless. A direction with the variance 0.001 gets a thousandfold weight, and then the decoder follows pure chance. (4) Shrinkage raises the small eigenvalues. No direction can get a gigantic weight, no matter how many trials there are. (5) Take the 54 trials and use only 40 of them, chosen at random from the *whole* session, also from its end. If you get 66 % again, it was arithmetic. Or train a shrinkage LDA on all 54: if it goes up as usual, the person wasn't tired. (6) Around 200 trials. The curve in the bridge ends below that (144 trials at most, and fewer in training). So you'd only see that the plain LDA hardly gets better with more trials.

**9.4** (1) C is fine. Everything that learns is inside the folds, the region is reported and not only a point, the rule is named, and the test data were used once. Not naming a winner is a strength here: the interval contains zero, so there's no winner to name. (2) The others:

- *A:* The same number means a different rent in the two methods. Compare them at their own best values.
- *B:* CP3 wasn't needed next to C3. That says nothing about the brain.
- *D:* 200 columns raise the training R² even if they're pure noise.
- *E:* The test data chose the winner. 0.86 is too good.
- *F:* Lasso understates. And "raises" claims a cause.
- *G:* The zeros come from the small number of trials and not from the brain.
- *H:* The rent depends on the size of the numbers, so on the unit. Without scaling, the units decide.

(3) 45 trials can fill at most 44 directions after the mean has been subtracted. So at least 532 eigenvalues are zero, and not 200. (4) For example: "At the chosen rent, the model needed C3, but not the neighbouring electrode CP3. Since the two are strongly correlated, this choice says nothing about which area is involved."
