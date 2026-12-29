# B01. Signals & DSP Fundamentals — From Sine Waves to Your First EEG Spectrum

**Tier:** BCI Module (1/10) | **Estimated time:** 12 hours | **Prerequisites:** [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md) (only for general Python/NumPy fluency) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Build the signal-processing toolkit every BCI pipeline is made of: sampling, the Fourier transform, power spectra, and digital filters. Implement the core pieces yourself in NumPy first, then check them against SciPy, and finish by measuring a real brain rhythm (the alpha rhythm) in public EEG data.

## Why this matters
Every BCI decoder sits on top of a preprocessing chain: band-pass filter, notch filter, spectral estimate, band power. If you don't understand what those steps do, you can't tell a brain effect from a filter artifact. Two examples: a zero-phase filter can make a response appear *before* the stimulus, and an aliased 50 Hz line noise can show up as a fake 10 Hz "alpha" peak. Online BCIs add a hard constraint offline analysis doesn't have: filters must be **causal** (they cannot look into the future), and every filter adds delay. This module gives you the math and the intuition to make those choices deliberately. Your math background is an advantage here: derive things, don't just call functions.

## The dataset
1. **Synthetic signals you generate yourself** (sinusoids, chirps, noise, steps, impulses). You know the ground truth, so you can check every method.
2. **PhysioNet EEG Motor Movement/Imagery Dataset (EEGMMIDB)**: 109 subjects, 64 channels, 160 Hz. Loaded with `mne.datasets.eegbci.load_data(subject, runs)`. For this module you only need **run 1 (resting, eyes open)** and **run 2 (resting, eyes closed)** of a few subjects. The data was recorded in the USA: look up the mains frequency there before you interpret or filter its spectrum.

## Suggested tools
`numpy`, `scipy.signal` (`welch`, `periodogram`, `butter`, `firwin`, `sosfilt`, `sosfiltfilt`, `lfilter`, `filtfilt`, `freqz`, `sosfreqz`, `iirnotch`, `group_delay`), `matplotlib`, and `mne` (only for loading the EEG files in milestone 8).

## Milestones
1. **Sampling and aliasing**: generate a continuous-looking 10 Hz and a 90 Hz sine wave (sampled very finely) and resample them at 100 Hz. Show that the 90 Hz wave becomes indistinguishable from a 10 Hz wave. Derive the alias frequency formula and verify it for three other frequencies. State the Nyquist criterion in your own words and explain why EEG amplifiers apply an analog low-pass filter *before* digitizing.
2. **The DFT by hand**: implement the discrete Fourier transform as a matrix–vector product in NumPy (build the DFT matrix yourself), check it against `np.fft.fft` to machine precision, and build the correct frequency axis. Show empirically and explain mathematically: frequency resolution is `fs / N`, and zero-padding makes the plot smoother but does **not** improve resolution (two close sinusoids stay unresolved).
3. **Spectral leakage and windows**: take a sine whose frequency falls between two FFT bins and show the leakage. Compare rectangular, Hann and Hamming windows: main-lobe width vs. side-lobe level. Explain the trade-off in one paragraph.
4. **Power spectral density**: compute the PSD of white noise + two sinusoids with (a) a single periodogram and (b) Welch's method with several segment lengths. Plot the variance–resolution trade-off. Get the units right (signal in µV → PSD in µV²/Hz), convert to dB, and verify Parseval's theorem numerically (total power in time domain = integral of PSD).
5. **FIR vs. IIR filters**: design an 8–30 Hz band-pass (the sensorimotor band used in motor-imagery BCIs) at fs = 160 Hz as (a) an FIR filter (`firwin`) and (b) a Butterworth IIR filter in second-order sections. For both, plot magnitude response, phase response, impulse response and group delay. Show what happens to an IIR filter designed in `(b, a)` form at high order (numerical instability) vs. SOS form.
6. **Causal vs. zero-phase filtering**: filter a signal containing a sharp transient (e.g. a step or a short burst) with a causal filter (`sosfilt`) and a zero-phase filter (`sosfiltfilt`). Show (a) the delay introduced by the causal filter, (b) that the zero-phase output starts **before** the transient: it "sees the future", and (c) the effective order doubling of forward–backward filtering. Write down which one you would use for offline ERP analysis and which for an online BCI, and why.
7. **Line noise**: add 50 Hz (European mains; other countries differ) plus its 100 Hz harmonic to a synthetic EEG-like signal (pink-ish noise + 10 Hz rhythm). Remove it with a notch filter (`iirnotch`) and with a low-pass, then compare: what does each do to the rest of the spectrum and to transients? Note when a notch is unnecessary.
8. **Your first EEG spectrum**: load runs 1 and 2 (eyes open vs. eyes closed) for 3 subjects. Compute Welch PSDs at occipital channels (O1, Oz, O2). Find the alpha peak (≈ 8–12 Hz) and quantify the eyes-closed increase as a ratio of band powers (integrate the PSD over the band; use log power). Show it for all 3 subjects and comment on the individual differences in peak frequency and size.

