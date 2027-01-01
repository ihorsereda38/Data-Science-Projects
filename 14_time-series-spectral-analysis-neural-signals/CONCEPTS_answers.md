# 14 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. $0.25 \cdot 4 + 3 = 4$. The variance stays the same. That's the trick of a stationary series: what it forgets is replaced by new surprises.
2. It makes a sharp resonance: a peak at the frequency that belongs to the angle of the pole.
3. Because on Monday, nobody knows Tuesday yet. The test would be easier than real life.

## 1. Which memory?

**1.1** (a) *Sales:* "A series without a leash could easily look like this. I can't treat it as stationary." *Differences:* "A series without a leash would hardly ever look like this. So there's a pull back to the mean." (b) $(0.36 - 0.36)/(1 - 0.36) = 0$. The week before last has nothing to add, so it's a memory of one week, AR(1) with 0.6. (c) $(0.60 - 0.36)/0.64 = 0.375$. That's far outside of the band. The week before last tells something of its own, so you need at least two past values. (d) $\pm 1.96/\sqrt{100}$, so about $\pm 0.2$. (e) The differences of pure surprises are $e_t - e_{t-1}$. Two neighbours share one surprise with opposite signs. So you've created a memory that wasn't there, and the variance has doubled.

**1.2** (a) An echo of one week, MA(1). The ACF stops, the PACF fades. (b) A random walk. Take differences first and look again. (c) White noise. The best model is the mean. (d) A memory of two weeks, AR(2).

## 2. The rest

**2.1** (a) The three terms are 6.44, 1.04 and 2.37, so $Q = 9.85$. (b) That's larger than 5.99. The residuals aren't white, and the model has left something over. (c) Lag 1 gives two thirds of the sum, and 0.25 is outside of the band of $\pm 0.2$. Try a second past value or an echo, and look at the residuals again. (d) On average 10 against 11, so 9 % better. But in one of the three steps, the model was worse. An honest sentence: "9 % better on average, better in two of three periods. Three periods are too few to rely on this."

## 3. Is EEG stationary?

**3.1** (a) *First:* the variance. *Second:* the variance as well, because it grows with every step. *Third:* the connection between neighbours, and so the spectrum. Mean and variance can stay the same. *Fourth:* the mean. (b) In the first and the third case. Both are always pulled back to the middle, and the test doesn't ask for more. (c) $1/\sqrt{3 \cdot 1} = 58$ percent, and $1/\sqrt{3 \cdot 12} = 17$ percent. (d) "With windows of one second, a scatter of almost 60 % is normal. Both values could come from a rhythm with the constant strength 6. Show me more windows."

## 4. Memory makes a rhythm

**4.1** (a) From the first equation, $a_1 = 0.6 (1 - a_2)$. Put into the second one: $a_2 = -0.75$ and $a_1 = 1.05$. (b) $r = \sqrt{0.75} = 0.866$, and $\cos\theta = 1.05/(2 \cdot 0.866) = 0.606$, so $\theta = 52.7$ degrees per sample. A full circle takes 6.8 samples, and that's 14.6 Hz. (c) After 7 samples, so 70 ms. That's just one wave: this swing forgets quickly. (d) 1.05, 0.35, −0.42, −0.70, −0.43. It goes through the middle to the other side and comes back. (e) $r^2 = -a_2$ would be negative. In words: both past values push in the *same* direction. There's nothing that pulls back beyond the middle.

**4.2** (a) $p = 2$: AIC $= 15.3 + 4 = 19.3$, BIC $= 15.3 + 11.9 = 27.2$. $p = 3$: AIC $= 13.8 + 6 = 19.8$, BIC $= 13.8 + 17.9 = 31.7$. Both choose two past values. (b) The larger model may set its additional number to zero. So it can never fit worse, even if the number is useless. (c) With $p = 1$. The jump from 6.68 to 1.04 shows how much of the pattern one value can't describe.

## 5. Half a second

**5.1** (a) 2 Hz and 4 Hz. (b) Three (8, 10 and 12) and two (8 and 12). (c) 50 equations for 30 unknowns. The model will learn the chance pattern of this window by heart and show peaks that don't exist. (d) A is more stable (scatter 0.8 against 1.4), but it's twice as high as the truth. B is right on average. Which one is better for telling 5 from 3? You can't say yet! You'd have to know what A answers when the truth is 3. If it always doubles, it says 6, and A wins clearly. If it always says something around 10, A is useless.

## 6. When, or how fast?

