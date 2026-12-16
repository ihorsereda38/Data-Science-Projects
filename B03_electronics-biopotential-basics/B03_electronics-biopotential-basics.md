# B03. Electronics I — Biopotential Acquisition Basics

**Tier:** BCI Module (3/10) | **Estimated time:** 12 hours | **Prerequisites:** [B01. Signals & DSP](../B01_signals-dsp-fundamentals/B01_signals-dsp-fundamentals.md), [14. Time Series & Spectral Analysis](../14_time-series-spectral-analysis-neural-signals/14_time-series-spectral-analysis-neural-signals.md) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Understand, from circuit laws up, how a microvolt-level brain signal gets from the scalp into a computer: electrodes, the instrumentation amplifier, common-mode rejection, analog filtering, the ADC, and the noise sources at every stage. Work mainly with calculations and circuit simulation; optionally finish by recording your own ECG/EMG with a low-cost kit and processing it with your B01 tools.

## Why this matters
As a software/ML-focused BCI engineer you won't design amplifiers, but you will constantly face questions that are electronics questions. Why is there 50 Hz in this channel and not the others? Why does the signal get worse when the electrode dries? Is this "brain effect" just amplifier saturation? Is 24 bits overkill? Hardware engineers and neuroscientists will expect you to speak this language, and many BCI PhD projects involve some acquisition work. Some basic safety knowledge is also non-negotiable once anything touches a human body.

## The dataset
Mostly none: you calculate, simulate and reason. Optional hands-on part: a **low-cost biopotential kit** (e.g. an ECG/EMG front-end breakout module such as one based on the AD8232, plus a microcontroller board with an ADC), about €20–40. The roadmap budgets this purchase for this module.

## Suggested tools
A circuit simulator (the free browser-based Falstad circuit simulator, or LTspice), `numpy`/`sympy` for calculations, `scipy.signal` (from B01), and for the optional part the microcontroller's IDE plus `pyserial` to stream data to Python.

## Milestones
1. **Circuit fundamentals**: Ohm's and Kirchhoff's laws, voltage dividers, and complex impedance of R, C and L. Derive the transfer function of a passive RC low-pass and high-pass filter, draw the Bode plots, and confirm them in the simulator. Then connect it to B01: what are the cut-off frequency, order and phase response of this *analog* filter, and why does every EEG amplifier have one before the ADC (aliasing)?
2. **Op-amps**: use the ideal op-amp rules to derive the gain of the inverting, non-inverting and differential amplifier, and simulate each. List the non-idealities that matter for biopotentials: input bias current, input impedance, offset voltage, gain–bandwidth product.
3. **The instrumentation amplifier and CMRR**: derive the three-op-amp instrumentation amplifier. Simulate a 10 µV differential "EEG" signal on top of a 1 V, 50 Hz **common-mode** voltage (the body as an antenna for mains). Compute the output for CMRR = 60, 90 and 110 dB, and explain why biopotential amplifiers need very high CMRR.
4. **Electrodes and impedance mismatch**: model each electrode–skin interface as a resistor in parallel with a capacitor plus a half-cell potential (DC offset). Show in simulation that *unequal* electrode impedances convert common-mode 50 Hz into a differential signal even with a perfect amplifier. That is why impedance checks matter and why dry electrodes are hard. Also explain why the DC offset forces either AC coupling or a high-resolution ADC with low gain.
5. **Driven right leg and referencing**: explain the purpose of the right-leg drive / bias electrode (active common-mode reduction) and how it differs from the *reference* electrode you chose in B02. Simulate a simplified version if your simulator allows it.
6. **Noise budget**: compute (a) thermal (Johnson) noise of a 5 kΩ and a 50 kΩ electrode impedance over a 0.5–100 Hz bandwidth, (b) amplifier input noise from a datasheet value, and (c) quantization noise of a 24-bit ADC with a ±4.5 V reference and gain 24 (the configuration of a common EEG ADC chip). Express everything in µV RMS next to a typical 10–50 µV EEG signal. Which stage dominates?
7. **Safety**: write a one-page safety note covering why biopotential devices must be **battery-powered and isolated from mains**, what leakage current is, why you never connect electrodes to a person while the device is connected to a mains-powered computer, and what medical-device standards (e.g. IEC 60601) exist for. This note is a prerequisite for the optional hands-on part and for B09.
8. **(Optional, hands-on) Record your own ECG or EMG**: *only* with a battery-powered laptop unplugged from mains and the kit used as its documentation describes. Stream the signal into Python and apply what you know: notch/band-pass filtering (B01), a heartbeat detector with heart-rate over time, or EMG burst detection on forearm contraction. Compare the measured noise floor with your noise budget from milestone 6.

