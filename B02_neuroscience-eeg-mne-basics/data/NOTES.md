# Dataset — B02_neuroscience-eeg-mne-basics

1. PhysioNet EEG Motor Movement/Imagery Dataset (EEGMMIDB): `mne.datasets.eegbci.load_data(subject, runs=[4, 8, 12])` for imagery and `[3, 7, 11]` for real movement (stretch). 10 subjects are needed for the feature table.
2. MNE sample dataset: `mne.datasets.sample.data_path()` (about 1.5 GB, downloaded once).

The output `features_mi.csv` is saved here; projects 07, 08 and 09 reuse it.

Full project brief: [B02_neuroscience-eeg-mne-basics.md](../B02_neuroscience-eeg-mne-basics.md)