**6.1** (a)

| Frequency | Waves | Time | Frequency width |
|---|---|---|---|
| 10 Hz | 3 | 48 ms | 3.3 Hz |
| 10 Hz | 10 | 159 ms | 1.0 Hz |
| 20 Hz | 3 | 24 ms | 6.7 Hz |
| 20 Hz | 10 | 80 ms | 2.0 Hz |

(b) The one with 10 waves. With ±1 Hz, the two peaks just stay apart. With ±3.3 Hz, they melt together. (c) 2.5 waves of 10 Hz and 7.5 waves of 30 Hz, with steps of 4 Hz. So it's rough for alpha and quite good for 30 Hz. (d) $5 = 2 \cdot 0.5 \cdot W - 1$, so $W = 6$ Hz. For mu, that's a bad idea, because everything between 4 and 16 Hz would be mixed. For 60 to 90 Hz, it's fine: the band is 30 Hz wide, and the calm estimate is worth more.

## 7. Peak or background

**7.1** (a) The power falls by a factor of 10 while the frequency rises by a factor of 10. So $\chi = 1$ and $b = 80$. At 10 Hz, the background is 8. (b) 16 as a difference, 3 as a factor, and $\log_{10} 3 = 0.48$. (c) Now $b = 40$, and the background at 10 Hz is 4. The hill is 14 as a difference (a bit less than before), and 4.5 as a factor (more than before). The band power has fallen from 24 to 18, and 4 of these 6 come from the background. (d) For example: "After the coffee, the whole background was only half as high. Compared with it, the alpha hill was higher than before." The sentence "coffee weakens the alpha rhythm" isn't covered by these numbers.

**7.2** (a) Not true. The background between 8 and 12 Hz has power as well. (b) True. The line turns around the point at 10 Hz: the left side goes up, the right side down. (c) Not true. It removes the *height* of the background, but not its *slope*. And it creates a new problem: if one hill grows, all other bands seem to shrink.

## 8. Drift

**8.1** (a) $288 \cdot 0.4/1.6 = 72$. (b) $\sqrt{1.6/0.4} = 2$. The true standard error is twice as large, and $t$ is only 1.2. Nothing is left of the trend. (c) Neighbouring trials are similar, but the means of whole blocks hardly are. Then the formula for independent values is almost right again. You haven't lost information, only the illusion of it. (d) Both classes have moved up by 0.5. Their distance and their spread are the same. But both are now above the limit, so the decoder says "left" almost every time: to 96 % of the left trials and 77 % of the right ones. (e) The mean of *all* trials has moved from 0.8 to 1.3, and you can see this without any answer. Move the limit by the same amount.

## 9. Looking ahead

**9.1** (a) 40, 32 and 25.6 above the mean. (b) 1, 1.64 and 2.05. The whole series has 2.78. So 64 %, 41 % and 26 % can still be predicted. (c) $0.98^{20} = 67$ percent and $0.98^{100} = 13$ percent. (d) For the one with the peak of 1 Hz. A narrow peak means a long memory. (e) Maybe the signal. An error that's 5 % smaller means that 10 % of the variance was predicted. Compare it with what the width of the peak allows. If more would be possible, the model is bad. If not, nobody could do better.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) 2, twice as much as before. (2) −0.5 at lag 1 and 0 at lag 2. (3) One single negative bar, so you'd choose an echo of one week. You'd be modelling your own mistake. (4) A bar near −0.5 at lag 1, and a variance that *rises* through the differencing.

**1.4** (1) In about 76 % of the pairs! (2) 88 %. More data makes it worse, because the walks run even further away, and the formula believes even more firmly that it has independent values. (3) About 5 %, as it should be. (4) "Do their yearly *changes* go together as well?" Two things that grow are always correlated over time.

**2.2** (1) Today's value, for tomorrow and for every day after it. (2) 1, 4 and 9, so the typical error is 1, 2 and 3. It grows with the root of the time. (3) The model only says "as yesterday". In a plot over a long time, this looks perfect. (4) The error of the lazy forecast "tomorrow = today", and how well the model predicts the *changes*.

**2.3** (1) About 1.05 and 2.9. (2) It depends on how far you predict. For the next four weeks, the error is about 1.5 on average, and for the next 40 weeks 2.9. You'd only have 1.05 if you knew the weeks on both sides of it, and nobody does. (3) It rises a little, to 3.1. After ten weeks, only a third of the memory is left anyway ($0.9^{10} = 0.35$). (4) Shuffled cross-validation within a session: each test trial has its neighbours in the training data.