## Deliverables
- Derivations (RC filters, op-amp gains, instrumentation amplifier) in markdown/LaTeX or scanned handwritten notes.
- Simulator screenshots or exported plots for each circuit, with the measured vs. calculated values.
- The CMRR and impedance-mismatch simulations with a short explanation.
- A noise-budget table in µV RMS.
- The safety note.
- Optional: a notebook with your own ECG/EMG recording, processing and the measured vs. predicted noise floor.

## Skills & concepts covered
- Ohm/Kirchhoff, impedance, analog RC filters, Bode plots
- Ideal and non-ideal op-amps; differential and instrumentation amplifiers
- Common-mode rejection; mains interference mechanisms
- Electrode–skin interface, impedance mismatch, half-cell potentials, AC vs. DC coupling
- Right-leg drive / bias vs. reference
- Thermal, amplifier and quantization noise; noise budgets
- Electrical safety for biopotential recordings
- (Optional) Real-time acquisition with a microcontroller and serial streaming

## Time budget
- Circuit fundamentals and RC filters: 2 hr
- Op-amps and instrumentation amplifier, CMRR: 3 hr
- Electrodes, impedance mismatch, right-leg drive: 2 hr
- Noise budget: 1.5 hr
- Safety note: 1 hr
- Optional hands-on recording: 2.5 hr

## Evaluation checklist
- [ ] RC filter transfer functions are derived and match the simulation
- [ ] The instrumentation amplifier gain is derived, and the CMRR effect on 50 Hz is computed for several CMRR values
- [ ] The impedance-mismatch mechanism is shown in simulation, not just described
- [ ] Reference vs. bias/driven-right-leg is explained correctly
- [ ] The noise budget is quantitative, in µV RMS, and identifies the dominant source
- [ ] The safety note covers battery power, mains isolation and leakage current
- [ ] (If done) The hands-on recording was made following the safety note, and its noise floor is compared with the budget

## Common pitfalls
- Mixing up the *reference* electrode (defines what every channel is measured against) with the *bias/ground* electrode (keeps the body near the amplifier's common-mode range).
- Thinking more ADC bits always means a better signal. Past the electrode and amplifier noise floor, extra bits only resolve noise.
- Assuming a notch filter fixes mains interference. It hides the symptom; impedance mismatch and poor CMRR are the cause.
- Using any mains-powered setup connected to electrodes on a person. **Never.**
- Treating a hobby module as a medical device. It isn't, and it must not be used for diagnosis.

## Stretch goals
- Design a second-order active Sallen–Key low-pass anti-aliasing filter for 250 Hz sampling and simulate it.
- Convert your analog RC filter to a digital one with the bilinear transform and compare its response with the original (connects B01 and B03).
- Read the datasheet of a commercial EEG front-end chip and summarize its input noise, CMRR, input impedance and bias drive features in a table.

## Further reading / concepts to research
- Horowitz & Hill, *The Art of Electronics* (3rd ed.): op-amp and instrumentation-amplifier chapters
- Webster (ed.), *Medical Instrumentation: Application and Design*: biopotential amplifiers and electrical safety chapters
- Winter & Webster (1983), "Driven-right-leg circuit design", *IEEE Transactions on Biomedical Engineering*
- Usakli (2010), "Improvement of EEG signal acquisition: an electrical aspect for state of the art of front end", *Computational Intelligence and Neuroscience*
- The free "All About Circuits" online textbook for the basics
