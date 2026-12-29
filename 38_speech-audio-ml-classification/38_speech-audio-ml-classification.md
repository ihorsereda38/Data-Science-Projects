# 38. Speech & Audio ML — Audio Classification & Speech Recognition

**Tier:** Advanced (38/50) | **Estimated time:** 9 hours | **Prerequisites:** [21. Convolutional Neural Networks](../21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md), [28. Deep Learning for NLP](../28_deep-learning-nlp-rnn-lstm-text-classification/28_deep-learning-nlp-rnn-lstm-text-classification.md)

## Objective
Work with audio as a data modality for the first time: convert raw waveforms into spectrograms, build a CNN-based audio classifier (e.g., environmental sound or spoken keyword classification), and fine-tune a pretrained speech recognition model — learning the signal processing fundamentals that make audio different from images or text.

## Why this matters
Audio combines the sequential nature of time series with the pattern-recognition demands of images, once converted into a spectrogram representation, and voice interfaces, audio monitoring, and podcast/call transcription are all growing application areas. This project covers the signal processing groundwork (sampling rate, Fourier transforms, spectrograms) that most data scientists have never touched but that is essential for working with audio credibly.

## The dataset
The "Speech Commands" dataset (Google, version 2: ~106,000 one-second spoken keyword clips across 35 words; the older version 1 has ~65,000 clips and 30 words) for the classification portion, and a small subset of `LibriSpeech` or `Common Voice` for the speech recognition fine-tuning portion.

## Suggested tools
`librosa` (audio loading and feature extraction), `torchaudio` or `tensorflow_io`, `Hugging Face transformers` (for a pretrained Wav2Vec2/Whisper model), `matplotlib`.

**Graphics card (GPU):** you practically need one here. On a normal processor, training can take many hours or even days. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Understand the raw waveform**: load a few audio clips, plot their raw waveforms, and inspect basic properties (sampling rate, duration, amplitude range) — listen to a few clips if possible to connect the numbers to what you're hearing.
2. **Fourier transform intuition**: apply a Fast Fourier Transform (FFT) to a short audio segment and plot the resulting frequency spectrum, explaining in your own words what it reveals that the raw waveform plot doesn't.
3. **Spectrograms and Mel-spectrograms**: compute and visualize a spectrogram and then a Mel-spectrogram for several clips from different classes, and discuss why the Mel scale (perceptually motivated) is standard for speech/audio ML over a linear frequency scale.
4. **CNN on spectrograms**: treat Mel-spectrograms as images and train a CNN (reusing architecture patterns from [Project 21](../21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md)) to classify spoken keywords, with proper train/validation/test splits.
5. **Data augmentation for audio**: apply audio-specific augmentations (time shifting, pitch shifting, adding background noise, SpecAugment-style frequency/time masking directly on the spectrogram) and measure the effect on validation accuracy and robustness.
6. **Confusion analysis**: examine the confusion matrix for your keyword classifier, and identify which word pairs are most commonly confused — connect this to acoustic similarity (e.g., words with similar phonemes).
7. **Fine-tune a pretrained speech model**: load a pretrained model (Wav2Vec2 or Whisper) and fine-tune (or evaluate zero-shot) it on a small speech recognition task, computing Word Error Rate (WER) as the standard ASR evaluation metric.
8. **Compare from-scratch vs. pretrained**: compare your from-scratch CNN classifier's data efficiency against the pretrained model's, by training both on progressively smaller data fractions (similar to Project 29's data efficiency curve).

## Deliverables
- Waveform, FFT spectrum, and Mel-spectrogram visualizations for representative audio clips from different classes.
- A trained CNN keyword classifier with train/validation/test accuracy and a confusion matrix.
- An audio augmentation before/after comparison (accuracy and/or robustness to noisy test clips).
- A fine-tuned/evaluated speech recognition model with reported Word Error Rate (WER).
- A data efficiency comparison between the from-scratch classifier and the pretrained model.

## Skills & concepts covered
- Digital audio fundamentals (sampling rate, waveform representation)
- Fourier transforms and frequency-domain analysis
- Spectrograms and Mel-spectrograms as the standard audio-to-image bridge representation
- CNNs applied to spectrogram "images"
- Audio-specific data augmentation (time/pitch shift, noise injection, SpecAugment)
- Pretrained speech models (Wav2Vec2/Whisper) and transfer learning for ASR
- Word Error Rate (WER) as the standard speech recognition metric

## Time budget
- Waveform and FFT exploration: 1.5 hr
- Spectrogram/Mel-spectrogram computation: 1.5 hr
- CNN classifier training: 2 hr
- Audio augmentation: 1.5 hr
- Confusion analysis: 1 hr
- Pretrained model fine-tuning/evaluation and comparison: 1.5 hr

## Evaluation checklist
- [ ] Raw waveform, FFT spectrum, and Mel-spectrogram are all visualized and their differences explained
- [ ] The CNN classifier is trained on spectrograms with a proper data split and reports a confusion matrix, not just overall accuracy
- [ ] At least one audio-specific augmentation's effect on accuracy/robustness is quantitatively measured
- [ ] Confused word pairs are connected to a plausible acoustic explanation, not just listed
- [ ] Word Error Rate is correctly computed for the speech recognition portion
- [ ] A data efficiency comparison between from-scratch and pretrained models is included

## Common pitfalls
- Using inconsistent sampling rates across clips without resampling to a common rate first, silently corrupting spectrogram computations.
- Choosing spectrogram parameters (window size, hop length, number of Mel bins) without understanding their time-frequency resolution trade-off, and being confused when results look wrong.
- Applying augmentations that don't reflect realistic deployment conditions (e.g., extreme pitch shifts for a keyword-spotting task where pitch shifts of that magnitude would never occur).
- Computing Word Error Rate incorrectly (e.g., using plain string equality instead of the proper edit-distance-based WER calculation).

## Stretch goals
- Build a simple voice activity detection (VAD) preprocessing step that trims silence from clips before classification, and measure its effect on both accuracy and inference speed.
- Extend the keyword classifier to a streaming/online setting conceptually — discuss what would change if you needed to classify a continuous audio stream in near real-time rather than pre-segmented one-second clips.
- Compare Whisper's zero-shot transcription quality against your fine-tuned Wav2Vec2 model on the same held-out audio.

## Further reading / concepts to research
- The Nyquist-Shannon sampling theorem and its implications for audio digitization
- The Mel scale and why it better matches human auditory perception than a linear frequency scale
- Connectionist Temporal Classification (CTC) loss, commonly used to train sequence models for speech recognition without requiring frame-level alignment labels
