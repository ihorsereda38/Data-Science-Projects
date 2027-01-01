# B05 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 11 Hz. The next harmonics are at 22 and 33 Hz.
2. Subtract the second phone from the first one. The traffic is the same in both and disappears.
3. $\log_2 16 = 4$.

## 1. The needle on the hill

**1.1** (a) The raw power says 10 Hz (12.0). The SNRs are 1.5, 1.1, 1.2 and 3.0, so it's the machine with 13 Hz. (b) $1 + 0.4 \cdot 10 = 5$. (c) $(1 + 0.4)^{-10} = 3.5$ %. For at least one of 12 lights: $1 - 0.965^{12} = 34$ %. So a single one proves nothing. Look whether the same harmonic shows up for many lights and many people. (d) 26 and 39 Hz. The next one, 52 Hz, is gone. (e) It disappears. Waves with random starting points cancel each other out. In this case, you have to average the powers.

**1.2** (a) Not necessarily. A 12 Hz light also makes a needle at 24 Hz, and an 8 Hz light one as well. (b) Not true. The bar may stand on the alpha hill. What counts is how far it's above its neighbours. (c) True. It reacts twice per period, so its slowest rhythm is $2f$.

## 2. The peak picker

**2.1** (a) No. Lucky guessers also get up to 15 of 40. It would have to be at least 16, and even then, more evenings would be better. (b) The one with 12 machines: 30 % is 3.6 times its chance level of 8.3 %. 45 % is only 1.8 times 25 %. (c) For example: "With each machine, there's one more bar that can be high by luck. The right one has to beat the *luckiest* of them, not the average one." (d) Their distance is 0.5 Hz, so about 2 seconds. (e) The ones with 12 and 13 Hz. Their third harmonics are at 36 and 39 Hz. They add up only two needles, the others three.

## 3. Two mixtures

**3.1** (a) $\cos 150° = -0.87$ and $\sin 150° = 0.5$. So it's −0.87 times the sine plus 0.5 times the cosine. (b) 0.87, 0.5, and 1 with both. ($0.87^2 + 0.5^2 = 1$.) (c) Phone 1 minus phone 2. The traffic is gone, and the machine is left with $2 - 1 = 1$. (d) Because a phone that's bad on its own can be the one that removes the noise. Only the mixture counts. (e) $8 + 6 = 14$. With one second, that's a lot of freedom, and CCA will find something that looks like a wave even in pure noise. (Section 4 shows how much.)

## 4. For free

**4.1** (a) Machine 3. The other three are near 0.25, which is what noise alone reaches with this setup. So they're silent, and the winner stands out clearly. (b) "0.36 is the *average* of pure noise with this window. Compare it with the other three machines, or listen longer." (c) No. If you turn both mixtures around, the correlation is the same. (d) Each pair of references brings free correlation. With fewer of them, the fast lights get less for free, and the decoder prefers the slow ones. (e) $\cos 60° = 0.5$.

## 5. Windows

**5.1** (a) 80 % with four lights is worth 0.96 bits. 2.5 seconds per decision are 24 decisions per minute, so 23 bits per minute. (b) 95 % is worth 1.63 bits, in 4.5 seconds, so 22 bits per minute. The short window is a tiny bit faster. But the long one has an error in every twentieth decision instead of every fifth. Almost everybody will prefer the long one. (c) 41 and 83 bits per minute. More lights contain more bits per choice. But with a hundred lights, the frequencies lie close together, the screen becomes full, and there are more lucky rivals. At some point, the accuracy falls faster than the bits grow. (d) The time for the eyes (and for the delay of the brain) is missing. With half a second more, it's 111. (e) Too high. The best window on these trials is partly the luckiest one.

## 6. Filter bank

**6.1** (a) A: $1.25 \cdot 0.212 + 0.67 \cdot 0.176 + 0.50 \cdot 0.144 = 0.455$. B: $0.338 + 0.082 + 0.024 = 0.444$. A wins. With the first ear only, B would win. (b) 36 Hz, and 24 Hz just at the edge, where the filter already makes it weaker. (c) CCA compares the wave with everything in the recording, and the alpha rhythm is a large part of that. The peak picker only looks at the neighbours of each needle. At the harmonics, there's no alpha. (d) 30 candidates. The best of 30 is partly lucky, and it was chosen for exactly these people. The number says little about new ones. (e) The harmonics get weaker with the frequency. Little noise doesn't help if there's hardly any signal. And for the fast lights, there may be no harmonic left in the highest band at all.

## 7. Templates

**7.1** (a) $r^2 = 0.9025$, so $Ns/(1 + Ns) = 0.9025$ and $Ns = 9.3$. That's 37 recordings. (b) $12 \cdot 10 \cdot 3$ s = 6 minutes. With 40 lights, 20 minutes. (c) Sine and cosine can turn two screws per harmonic until they fit to the noise. The template has a fixed form and can't adapt. (d) You can't compare them, because the windows are different. Look at both with the same window. By bits per minute, the faster one is probably better. (e) No. The filters have seen the test recordings as well. Repeating with itself is exactly what TRCA looks for.

