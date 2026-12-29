# B01 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). Only ✏️ exercises are answered here. 🔒 milestone steps have no answers by design.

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