## Deliverables
- A notebook with one section per milestone, each ending with a 2–4 sentence interpretation in a **markdown** cell.
- Your own `dft()` implementation with a test showing it matches `np.fft.fft`.
- A filter comparison figure: magnitude, phase, impulse response and group delay for FIR vs. IIR.
- A causal vs. zero-phase figure that clearly shows the pre-transient output of zero-phase filtering.
- An eyes-open vs. eyes-closed PSD figure for 3 subjects, plus a small table of alpha band power and peak frequency.
- A one-page "filter cheat sheet" in your own words: which filter for which purpose (offline ERP, offline decoding, online BCI), with reasons.

## Skills & concepts covered
- Sampling theorem, Nyquist frequency, aliasing, anti-aliasing filters
- Discrete Fourier transform, frequency resolution, zero-padding
- Spectral leakage and window functions
- Periodogram vs. Welch PSD, units, dB, Parseval's theorem
- FIR vs. IIR filters, magnitude/phase response, group delay, filter order and transition width
- Causal vs. zero-phase (forward–backward) filtering and why it matters for real-time systems
- Line-noise removal
- Band power as a feature; the alpha rhythm and its eyes-closed increase

## Time budget
- Sampling, aliasing, DFT by hand: 2.5 hr
- Leakage, windows, PSD, Parseval: 2.5 hr
- Filter design and comparison: 2.5 hr
- Causal vs. zero-phase, line noise: 2 hr
- First EEG spectrum and write-up: 2.5 hr

## Evaluation checklist
- [ ] Aliasing is demonstrated *and* the alias frequency is derived, not just shown
- [ ] The hand-written DFT matches `np.fft.fft` within numerical precision, with a correct frequency axis
- [ ] The zero-padding vs. resolution distinction is shown with an example where two close peaks stay unresolved
- [ ] PSD units are correct and Parseval's theorem is verified numerically
- [ ] Filters are compared with magnitude *and* phase/group-delay plots, not magnitude only
- [ ] The causal vs. zero-phase figure shows the pre-transient artifact, and the online-BCI implication is stated
- [ ] The eyes-closed alpha increase is quantified per subject with band power, not eyeballed from a plot

## Common pitfalls
- Plotting `np.abs(np.fft.fft(x))` against sample index instead of a proper frequency axis, or forgetting the one-sided spectrum scaling.
- Designing a filter without passing `fs` to SciPy, so the cutoff is interpreted as a fraction of Nyquist and silently wrong.
- Using high-order IIR filters in `(b, a)` form, which become numerically unstable. Use second-order sections.
- Using `filtfilt` in anything meant to run online. It needs future samples.
- Filtering short epochs instead of the continuous recording, so edge effects (ringing) contaminate the data you analyze.
- Reading a peak in the PSD as a brain rhythm without ruling out line noise, its harmonics, or aliasing.

## Stretch goals
- Implement a simple short-time Fourier transform (STFT) yourself and make a spectrogram of the eyes-closed recording. Compare with `scipy.signal.spectrogram`. This previews project 14.
- Implement a Morlet wavelet by hand, convolve it with the signal, and compare its time–frequency trade-off with the STFT.
- Measure the actual latency budget of a causal 8–30 Hz filter at 250 Hz sampling (group delay in ms). Would it be acceptable for a cursor-control BCI updating every 100 ms?

## Further reading / concepts to research
- Steven W. Smith, *The Scientist and Engineer's Guide to Digital Signal Processing* (free online at dspguide.com): chapters on the DFT, windows and filters
- Widmann, Schröger & Maess (2015), "Digital filter design for electrophysiological data – a practical approach", *Journal of Neuroscience Methods*
- de Cheveigné & Nelken (2019), "Filters: when, why, and how (not) to use them", *Neuron*
- Mike X Cohen, *Analyzing Neural Time Series Data* (2014): the Fourier and filtering chapters