## 8. The memo

**8.1** (a) $100 (t - 6) = 70 t$, so $t = 20$ minutes. (b) For example: visitors who only try it for a few minutes, and people for whom every calibration is exhausting. Also: many different users per day on one device. (c) "These are the most dangerous frequencies, the most dangerous colour, and a large surface. Nobody may see this before we've talked to the ethics committee. Let's look at other frequencies, smaller and less bright fields, and at people's answers to the questions about seizures." (d) For example: eyelids that hang down or glasses that reflect, so the camera doesn't see the pupil, and eyes that can look roughly in the right direction, but not exactly enough. (e) For example: "For people who write for more than an hour per day, I recommend the trained version: about 90 bits per minute with a window of one second, for ten minutes of calibration on each day."

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (1) and (2): (A) The half-wave: 0.50 at $f$, 0.21 at $2f$, 0 at $3f$, 0.04 at $4f$ and 0 at $5f$. (B) The absolute value: nothing at $f$, 0.42 at $2f$, nothing at $3f$, 0.08 at $4f$. (C) Cut off on both sides: 0.61 at $f$, nothing at $2f$, 0.14 at $3f$, nothing at $4f$, 0.03 at $5f$. If a form is the same above and below zero, only the odd harmonics are left. (3) In B. A naive decoder would report a light with twice the frequency. (4) The second harmonic of the first light lies exactly on the fundamental of the second one. Good sets of frequencies avoid such doubles.

**2.2** (1) In my version with windows of four seconds, both decoders reached 97 % without the hum. With a strong hum, the raw power fell to 34 %, and the SNR to 61 %. (2) The one with 10 Hz, in about 70 % of all recordings, no matter which one was running. The hum lies exactly there. (3) It rises from 61 to 86 %. The hum doesn't reach the harmonics. (4) People with a strong alpha rhythm, and everybody who gets tired or closes the eyes for a moment.

**3.2** (1) 1.40, 1.54, 1.68 and 1.82 turns. (2) Only the part after the comma counts: 144, 194, 245 and 295 degrees. The correlations are −0.81, −0.97, −0.43 and 0.43. (3) 12 and 13 Hz. Their trials would be given to the other two lights. (4) Then it's 0.31, −0.43, −0.93 and −0.93, so now the slow lights are in trouble. Such a decoder is good or bad by accident. (5) Yes. If you know a person's delay, you know the phase for each light. Then you need no second reference, and you get less free correlation. Templates do this automatically.

**4.2** (1) It depends on it. With white noise and one second, I got 0.21 instead of 0.27 (three phones, three harmonics, 10 Hz). If neighbouring samples are similar, there are fewer independent ones, and the free correlation rises. (2) About 0.95. There are 74 weights for 125 samples. With as many weights as samples, it would be exactly 1, for every machine. Then the decoder is blind. (3) For example: at least 10 independent samples per weight. Count them with $2BT$ (project 14), not with the sampling rate. (4) The limit for the *largest* of the four correlations. For three phones, three harmonics and one second, 95 % of the quiet moments stay below 0.38.

**5.2** (1) See the picture in Section 5.1. Without any time for the eyes, the peak moves to very short windows. (2) To longer windows. If every decision costs a fixed price anyway, it's worth making it a good one. (3) On the 40 recordings, I got 53 bits per minute on average, and on new ones only 47. That's about 14 % too good. And the chosen window jumped between 1 and 2 seconds from time to time.

**6.2** (1) For example: choose with five people, report the other five. The result depends on who's in which half, and both halves are small. (2) Outer loop: each person is the test person once. Inner loop: the other nine choose the best of the 30 candidates. Since nothing is trained per person, every candidate has to run only once per person, so $30 \cdot 10 = 300$ runs. After that, you only average differently. (3) The mean accuracy of the outer test people, and how often each candidate was chosen. If it's always nearly the same one, the choice is stable. (4) Simple plan: "These settings reached … on five new people." Nested plan: "This *procedure of choosing* reached … on new people."

**7.2** (1) In my version (windows of 0.5 seconds), one phone with CCA reached 68 %. Templates from 1, 3, 5, 10 and 20 recordings reached 42, 54, 61, 69 and 77 %. So the lines cross at about 10. (2) With a weaker machine and one second, 40 recordings were necessary. (3) Without any signal: 97, 86 and 72 % instead of 25 %. The more recordings, the smaller the share of its own, but it disappears slowly. (4) Yes. With 10 recordings, both together reached 77 %, and alone 69 and 68 %. They make different mistakes. This idea is called extended CCA.

**8.2** (1) $P \cdot 1 + (1 - P) \cdot (-1) = 2P - 1$. (2) There are 40 decisions per minute, so 32, 24 and 8 letters. (3) No progress at all: as many steps back as forward. The formula still says 1.68 bits per decision, or 67 bits per minute. (4) The ITR asks how much information is in the answers, if somebody used it perfectly. The human can only write and delete. For a user, show them letters per minute.