**3.2** (1) Probably not. There are long calm stretches and sudden bursts. (2) About 42 %. The rule of thumb gives 35 % for a band of 4 Hz and 56 % for the true width of the peak (1.6 Hz). So it's the right size. (3) About 5.5. (4) In the curve, hardly. But 30 % more wind means $1.3^2 = 1.69$ times the power, and if you compare the two half minutes with a t-test on the logarithms, one minute is enough in about 9 of 10 cases.

**4.3** (1) Try $x_n = z^n$: then $z^2 = a_1 z + a_2$. The solutions are $(a_1 \pm \sqrt{a_1^2 + 4 a_2})/2$. If the root is negative inside, $z$ is complex, and a complex $z$ turns with every step: it swings. (2) A: 7.4 Hz with $r = 0.89$. B: 12.5 Hz with $r = 0.85$. C doesn't swing. D would swing with 5.5 Hz and $r = 1.01$. (3) D. With $r$ larger than 1, each wave is larger than the last one, and the signal explodes. (4) Keep the angle and raise $r$, for example to 0.98: $a_2 = -0.96$ and $a_1 = 1.6 \cdot 0.98/0.894 = 1.75$.

**5.2** (1) 1.0, 1.0, 2.6 and 8. There's only one real peak. (2) 0, 0.7, 3.8 and 9. With order 30, you'd find nine "rhythms" in pure noise. (3) Mostly. AIC typically chose the order 2, and the mean number of peaks was 1.2. But once in a while (about 3 % of the cases), it chose 16 or more. (4) The same analysis with noise of the same length, the spectrum from longer windows, and the same three bands in both halves of the data.

**6.2** (1) $4 \cdot 22 = 88$. (2) $400 \cdot 45 / 88$, so about 200 pixels for each independent value. (3) Of single chance values that have been smeared over 200 pixels. Their round shape shows the wavelet, not the brain. (4) Smooth maps always have blobs, even without any effect. So a test must treat a blob as *one* thing and ask how large blobs become by chance.

**7.3** (1) $\ln(8/4)/\ln(30/13) = 0.69/0.84 = 0.83$. (2) The integral of $f^{-1.5}$ is $-2 f^{-0.5}$, and the ratio is 1.55. (3) By a factor of 1.9. (4) The exponent of the background, and the hills in both bands separately, if there are any.

**7.4** (1) 1.08 instead of 1. (2) Exactly 1.00. (3) 0.77. On a short range, the hill has a much larger influence on the line. (4) Too high. With a hill of 100 instead of 20, the line lies at 14 instead of 10 at this frequency, and on the short range even at 22. So the hill is underestimated, and worst of all in the people with the strongest rhythm.

**8.2** (1) In about 26 % of the cases. (2) About 6 %. (3) No, still 25 %. Shuffling destroys the memory. So you compare a series with memory to series without one, and it looks special only because of that. (4) Shuffling whole blocks, for example 12 blocks of 12 trials. That gave 6 %.

**9.2** (1) 159 ms and 637 ms. (2) For 2 Hz: 53 %, 28 % and 8 %. For 0.5 Hz: 85 %, 73 % and 53 %. (3) $e^{-2 \pi B t} = 0.5$ gives $t = \ln 2 / (2 \pi B) = 0.11/B$. For 2 Hz, that's 55 ms, and for 0.5 Hz 220 ms. (4) For those with a narrow peak (1 Hz or less) that also stands high above the background. For the others, it's guessing.

## Extra hard

**4.4** (1) $e_n + w_n - a_1 w_{n-1} - a_2 w_{n-2}$. It isn't white, because the same $w$ appears in three neighbouring values. (2) Lag 1: $-a_1 (1 - a_2) \sigma_w^2$. Lag 2: $-a_2 \sigma_w^2$. Lag 3 and more: 0. So it's an echo that stops after two steps. Together with the memory of the swing, $y$ has both. (3) $v_n = u_n - b v_{n-1}$. Put in the same for $v_{n-1}$, and so on: $v_n = u_n - b u_{n-1} + b^2 u_{n-2} - \dots$ So $u_n$ depends on all earlier values, with weights that fade if $b$ is smaller than 1. (4) The model needs endless memory now and can only have a finite one. AIC buys as many past values as 400 samples can pay for. With more data, it would buy more. (5) The noise only raises the variance, so lag 0. All other autocovariances stay. After dividing by the doubled variance, $\rho_1 = 0.81$ and $\rho_2 = 0.34$ become 0.40 and 0.17. Yule–Walker then gives $a_1 = 0.40$ and $a_2 = 0.01$. That doesn't swing any more: the peak is *gone*, although the rhythm is still there with its full strength. (6) The order counts how much past the model needs, not rhythms. A single swing with noise needs eight. Count the peaks that stay when you use longer windows.

