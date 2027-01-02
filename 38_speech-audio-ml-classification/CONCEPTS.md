# 38 — Concepts: What did Moira whistle? (sound and speech)

Companion to [the brief](38_speech-audio-ml-classification.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In [project 21](../21_cnn-image-classification-cifar10/CONCEPTS.md), the computer learned to see, and here it learns to listen. The trick is to turn the sound into a picture. Then you can use almost everything you already know about pictures, but not *quite* everything, and it's exactly these exceptions that matter. You know the basics from [B01](../B01_signals-dsp-fundamentals/CONCEPTS.md): sampling, the Fourier transform and windows. For the second half, you need attention and pre-training from [project 32](../32_transformer-nlp-bert-fine-tuning/CONCEPTS.md).

Part D has more exercises, some of them extra hard. All of them are optional: no milestone needs them.

| Marker | Meaning |
|---|---|
| ✏️ | Exercise on paper. *core* = the milestone builds on it (stop after 20 minutes and check the answer), *quick* = 5 minutes, *optional* = only in Part D |
| 💻 | Small simulation with invented data. Always optional (Part D) |
| 🔥 | Extra hard. Always optional (Part D), with one hidden hint |
| 🔒 | Part of a milestone. Only guiding steps, no answer anywhere: your notebook is the answer |
| 🔁 | A review question asks about this. Answer it first |
| 💡 | Side note |
| ➡️ | You have everything for this milestone. Go to your notebook |

---

# Part A — Map

## A1. What you need, per milestone

| Milestone | The question behind it | Concepts | Section |
|---|---|---|---|
| 1 Waveform | What's in a sound file? | samples, sampling rate, decibels | 1 |
| 2 FFT | Which tones are in it? | spectrum, and what it can't see | 2 |
| 3 Spectrogram | When does which tone sound? | window length, mel scale | 3 |
| 4 CNN | Why isn't this a photo? | axes, volume, speakers in the exam | 4 |
| 5 Augmentation | How do you practice for wind? | noise, shifting, masks | 5 |
| 6 Confusions | Who sounds like whom? | matrix, sounds of a word | 6 |
| 7 Speech recognition | How does a sound become a sentence? | CTC, word error rate | 7 |
| 8 Data efficiency | How much practice does a beginner need? | learning curves, previous knowledge | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | – | 8.1 | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ What does a window function do to the edges of a piece of signal, and what do you gain from it? (B01, Section 5)
2. ✏️ In a photo network, you mirror the training pictures at random. Why is this allowed for cats?
3. ✏️ What does BERT practice during its pre-training, before it sees a single label? (Project 32, Section 3)

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Step by step, with code | Hugging Face, *Audio Course* (free online) | units 1, 4 and 5 |
| Sound as numbers | Müller (2021), *Fundamentals of Music Processing* (notebooks free online) | chapters 1 and 2 |
| CTC with pictures | Hannun (2017), *Sequence Modeling with CTC* (Distill, free online) | all |
| Hiding parts of the picture | Park et al. (2019), *SpecAugment* | sections 2 and 3 |
| Speech out of brain signals | Willett et al. (2023), [*A high-performance speech neuroprosthesis*](https://www.nature.com/articles/s41586-023-06377-x) | first two pages |

---

# Part B — Concepts

**The example.** Moira is a shepherd. She steers her dog with whistles:

- **left:** a tone that rises
- **right:** a tone that falls
- **stay:** one long tone
- **slow:** one long tone, a little higher than "stay"
- **come:** two short tones

Every summer, young shepherds come to her farm to learn it. They'd like an app that tells them what the dog would have understood. (All the whistles in this document were made by a simulation: twelve invented shepherds, each with their own pitch.)

---

## 1. What's in a sound file?

*prepares **Milestone 1*** · 🔁 *Answer review questions Q08 and Q09 first, if they're still open.*

### 1.1 Trembling air

**The question.** You hear a whistle. What does the computer get?

When Moira whistles, the air pressure goes up and down about 1,500 times per second. The membrane of the microphone moves with it, and a small chip writes down its position at fixed intervals, for example 16,000 times per second. That's all. A sound file is a long list of numbers, and the **sampling rate** tells you how many of them belong to one second:

$$\text{duration} = \frac{\text{number of values}}{\text{sampling rate}}$$

So one second consists of 16,000 numbers. Compared with that, an EEG with 250 numbers per second is peaceful. A single one of these numbers says nothing at all. Only the *pattern* of thousands of them is a whistle.

### 1.2 How loud is it?

The values have no unit. In a file with 16 bits, they're whole numbers from −32,768 to 32,767, and many programs divide them so that they lie between −1 and 1. Whether a value of 0.5 was loud or quiet in reality depends on the microphone and on how far away it was. So you can only compare volumes *within* one recording.

The ear doesn't hear differences, it hears *ratios*. That's why volume is measured in **decibels** (dB):

$$L = 20 \cdot \log_{10} \frac{A}{A_0}$$

Here, A is the amplitude, and A₀ is the one you compare it with. Half the amplitude is −6 dB, and a tenth is −20 dB. So in dB, "ten times as large" is always the same step, no matter where you start.

And look at the largest values! If Moira whistles too close to the microphone, everything above 1 is cut off (*clipping*). The round tops of the wave become flat, and additional tones appear that she never whistled.

### 1.3 The number that isn't in the file's numbers

Here's the most common silent mistake. If all you have is the list of numbers, you can't see the sampling rate. Let's say a whistle of 1,500 Hz was recorded with 16,000 values per second, and your program believes it was 8,000. Then it plays everything at half the speed: the whistle lasts twice as long and becomes a hum of 750 Hz. There's no error message. Your network simply learns from wrong sounds.

So bring all the files to the *same* rate at the very beginning (*resampling*). If you go down, everything above half of the new rate has to be filtered out *first*. The reason is in B01, Section 2.

And something gets lost: with 8,000 values per second, there's nothing above 4,000 Hz any more. That doesn't matter for Moira's whistles. But the sounds "s" and "f" differ mainly up there. That's why you have to spell names on the phone.

**In BCI:** EEG datasets come with 160, 250, 256, 512 or 1,000 values per second. If you throw them together without resampling, a 10 Hz rhythm in one dataset becomes 20 Hz in the other. Nobody gets an error message there either.

**🔒 Milestone 1 — numbers and ears.** Which sampling rate do your files have, and do they all have the same one? How long are they, and are some shorter than the others? How large are the largest values, and is anything cut off? Listen to five of them: what do you hear that you can also see in the curve, and what do you hear that you *can't* see there?

**A reviewer would ask:** "How do you know that all the files have the same sampling rate?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) A file contains 24,000 values, recorded at 16,000 per second. How long is it? (b) The amplitude falls from 0.8 to 0.2. How many dB is that? (c) A whistle of 1,200 Hz was recorded with 48,000 values per second. Your program thinks it's 16,000. What do you hear? (d) Somebody cuts every file to 16,000 values, "so one second". Some of the files were recorded with 48,000. What's in those pieces, and what will the network learn from them? (e) In file A, the largest value is 0.9, and in file B, it's 0.1. Can you say who whistled louder?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Which tones are in it?

*prepares **Milestone 2*** · 🔁 *Answer review questions Q10 and Q11 first, if they're still open.*

### 2.1 A drawer full of tuning forks

**The question.** The curve of a whistle is a thick blue bar: thousands of ups and downs. How do you find out which tones are in it?

Imagine a drawer with thousands of tuning forks, each a little higher than the one before. You play the sound into the drawer. Every fork whose tone occurs in the sound begins to hum, and the others stay silent. Then you write down how strongly each one hums. This list is the **spectrum**, and the fast Fourier transform (FFT) calculates it. In B01, you derived it yourself as a comparison with sine waves.

To read it, you need two things:

- **The highest fork** is at half the sampling rate.
- **The distance between two forks** depends on how long you listen. After half a second, you can only tell tones apart that differ by about 2 Hz.

And remember the edges: if you cut a piece out of the middle of a sound, it starts and ends abruptly, and then forks hum that have no business doing so. That's why you multiply the piece by a window first (B01, Section 5).

### 2.2 What does it look like for people?

A whistle is a simple case, because it has just one line. A voice is more complicated. The vocal cords open and close about 100 to 250 times per second. That doesn't create only one tone but a whole ladder: 120, 240, 360, 480 Hz and so on, the **overtones**. The mouth then decides which rungs of this ladder become loud. If you change the shape of your mouth, an "ah" becomes an "ee", although the pitch stays the same.

And with an "s", the vocal cords don't do anything at all. Air hisses past the teeth, and you get noise without any ladder, mainly high up.

### 2.3 What the spectrum can't see

Now Moira's whistles. "Left" rises from 1,000 to 2,000 Hz within half a second. "Right" falls from 2,000 to 1,000 Hz. Here they are, side by side:

![Two rows, left and right. The air pressure looks the same in both, a thick bar. The spectrum is also exactly the same in both, a block between 1,000 and 2,000 Hz. Only in the spectrogram do you see the difference: a rising line for left, and a falling line for right.](img/wave.svg)

Both spectra are *exactly* the same. That's no coincidence. Both whistles contain the same tones, only in a different order. And the spectrum tells you *which* tones occur, but not *when*. So no classifier in the world can tell "left" from "right" if you only give it the spectrum. And the dog runs the wrong way.

(Strictly speaking, the order isn't lost. It's hidden in the phases, and you throw them away when you only take the strength. You'll find out how in Exercise 2.3.)

**In BCI:** somebody closes their eyes in the middle of a recording, and the 10 Hz rhythm starts. In the spectrum of the whole recording, you see a peak at 10 Hz. But you don't see that it was only there in the second half, and that's exactly what you wanted to know.

**🔒 Milestone 2 — explain your spectrum.** Which short piece do you choose, how long is it, and how close together are the tones that you can tell apart in it? What do the peaks tell you about this sound? What do you see here that's hidden in the curve, and what's the other way round? Explain it to somebody who has never heard of Fourier, using *your* picture.

**A reviewer would ask:** "Why did you use this segment length?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) You analyze 0.1 seconds with 16,000 values per second. How far apart are two neighboring frequencies, and which one is the highest? (b) "Stay" is at 1,500 Hz and "slow" at 1,710 Hz. Can you tell them apart with this piece? And with 2 milliseconds? (c) "Come" consists of two short tones of 1,500 Hz, and "stay" of one long one. What's the same in their spectra, and what's different? (d) A spectrum has peaks at 200, 400, 600 and 800 Hz. What kind of sound was it probably, and how high does it sound? (e) Which two commands does a classifier with the spectrum never distinguish?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 and 🔥 2.3 (Part D).

---

## 3. When does which tone sound?

*prepares **Milestone 3***

### 3.1 Many short spectra, side by side

**The question.** The curve knows *when*, and the spectrum knows *which tone*. Can you get both?

Yes, with a simple idea: cut the sound into short pieces, calculate a spectrum for each one, and put them side by side. That's a **spectrogram**. From left to right, you have time, from bottom to top the pitch, and the color shows how strong it is. It's almost a musical score.

There are two settings:

- The **window** is the length of one piece. Typical for speech are 25 milliseconds, so 400 values.
- The **hop** is how far you move on for the next piece. Typical are 10 milliseconds, so the pieces overlap.

With these settings, one second of sound becomes 1 + (16,000 − 400)/160 = 98 columns.

### 3.2 You can't have both sharp

Why not simply take tiny windows, so that you know exactly when something happens? Because a fork needs time before it can decide. In 5 milliseconds, the whistle only swings back and forth seven times. Was that 1,500 Hz or 1,600? You can't say. In general: if you listen for T seconds, you can tell the frequencies to within about 1/T.

So take long windows? For a tone that *stays the same*, yes. But "left" rises, by 200 Hz in 100 milliseconds. So if the window is that long, the tone isn't in one place any more, and it gets smeared. This is how thick the line becomes:

| Window | a steady tone | "left" (rising) |
|---|---|---|
| 5 ms | 288 Hz | 288 Hz |
| 25 ms | 58 Hz | 58 Hz |
| 50 ms | 29 Hz | 37 Hz |
| 100 ms | 14 Hz | 73 Hz |
| 200 ms | 7 Hz | 146 Hz |

![The whistle "left" three times. With a 5 ms window, it's a thick band, with a 50 ms window a fine line, and with a 250 ms window a thick band again that also begins too early and ends too late.](img/window.svg)

So there's no "right" window. It depends on how quickly the sound changes. That's not a weakness of the program but a law of nature: the better you know *when*, the less you know *which tone*.

And a smaller hop doesn't help you there. It gives you more columns, but each one is just as blurred as before.

### 3.3 Why in decibels?

The loudest spot in a spectrogram is often 10,000 times as strong as the quiet ones. If you drew that directly, you'd see one bright dot and otherwise only darkness. In dB, this becomes 40 steps, and the quiet sounds become visible too. (For strengths, which are amplitudes squared, it's 10 · log₁₀ instead of 20.) Since the logarithm of 0 doesn't exist, you add a tiny number first.

### 3.4 How does the ear measure pitch?

Now play two pairs of tones: first 100 and 200 Hz, then 5,000 and 5,100 Hz. The distance is 100 Hz both times. But the first pair is a whole octave, and everybody hears that. With the second one, most people can hardly tell them apart.

So for the ear, equal steps in Hz aren't equal steps in pitch. In experiments, people were asked to set a tone "twice as high" as another one. From this came the **mel scale**, on which equal steps also *sound* equal:

$$m = 2595 \cdot \log_{10} \left( 1 + \frac{f}{700} \right)$$

Here, f is the frequency in Hz, and m is the pitch in mel. (The numbers are chosen so that 1,000 Hz is 1,000 mel.) Let's test it: from 100 to 200 Hz, it's 133 mel, and from 5,000 to 5,100 Hz, it's only 20. Far below 700 Hz, the scale is almost straight, and far above it, only the ratio counts.

![On the left, the mel scale as a curve: steep at first, then flatter and flatter. On the right, twelve triangles along the frequency axis: narrow and close together at the bottom, wide at the top.](img/mel.svg)

For the **mel spectrogram**, you summarize the many lines of the spectrum in bands that are equally wide *in mel*. Each triangle in the picture collects what's below it. So the bands are narrow at the bottom and wide at the top. With 40 bands up to 8,000 Hz, 14 of them are below 1,000 Hz: a third of the picture for an eighth of the frequencies.

You lose something, of course. If two high tones fall into the same band, nobody can tell them apart any more.

**In BCI:** the same choice, with other numbers. For a beta burst of 100 milliseconds, you need a short window. But to see whether somebody's alpha rhythm is at 9.5 or 10.5 Hz, you have to listen for a whole second or more. And nobody needs mel there, since no ear is involved.

**🔒 Milestone 3 — your spectrograms.** Which window and which hop do you take, and how long do the shortest events in your words last? Show one word with three windows: what becomes sharp, and what becomes blurred? Then the mel version: where's the information that tells *your* words apart, at the bottom or at the top? Why does this scale fit speech so well, and for which sounds would it be a bad choice?

**A reviewer would ask:** "What did you lose with the mel bands, and does it matter for your classes?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) A clip lasts 2 seconds and has 8,000 values per second. Window 256 values, hop 128. How many columns does the spectrogram have? (b) How many milliseconds is this window, and how close together are its frequencies? (c) For which of Moira's commands would you prefer a longer window, and for which a shorter one? (d) How many mel lie between 500 and 1,000 Hz, and how many between 4,000 and 8,000 Hz? Both are one octave. (500 Hz is 607 mel, 4,000 Hz is 2,146 mel, and 8,000 Hz is 2,840 mel.) (e) Somebody makes the hop four times smaller "for a better resolution". What's really better now?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 and 🔥 3.3 (Part D).

---

## 4. Why isn't this a photo?

*prepares **Milestone 4***

### 4.1 Two axes that mean different things

**The question.** A mel spectrogram is a table of 98 × 40 numbers, so it's a small grayscale picture. Can you simply put it into the CNN from project 21?

Yes, and it works amazingly well. But don't copy your habits from the photos without thinking. In a photo, both directions mean the same thing: to the right is space, and upwards is space as well. Here, to the right is *time*, and upwards is *pitch*. Go through the old tricks:

- **Move it to the right?** Then Moira whistles a little later. It's the same command, so that's fine.
- **Move it up?** Then she whistles higher. A bit is fine. But "slow" is nothing else than a higher "stay"!
- **Mirror it?** A mirrored cat is still a cat. But "left" mirrored is "right". If you mirror at random here, you teach your network that both are the same.

So for every trick, ask: does the sound keep its meaning?

### 4.2 Take out the distance

Somebody whistles ten meters further away. Everything gets quieter, for example to a third. In the logarithm, this is easy to see:

$$\log(a \cdot x) = \log a + \log x$$

A *factor* a becomes a *constant* that's added everywhere. So the whole picture becomes darker by the same amount. If you subtract the mean from each picture, the distance is gone. That's why you almost always do it.

### 4.3 Who's sitting in the exam?

Moira's app should help *new* students. So let's test two ways of dividing the data. The same network, the same whistles from twelve shepherds:

| Exam | right |
|---|---|
| random quarter of all whistles | 95 % |
| three shepherds who never appeared in the training | 89 % |

In the first case, every shepherd is in the training *and* in the exam. The network knows the pitch of each one and so it knows that *this* tone is a "slow" for Ann, but a "stay" for Bob. For a new person, this knowledge is useless. And it depends a lot on who the three new ones are: in my four attempts, it was between 80 and 95 %. Three people are only three people.

So divide by *speakers*, never by clips. (You know this from [project 09](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md), Section 2.) Look in the description of your dataset to find out how to recognize a speaker, and whether there's an official division.

**In BCI:** the "speaker" is the person under the cap. And be careful with the picture there: if you put the electrodes one below the other, then neighbors in the picture aren't always neighbors on the head. So a filter that slides over the channels makes no sense there. That's why EEG networks have a separate layer across all the channels.

**🔒 Milestone 4 — your CNN.** How large is your picture, and what do the two axes mean? How do you divide by speakers, and how do you check that nobody is on both sides? What do you do with clips that are too short? How many weights does your network have, and how much better is it than a simple model (for example, logistic regression on the mean spectrum)?

**A reviewer would ask:** "Is any speaker in both the training and the test set?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) Your picture has 98 columns and 40 rows. After three pooling layers of 2 × 2, how large is it? (b) Somebody mirrors the pictures upside down as augmentation. Which commands get mixed up, and which one stays as it is? (c) A whistle is recorded four times quieter (in amplitude). How many dB does the picture change, and where? (d) In the random division, 95 % are right, and with new people 89 %. Which number do you put on the app's website? (e) "We have 2,400 clips from twelve people." How many independent examples do you have for the question "does it work for new people"?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. How do you practice for wind?

*prepares **Milestone 5***

### 5.1 The first day on the meadow

**The question.** The recordings were made on calm days, always with the whistle right at the beginning. On the meadow, there's a wind blowing, and the whistle comes at some point. What happens?

I tried it with new shepherds. On a calm day, the network gets 85 % right. On the meadow, it's 28 %, and with five commands, guessing would already give you 20 %. So the network has only learned the calm days.

But you can't record every kind of weather. Instead, you make the training clips more difficult *yourself*. That's **augmentation**.

### 5.2 Mixing in wind, with a measure

"A bit of wind" isn't a measure. You need the **signal-to-noise ratio** (SNR), again in dB:

$$\text{SNR} = 10 \cdot \log_{10} \frac{P_{\text{whistle}}}{P_{\text{wind}}}$$

P is the mean of the squared values. At 20 dB, the whistle is 100 times stronger than the wind. At 0 dB, both are equally strong, and below that, the wind is stronger.

If you'd like to have a certain SNR, you have to make the wind louder or quieter by a factor g:

$$g = \sqrt{\frac{P_{\text{whistle}}}{P_{\text{wind}} \cdot 10^{\text{SNR}/10}}}$$

For example, the whistle has P = 0.08 and the wind P = 0.02. For 0 dB, you need g = 2, and for 20 dB, g = 0.2. (Only measure the whistle where somebody is actually whistling. If you also count the silence before and after it, you get too much wind.)

### 5.3 Which practice helps?

My first suspicion was the wind. So I mixed it in at 0 dB, just as loud as the whistle. Nothing happened, the network still got 88 % right! In the spectrogram, a whistle stands out so clearly that this wind hardly bothers it (Exercise 5.3 shows why). The real problem was something much simpler: the whistle came at a *different time* than in the training.

So test every difficulty separately first. Here are four exams: calm, whistle at another time, really strong wind (−10 dB), and both together. And five ways of practicing, each with seven different groups of shepherds:

| Practice | calm | other time | wind | both |
|---|---|---|---|---|
| nothing special | 85 | 49 | 43 | 28 |
| other times | 83 | **83** | 34 | 33 |
| wind | 84 | 48 | **81** | 45 |
| covering up | 82 | 47 | 29 | 24 |
| times and wind | 83 | **82** | **79** | **75** |

Read it column by column. *Each practice only helps against its own difficulty.* If you've practiced with wind, you're still surprised by a late whistle. Only somebody who has practiced both is ready for the meadow: 75 instead of 28 %. And it costs almost nothing on calm days. (The results differ by several points from group to group, so a difference of 2 or 3 points doesn't mean anything here.)

"Covering up" is called **SpecAugment**: you blank out a few columns (time) or rows (pitch) of the picture. It's famous for speech recognition, but it didn't help here. It stops a network from relying on a single spot, like dropout in project 20. But that wasn't Moira's problem.

### 5.4 Is the label still right?

Every shepherd whistles a little higher or lower than the others. So it'd be good to practice that as well: shift the pitch of the clips. But be careful. "Slow" is only 14 % higher than "stay". If you move a "stay" up by 14 %, it sounds exactly like a "slow", but its label still says "stay". You're teaching the network something wrong.

I expected a disaster, so I measured it (new groups of shepherds, calm day, share of right answers in %):

| Pitch shifted by | all five | "stay" | "slow" |
|---|---|---|---|
| nothing | 84 | 61 | 63 |
| up to 10 %, up or down | 86 | 68 | 67 |
| up to 30 %, up or down | 86 | 74 | 56 |
| up to 30 %, only up | 86 | 91 | **40** |

At first glance, everything is fine: 86 % is even a little better. But look at the last row. Whoever only shifts *up* teaches the network that "stay" may be high. The border between the two commands moves up, and then more than half of the real "slow" whistles are taken for "stay". In the overall number, you don't notice, because "stay" gains what "slow" loses.

And if you shift equally in both directions? Then the wrong labels almost cancel each other out, and the border stays roughly where it was. That was luck, not merit. So there are two rules:

1. **The label must still be right** afterwards. Listen to ten examples! And afterwards, look at every word individually, not just at the total.
2. **It must be something that happens in reality**, and only as strongly as it does there. (Covering up is an exception. That never happens on the meadow.)

### 5.5 Where doesn't it belong?

In the exam. You only change the training clips. The exam should be like reality. So take two: one as it is, and one with *real* difficulties, and report both numbers. And if you use recordings of wind, take different ones for training and exam. Otherwise, the network recognizes the wind and not the whistle.

**In BCI:** the same idea, with other difficulties: one channel drops out, the cap has slipped a little, a muscle twitches, the person reacts a little later. All of this happens. Swapping the left and right half of the head, however, also swaps "left hand" and "right hand", so then you have to swap the label as well.

**🔒 Milestone 5 — practice for your words.** Which difficulties will your app meet in reality? Which augmentation fits which difficulty, and how strong may it be before a human no longer understands the word? How do you measure the effect: one at a time, with several seeds, on a calm *and* a noisy exam? Does one of them cost you accuracy on the calm one?

**A reviewer would ask:** "Did you listen to the augmented examples?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) Whistle P = 0.09, wind P = 0.01. What's the SNR? (b) You want 10 dB. By which factor do you have to change the amplitude of the wind? (c) Which of these are allowed for Moira's commands, and why: playing it backwards; a little faster; twice as fast; quieter; covering up 0.3 of the 0.5 seconds? (d) Somebody first creates five noisy versions of every clip, and then divides everything at random into training and exam. What happens? (e) With wind practice, the accuracy on calm days falls from 86 to 84 %, and on the meadow, it rises from 50 to 80 %. Would you use it?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 💻 5.2 and 🔥 5.3 (Part D).

---

## 6. Who sounds like whom?

*prepares **Milestone 6***

### 6.1 Read it row by row

**The question.** 89 % right sounds good. But where do the other 11 % go?

Here's the confusion matrix for the new shepherds. Each row is what was really whistled, in percent:

| whistled ↓ | left | right | stay | slow | come |
|---|---|---|---|---|---|
| left | **100** | 0 | 0 | 0 | 0 |
| right | 0 | **99** | 0 | 1 | 0 |
| stay | 0 | 0 | **78** | 22 | 0 |
| slow | 3 | 2 | 17 | **78** | 0 |
| come | 0 | 0 | 0 | 8 | **92** |

So almost all the mistakes are in *one* corner: "stay" and "slow". The other three are practically perfect. A single number would never have told you that. And for Moira, it's important *which* mistake it is: if the dog creeps on instead of staying, the sheep may be on the road.

### 6.2 From the table to an explanation

"Stay" and "slow" are both one long tone. The only difference is that one is 14 % higher. But the shepherds themselves also differ by about 10 %! So a high "stay" from Ann sounds just like a low "slow" from Bob. Without knowing who's whistling, nobody can tell, not even a human.

That's an explanation. But careful, so far it's only a *story* that fits. How do you test it?

1. **Listen** to ten wrong ones without looking at the label. Can *you* hear it?
2. **Put the pictures side by side:** one of each that was right, and one that was wrong.
3. **Make a prediction that could fail.** If the pitch is the reason, then the wrong "stay" whistles must come mainly from the shepherds with high voices. Check that!

Then you can also think of a remedy. For example, the app could ask for one "come" at the beginning, to get to know the person's pitch.

### 6.3 What are words made of?

Moira's commands consist of one or two tones. Spoken words consist of **phonemes**, the smallest sounds that can change a meaning: "bat" and "pat" differ in exactly one. In the spectrogram, you recognize them in groups:

| Group | Examples | In the picture |
|---|---|---|
| vowels | ah, ee, oo | horizontal bands, long and strong |
| hissing sounds | s, f, sh | a cloud without lines, high up |
| stop sounds | p, t, k | a short gap, then a click |
| nasal sounds | m, n | weak bands, low down |

So two words are easily confused if they share most of their phonemes *in the same order*, and if the one that's different is short, quiet or in a region where your mel bands are wide.

### 6.4 It isn't always mutual

Perhaps A is often taken for B, but B hardly ever for A. There are usually reasons for this: B is more frequent in the training. Or A consists of B plus something quiet at the end, and this end gets lost in the noise or is cut off after one second.

**In BCI:** in motor imagery, "left hand" and "right hand" are often confused less than "feet" and "both hands". Here too, look for the reason in the signal (which areas are close together?), and then check it.

**🔒 Milestone 6 — your pairs.** Which three pairs are confused the most often, and is it mutual? Which phonemes do they share, and which one decides? Where in the spectrogram is this difference, and how long does it last? With which experiment could you *disprove* your explanation? Do the mistakes come from everyone, or only from a few speakers?

**A reviewer would ask:** "Could a human tell these clips apart?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) In the table, which command is recognized the worst, and what would you get if you merged "stay" and "slow"? (All five are equally frequent.) (b) "Come" is sometimes taken for "slow", but never the other way round. What could be the reason? (c) Which phoneme is different in "cat" and "cap", and what's difficult about it? (d) Somebody claims: "The network confuses them because of the noise." Name an experiment that could disprove this. (e) In the exam, "come" appears 1,000 times and "slow" 50 times. Why do you have to divide each row by its sum?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. How does a sound become a sentence?

*prepares **Milestone 7***

### 7.1 Two listeners with experience

**The question.** So far, a clip has contained exactly one word. But Moira whistles whole sentences: "come, left, stay". How many commands were that, and where does one stop?

For this, you use a model that has already listened to a lot. There are two well-known kinds:

- **Wav2Vec2** first listened to thousands of hours *without any text*. In this time, parts of the sound were covered up, and it had to guess which piece fits into the gap. You know this game from BERT (project 32, Section 3). Only afterwards does it learn letters, and for this it needs only a few labeled recordings.
- **Whisper** got 680,000 hours of sound together *with* a text. It works like a translator: one part listens, and another part writes the text, word by word. That's why you can use it immediately, without any training of your own (*zero-shot*).

Both expect exactly 16,000 values per second. You know from Section 1 what happens otherwise.

### 7.2 A hundred pieces of sound, four letters

Wav2Vec2 delivers about 50 predictions per second. But the word "left" only has four letters, and nobody has written down at which moment the "e" begins. How do you train with that?

The trick is called **CTC** (*connectionist temporal classification*). In each piece of sound, the network chooses one letter, or a special sign "–" for "nothing new". Then you read it in two steps:

1. Merge equal neighbors.
2. Delete the "–".

| What the network says | after step 1 | after step 2 |
|---|---|---|
| l l – e e e f – t t | l – e f – t | left |
| l – e – – f f f f t | l – e – f t | left |
| b e e l l l | b e l | bel |
| b e l – l l | b e l – l | bell |

Two things are remarkable about this. First, *many* different paths lead to the same word. So during training, you don't have to know which one is right: you simply add up the probabilities of all of them. Second, you need the "–" not only for silence. Without it, there would be no double letters, as you can see with "bell".

### 7.3 How do you count mistakes?

Moira whistled "come left stay", and the app writes "come stay stay now". How wrong is that? "Are the sentences equal?" is too strict, because then a tiny slip counts as much as complete nonsense. And comparing word by word fails as soon as a single word is missing: everything after it is shifted.

So you ask: what's the *smallest* number of corrections that turns one into the other? You may replace a word (S, *substitution*), delete one that's missing in the original (I, *insertion*), or add one that was forgotten (D, *deletion*). The **word error rate** is

$$\text{WER} = \frac{S + D + I}{N}$$

and N is the number of words that were *really* said. Here, "left" was replaced by "stay", and "now" was made up. So 2 corrections for 3 words: 67 %.

How do you find the smallest number? With a table that you fill step by step. Each field says: how many corrections do I need for the beginnings up to here?

| | – | come | and | stay |
|---|---|---|---|---|
| **–** | 0 | 1 | 2 | 3 |
| **come** | 1 | 0 | 1 | 2 |
| **by** | 2 | 1 | 1 | 2 |
| **and** | 3 | 2 | 1 | 2 |
| **stay** | 4 | 3 | 2 | **1** |

On the left is what was said ("come by and stay"), and at the top what was recognized ("come and stay"). If the two words are equal, you take over the number diagonally above. If not, you take the smallest of the three neighbors (left, above, diagonal) and add 1. At the bottom right is the result: one correction for four words, so 25 %.

### 7.4 Traps when measuring

- **The WER can be above 100 %.** If Moira whistles "stay" and the app writes five words, that's more corrections than words.
- **Spelling isn't listening.** "Okay", "OK" and "ok." are three different words for the computer. So bring both texts into the same form first: lower case, no punctuation, numbers always written in the same way.
- **Add up first, then divide.** All the corrections of all the sentences, divided by all the words. If you take the mean of the sentences instead, a wrong sentence with one word counts as much as one with thirty.
- **Silence.** Whisper has learned to *write*. If there's nothing to hear, it sometimes writes something anyway.

**In BCI:** this is where it gets exciting. In 2023, a woman with ALS, who can no longer speak clearly, had electrodes in her cortex while she *tried* to speak. Her sentences were decoded with a WER of 9.1 % if only 50 words were allowed, and 23.8 % with 125,000 words (Willett et al., see A3). And since nobody can know at which millisecond she meant which sound, such decoders have exactly the problem from Section 7.2, and often use the same solution.

**🔒 Milestone 7 — from sound to text.** Which model do you use, with or without training of your own, and why? Which sampling rate does it expect, and do you have it? Calculate the WER by hand for two sentences before you trust your function. How do you standardize the texts? What kind of mistakes are they: replaced, missing or made-up words? Which words does it get wrong again and again, and why?

**A reviewer would ask:** "Could the model have seen these recordings during its pre-training?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) Read these CTC outputs: "s s – t – a a y", "c o – o m – e", "– – – –". (b) Write a path with 7 signs for "tree". Why does "t r e e e e e" not work? (c) Said: "left right left stay". Recognized: "left left stay come". How large is the WER? (d) Said: "stay". Recognized: "come left right stay now". And here? (e) Sentence 1 has 2 words and 2 mistakes, and sentence 2 has 18 words and no mistake. Calculate the WER over all the words, and the mean of both sentences. Which one do you report?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. How much practice does a beginner need?

*prepares **Milestone 8***

### 8.1 One curve for each

**The question.** The pretrained model is better. But how do you measure what its experience is worth?

Give both less and less to learn from, and look at how quickly they get worse. That's the learning curve from project 09 (Section 8), only this time with two lines.

I did this with Moira's whistles. The beginner is a network with random weights. The experienced one is the same network, but it has already learned to distinguish eight kinds of *bird calls*. It has never heard a whistle from a shepherd. Only its last layer is new and gets trained, everything else stays as it is (that's the frozen base from project 32, Section 8).

![A line chart: the number of whistles per command, from 1 to 200 on a logarithmic axis, and the share of right answers for new shepherds. With one whistle, the pretrained network gets 56 percent and the one from scratch 31 percent. The lines cross shortly after 20 whistles, at about 74 percent. With 200 whistles, the one from scratch is ahead, with 84 to 77 percent.](img/curve.svg)

With a *single* whistle per command, the bird expert already gets 56 % right, and the beginner 31 %. To get that far, the beginner needs about six. So experience with birds really helps with whistles.

But look at the right-hand side. At 20 whistles, the beginner has caught up, and then it even overtakes! Why? For the birds, it only mattered whether a call rises, falls or has a gap. How *high* it is didn't matter at all. So the expert never learned to listen for that, and "stay" and "slow" only differ in exactly this. Its frozen layers throw away what Moira needs.

If you let the lower layers continue learning as well (fine-tuning), this disadvantage almost disappears: 81 % with 200 whistles. But with a single whistle, this only gives 40 %, because one example isn't enough to steer a whole network. So it depends on two things: how much data you have, and whether the old task listens for the same things as the new one.

### 8.2 Read it sideways

Most people read such a picture from bottom to top: "with 10 examples, it's so many points better". More useful is from left to right: how many examples does the beginner need to be *just as good*? If one needs 50 and the other one 10, then the experience has saved you four fifths of the recordings. Everybody understands that, and you can also say what it costs.

(That's why the horizontal axis is logarithmic: then "five times as much" is always the same distance.)

### 8.3 What's a fair comparison?

- **The same examples** for both, and the same exam, which always stays at full size.
- **Several draws.** With 5 examples per class, it depends very much on *which* five. So draw at least five times, and show the spread.
- **The practice exam counts too.** If you "only" train with 50 clips, but choose the settings with 10,000 validation clips, then you've used 10,050.
- **The same care.** A large model needs a much smaller learning rate (project 32, Section 7). If you don't look for a good one for both, you're comparing your patience.

And be honest about the word "beginner". The pretrained model *isn't* one: it has listened for thousands of hours. So you aren't measuring which architecture is better. You're measuring how much this previous knowledge is worth for your task. And there's a price: my small network has 30,000 weights, and the large speech models have a hundred million and more. The app has to run on a phone in a meadow.

**In BCI:** this is the most important curve of all. Nobody wants to sit under a cap for an hour before the system works. So you pretrain with the data of many people, and then ask: how many minutes does the *new* person need?

**🔒 Milestone 8 — two curves.** Which sizes do you choose, and how do you draw the examples (per class? per speaker?)? How many draws per point, and how do you show the spread? How many examples does the beginner need to catch up with the experienced one at its smallest size? Do the curves meet on the right? When would you still choose the small network from scratch?

**A reviewer would ask:** "How many draws are behind each point?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — (a) From scratch: 40, 55, 70, 80 % with 10, 30, 100, 300 examples. Pretrained: 70, 76, 81, 84 %. How many examples does the experience save at 70 %? (b) The distance shrinks from 30 to 4 points. What does this tell you about when the pre-training is worth it? (c) Somebody trains with "1 %" of the data, and that's only 12 of the 35 classes. What went wrong? (d) Why does the exam have to stay the same size?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What happens if your program assumes the wrong sampling rate? (§1)
2. Why is volume measured in decibels, and what does −6 dB mean? (§1)
3. Why can't a spectrum tell "left" from "right"? (§2)
4. Explain the two settings of a spectrogram, and what each one costs. (§3)
5. Why is there no perfect window length? (§3)
6. What does the mel scale do with low and high tones? (§3)
7. Which habits from photo networks are wrong here? (§4)
8. Why do you divide by speakers? (§4)
9. Which two rules does a good augmentation follow? (§5)
10. How do you get from a confusion matrix to an explanation that you've really tested? (§6)
11. What's the "–" in CTC good for? (§7)
12. How do you calculate the word error rate, and why can it be above 100 %? (§7)
13. What exactly do you measure when you compare a pretrained model with a beginner? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **Decibel training.** Work it out in your head.

1. An amplitude becomes 10 times larger, 100 times larger, twice as large. How many dB each time?
2. So how many dB is 20 times as large? And 5 times?
3. With 16 bits, the largest value is about 32,768, and the smallest step is 1. How many dB lie between them?
4. Every additional bit doubles the number of steps. How many dB does it bring?
5. A whistle has 0.5 at its peak, and the microphone's noise 0.005. What's the distance in dB? You make the whole file ten times louder. What's the distance now?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Same tones, different whistle.** Create "left" (1,000 to 2,000 Hz in half a second) and "right" (the same values backwards) with 8,000 values per second.

1. Calculate the strength of both spectra. How large is the largest difference?
2. Listen to both, or draw them. Do you notice a difference?
3. Now take only the first half of each. What are the spectra like now?
4. Invent a third sound with the same strengths, but with random phases, and transform it back. What does it sound like?
5. So which part of the information about a sound is in the phases?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **Choose the window.** Which length would you take: 5, 25, 100 or 1,000 milliseconds? Give a reason each time.

1. You'd like to measure the gap between the two tones of "come" (about 120 milliseconds) to within 10 milliseconds.
2. A bat changes its tone by 50,000 Hz within 5 milliseconds.
3. You'd like to know whether a tuning fork is at 440 or 442 Hz.
4. You'd like to recognize vowels in normal speech.
5. For 1 and 3, calculate how well you then know the other quantity (pitch or time).

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **The size of the picture.** One second, 16,000 values, a window of 400, a hop of 160, and 40 mel bands.

1. How many numbers did the sound have, and how many does the picture have?
2. What exactly did you throw away on the way?
3. A dense layer with 100 neurons directly on the sound: how many weights? And on the picture?
4. A first CNN layer has 16 filters with 3 × 3. How many weights? How many milliseconds does one filter see (with the window)?
5. After three such layers, each followed by pooling, one value sees 22 columns. How long is that? Is it enough for "left"?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **Mixing with a measure.** Create a tone of 1,500 Hz that only sounds from 0.25 to 0.75 seconds, and random noise of one second.

1. Write a function that mixes both with a desired SNR. Check it by measuring the SNR afterwards.
2. Once measure the power of the whistle over the whole second, and once only while it sounds. How many dB does the result differ?
3. Draw the spectrogram for 20, 0, −10 and −20 dB. Up to where do you still see the tone?
4. Draw the curve for the same values. Up to where do you still see it there?
5. Why is the picture so much better than the curve?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Detective work.** A network for five words delivers this matrix (100 clips each, rows = truth): "no": 70 no, 24 go, 6 others · "go": 9 no, 85 go, 6 others · "six": 96 six, 4 others · "yes": 95 yes, 5 others · "stop": 88 stop, 12 silence.

1. Which pair is the most difficult, and which phoneme decides?
2. Why could "no" be taken for "go" more often than the other way round? Name two possible reasons.
3. "Stop" is sometimes taken for silence. What could be the cause in the clip?
4. You only have money for 500 new recordings. Of which words?
5. The network is supposed to run with 8,000 values per second. Which word is probably going to suffer the most?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Fill in the table.** Said: "come left stay". Recognized: "come stay stay now".

1. Draw the table and fill it in.
2. How many corrections are there, and which ones? Is there more than one shortest way?
3. Swap what was said and what was recognized. What stays the same, and what changes in the WER?
4. Somebody reports an "accuracy of −300 %". How could this happen?
5. Two apps both have a WER of 20 %. One leaves out words, and the other one invents some. Which one is more dangerous for Moira's dog?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Is it worth it?** A recording costs 20 cents, including the label. From scratch: 50, 62, 74, 83, 88 % with 100, 300, 1,000, 3,000, 10,000 recordings. Pretrained: 78, 82, 86, 88, 89 %.

1. Moira needs 82 %. What does this cost with each of the two?
2. And for 88 %?
3. The large model needs a server that costs 30 € a month. When's the beginner cheaper in the long run?
4. Each point has a spread of 3 points. At which sizes would you not claim that there's a difference?
5. In half a year, students from another country come, with completely different whistles. What does this change about your decision?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Backwards.** (🔁 Do review question Q10 first.) Let x be a real sound with N values, and y the same sound backwards: $y[n] = x[N - 1 - n]$.

1. Write down $Y[k]$, and substitute $m = N - 1 - n$.
2. Show that $\lvert Y[k] \rvert = \lvert X[k] \rvert$ for every k.
3. Where did you use the fact that x is real?
4. Which part of Y tells you that the sound was played backwards?
5. Somebody suggests: "Then let's use the phase spectrum as an additional feature." What happens to the phases if the whistle comes 10 milliseconds later? Why is a spectrogram the better idea?

<details>
<summary>Hint</summary>

After the substitution, a factor that doesn't depend on m can be pulled out. What's its absolute value?

</details>

**🔥 Exercise 3.3** · *Milestone 3 · extra hard* — **The best window.** A tone rises by c Hz per second. With a window of length T, the line is blurred for two reasons: by about 1/T because you only listen for a short time, and by about cT because the tone moves during this time.

1. Minimize the sum, and show that the best window is $T = \frac{1}{\sqrt{c}}$.
2. Calculate T and the smallest thickness for "left" (2,000 Hz per second).
3. According to the table in Section 3.2, about 50 ms is the best. Why is this longer than your result? Think of the shape of the window.
4. Calculate T for the bat from Exercise 3.2, and for an alpha rhythm that slows down from 11 to 10 Hz within 10 seconds.
5. Two tones rise in parallel, 30 Hz apart, both with 2,000 Hz per second. Can a normal spectrogram separate them? Invent a trick that makes it possible.

<details>
<summary>Hint</summary>

For 5: what would you have to do with the sound so that the rising tones become steady ones?

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **How can you see a whistle that you can't hear?** A sine with amplitude A is in random noise with the variance σ². The noise has equal strength at all frequencies. You analyze windows of N values (first without a window function).

1. What's the SNR of the curve?
2. In the spectrum, the whole sine is in one line. Show that its strength there is $\frac{A^2 N^2}{4}$.
3. Show that the noise has the strength $N \sigma^2$ in each line on average.
4. So by how many dB does the line stand out more than in the curve? Calculate it for N = 400.
5. Somebody filters the sound to 1,000 to 2,000 Hz beforehand. How much does this improve the SNR of the curve (at 16,000 values per second), and what does it change in the spectrogram?

<details>
<summary>Hint</summary>

Divide the strength of the line by that of the noise, and compare this with A²/(2σ²).

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **All the paths.** A network chooses among a, b and "–" in four pieces of sound. The probabilities are: piece 1: 0.6, 0.1, 0.3 · piece 2: 0.5, 0.2, 0.3 · piece 3: 0.1, 0.5, 0.4 · piece 4: 0.1, 0.3, 0.6.

1. What's the most likely path, how likely is it, and which text does it produce?
2. How many paths with four signs result in "ab"? Find a system for counting them.
3. Together, these paths have a probability of 46 %. Explain why it's so much more than in 1.
4. Construct an example with two pieces in which the most likely *path* gives an empty text, but the most likely *text* is "a".
5. Why can nobody simply add up all the paths for a real sentence? Describe in words how a table like the one in Section 7.3 solves this.

<details>
<summary>Hint</summary>

For 2: a path for "ab" consists of up to five blocks: –, a, –, b, –. Which of them may be empty?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** A start-up is developing an app that recognizes coughs, in order to warn of illnesses. Exactly one of these statements is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The recordings of healthy people come from our office (48,000 values per second), and those of ill people from a hospital (16,000). We cut everything to 16,000 values. Accuracy: 99 %."
>
> **B.** "We mirrored the spectrograms in time, as is usual for pictures. So we've doubled our data."
>
> **C.** "For the exam, we kept the recordings of 40 people who don't appear in the training. We report the accuracy for quiet rooms (88 %) and for street noise (74 %) separately."
>
> **D.** "Every person coughed 30 times. We divided the 6,000 coughs at random into training and exam."
>
> **E.** "We made the hop smaller. So now we can tell tones apart that are closer together."
>
> **F.** "Our speech recognition has a word error rate of 15 %. So 85 % of the sentences are right."
>
> **G.** "With 50 examples, the pretrained model was better than our own. So its architecture is better suited to coughs."
>
> **H.** "For the noisy training clips, we used street noise at 0 dB. For the exam, we used the same five recordings of street noise."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: what did the network probably learn? With which experiment would you prove it?
4. For B: would it be a mistake for coughs too, or only for Moira's whistles?

<details>
<summary>Hint</summary>

For A, think of Section 1.3: how long is each piece, and what's above 8,000 Hz?

</details>
