# B01 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). 🔒 milestone steps have no answers by design. The answers to the optional exercises are in the last part.

Try first, then check. If your route differs but is correct, that's fine. Several of these have more than one proof.

---

## A2. Prerequisite check

1. $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$, $\quad\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.
2. $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$. $e^{i\theta}e^{i\varphi} = e^{i(\theta+\varphi)}$.
3. $\displaystyle\sum_{n=0}^{N-1} r^n = \frac{1 - r^N}{1 - r}$.
4. $z\bar z = (a+ib)(a-ib) = a^2 + b^2 = |z|^2$.
5. $e^{i2\pi m} = \cos(2\pi m) + i\sin(2\pi m) = 1$.
6. $\langle u, v\rangle = \sum_n u_n \overline{v_n}$ (or with the conjugate on $u$; both conventions exist). Then $\langle v, v\rangle = \sum_n |v_n|^2 \ge 0$. Without the conjugate, $\langle v, v\rangle$ could be complex or negative, e.g. $v = (i)$ gives $i^2 = -1$.

---

## Section 1

**1.1** $\sin(2\pi f t) = \dfrac{1}{2i}e^{i2\pi f t} - \dfrac{1}{2i}e^{-i2\pi f t}$. The complex amplitudes are $\tfrac{1}{2i} = -\tfrac{i}{2}$ at $+f$ and $+\tfrac{i}{2}$ at $-f$. Same magnitude $\tfrac12$ as for the cosine, phase shifted by $-90°$ at $+f$.

**1.2**
$$\cos\alpha\cos\beta = \frac{(e^{i\alpha}+e^{-i\alpha})(e^{i\beta}+e^{-i\beta})}{4} = \frac{e^{i(\alpha+\beta)} + e^{-i(\alpha+\beta)} + e^{i(\alpha-\beta)} + e^{-i(\alpha-\beta)}}{4}$$
$$= \tfrac12\cos(\alpha+\beta) + \tfrac12\cos(\alpha-\beta).$$
Multiplying a signal at $f_1$ by one at $f_2$ produces $f_1 + f_2$ and $|f_1 - f_2|$. Windowing (Section 5) is the same idea: a multiplication in time spreads frequencies.

---

## Section 2

**2.1**
$$e^{i2\pi (f + k f_s) n / f_s} = e^{i2\pi f n / f_s}\cdot e^{i 2\pi k n} = e^{i2\pi f n / f_s}\cdot 1$$
because $kn$ is an integer (A2 question 5). The extra $k f_s$ adds a whole number of full turns per sample, which the samples can't see.

**2.2** $\cos$ is even, so $\cos(2\pi (f_s - f) n/f_s) = \cos(2\pi n - 2\pi f n/f_s) = \cos(-2\pi f n / f_s + 2\pi n)$. Drop the $2\pi n$ (integer number of turns, as in 2.1) and use evenness: $= \cos(2\pi f n/f_s)$. In terms of frequencies: $f_s - f$ is $-f$ shifted by $f_s$, and for a real cosine $-f$ and $+f$ are the same.

---

## Section 3

**3.1** Let $r = e^{i2\pi (k-m)/N}$.
- If $k = m$: every term is $e^0 = 1$, the sum is $N$.
- If $k \ne m$: since $0 \le k, m \lt N$, $0 \lt |k - m| \lt N$, so $r \ne 1$. Geometric series: $\dfrac{1 - r^N}{1 - r}$, and $r^N = e^{i2\pi(k-m)} = 1$, so the sum is $0$.

**3.2** Put the definition of $X[k]$ into the inverse DFT and swap the two sums:

$$\frac{1}{N}\sum_{k} X[k] e^{i2\pi kn/N} = \frac{1}{N}\sum_m x[m] \sum_k e^{i2\pi k(n-m)/N}$$

By Exercise 3.1, the inner sum is $N$ if $n = m$, and 0 otherwise. So only the term with $m = n$ is left, and the result is $x[n]$.

