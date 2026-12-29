# B02. Neuroscience for BCI + MNE-Python — From Neurons to Event-Related Desynchronization

**Tier:** BCI Module (2/10) | **Estimated time:** 14 hours | **Prerequisites:** [B01. Signals & DSP Fundamentals](../B01_signals-dsp-fundamentals/B01_signals-dsp-fundamentals.md) | **Roadmap:** [BCI_ROADMAP.md](../BCI_ROADMAP.md)

## Objective
Learn the neuroscience a BCI engineer needs, starting from zero: where brain signals come from, what EEG can and cannot see, and which signal features BCIs use. Then build your first complete MNE-Python pipeline (raw → filter → epochs → evoked / time–frequency) and see two real BCI signals with your own eyes: the **sensorimotor ERD** during imagined movement and the **event-related potential**. You finish with a clean per-trial feature table that projects 07, 08 and 09 reuse.

## Why this matters
Without neuroscience you can build a decoder that scores well and is completely wrong: one that decodes eye movements, muscle tension or the rhythm of the experiment instead of brain activity. A PhD interviewer will also ask *why* a feature should work, not only *that* it works. The goal here is not to become a neuroscientist. It is to know enough to (a) choose features that are physiologically plausible, (b) recognize artifacts, and (c) read BCI papers without getting lost. MNE-Python is the standard open-source tool for EEG/MEG in research, so fluency in it pays off in every later BCI project.

## The dataset
1. **PhysioNet EEG Motor Movement/Imagery Dataset (EEGMMIDB)**: 109 subjects, 64 channels, 160 Hz, via `mne.datasets.eegbci`. Run types: 1 = rest eyes open, 2 = rest eyes closed, **4, 8, 12 = motor imagery left vs. right fist**, 3, 7, 11 = actual movement left vs. right fist (other runs: both fists vs. feet). Annotations `T0` = rest, `T1`/`T2` = the two task classes (their meaning depends on the run). Read the dataset description on PhysioNet before starting. The data was recorded in the USA: look up the mains frequency there before you choose filters. And check the sampling rate of every subject you use, because not all files are the same.
2. **MNE "sample" dataset** (`mne.datasets.sample`): one subject, simultaneous MEG + 60-channel EEG, auditory and visual stimuli. Used here for event-related potentials.

## Suggested tools
`mne` (`io.read_raw_edf`, `datasets.eegbci`, `channels.make_standard_montage`, `events_from_annotations`, `Epochs`, `Evoked`, `Epochs.compute_psd`, `Epochs.compute_tfr` / `time_frequency.tfr_morlet`, `viz`), `numpy`, `pandas`, `matplotlib`.

## Milestones

### Part A — Neuroscience primer (≈ 5 h)
1. **From neuron to electrode**: study and then write up, in your own words: action potentials vs. postsynaptic potentials; why EEG mostly reflects *synchronized postsynaptic currents of pyramidal neurons*; the current-dipole model; volume conduction and skull smearing; why EEG has good temporal but poor spatial resolution; typical amplitudes (µV) vs. artifacts (eye blinks, muscle, line noise).
2. **The recording landscape**: build a comparison table of EEG, MEG, fNIRS, ECoG and intracortical microelectrode arrays: what each measures, spatial and temporal resolution, invasiveness, typical BCI use, and one company or lab using it. This table is the basis for choosing your specialization later.
3. **The signals BCIs use**: describe the brain rhythms (delta to gamma) and four BCI paradigms with the physiology behind each: **motor imagery** (mu/beta event-related desynchronization ERD and resynchronization ERS over the contralateral sensorimotor cortex), **P300** (oddball ERP), **SSVEP** (frequency-tagged visual responses) and **intracortical motor decoding** (firing rates). Include the 10–20 electrode system and the role of the reference.
4. **Self-test**: write 15 questions with answers on Part A, then answer them a week later without notes. Record your score in `process.md`.

### Part B — MNE pipeline (≈ 9 h)
5. **Raw data and metadata**: load the motor-imagery runs (4, 8, 12) of subject 1, concatenate them, standardize channel names, set the `standard_1005` montage, and inspect `raw.info` (sampling rate, channel types, highpass/lowpass the amplifier applied). Plot the sensor layout and a few seconds of raw data. Write down what you see (noisy channels? drifts? blinks in frontal channels?).
6. **Events and preprocessing**: extract events from annotations and map `T1`/`T2` to `left`/`right` for these runs. Apply a band-pass filter chosen with your B01 cheat sheet (justify the cut-offs and the filter type) and re-reference to the average reference. Explain what re-referencing does physically.
7. **Epochs with a rejection log**: epoch around each cue (e.g. −1 s to 4 s), apply a baseline only where it makes sense, and reject bad epochs with a peak-to-peak threshold. Report a table: epochs per class before and after rejection, and which channels caused rejections. This is the project 03 lesson applied to EEG.
8. **ERD/ERS in time–frequency**: compute time–frequency representations (Morlet wavelets) at C3, Cz and C4, expressed as percent change from a pre-cue baseline. For left- vs. right-hand imagery, show the mu (8–12 Hz) and beta (13–30 Hz) desynchronization and whether it is stronger over the **contralateral** hemisphere. Add topographic maps of mu-band power change. Then repeat for 5 subjects. How many show the textbook pattern? Read about "BCI inefficiency" and relate it to what you see.
9. **Event-related potentials**: with the MNE sample dataset, compute auditory and visual evoked responses from the EEG channels, plot them with `plot_joint`, identify the N1/P2 (auditory) and P1/N1 (visual) peaks with latencies, and compare them with the literature. Show how averaging over more trials improves the signal-to-noise ratio (plot SNR vs. number of trials and relate it to the √N law).
10. **Feature table for later projects**: for every clean motor-imagery epoch of **10 subjects**, compute log band power (mu and beta) in a task window (e.g. 0.5–2.5 s after the cue) at C3, Cz, C4 and at least 6 more sensorimotor channels. Save a tidy table: `subject, run, epoch_id, label, <features...>`. Keep the `run` column: project 09 needs it. Also save the clean epochs of each subject with all channels (`Epochs.save`, one `-epo.fif` file per subject), filtered no narrower than 4–40 Hz. The bridges in projects 07, 08 and 12 need the signals. These files are large, so keep them out of git.