## Extra hard

**3.3** (1) Both lights have the same bar at 12 Hz, so the peak picker sees no difference. CCA doesn't either: the references for both are mixtures of the same sine and cosine, so they span the same plane, and $\rho$ is the same for every recording. (2) It can separate them perfectly. The templates are a sine and a cosine, and their correlation is 0. (3) The screen must start each light with an exact phase in every trial, and the computer must know this moment exactly. And the brain must always answer with the same delay. (4) Use only a single reference per harmonic, $\sin(2\pi f k (t - \tau) + k\varphi)$, with the known phase of the light and the delay $\tau$ of this person. CCA may then only change the strength. So you need one number per person, for example from a short test. (5) Minimize the integral of $\sin(20 \pi t) \sin(22 \pi t + \varphi)$ from 0 to 0.5. The smallest correlation is −0.61 at 90 degrees. With equal phases, it's 0. So a good choice of phases is worth real accuracy in short windows. That's why modern spellers give each light its own frequency *and* phase.

**4.3** (1) With one phone, $a$ is only a factor and doesn't matter. What's left is the best mixture of sine and cosine, and that's what a regression looks for. The square of the correlation between the data and the fit is $R^2$. (2) Over whole turns, the mean of $\sin \cdot \cos$ is zero. Then the two shares add up: $\rho^2 = r_s^2 + r_c^2$. (3) $r_s^2 + r_c^2$ is the power of the bar at $f$, measured against the variance of the recording. And the variance is the sum of all bars (Parseval). I checked it with a simulated recording: 0.0606 both times. (4) The denominator is the same for all four machines. So CCA with one phone chooses exactly like the raw power, and the hill at 10 Hz fools it in the same way. (5) With a second phone, it can remove common noise *before* it compares. The filter bank repairs the denominator: in the upper bands, the hill is no longer part of "the sum of all bars".

**5.3** (1) After half a second, the free correlations are large and jump around. A large gap is often just luck there. The naive rule has many more chances to stop too early, and it does so exactly when the evidence is worst. (2) The log-likelihood of bell-shaped noise with an estimated variance $\hat\sigma^2$ is $-\frac{n}{2} \ln \hat\sigma^2$ plus a constant. Without a wave, $\hat\sigma^2$ is the variance $v$. With the best wave, it's $v (1 - \rho^2)$. The difference is $-\frac{n}{2} \ln(1 - \rho^2)$. (3) Stop if this value of the best one is ahead of the second-best one by more than a limit. Since $n$ grows with the time, a gap of the same size counts more in a long window. Early, the rule is sceptical. (4) Easy recordings stop after 0.5 or 0.75 seconds, and the time saved is given to the difficult ones (up to 2 seconds and more). (5) Choose it on training data or other people, and nested if you compare several rules. Report the *mean* time per decision including the eyes and the delay, together with its spread. And the accuracy over all trials, also those that ran until the end.

**7.3** (1) $S = \sum_{i \neq j} X_i X_j^\top$. (2) Let $U$ be the sum of all recordings. Then $U U^\top$ contains all pairs, including the ones with themselves. So $S = U U^\top - \sum_i X_i X_i^\top$. (3) Without a condition, you could make $w$ longer and longer. What makes sense is the whole variance: $Q = \sum_i X_i X_i^\top$. Then you maximize $w^\top S w / w^\top Q w$, and that's the same kind of problem as in B04. (4) CSP: variance of class A above, variance of class B (or of both) below. PCA: variance above, length of $w$ below. Here: what the recordings have in common above, everything below. (5) It finds the hum and the blink, because both repeat themselves. So the method finds what repeats, and not what comes from the brain. Filter the hum away, and throw away trials with blinks. (6) The mixture of the electrodes depends on the head, and hardly on the light. So the twelve filters are twelve noisy estimates of nearly the same thing. Together, they're more stable. (Nakanishi and colleagues call this the ensemble version.)

**8.3** (1) F. After one second, 12.0 and 12.5 Hz still overlap by 65 %, and 12 and 13 Hz by 0 %. It's a real observation with the right explanation. (2)
- *A:* With 8 phones and three harmonics, noise alone reaches 0.51 in half a second. So that's nothing.
- *B:* The gaze shift does depend on the user, but it's never zero. With half a second, 166 becomes 111 (12 targets, 90 %).
- *C:* Chosen and reported with the same people.
- *D:* "Always" doesn't follow. 20 trials per target cost a lot of time, and the report doesn't say how the comparison looks with fewer.
- *E:* The templates contain the test trials. With noise only, this can already give 97 %.
- *G:* Dangerous frequencies, a dangerous colour, a large surface, and only a *general* consent. People must be asked about seizures before.
- *H:* See (3).

(3) The chance level is 2.5 %, and a lucky guesser reaches 4.5 % with 200 trials. So 30 % is twelve times the chance level. "The decoder works, but it's not good enough for writing." (4) G.
