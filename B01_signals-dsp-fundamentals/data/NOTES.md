# Dataset — B01_signals-dsp-fundamentals

1. Synthetic signals: generated in the notebook, nothing to download.
2. PhysioNet EEG Motor Movement/Imagery Dataset (EEGMMIDB), runs 1 (eyes open) and 2 (eyes closed). Download with `mne.datasets.eegbci.load_data(subject, runs=[1, 2], path=...)`. Point `path` at this folder or MNE's default data directory. Each run is an EDF file (64 channels, 160 Hz).

Full project brief: [B01_signals-dsp-fundamentals.md](../B01_signals-dsp-fundamentals.md)