## Deliverables
- **Neuro primer** (markdown or PDF, 3–5 pages, your own words and diagrams): milestones 1–3, including the recording-landscape table.
- The self-test (15 Q&A) and your score after one week.
- A notebook with the full MNE pipeline (milestones 5–10), runnable top to bottom.
- An epoch rejection table per subject and class.
- ERD/ERS time–frequency figures and topomaps for subject 1, plus a 5-subject summary figure.
- ERP figures with labeled peaks and an SNR-vs.-trials plot.
- `features_mi.csv`: the tidy feature table for 10 subjects, plus their saved clean epochs (on your computer, not in git).

## Skills & concepts covered
- Physiological origin of EEG; volume conduction; artifacts
- Recording modalities from EEG to intracortical arrays and their trade-offs
- Brain rhythms; ERD/ERS; ERPs; SSVEP; BCI paradigms
- 10–20 system, montages and referencing
- MNE-Python: Raw, annotations/events, filtering, re-referencing, Epochs, rejection, Evoked, time–frequency, topomaps
- Signal averaging and SNR
- Building a leakage-safe, per-epoch feature table

## Time budget
- Neuro primer reading and writing (milestones 1–3): 4 hr
- Self-test: 1 hr
- Raw, events, preprocessing, epochs: 3 hr
- ERD/ERS analysis incl. 5 subjects: 3 hr
- ERPs and SNR: 1.5 hr
- Feature table: 1.5 hr

## Evaluation checklist
- [ ] The primer explains *why* EEG sees pyramidal-cell postsynaptic currents and why its spatial resolution is poor, in your own words
- [ ] The recording-landscape table compares at least 5 modalities on resolution, invasiveness and BCI use
- [ ] Filter and reference choices are justified, not defaults
- [ ] An epoch rejection table exists per subject and class
- [ ] ERD is shown as percent change from baseline, and the contralateral pattern is checked, not assumed, across 5 subjects
- [ ] ERP peaks are labeled with latencies and compared to literature values
- [ ] The feature table is computed per epoch with no statistics across epochs (no leakage), and includes `subject` and `run`

## Common pitfalls
- Mixing up imagery runs (4, 8, 12) and movement runs (3, 7, 11), or assuming `T1`/`T2` mean the same thing in every run.
- Forgetting to standardize channel names before setting the montage, so channels silently get no positions.
- Baseline-correcting band power in the wrong way (subtracting raw power instead of computing percent or dB change).
- Re-referencing to the average while bad channels are still included, which spreads their noise to all channels.
- Concluding "the subject has no ERD" from one channel and one frequency band. Check neighbouring channels and individual frequency bands first.
- Copying neuroscience explanations without understanding them. The primer must be in your own words; that is the learning goal.

## Stretch goals
- Compare imagined movement (runs 4, 8, 12) with real movement (runs 3, 7, 11) for the same subjects: is the ERD stronger, and where?
- Compute each subject's individual alpha/mu peak frequency from the resting runs and use individual bands for the feature table. Does it reduce between-subject variability?
- Look at the raw data for eye blinks and muscle artifacts and write down how you would detect them automatically (preview of projects 11 and 23).

## Further reading / concepts to research
- Wolpaw & Wolpaw (eds.), *Brain–Computer Interfaces: Principles and Practice* (2012): chapters on signal origins and BCI paradigms
- Wolpaw et al. (2002), "Brain–computer interfaces for communication and control", *Clinical Neurophysiology*
- Pfurtscheller & Lopes da Silva (1999), "Event-related EEG/MEG synchronization and desynchronization: basic principles", *Clinical Neurophysiology*
- Nunez & Srinivasan, *Electric Fields of the Brain* (2006): the physics of EEG, if you want the math
- Neuromatch Academy, Computational Neuroscience course materials (free online)
- The MNE-Python tutorials: "Overview of MEG/EEG analysis with MNE-Python" and the time–frequency tutorials