**3.3** Since $x[n]$ is real, $\overline{x[n]} = x[n]$:
$$X[N-k] = \sum_n x[n]e^{-i2\pi(N-k)n/N} = \sum_n x[n]\underbrace{e^{-i2\pi n}}_{=1}e^{+i2\pi kn/N} = \overline{\sum_n x[n]e^{-i2\pi kn/N}} = \overline{X[k]}.$$
So $|X[N-k]| = |X[k]|$: the magnitude is symmetric, and the second half is determined by the first.

**3.4** Plug $f_k = k f_s / N$ into the DTFT: $e^{-i2\pi f_k n/f_s} = e^{-i2\pi kn/N}$, which is the DFT kernel. So $X(f_k) = X[k]$.

---

## Section 4

**4.1** With $y = x * h$:
$$Y(f) = \sum_n\sum_m x[m]h[n-m]e^{-i2\pi fn/f_s}.$$
Substitute $n' = n - m$, so $e^{-i2\pi fn/f_s} = e^{-i2\pi fm/f_s}e^{-i2\pi fn'/f_s}$:
$$Y(f) = \sum_m x[m]e^{-i2\pi fm/f_s}\sum_{n'}h[n']e^{-i2\pi fn'/f_s} = X(f)H(f).$$
(Finite sequences, so the sums can be swapped freely.)

---

## Section 5

**5.1** Write $\theta = 2\pi f/f_s$. Geometric series with $r = e^{-i\theta}$:
$$W(f) = \sum_{n=0}^{N-1}e^{-i\theta n} = \frac{1 - e^{-i\theta N}}{1 - e^{-i\theta}} = \frac{e^{-i\theta N/2} (e^{i\theta N/2} - e^{-i\theta N/2})}{e^{-i\theta/2} (e^{i\theta/2} - e^{-i\theta/2})} = e^{-i\theta(N-1)/2} \frac{\sin(\theta N/2)}{\sin(\theta/2)}.$$
With $\theta/2 = \pi f / f_s$ this gives the stated $|W(f)|$ (the phase factor has magnitude 1).
- **Zeros:** numerator zero, denominator not: $f = m f_s / N$ for integers $m$ that are not multiples of $N$. The first zeros are at $\pm f_s/N$, so the main lobe is $2f_s/N$ wide.
- $|W(0)| = N$ (limit, or directly: the sum of $N$ ones).
- Connection to leakage: a sine exactly at a bin sits on a zero of $W$ for every other bin → no leakage. That's the "lucky" case from Section 5.1.

---

## Section 6

**6.1** Route (a): $X = Fx$ and $F^HF = NI$, so $\Vert X\Vert ^2 = x^HF^HFx = N\Vert x\Vert ^2$.
Route (b):
$$\sum_k|X[k]|^2 = \sum_k\sum_n\sum_m x[n]\overline{x[m]} e^{-i2\pi k(n-m)/N} = \sum_n\sum_m x[n]\overline{x[m]}\cdot N\delta_{nm} = N\sum_n|x[n]|^2.$$

**6.2**
$$\sum_k\hat S[k] \Delta f = \sum_k\frac{|X[k]|^2}{f_sN}\cdot\frac{f_s}{N} = \frac{1}{N^2}\sum_k|X[k]|^2 \overset{6.1}{=} \frac1N\sum_n|x[n]|^2 = P.$$

**6.3**
- Nominal resolution $f_s/L \le 0.5$ Hz ⇒ $L \ge 320$ samples = 2 s.
- But with a Hann window the main lobe is $4f_s/L$ wide (twice the rectangle's), so in practice you need roughly twice that: about $L \approx 640$ samples = 4 s to really separate the peaks.
- 60 s / 4 s = 15 non-overlapping segments (about 29 with 50 % overlap).
- The relative standard deviation of the estimate is roughly $1/\sqrt{K}$: about 26 % for $K = 15$. Usable, but each individual bin is still noticeably noisy. With 2 s segments you'd get $K = 30$ (≈ 18 %) at the cost of not separating the peaks. That is the trade-off.

---

## Section 7

**7.1**
$$y[n] = \sum_k h[k] x[n-k] = \sum_k h[k] e^{i\omega(n-k)} = e^{i\omega n}\underbrace{\sum_k h[k]e^{-i\omega k}}_{H(e^{i\omega})}.$$
The sum doesn't depend on $n$, so it's one complex number per frequency.

**7.2**
(a) $H(e^{i\omega}) = \tfrac12(1 + e^{-i\omega}) = \tfrac12 e^{-i\omega/2}(e^{i\omega/2} + e^{-i\omega/2}) = e^{-i\omega/2}\cos(\omega/2)$.
(b) $|H| = |\cos(\omega/2)| = 0$ at $\omega = \pi$, the Nyquist frequency: $f_s/2 = 80$ Hz for $f_s = 160$. The filter is a (very gentle) low-pass.
(c) Phase $-\omega/2$, so the group delay is $\tfrac12$ sample at every frequency. Physically: the output is the average of "now" and "one sample ago", so it represents the moment half a sample in the past.

---

## Section 8

**8.1** Pair term $n$ with term $M-n$ (equal coefficients):
$$h[n]\left(e^{-i\omega n} + e^{-i\omega(M-n)}\right) = h[n] e^{-i\omega M/2}\left(e^{-i\omega(n - M/2)} + e^{i\omega(n-M/2)}\right) = 2h[n] e^{-i\omega M/2}\cos\big(\omega(n - M/2)\big).$$
Summing over the pairs (plus the middle term $h[M/2]e^{-i\omega M/2}$ if $M$ is even):
$$H(e^{i\omega}) = e^{-i\omega M/2} A(\omega),\qquad A(\omega)\in\mathbb{R}.$$
So $\varphi(\omega) = -\omega M/2$ (plus jumps of $\pi$ where $A$ changes sign, which don't affect the delay inside the passband), and $\tau_g = -d\varphi/d\omega = M/2$ samples.

---

## Section 9

**9.1** With $v[n] = u[-n]$ and substitution $m = -n$:
$$V(e^{i\omega}) = \sum_n u[-n]e^{-i\omega n} = \sum_m u[m]e^{+i\omega m} = \overline{\sum_m u[m]e^{-i\omega m}} = \overline{U(e^{i\omega})},$$
using that $u$ is real. Time reversal = complex conjugation of the spectrum = same magnitude, negated phase.

---

## Section 10

**10.1** $100 \gt f_s/2 = 80$, so it aliases. Folding: $f_s - 100 = 60$ Hz. It shows up at 60 Hz, in the gamma range. That's outside the 8–30 Hz motor-imagery band, but it can be mistaken for a high-frequency brain signal, and in a 60 Hz country it would look like the mains frequency itself.

**10.2** $\text{BW} = f_0/Q = 50/30 \approx 1.7$ Hz. $\tau \approx 1/(\pi\cdot 1.7) \approx 0.19$ s. The ringing decays by $e^{-1}$ per τ, so it is visible for roughly 0.5 s (about $3\tau$, down to 5 %). For a 500 ms ERP that's the same time scale. Ringing from a large artifact could distort the whole response.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.3** (a) Both frequencies are 0.5 Hz away from 10.5 Hz. Exercise 1.2, read backwards, gives

$$\cos(2\pi 10 t) + \cos(2\pi 11 t) = 2\cos(\pi t) \cos(2\pi 10.5 t)$$

The fast part is a 10.5 Hz rhythm. The slow part, $2\cos(\pi t)$, is its strength. It goes through zero once per second, so the rhythm swells and fades once per second. (b) No. Both descriptions are the same function, so no measurement of this one signal can decide it. Only knowledge from outside can: two sources in the brain, for example, would have a different mix at another electrode. The spectrum doesn't decide it either. A window much longer than 1 s shows two peaks, a shorter one shows a single peak whose height goes up and down.

**2.3** (a) 250 Hz. Every frequency lands at its distance to the nearest multiple of 250 Hz. So the old frequencies 220 to 242, 258 to 280 and 470 to 492 Hz land between 8 and 30 Hz. (The old recording has nothing above 500 Hz, its own Nyquist frequency.) (b) Yes, but only *before* you throw the samples away. At 1000 Hz, 20 Hz and 230 Hz still give different numbers, so a low-pass can remove one and keep the other. The order is what counts, not whether the filter is analog or digital. `scipy.signal.decimate` does both steps in the right order.

**2.4** (a) Near the ends. The sum needs the samples on both sides, and a sinc function gets smaller only slowly, like one divided by the distance. In the middle, the missing samples are 2 s away. At the ends, they are right next to you. (b) For an amplitude of 1, the error is about 0.02 in the middle second and up to 0.3 near the ends. (c) A 9 Hz sine with the opposite sign. 10 Hz lies above the Nyquist frequency of 9.5 Hz, and the recipe always builds the slowest signal that fits the samples.

**2.5** (a) For example 70 Hz and 80 Hz: both land on 20 Hz. (b) At 60 Hz, every frequency $f$ of the band lands on $f - 60$. So 70 to 90 becomes 10 to 30, and nothing overlaps. (c) The paper strip from Section 2.2 is folded at all multiples of $f_s/2$. The band survives if no fold lies inside it. So you need a whole number $m$ with $m f_s/2 \le 70$ and $(m+1) f_s/2 \ge 90$:

| $m$ | Sampling rates that work |
|---|---|
| 1 | 90 to 140 Hz |
| 2 | 60 to 70 Hz |
| 3 | 45 to 46.7 Hz |

For $m = 4$ the rate would have to be at least 36 and at most 35 Hz. (d) The *width* of the band, not its highest frequency. A band of 20 Hz needs at least 40 Hz, and here a little more, because the folds have to fit. A normal EEG starts at 0 Hz. Then width and highest frequency are the same, and you get the usual rule.

**3.5** (a) Each bin is one phasor, divided by $N = 8$. Bin 0 gives the constant 1. The bins 2 and 6 give two phasors of length 1 that turn in opposite directions, so together a cosine of height 2: $x[n] = 1 + 2\cos(2\pi \cdot 2n/8)$. In numbers: 3, 1, −1, 1, 3, 1, −1, 1. (b) Bin 1 has $-i$, bin 7 has $+i$. By Exercise 1.1, that is $2\sin(2\pi n/8)$. (c) No. In a real signal, every phasor has a partner that turns the other way (Section 1.2). This DFT belongs to a single complex phasor.

**3.6** (a) Set $n' = n - m$. The sum runs in a circle, so it still covers all $N$ samples:

$$\sum_n x[n-m] e^{-i 2\pi k n/N} = e^{-i 2\pi k m/N} \sum_{n'} x[n'] e^{-i 2\pi k n'/N}$$

(b) Nothing. The extra factor has the length 1, so $\lvert X[k] \rvert^2$ stays the same. The delay is only in the phase, and there it grows in proportion to the frequency. That's why the timing of brain responses is measured in the time course and not in the power spectrum.

**3.7** (a) Call the phasor $u[n]$. Expand the squared error and complete the square. With $E$ for the energy of the signal, $\sum_n \lvert x[n] \rvert^2$, the error is

$$E - \frac{\lvert X[k] \rvert^2}{N} + N \left\lvert c - \frac{X[k]}{N} \right\rvert^2$$

Only the last part depends on $c$. It disappears for $c = X[k]/N$. (b) Every DFT value is, up to the factor $N$, the best fit of one phasor. And $\lvert X[k] \rvert^2 / N$ is the part of the energy that this phasor explains. (c) The phasors of two bins are orthogonal (Exercise 3.1). The second one contains nothing of the first one, so it can't take over any of its work. Features in a regression usually overlap, and then the coefficients share the work anew.

**4.2** (a) $h$ is 1 at position 0, 0.8 at position 8, and 0 everywhere else. (b) $H = 1 + 0.8 e^{-i 8\omega}$. At 0 Hz it is 1.8. At 10 Hz, $8\omega$ is half a turn, so $1 - 0.8 = 0.2$. At 20 Hz it is a full turn, so 1.8 again. (c) One period of 10 Hz lasts 100 ms, so 50 ms is half of it. The copy arrives upside down and cancels most of the rhythm: alpha almost disappears. At 20 Hz, 50 ms is a whole period, and the copy adds up.

**4.3** (a) 1, 3, 5, 7, 4. (b) 5, 3, 5, 7. (c) Only the first sample is wrong. The ordinary result has five values, but a DFT of length 4 has room for four. The fifth value, 4, comes back at the start and is added there: 1 + 4 = 5. If you pad both signals to length 5 or more, there is enough room.

**5.2** (a) The window is $\tfrac12 - \tfrac14 e^{i 2\pi n/N} - \tfrac14 e^{-i 2\pi n/N}$. Multiplying adds the angles. So one half of the phasor stays on bin $k$, and two quarters (with a minus) move to the bins $k+1$ and $k-1$. (b) By Exercise 3.1, each of the three phasors gives $N$ in its own bin and 0 in all others. That makes $-N/4$, $N/2$ and $-N/4$. (c) The width of the main lobe, $4 f_s/N$: the first zeros are at the bins $k-2$ and $k+2$. With the rectangle, $k-1$ and $k+1$ are already zero, which is $2 f_s/N$.

**6.4** (a) The variance is 2² = 4 µV². White noise spreads it evenly from 0 to the Nyquist frequency. A: 4/125 = 0.032 µV²/Hz. B: 4/500 = 0.008 µV²/Hz. (b) The band is 4 Hz wide. A: 0.128 µV², so 0.36 µV rms. B: 0.032 µV², so 0.18 µV rms. (c) The same amount of noise is spread over four times as many frequencies, and most of them are far away from your band. You remove them with the filter. That's one reason why amplifiers sample much faster than they would have to. It only works if the noise of neighbouring samples is really independent.

**6.5** (a) The mean is 37 µV²/Hz, which is 15.7 dB. (b) 0, 10 and 20 dB give 10 dB, which is 10 µV²/Hz. (c) The 10 dB. Between people, power differs by factors, and the 37 comes almost completely from one person. Inside one recording it's different: the segments are noisy measurements of the *same* value, and the mean of the power hits it on average. The mean of the dB values would be about 2.5 dB too low, because the logarithm pulls small values down more than it lifts large ones.

**7.3** (a) Linear and time-invariant: a small FIR filter. (b) Time-invariant, but not linear. A 10 Hz sine becomes a row of humps, which contains 20 Hz, 40 Hz and so on. (c) Linear, but not time-invariant: if the input comes one sample later, you keep the other half of the samples. New frequencies appear through aliasing. (d) Time-invariant, but not linear. The sudden jumps contain many frequencies. (e) Linear and time-invariant, because it is a weighted sum of electrodes at the same moment. So (b), (c) and (d) can create new frequencies. After such a step, a peak in the spectrum may come from your own program and not from the brain.

**7.4** (a) IIR, because the old output is used again. The pole is at 0.9, inside the unit circle, so it's stable. (b) $h[n] = 0.1 \cdot 0.9^n$. It falls to $1/e$ after $1/\ln(1/0.9) \approx 9.5$ samples. (c) $0.1/(1 - 0.9) = 1$ at 0 Hz, and $0.1/(1 + 0.9) = 0.053$ at the Nyquist frequency. (d) The cursor moves more calmly (0.026 at the Nyquist frequency), but it reacts about twice as slowly, after 19.5 instead of 9.5 samples. If the BCI calculates ten values per second, that is 2 s instead of 1 s.

**7.5** (a) The poles are at $0.95 e^{\pm i\omega_0}$ with $\omega_0 = 22.5°$. Multiplied out: $y[n] = x[n] - x[n-2] + 1.755 y[n-1] - 0.9025 y[n-2]$. (b) At 10 Hz, the distances to the zeros are 0.39 and 1.96, to the poles 0.05 and 0.75. That makes 20.5. At 20 Hz they are 0.77 and 1.85, and 0.38 and 1.08. That makes 3.4. So the gain at 20 Hz is about one sixth. (c) The −3 dB points are at about 8.9 and 11.5 Hz, so the width is 2.6 Hz. The rule says $0.05 \cdot 160/\pi = 2.5$ Hz. (d) The filter gets narrower (1.0 Hz), but it rings longer: about 50 instead of 20 samples, so 0.31 s instead of 0.13 s.

**8.2** (a) and (b) A linear-phase FIR filter has a delay of half its length (Exercise 8.1). So 100 ms of delay allow a length of 200 ms. In seconds, the rule of thumb says: width of the edge ≈ 3.3 divided by the length. That is 3.3/0.2 = 16.5 Hz, wider than the whole band. (c) 2 Hz need a length of 1.65 s, so the delay is 0.83 s. (d) No. If you write the rule in seconds, the sampling rate disappears. A faster amplifier only gives you more coefficients for the same length.

**8.3** (a) Both have $\lvert H \rvert^2 = 1.25 + \cos\omega$. (b) For small $\omega$, the phase is $-\omega$ times the centre of mass of $h$. A: 0.5/1.5 = 1/3 of a sample. B: 1/1.5 = 2/3 of a sample. (c) How much the filter delays, and whether it delays all frequencies equally. Two papers can show the same curve and still have different latencies. That's why a paper has to name the type of the filter, its length or order, and whether it ran in one direction or in both.

**10.3** (a) The zeros are at $\pm i$, the poles at $\pm 0.9i$. So $B = 1 + z^{-2}$ and $A = 1 + 0.81 z^{-2}$, and the filter is $y[n] = x[n] + x[n-2] - 0.81 y[n-2]$. (b) 1, 0, −0.81, 0, 0.66, 0, −0.53, 0. (c) Every second output has the size $0.9^n$. It stays below 5 % from $n = 30$ on, which is 0.19 s. That's the ringing: the filter needs this time to "learn" the line noise before it can cancel it. (d) At 0 Hz, $z = 1$, so the gain is 2/1.81 = 1.10. Multiply the coefficients in $B$ by 0.905.

**11.1** (a) The area of $100/f$ from 8 to 12 Hz is $100 \ln(12/8) = 40.5$ µV². So the band power is 40.5 with open and 80.5 with closed eyes, and the ratio is 1.99. (b) 81.1 and 121.1 µV², ratio 1.49. (c) You can't say that this person has less alpha: the peak is the same 40 µV². The background is part of the band power and pulls the ratio towards 1. If you want to compare the rhythm itself between people, you have to separate peak and background first.

## Extra hard

**2.6** (1) All numbers of the form 160m ± 20: 20, 140, 180, 300, 340, 460, 500, 620, 660, 780, 820, 940 and 980 Hz. That's 13 suspects. (2) At 320 Hz they fall into two groups. 20, 300, 340, 620, 660, 940 and 980 Hz show up at 20 Hz, the other six at 140 Hz. You only learn the group. If the peak stays at 20 Hz, it can still be a device at 300 Hz. (3) 161 Hz. The suspect 160m + 20 is 161m + (20 − m), so it lands on 20 − m. The suspect 160m − 20 lands on 20 + m. For m from 0 to 6, this gives all numbers from 14 to 26, each exactly once. All of them are below 80.5 Hz, so nothing is folded a second time. (4) 163 Hz. The positions are now 20 − 3m and 20 + 3m, from 2 to 38 Hz, always 3 Hz apart. With 164 Hz they are 20 − 4m and 20 + 4m. For m = 6 the first one becomes −4, which is folded to +4, and there you already find m = 4. So 660 and 980 Hz look the same again.

**3.8** (1) No. Resolution tells you when you can still see that there are *two* rhythms. How exactly you can measure *one* rhythm is a different question, and the answer depends on the noise. (2) About 0.02 Hz. That's more than 20 times finer than the 0.5 Hz. The zeros don't add information. They only let you read the position of a peak that is already fixed by the 320 samples. Without them, you would always read 10.5 Hz or 10.0 Hz. (3) The highest point lies anywhere between about 10.0 and 10.6 Hz, depending on the phases. It looks like one precise peak, but at this frequency there is no rhythm. You notice it because the result jumps from recording to recording, much more than the noise can explain. A longer recording shows the two peaks. (4) By a factor of about 2.8: from 0.022 to 0.008 Hz. Twice the time gives the slope of the phase twice the lever (factor 2). And twice as many samples average the noise (factor $\sqrt 2$). Together that is $2\sqrt 2$.

**5.3** (1) 4 s hold exactly 40 periods of 10 Hz. So alpha sits on bin 40, and bin 48 (12 Hz) is a zero of its Dirichlet kernel. Only the 1 µV rhythm is left there. (2) 10.1 Hz is bin 40.4, so 12 Hz is $b = 7.6$ bins away. The kernel, divided by its peak, is about $\lvert \sin(\pi b) \rvert / (\pi b) = 0.951/23.9 = 0.040$. That makes 50 · 0.040 = 2.0 µV, twice as much as the weak rhythm. You see a slope of leakage and no second peak. (3) The three rectangles sit at $b$, $b - 1$ and $b + 1$. Written over the same sine, and divided by the mean of the window, they add up to

$$\frac{\sin(\pi b)}{\pi b} \cdot \frac{1}{1 - b^2}$$

So the leakage is $b^2 - 1 = 57$ times smaller than with the rectangle: 0.035 µV. The weak rhythm is clearly visible. (4) In 4 s, every whole-number frequency completes a whole number of periods, so it always sits on a bin. The colleague only tested the one lucky case in which leakage can't appear. A good test uses frequencies between the bins, too.

**6.6** (1) Both are right. The *area* under the peak is the same, 50 µV², and that's the power of the sine, $A^2/2$. With longer segments, the peak gets narrower, so it has to become higher. (2) At the peak, the DFT is $A/2$ times $\sum w$. The one-sided PSD is

$$\frac{2}{f_s \sum w^2} \cdot \frac{A^2}{4} \left(\sum w\right)^2$$

For Hann, $\sum w = N/2$ and $\sum w^2 = 3N/8$. Everything put together gives $A^2 N/(3 f_s) = A^2 T/3$. Check: 100 · 4/3 = 133. (3) The level of the noise stays at $S_0$, because it is spread over all frequencies. Its scatter is $S_0/\sqrt K$ with $K = 60/T$ segments, so $S_0 \sqrt{T/60}$. The peak grows like $T$, the scatter only like $\sqrt T$. So the peak stands out like $\sqrt T$: four times longer segments make it twice as clear. (4) After about a second, the rhythm is no longer in step with itself. Then its peak has a natural width, and longer segments only draw this width in more detail. The peak doesn't grow any more, but the scatter does. Question 3 fits a BCI that uses flickering lights (SSVEP, module B05): the screen keeps the brain's answer in step for many seconds.

**9.2** (1) The filter starts from zero again in every block, as if the EEG had been 0 µV before. (2) So the same start-up jump appears at the beginning of every block, ten times per second. A pattern that repeats every 100 ms consists of 10 Hz and its multiples: 20, 30, 40 Hz. With blocks of 50 ms it would be 20, 40, 60 Hz. (3) For a filter that starts from zero, an offset of 5000 µV is a jump of 5000 µV. In a simulation, the output starts at about 4900 µV in every block and falls to 1600 µV before the next one begins. The 10 Hz part of this saw has an amplitude of about 1100 µV, a hundred times more than EEG. (4) Its *state*: the few old inputs and outputs that the difference equation uses, for example two numbers per second-order section. The next output only depends on them and on the new sample, so nothing else from the past is needed. In SciPy this is the argument `zi`. (5) Test the online program itself, not a similar calculation. Play a saved recording into it block by block, and compare the result with the recording filtered in one go. Both must be the same.

**9.3** (1) *No anti-aliasing filter.* At 200 Hz, noise at 190 or 210 Hz lands on 10 Hz, in the middle of the band. What counts is what arrives at the amplifier, not what you analyse later. (2) *Cut first, then filtered.* The filter has to warm up at both ends of every epoch, and with a band of 4 Hz this takes several tenths of a second. In 1 s there's hardly anything left that isn't distorted. Filter the whole recording first, then cut. (3) *Coefficients b and a.* A band-pass of order 8 has 16 poles that lie close together. In this form, tiny rounding errors already shift them. The dangerous part is that nothing explodes here: the output looks normal, but in a test with 1 s of noise it was wrong by about 40 %. Use second-order sections. (4) *Padding for resolution.* The resolution stays at 1 Hz, because the epoch has 1 s. The shift of 0.2 Hz could still be real, since one single peak can be located more exactly than that (Exercise 3.8). But then the paper has to show how much this estimate scatters. (5) *80 ms before the stimulus.* A filter that runs forwards and backwards spreads every change to both sides. If a rhythm begins exactly at the stimulus, the filtered signal already has about a fifth of its final strength 80 ms earlier. So this says nothing about expectation. (6) *Peak height as the amount of alpha.* A PSD has the unit µV²/Hz, and its height depends on the segment length, the window and the width of the peak. The amount of alpha is the area in the band, and even this area contains the background (Exercise 11.1).

**10.4** (1) The point on the circle is $\Delta\omega = 2\pi\delta/f_s$ away from the zero. The pole lies $1 - r = \pi \text{BW}/f_s$ behind the zero, at a right angle. So the distance to the pole is $\sqrt{\Delta\omega^2 + (1-r)^2}$. Divide one by the other, and the factor $2\pi/f_s$ disappears. The second zero and the second pole are far away and close together, so they cancel. (2) BW is 50/30 = 1.67 Hz, so $0.05/\sqrt{0.05^2 + 0.833^2} = 0.060$. That leaves 2.4 µV of 40, which is as large as many EEG rhythms. (3) About 4 Hz ($Q = 12.5$). You lose the EEG around 50 Hz in this wider band. But the ringing gets shorter: 80 ms instead of 190 ms. (4) Fitting and subtracting a sine in short pieces of the recording. It estimates the line noise again for every piece, so it can follow the frequency. A notch always sits at the same place.

**11.2** (1) The bins are $1/T$ Hz apart, so the band of 4 Hz contains $4T$ of them. A single bin scatters as much as it is high (Section 6.4). The mean of $4T$ independent bins scatters $\sqrt{4T}$ times less. (2) 50 %. A drop of 30 % is not even one standard deviation: it happens again and again without any reason. (3) You need $1/\sqrt{4T} = 0.15$, so $T$ is about 11 s. (A real alpha rhythm sits in fewer bins than the whole band, which makes it even worse.) (4) The display is fast, the decision isn't. When alpha changes, the window is still full of old data: after 2.5 s, only half of it is new. The BCI reacts after seconds, it only tells you so ten times per second. (5) For example: use more electrodes whose noise is independent and combine them, look at several bands or a wider one, choose a place on the head where the change is larger than 30 %, or let a classifier combine several features.
