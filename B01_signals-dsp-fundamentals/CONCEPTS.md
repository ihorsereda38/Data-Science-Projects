# B01 — Concepts: Signals & DSP Fundamentals

Companion to [the brief](B01_signals-dsp-fundamentals.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

- **Part A (Map)** is a 10-minute read. Use it before you start: see what you need, test the prerequisites, pick extra reading.
- **Part B (Concepts)** is the main part. Read a section **before** the milestone it belongs to, not all at once.
- **Part C** is a readiness self-test. Do it before you ask for the evaluation.

Exercise markers:

| Marker | Meaning |
|---|---|
| ✏️ | Warm-up exercise on general theory. Do it on paper, then check the answer file. |
| 🔒 | This *is* (part of) a milestone. Guided steps only, **no answer anywhere**. Your notebook is the answer. Stuck → ask Claude, and the hint ladder applies. |
| 💡 | Intuition or practical note, no exercise. |

Every ✏️ exercise is tagged with the milestone it prepares and a priority:
- **core**: the milestone builds directly on it. Do it carefully (time-box 20 min, then check the answer).
- **quick**: a 5-minute check. If you can see the answer in your head, write one line and move on.

A ➡️ **checkpoint** at the end of a section means you now have everything for that milestone: switch to the notebook before reading on.

What this document is not: it never uses the project's EEG data, and it contains no code for a milestone. Using it does not count as help in the evaluation (it is H0: general theory). The 🔒 steps are what you are graded on.

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | Concepts you need | Sections |
|---|---|---|
| 1 Sampling & aliasing | Complex exponentials, sampling as $t = n/f_s$, periodicity in frequency, Nyquist | 1, 2 |
| 2 DFT by hand | DFT definition, orthogonality, matrix form, frequency axis, DTFT, main lobe, resolution vs. zero-padding | 3 |
| 3 Leakage & windows | Convolution theorem, Dirichlet kernel, main lobe / side lobe, Hann & Hamming | 4, 5 |
| 4 PSD | Power vs. energy, Parseval, periodogram scaling, one-sided spectrum, dB, Welch, variance–resolution trade-off | 6 |
| 5 FIR vs. IIR | LTI systems, difference equations, impulse response, frequency response, poles/zeros, stability, Butterworth, SOS | 7, 8 |
| 6 Causal vs. zero-phase | Causality, phase, group delay, time reversal, forward–backward filtering | 8, 9 |
| 7 Line noise | Notch filter as pole–zero pair, Q factor, ringing, harmonics | 10 |
| 8 First EEG spectrum | Alpha rhythm, 1/f background, band power, log ratios | 6.5, 11 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 0 | Part A | – | A2 (all 6) | – |
| 1 | §1, §2 | 2.1, 2.2 | 1.1 | **Milestone 1** |
| 2 | §3 | 3.1, 3.2 | 3.3, 3.4 | **Milestone 2** |
| 3 | §4, §5 | 5.1 | 1.2, 4.1 | **Milestone 3** |
| 4 | §6 | 6.1, 6.2, 6.3 | – | **Milestone 4** |
| 5 | §7, §8 | 8.1 | 7.1, 7.2 | **Milestone 5** |
| 6 | §9 | 9.1 | – | **Milestone 6** |
| 7 | §10 | – | 10.1, 10.2 | **Milestone 7** |
| 8 | §11 (+ reread §6.5) | – | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (5 min)

If you can't answer one of these quickly, read **Section 1** first. Answers are in the answer file.

1. ✏️ Write $\cos\theta$ and $\sin\theta$ using $e^{i\theta}$ and $e^{-i\theta}$.
2. ✏️ What is $|e^{i\theta}|$? What is $e^{i\theta}\cdot e^{i\varphi}$?
3. ✏️ Sum $\sum_{n=0}^{N-1} r^n$ for $r \ne 1$.
4. ✏️ For $z = a + ib$: what is $z \bar z$?
5. ✏️ What is $e^{i 2\pi m}$ for an integer $m$?
6. ✏️ Two vectors $u, v \in \mathbb{C}^N$. Define their inner product so that $\langle v, v\rangle = \Vert v\Vert ^2$ is real and non-negative.

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Sampling, aliasing | Smith, *DSP Guide* (free: dspguide.com) | Ch. 3 |
| DFT | Smith | Ch. 8–10 |
| Filters (FIR, windowed-sinc, IIR) | Smith | Ch. 14–16, 19–20 |
| Fourier & filtering for neural data | Cohen, *Analyzing Neural Time Series Data* | Ch. 10–11, 14 |
| Filters for EEG, practical | Widmann, Schröger & Maess (2015), *J. Neurosci. Methods* | whole paper |
| What filters do to your effects | de Cheveigné & Nelken (2019), *Neuron* | whole paper |
| Visual intuition for the Fourier transform | 3Blue1Brown, "But what is the Fourier Transform?" (YouTube) | 20 min |

---

# Part B — Concepts

Notation used everywhere:

| Symbol | Meaning | Unit |
|---|---|---|
| $f_s$ | sampling rate | Hz (samples/s) |
| $T = 1/f_s$ | sampling interval | s |
| $N$ | number of samples | – |
| $n$ | sample index, $t = nT$ | – |
| $f$ | frequency | Hz |
| $\omega = 2\pi f / f_s$ | normalized angular frequency | rad/sample |
| $x[n]$ | discrete signal (square brackets) | e.g. µV |
| $x(t)$ | continuous signal (round brackets) | e.g. µV |

---

## 1. Complex exponentials — the alphabet of DSP

*(textbook)* · prepares **Milestone 1 (and the language for all others)**

### 1.1 Euler's formula

$$e^{i\theta} = \cos\theta + i\sin\theta$$

$e^{i\theta}$ is a point on the unit circle at angle $\theta$. As $\theta$ grows, the point rotates counter-clockwise. A **phasor** is $A e^{i(2\pi f t + \varphi)}$: a vector of length $A$ rotating $f$ times per second, starting at angle $\varphi$.

Multiplying two phasors multiplies lengths and **adds angles**:

$$A e^{i\alpha} \cdot B e^{i\beta} = AB e^{i(\alpha+\beta)}$$

This is why complex exponentials make DSP easy: a filter that delays and scales a sinusoid just multiplies its phasor by one complex number.

### 1.2 A real sinusoid is two phasors

From Euler, for any real amplitude $A$:

$$A\cos(2\pi f t + \varphi) = \frac{A}{2}e^{i(2\pi f t+\varphi)} + \frac{A}{2}e^{-i(2\pi f t+\varphi)}$$

A real cosine is two phasors that rotate in opposite directions, at $+f$ and $-f$. Their imaginary parts cancel. This is the whole story behind **negative frequencies**: they are not physical, they are bookkeeping. Every real signal has a spectrum that is symmetric around 0 (Section 3.5). That is why we usually plot only the positive half and double it (Section 6.3).

### 1.3 Orthogonality — why the Fourier transform works

Complex exponentials at different frequencies are **orthogonal**. Over a whole number of periods they "average out" against each other. You will prove the discrete version in Section 3.2. The consequence: you can find how much of frequency $f$ is in a signal by taking the inner product with $e^{i2\pi f t}$. Everything else contributes zero.

💡 Analogy from linear algebra: the Fourier transform is a change of basis. The standard basis says "how much signal at time $n$". The Fourier basis says "how much signal at frequency $k$". Same vector, different coordinates.

**✏️ Exercise 1.1** · *Milestone 1 · quick* — Write $\sin(2\pi f t)$ as a sum of two phasors. What are their complex amplitudes?

**✏️ Exercise 1.2** · *Milestone 3 · quick* — Show that $\cos\alpha\cos\beta = \tfrac12[\cos(\alpha-\beta) + \cos(\alpha+\beta)]$ using only phasors (no trig tables). This identity is behind "multiplying two signals shifts frequencies", which you need in Section 4.

---

## 2. Sampling and aliasing

*(workbook)* · prepares **Milestone 1**

### 2.1 What sampling does

An ADC measures the continuous signal $x(t)$ every $T$ seconds:

$$x[n] = x(nT) = x(n / f_s)$$

Between the samples, the ADC knows nothing. So the question is: **which continuous signals produce exactly the same samples?** If two different signals do, you cannot tell them apart afterwards, ever. That is aliasing.

### 2.2 The key identity

Take a phasor at frequency $f$ and sample it:

$$e^{i2\pi f n / f_s}$$

**✏️ Exercise 2.1** · *Milestone 1 · core* — Show that the frequencies $f$ and $f + k f_s$ (for any integer $k$) give *identical* samples. Use A2 question 5.

So in the sampled world, frequency is only defined **modulo $f_s$**. The spectrum of a sampled signal repeats every $f_s$.

**✏️ Exercise 2.2** · *Milestone 1 · core* — Now for a real cosine: show that $\cos(2\pi f n/f_s)$ and $\cos(2\pi (f_s - f) n/f_s)$ give identical samples. (Hint: $\cos$ is even, and use Exercise 2.1.)

💡 Exercise 2.1 says the spectrum repeats every $f_s$. Exercise 2.2 says that, for real signals, it is also mirrored. Together: everything you can know about a real sampled signal lives in $[0, f_s/2]$. Any frequency outside that range is "folded" back into it, like a paper strip folded in a zig-zag at multiples of $f_s/2$.

### 2.3 Nyquist

**Sampling theorem (Shannon–Nyquist).** If $x(t)$ contains no frequencies at or above $f_s/2$, then $x(t)$ is completely determined by its samples $x[n]$. (It can be reconstructed exactly with sinc interpolation.)

$f_s / 2$ is the **Nyquist frequency**. Note the direction of the theorem: it is a condition on the **signal before sampling**, not on the samples.

**🔒 Milestone 1 — the alias formula.** Steps to derive it yourself:
1. Using Exercise 2.1, reduce any $f$ to a frequency in $[-f_s/2, f_s/2]$. Which integer $k$ do you subtract?
2. Using Exercise 2.2, make it non-negative.
3. Combine both steps into one formula $f_{\text{alias}}(f, f_s)$.
4. Check it on $f = 90$ Hz, $f_s = 100$ Hz, then on three more frequencies of your choice, including one above $2 f_s$.

**🔒 Milestone 1 — the anti-aliasing question.** Guiding question only: once 90 Hz has been sampled at 100 Hz and is now indistinguishable from 10 Hz, can *any* digital filter applied afterwards separate them? What does that tell you about *where* in the chain the low-pass filter must be?

💡 **Simulating "continuous" signals.** A computer has no continuous signals. The brief's trick: generate the signal at a very high rate (e.g. 10 kHz) as a stand-in for $x(t)$, then take every $m$-th sample to "sample" it. Plot the fine signal as a line and the samples as dots.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Do it before you read on.

---

## 3. The Discrete Fourier Transform (DFT)

*(mix: definitions are textbook, proofs are workbook)* · prepares **Milestone 2**

### 3.1 Definition

For $N$ samples $x[0], \dots, x[N-1]$:

$$X[k] = \sum_{n=0}^{N-1} x[n] e^{-i 2\pi k n / N}, \qquad k = 0, \dots, N-1$$

$$x[n] = \frac{1}{N}\sum_{k=0}^{N-1} X[k] e^{+i 2\pi k n / N} \qquad \text{(inverse DFT)}$$

Read the forward formula as: $X[k]$ is the inner product of the signal with a phasor that completes exactly **$k$ cycles in $N$ samples**. $X[k]$ is complex: $|X[k]|$ is "how much", $\arg X[k]$ is the phase.

This is the convention used by NumPy (no $1/N$ in the forward transform, $1/N$ in the inverse). Other books put $1/\sqrt N$ in both. Always check which convention a source uses before you copy a scaling factor.

### 3.2 Orthogonality

**✏️ Exercise 3.1** · *Milestone 2 · core* — Prove:

$$\sum_{n=0}^{N-1} e^{i 2\pi (k - m) n / N} = N \text{ if } k = m, \text{ and } 0 \text{ if } k \ne m$$

Here, $k$ and $m$ are whole numbers from $0$ to $N - 1$.

(Hint: geometric series, A2 question 3. What is $r$, and why is $r^N = 1$?)

**✏️ Exercise 3.2** · *Milestone 2 · core* — Use Exercise 3.1 to show that the inverse DFT really inverts the forward DFT: plug the forward formula into the inverse one and simplify.

### 3.3 The DFT as a matrix

The DFT is linear in $x$, so it is a matrix–vector product $X = F x$ with an $N \times N$ matrix $F$. Its entries follow directly from the definition: row $k$, column $n$. Writing $F$ down and building it in NumPy (without loops) is **🔒 Milestone 2**. Hint for the NumPy part: an outer product of index vectors.

💡 By Exercise 3.1, $F^{H} F = N I$ ($F^H$ is the conjugate transpose). So $F/\sqrt N$ is a **unitary** matrix: a rotation in $\mathbb{C}^N$. Rotations preserve length. Keep this in mind for Parseval (Section 6.2).

💡 **FFT.** The matrix product costs $O(N^2)$. The Fast Fourier Transform computes exactly the same $X$ in $O(N \log N)$ by splitting the sum into even and odd samples recursively. It is an algorithm, not a different transform. You don't need to implement it.

### 3.4 Which frequency is bin $k$?

Bin $k$ is a phasor with $k$ cycles per $N$ samples. $N$ samples last $N / f_s$ seconds. So:

$$f_k = k \cdot \frac{f_s}{N}$$

Because of Section 2.2 (frequency only matters modulo $f_s$), bins with $k \gt N/2$ are the same as the frequencies $f_k - f_s$, which are **negative** frequencies. `np.fft.fftfreq` returns exactly this mapping. The bin spacing $\Delta f = f_s / N$ is set by the **recording duration** $N/f_s$, not by the sampling rate alone.

### 3.5 Symmetry for real signals

**✏️ Exercise 3.3** · *Milestones 2, 4 · quick* — Show that for real $x[n]$: $X[N - k] = \overline{X[k]}$. Conclude that the magnitude spectrum is symmetric and that bins $k \gt N/2$ carry no new information. (This is why `np.fft.rfft` exists.)

### 3.6 The DTFT: what the DFT is a sample of

The **discrete-time Fourier transform** of a finite signal is defined for *every* frequency, not just at the bins:

$$X(f) = \sum_{n=0}^{N-1} x[n] e^{-i 2\pi f n / f_s}, \qquad f \in \mathbb{R}$$

It is continuous in $f$ and periodic with period $f_s$.

**✏️ Exercise 3.4** · *Milestone 2 · quick* — Show that $X[k] = X(f_k)$. In words: the DFT samples the DTFT at $N$ equally spaced frequencies.

The DTFT is the "true" spectrum of your $N$ samples. The DFT just looks at it through $N$ evenly spaced points.

**Zero-padding** means appending zeros to the signal before the DFT, so that the transform has more points. In NumPy, `np.fft.fft(x, n)` with `n` larger than `len(x)` does this.

💡 **A sinusoid is a peak, not a line.** In the DTFT of $N$ samples, a sinusoid shows up as a peak that is $2 f_s/N$ wide, measured from zero to zero. This is called the **main lobe**. Take the width as given for now: you derive it in Section 5.2, for Milestone 3.

**🔒 Milestone 2 — resolution vs. zero-padding.** Guided steps:
1. Append $M$ zeros to $x$ and write down the DFT of the longer signal (length $N + M$). Which terms in the sum are zero?
2. Compare it to the DTFT of the *original* $x$ from Section 3.6. What changed: the function being sampled, or only where it is sampled?
3. So which property is fixed by the original $N$ samples, and which one changes with padding? Write the conclusion in terms of "information" vs. "interpolation".
4. Use the width of the main lobe (💡 above) to predict when two sinusoids at $f_1$ and $f_2$ *cannot* be resolved, however much you pad. Then build the example.

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Do it before you read on.

---

## 4. Convolution and the convolution theorem

*(textbook)* · prepares **Milestones 3 and 5**

### 4.1 Convolution

$$(x * h)[n] = \sum_{m} x[m] h[n - m]$$

Read it as: flip $h$, slide it to position $n$, multiply point by point, sum. Every linear time-invariant filter computes a convolution (Section 7).

### 4.2 The convolution theorem

Convolution in one domain is multiplication in the other:

$$x * h \longleftrightarrow X \cdot H \qquad\qquad x \cdot w \longleftrightarrow \tfrac{1}{f_s} (X * W)$$

(For the DTFT the second convolution is over one period of frequency. For the DFT, both convolutions are **circular**: indices wrap around modulo $N$.)

Two consequences drive this whole module:
- **Filtering** = convolving in time = multiplying the spectrum by $H(f)$. A filter is a frequency-dependent gain and phase shift.
- **Windowing** = multiplying in time by a window $w$ = convolving (smearing) the spectrum with $W(f)$. That smearing is spectral leakage (Section 5).

💡 **Circular vs. linear.** The DFT treats your $N$ samples as one period of an infinitely repeating signal. If you multiply two DFTs and transform back, the result wraps around. To get linear convolution with FFTs you must zero-pad both signals to length $\ge N_x + N_h - 1$. `scipy.signal.fftconvolve` does this for you.

**✏️ Exercise 4.1** · *Milestones 3, 5 · quick* — Prove the first relation ($x * h \leftrightarrow XH$) for the DTFT of finite sequences. (Substitute, then change the summation variable $n \to n' = n - m$.)

---

## 5. Spectral leakage and windows

*(mix)* · prepares **Milestone 3**

### 5.1 Why leakage happens

A sine at exactly a bin frequency completes a whole number of cycles in $N$ samples. Its periodic repetition (Section 4.2 💡) is seamless, and the DFT shows one clean spike.

A sine *between* two bins does not complete a whole number of cycles. The periodic repetition has a jump at the seam, and a jump needs many frequencies to describe it. The energy "leaks" into all bins.

The cleaner way to see it: an observed signal is the infinite sine **multiplied** by a rectangular window that is 1 for $0 \le n \lt N$ and 0 elsewhere. By the convolution theorem, its spectrum is the sine's spike **convolved** with the window's spectrum $W(f)$. The DFT then samples that. If the sampling points hit the zeros of $W$, you see one spike. Otherwise you see the side lobes.

### 5.2 The spectrum of the rectangular window

**✏️ Exercise 5.1** · *Milestone 3 · core* — Compute the DTFT of the rectangle $w[n] = 1$ for $0 \le n \lt N$. Show that

$$|W(f)| = \left|\frac{\sin(\pi f N / f_s)}{\sin(\pi f / f_s)}\right|$$

(the **Dirichlet kernel**). Where are its zeros? What is $|W(0)|$?

Vocabulary, all visible in $|W(f)|$ on a dB scale:
- **Main lobe**: the central peak between the first zeros on either side. Its width sets the **resolution**: two sinusoids closer than about half a main-lobe width merge into one peak.
- **Side lobes**: the smaller peaks beyond it. Their height sets the **dynamic range**: a weak sinusoid next to a strong one is hidden under the strong one's side lobes.

### 5.3 Other windows

A window tapers the signal to zero at both ends, so the periodic seam is smooth:

$$\text{Hann: } w[n] = 0.5 - 0.5\cos \left(\frac{2\pi n}{N-1}\right) \qquad \text{Hamming: } w[n] = 0.54 - 0.46\cos \left(\frac{2\pi n}{N-1}\right)$$

Reference values (for checking your plots, not for copying into conclusions):

| Window | Main-lobe width (zero to zero) | Highest side lobe | Side-lobe decay |
|---|---|---|---|
| Rectangular | $2 f_s/N$ | ≈ −13 dB | slow (−6 dB/octave) |
| Hann | $4 f_s/N$ | ≈ −31 dB | fast (−18 dB/octave) |
| Hamming | $4 f_s/N$ | ≈ −43 dB | slow (−6 dB/octave) |

💡 **Scalloping.** A tapered window also loses amplitude: the peak of a windowed sinusoid is lower than without the window, and its height depends on where between the bins the frequency falls. This matters if you read amplitudes off a spectrum. It does not matter for PSD if you normalize correctly (Section 6.4).

**🔒 Milestone 3 — the trade-off paragraph.** Guiding questions only: what do you gain and what do you pay when you go from rectangular to Hann? Is there a window with both the narrowest main lobe *and* the lowest side lobes? Why not? (Think about what tapering does to the "effective length" of the recording.) In which EEG situation would you care more about side lobes than about resolution?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Do it before you read on.

---

## 6. Power spectra

*(mix)* · prepares **Milestones 4 and 8**

### 6.1 Energy, power, and why EEG needs power

- **Energy** of a signal: $E = \sum_n |x[n]|^2 \cdot T$ (unit µV²·s). Grows with the recording length.
- **Mean power**: $P = \frac{1}{N}\sum_n |x[n]|^2$ (unit µV²). Does not grow with length for a stationary signal. For a zero-mean signal, it equals the variance.

EEG is an ongoing, noise-like signal, not a transient. So we describe it by **power**, and by how power is distributed over frequency: the **power spectral density** $S(f)$, unit µV²/Hz, with

$$P = \int_{-f_s/2}^{f_s/2} S(f) df$$

The "/Hz" matters: $S(f)$ is a *density*. Power is the area under it, never a single value of it. That is why band power is an integral (Section 6.5).

### 6.2 Parseval's theorem

**✏️ Exercise 6.1** · *Milestone 4 · core* — Prove the DFT version of Parseval:

$$\sum_{n=0}^{N-1} |x[n]|^2 = \frac{1}{N}\sum_{k=0}^{N-1} |X[k]|^2$$

Two routes: (a) the unitary-matrix remark in Section 3.3, or (b) write $|X[k]|^2 = X[k]\overline{X[k]}$, expand, and use Exercise 3.1.

Verifying the PSD version numerically (time-domain power = integral of your PSD) is part of **🔒 Milestone 4**.

### 6.3 The periodogram

The simplest PSD estimate is the **periodogram**:

$$\hat S[k] = \frac{1}{f_s N} |X[k]|^2 \qquad \text{(two-sided, µV²/Hz)}$$

**✏️ Exercise 6.2** · *Milestone 4 · core* — Using Parseval, show that $\sum_k \hat S[k] \Delta f$ with $\Delta f = f_s/N$ equals the mean power $P$. This is what fixes the factor $\frac{1}{f_s N}$.

**One-sided spectrum.** For real signals, bins $k$ and $N-k$ have the same power (Exercise 3.3). So we fold the negative half onto the positive half: **double** every bin with $0 \lt f \lt f_s/2$, but **not** the bin at $f = 0$ (DC) and not the bin at exactly $f_s/2$ (exists only for even $N$), because they have no mirror partner. Forgetting the doubling, or doubling DC, is the most common PSD bug.

**Decibels.** For a power-like quantity: $\text{dB} = 10\log_{10}(S / S_{\text{ref}})$. A factor of 2 in power is +3 dB, a factor of 10 is +10 dB. (For amplitudes it is $20\log_{10}$, because power ∝ amplitude².) Always say what the reference is, e.g. "dB re 1 µV²/Hz".

### 6.4 Welch's method: trading resolution for variance

A surprising fact: **the periodogram does not get better with more data.** For noise, the estimate at each frequency scatters around the true $S(f)$ with a standard deviation as large as $S(f)$ itself, however long the recording. More samples only give you *more* bins (finer $\Delta f$), each just as noisy.

💡 Why: each bin is $|X[k]|^2$, the squared magnitude of one complex Gaussian number. Its distribution is $S(f)\cdot\chi^2_2/2$ (exponential), with mean $S$ and standard deviation $S$. Nothing averages.

**Welch's method** fixes this by averaging:
1. Cut the signal into $K$ segments of length $L$ (usually overlapping by 50 %).
2. Multiply each segment by a window (usually Hann).
3. Compute a periodogram for each segment, normalized for the window: replace $N$ by $\sum_n w[n]^2$ in the scaling of Section 6.3.
4. Average the $K$ periodograms.

The trade-off, which **🔒 Milestone 4** asks you to show:
- Resolution is set by the segment length: $\Delta f \approx f_s / L$ (times a window factor).
- Variance drops roughly as $1/K$ (somewhat less with overlap, because overlapping segments are correlated).
- Fixed total length $N$: longer segments ⇒ fewer segments ⇒ finer resolution but noisier estimate. You can't have both.

**✏️ Exercise 6.3** · *Milestones 4, 8 · core* — You have 60 s of EEG at 160 Hz and want to separate two peaks 0.5 Hz apart. What is the minimum segment length $L$ in samples and in seconds? About how many non-overlapping segments do you get? What does that mean for the noise of the estimate?

💡 SciPy's `welch` subtracts the mean of each segment by default (`detrend='constant'`). If you compare its integral to the time-domain power for Parseval, compare it to the **variance**, not to the mean square, unless your signal has zero mean.

### 6.5 Band power

The power in a band $[f_1, f_2]$ is the area under the (one-sided) PSD:

$$P_{[f_1, f_2]} = \int_{f_1}^{f_2} S(f) df \approx \sum_{f_1 \le f_k \le f_2} \hat S[k] \Delta f$$

(or with the trapezoidal rule, `np.trapezoid`). This is the most important classical EEG feature, and you'll use it again in B02, 07, 08 and B04.

**Why log?** Changes in EEG power are multiplicative: eyes closing *doubles* alpha, it doesn't add 3 µV². Across people, power spans orders of magnitude. Taking $\log$ turns ratios into differences and makes the values roughly symmetric:

$$\log_{10}\frac{P_{\text{closed}}}{P_{\text{open}}} = \log_{10} P_{\text{closed}} - \log_{10} P_{\text{open}}$$

A ratio of 1 means no change (log = 0), regardless of the subject's absolute power.

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Do it before you read on.

---

## 7. Linear time-invariant (LTI) systems and filters

*(textbook, with exercises)* · prepares **Milestone 5**

### 7.1 LTI and the impulse response

A system turns an input $x[n]$ into an output $y[n]$. It is
- **linear** if it respects sums and scaling,
- **time-invariant** if delaying the input just delays the output.

Every LTI system is fully described by its **impulse response** $h[n]$, the output for the input $\delta[n]$ (1 at $n=0$, else 0). For any input, the output is $y = x * h$. Reason: any $x$ is a sum of scaled, shifted impulses; by linearity and time invariance, the output is the same sum of scaled, shifted $h$'s, which is exactly the convolution sum.

### 7.2 Difference equations: FIR and IIR

Filters are implemented as a **difference equation**:

$$y[n] = \sum_{k=0}^{M} b_k x[n-k] - \sum_{k=1}^{P} a_k y[n-k]$$

- **FIR** (finite impulse response): all $a_k = 0$. The output depends only on inputs. The impulse response is just $h[n] = b_n$, length $M+1$. Always stable.
- **IIR** (infinite impulse response): some $a_k \neq 0$. The output feeds back. The impulse response goes on forever (decaying, if stable). Gets a sharp response from few coefficients.

This is the meaning of `(b, a)` in SciPy: `b` are the feed-forward coefficients, `a` the feedback coefficients, with $a_0 = 1$.

### 7.3 Frequency response

**✏️ Exercise 7.1** · *Milestone 5 · quick* — Feed the phasor $x[n] = e^{i\omega n}$ into an FIR filter. Show that the output is $y[n] = H(e^{i\omega}) e^{i\omega n}$ with

$$H(e^{i\omega}) = \sum_k h[k] e^{-i\omega k}$$

Complex exponentials are **eigenfunctions** of LTI systems: they come out with the same frequency, only multiplied by one complex number $H$. That number is the **frequency response**: $|H|$ is the gain, $\arg H$ is the phase shift. Note that $H$ is the DTFT of $h$ (Section 3.6), as the convolution theorem predicts.

**✏️ Exercise 7.2** · *Milestone 5 · quick* — The 2-point moving average $y[n] = \tfrac12(x[n] + x[n-1])$.
(a) Compute $H(e^{i\omega})$ and write it as $e^{-i\omega/2}\cdot(\text{real function})$.
(b) Where is $|H| = 0$? Which frequency in Hz is that for $f_s = 160$?
(c) What is the phase? What does it mean physically?

### 7.4 The z-transform, poles and zeros (just enough)

Replace $e^{i\omega}$ by a general complex $z$:

$$H(z) = \frac{B(z)}{A(z)} = \frac{b_0 + b_1 z^{-1} + \dots + b_M z^{-M}}{1 + a_1 z^{-1} + \dots + a_P z^{-P}}$$

The frequency response is $H(z)$ evaluated on the **unit circle** $z = e^{i\omega}$. Angle $\omega = 0$ is DC, angle $\omega = \pi$ is Nyquist.

- **Zeros** (roots of $B$): if a zero lies on the unit circle at angle $\omega_0$, frequency $\omega_0$ is blocked completely.
- **Poles** (roots of $A$): near a pole the response is large. A pole close to the unit circle makes a sharp resonance.
- **Stability**: a causal IIR filter is stable if and only if **all poles lie strictly inside the unit circle**. A pole at radius $r$ contributes a term $\sim r^n$ to the impulse response; $r \lt 1$ decays, $r \gt 1$ explodes.

💡 Geometric reading: $|H(e^{i\omega})|$ = (product of distances from the point $e^{i\omega}$ to all zeros) / (product of distances to all poles), times a constant. Walk around the circle and you can sketch any filter's magnitude response. You'll use this for the notch filter (Section 10).

---

## 8. Filter design: magnitude, phase, delay

*(mix)* · prepares **Milestones 5 and 6**

### 8.1 Specification

A band-pass filter is specified by:
- **passband** $[f_1, f_2]$ and the allowed **ripple** in it (dB),
- **transition bands**: how fast the gain drops outside the passband (Hz),
- **stopband attenuation** (dB).

Sharper transitions cost a longer filter (FIR) or a higher order (IIR). For a windowed FIR (Hamming window) a useful rule of thumb is

$$\Delta f_{\text{transition}} \approx 3.3 \frac{f_s}{M+1}$$

so halving the transition width doubles the length.

💡 Always pass `fs=` to SciPy design functions. Without it, cutoffs are read as fractions of the Nyquist frequency (between 0 and 1). Then `8` raises an error, which is the lucky case, while `0.3` is silently read as 0.3 × Nyquist = 24 Hz at $f_s = 160$.

### 8.2 Phase and group delay

The phase response $\varphi(\omega) = \arg H(e^{i\omega})$ says how much each frequency is shifted. The more useful quantity is the **group delay**:

$$\tau_g(\omega) = -\frac{d\varphi}{d\omega} \quad \text{(samples; divide by } f_s \text{ for seconds)}$$

It is the delay of the *envelope* of a narrow-band signal around $\omega$: how late a burst of 10 Hz alpha comes out of the filter.

- If $\tau_g$ is constant over the passband (**linear phase**), all frequencies are delayed equally: the waveform's shape is preserved, only shifted.
- If $\tau_g$ varies, different frequencies arrive at different times: the waveform is distorted (e.g. an ERP peak changes shape or latency).

**✏️ Exercise 8.1** · *Milestones 5, 6 · core* — Let $h[n]$ be a symmetric FIR filter of length $M+1$: $h[n] = h[M - n]$. Show that $H(e^{i\omega}) = e^{-i\omega M/2} A(\omega)$ with $A(\omega)$ real. Conclude that the group delay is $M/2$ samples at all frequencies. (Hint: pair the terms $n$ and $M-n$. Exercise 7.2 is the case $M = 1$.)

So **symmetric FIR filters have exactly linear phase**, and their delay is half their length. IIR filters can't have exactly linear phase while being causal and stable. Their group delay is largest near the band edges.

### 8.3 Butterworth filters

The Butterworth low-pass is designed to be **maximally flat** in the passband: no ripple at all. Its (analog) magnitude:

$$|H(f)|^2 = \frac{1}{1 + (f/f_c)^{2n}}$$

At $f = f_c$ the gain is $1/\sqrt2$ (−3 dB). Far above $f_c$ it falls by $20n$ dB per decade. A band-pass is built from a low-pass prototype: in SciPy, `butter(n, [f1, f2], btype='band', ...)` gives a filter of order $2n$.

### 8.4 Why second-order sections (SOS)

A high-order IIR in `(b, a)` form stores the coefficients of two long polynomials. The **roots** of a polynomial (the poles!) are extremely sensitive to tiny errors in its coefficients when there are many clustered roots, as in a narrow or low-cutoff band-pass. Rounding errors of $10^{-16}$ can move a pole outside the unit circle → unstable filter, garbage output.

**SOS form** factors $H(z)$ into a cascade of second-order filters (biquads), each with only 2 poles and 2 zeros:

$$H(z) = \prod_{j} \frac{b_{0j} + b_{1j} z^{-1} + b_{2j} z^{-2}}{1 + a_{1j} z^{-1} + a_{2j} z^{-2}}$$

Each quadratic's roots are well conditioned. Same filter mathematically, robust numerically. Rule: for IIR, always use `output='sos'` and `sosfilt` / `sosfiltfilt`. Demonstrating the failure of `(b, a)` is part of **🔒 Milestone 5**.

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Do it before you read on.

---

## 9. Causal vs. zero-phase filtering

*(workbook)* · prepares **Milestone 6**

### 9.1 Causality

A filter is **causal** if $h[n] = 0$ for $n \lt 0$: the output at time $n$ uses only present and past inputs. Every filter that runs **online** must be causal, because the future hasn't been recorded yet. Every causal filter with a non-trivial passband has a **delay** (Section 8.2).

### 9.2 Forward–backward filtering

Offline, you have the whole recording, so you can cheat: filter forward, reverse the result in time, filter again, reverse back. SciPy's `filtfilt` / `sosfiltfilt` do this.

**✏️ Exercise 9.1** · *Milestone 6 · core* — Time reversal. Let $v[n] = u[-n]$ for a real signal $u$. Show that $V(e^{i\omega}) = \overline{U(e^{i\omega})}$.

**🔒 Milestone 6 — what forward–backward does.** Guided steps:
1. Write the spectrum after step 1 (forward filter) in terms of $X$ and $H$.
2. Apply time reversal (Exercise 9.1), the second filter, and the second reversal. Write the final spectrum.
3. From your result: what is the total phase? The total magnitude? What happened to the "effective order" and to the −3 dB point of the original design?
4. What is the impulse response of the whole forward–backward system? (Hint: which time-domain operation on $h$ has the spectrum you found in step 2?) Is it zero for $n \lt 0$? What does that predict for the output *before* a sharp transient? Your figure must show it.

**🔒 Milestone 6 — the decision.** Guiding questions: for an offline ERP study, is a delay or a pre-transient artifact worse, and why? For an online BCI updating every 100 ms, which option is even possible?

💡 **Edge effects.** Every filter needs some samples to "warm up" (roughly its impulse-response length). Near the start and end of a signal, the output is distorted. `filtfilt` pads the signal at both ends to reduce this, but the rule from the brief stands: filter the **continuous** recording, then cut epochs, never the other way round.

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Do it before you read on.

---

## 10. Line noise and notch filters

*(mix)* · prepares **Milestone 7**

### 10.1 Where it comes from

Mains power (50 Hz in Europe, 60 Hz in the Americas) couples into the electrodes and cables capacitively and inductively. Because the interference is not a perfect sine, it also has **harmonics** at 100, 150, … Hz. Line noise is usually far larger than the EEG itself (tens of µV vs. a few µV), but it is extremely narrow-band.

**✏️ Exercise 10.1** · *Milestone 7 · quick* — An EEG system samples at $f_s = 160$ Hz without a good anti-aliasing filter. At which frequency does the 100 Hz harmonic appear in the recording? Is it inside a band you'd care about for BCI?

### 10.2 The notch filter

A notch removes one frequency $f_0$ and (ideally) nothing else. Pole–zero design (Section 7.4):
- Put a **pair of zeros on the unit circle** at angle $\pm\omega_0 = \pm 2\pi f_0/f_s$. This kills $f_0$ exactly.
- Put a **pair of poles just inside**, at radius $r$ slightly less than 1, at the same angles. Away from $\omega_0$, each pole is almost as far from $e^{i\omega}$ as its zero, so the gain is ≈ 1. The closer $r$ is to 1, the narrower the notch.

The width is described by the **quality factor** $Q = f_0 / \text{BW}$, where BW is the −3 dB bandwidth in Hz. For poles at radius $r$: $\text{BW} \approx (1 - r) f_s / \pi$.

### 10.3 The price: ringing

The impulse response decays like $r^n$, so the time constant is about $1/(1-r)$ samples, which works out to

$$\tau \approx \frac{1}{\pi \text{BW}} \text{ seconds}$$

**✏️ Exercise 10.2** · *Milestone 7 · quick* — A notch at 50 Hz with $Q = 30$. What is BW? About how long does it ring after a sharp transient? Would that matter for an ERP that lasts 500 ms?

The general principle (an uncertainty relation, like the window trade-off in Section 5): **narrow in frequency ⇔ long in time.** A very sharp notch removes almost nothing else from the spectrum, but smears transients over a long time.

**🔒 Milestone 7 — notch vs. low-pass.** Guiding questions: what does a 40 Hz low-pass do to line noise? To the EEG above 40 Hz? To the shape of a sharp transient? When is a notch unnecessary? (Think about your band of interest for a motor-imagery BCI, and what Milestone 5's filter already does.)

💡 Modern pipelines often avoid notch filters altogether: they use spectrum interpolation or fit and subtract sinusoids (e.g. ZapLine, or MNE's `notch_filter(method='spectrum_fit')`). Good to know the names. Not needed here.

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Do it before you read on.

---

## 11. The alpha rhythm

*(textbook — just enough neuroscience for Milestone 8; B02 goes deeper)* · prepares **Milestone 8**

### 11.1 What it is

The **alpha rhythm** (≈ 8–12 Hz) is the strongest rhythm in the healthy adult EEG. It is largest over **occipital** (visual) cortex, at electrodes O1, Oz, O2. Hans Berger described it in 1929. It is also called the posterior dominant rhythm.

The classic effect: alpha is **large with eyes closed** and drops sharply when the eyes open (alpha blocking, or the Berger effect). The standard interpretation: alpha reflects synchronized activity of large populations of neurons in a cortex that is *not* processing input. Visual input desynchronizes them, and the summed signal at the scalp shrinks. You'll see the same principle in motor cortex in B04 (the mu rhythm and event-related desynchronization), which is what motor-imagery BCIs decode.

### 11.2 What the spectrum looks like

An EEG power spectrum has two parts:
- an **aperiodic background** that falls roughly like $1/f^{\chi}$ (on a log–log plot, a straight line), and
- **peaks** on top of it, such as alpha.

So "power in the alpha band" includes background power that has nothing to do with alpha. With eyes closed vs. open, the peak changes much more than the background. That is why the ratio (Section 6.5) shows the effect clearly. 💡 Tools like FOOOF / `specparam` separate the two parts. Not needed here, but good to know.

### 11.3 Individual differences

The **individual alpha frequency** (peak position) varies between people (roughly 8–12.5 Hz in adults) and with age, alertness and task. The size of the eyes-closed increase varies too, and a few people show almost no alpha at all. This is why the brief asks for per-subject numbers, and why BCI decoders are usually trained per subject.

### 11.4 Practical notes on the data

💡 These are incidental (not learning goals), so here they are directly:
- MNE stores EEG in **volts**. Multiply by $10^6$ to get µV, so your PSD comes out in µV²/Hz.
- EEGMMIDB channel names come with trailing dots (e.g. `"O1.."`). `mne.datasets.eegbci.standardize(raw)` renames them to standard names.
- Runs 1 and 2 are about one minute each. Check what that means for your Welch segment length (Exercise 6.3).

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C.

---

# Part C — Readiness self-test

Answer these in your own words, without this document, before you ask for the evaluation. They are close to the questions the evaluation will ask. No answers are given: if you can't answer one, reread the section.

1. Why can't you remove aliasing after sampling? (§2)
2. You record 2 s at 1000 Hz. What is the frequency resolution? Does zero-padding to 10 s change it? (§3)
3. Why does a sine between two bins leak, and what does a Hann window change? (§5)
4. Why doesn't a longer recording make a periodogram less noisy, and how does Welch fix it? (§6)
5. What is the unit of a PSD, and how do you get band power from it? (§6)
6. Why is a symmetric FIR filter linear-phase, and what is its delay? (§8)
7. Why use SOS instead of `(b, a)`? (§8)
8. What does `filtfilt` do to the magnitude, the phase and the order of a filter, and why can't an online BCI use it? (§9)
9. What is the price of a very narrow notch filter? (§10)
10. Why quantify the alpha effect with a log ratio of band powers rather than by reading the peak height? (§6.5, §11)