**6.3** (1) $\left(e^{-t^2/(2s^2)}\right)^2 = e^{-t^2/s^2}$. This is a bell curve with $2 \cdot (s/\sqrt 2)^2$ in the denominator, so with the width $s/\sqrt 2 = 113$ ms. (2) The smeared curve is the area of the bell up to this moment. 16 % is reached one width before zero, so at −113 ms, and 5 % at −185 ms. (3) "At −180 ms, your wavelet already contains 5 % of a drop that happened at 0. With enough epochs, 5 % becomes significant. Your test proves that there's a change, but not when it began." (4) The width is 34 ms, and 5 % is reached at −56 ms. The price: ±3.3 Hz, so 10 and 14 Hz can't be told apart. (5) The baseline contains 9 % of the drop on average. It's too low (0.955 instead of 1), and the ERD looks a little smaller than it is: −48 % instead of −50 %. Let the baseline end at −200 ms. Then it contains less than 1 %. (6) Use only the past half of the bell. Then nothing is seen too early, but everything is seen too late, and the sharp edge makes the frequency less exact. Real-time systems have to live with exactly this.

**8.3** (1) The difference has the means −1.4 and +1.4 and the spread 1.41. $1.4/1.41 = 0.99$ spreads, so 84 %. (2) Nothing. The rise cancels out in C3 − C4, so it's still 84 %. (3) Now the means are −0.4 and +2.4. "Left" is right in 61 % of the cases and "right" in 96 %, so 78 % together. (4) No. In (2), the shift is longer (1.41 against 1), but it does no harm. The length says nothing. What counts is the part of the shift *in the direction in which the decoder looks*. (5) The shift of the decoder's output (here of C3 − C4), divided by the spread of this output. That's 0 in (2) and 0.71 in (3). You need the weights of the decoder, but no answers. (6) It repairs (3) after about 50 trials, if both classes are equally frequent among them. If the person has just chosen "right" in 80 % of the cases, the mean contains a part of the *answer*. Then the correction itself moves the limit, and 84 % become 71 %.

**9.3** (1) Because each value that the model got as input had already seen the future. Separating training and test doesn't help against that: the leak is inside of every single sample. (2) It runs over the data forward and backward. So the value at $t$ consists of samples before *and after* $t$, for a band of 4 Hz about a quarter of a second on both sides. (3) The filtered value at $t + 200$ ms is a mixture of raw samples, and some of them were already known at $t$. So it's no cheat. But it's no discovery about the brain either: the memory belongs to the filter. (4) Cut the recording at $t$. Use only raw samples up to $t$: filter them, fit the AR model, predict. Then compare with what really came. Repeat for many $t$. (5) *Raw:* the most honest and the hardest. Most of it is noise. *Filtered:* partly predictable because of the filter alone, so compare with noise that went through the same filter. *Phase:* this is what a stimulator needs. It's only worth something in moments with a strong rhythm. (6) For example: z-scoring with the mean and spread of the whole recording, and fitting ICA, CSP or a threshold for artifacts on all data.

**9.4** (1) F. It admits a bias of 15 %. For a comparison of two conditions, an error by the same factor cancels out, and the order was chosen on other data. (2)
- *A:* "Not significant" only means that the test didn't find the leash. With a second of data, it's almost blind.
- *B:* Neighbouring trials are similar, so the p-value is too small. And "tired" was never measured.
- *C:* At 10 Hz, such a wavelet smears the power by more than 100 ms in both directions. An onset at −150 ms can't be read from it.
- *D:* A series with a strong memory gives a high R² even with the lazy forecast. An autocorrelation of 0.3 means that something predictable is left.
- *E:* If the background changed, the band power changes even with the same hill.
- *G:* 30 numbers from 80 values. Such a model shows peaks in pure noise as well.
- *H:* The random weeks have neighbours in the training data. Last year's values don't have this advantage.

(3) Separate line and hill for each person, and compare the heights of the hills. (4) The gel dries and the noise changes, or the person closes the eyes more often. And the p-value is too small because 300 trials with a memory are worth far fewer independent ones.
