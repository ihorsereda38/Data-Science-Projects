# 38 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. It fades the edges out, so that the piece doesn't begin and end abruptly. Then fewer tones appear that aren't there at all. (The price: the peaks become a little wider.)
2. Because a mirrored cat is still a cat. The label stays right, and such photos really exist.
3. It fills in words that were covered up in sentences.

## 1. Sound files

**1.1** (a) 24,000/16,000 = 1.5 seconds. (b) 20 · log₁₀(0.25) = −12 dB, so twice −6 dB. (c) It plays three times too slowly: a tone of 400 Hz that lasts three times as long. (d) Only a third of a second, so often just the beginning of the whistle. For the network, it looks like a second with tones that are three times lower. It learns something about the *source* of the file and not about the command. (e) No. It depends on the distance, the microphone and its settings.

## 2. Spectrum

**2.1** (a) 1/0.1 = 10 Hz apart, and the highest one is 8,000 Hz. (b) They're 210 Hz apart. With 0.1 seconds, that's easy. With 2 milliseconds, you can only tell tones apart that differ by about 500 Hz, so no. (c) Both have their peak at 1,500 Hz. With "come", it's wider, because each of the two tones is shorter, and the gap adds a fine pattern like a comb. (d) Probably a voice or an instrument: 200 Hz is the basic tone, and the others are its overtones. It sounds as high as 200 Hz. (e) "Left" and "right".

## 3. Spectrograms

**3.1** (a) 16,000 values, so 1 + (16,000 − 256)/128 = 124 columns. (b) 256/8,000 = 32 ms, and 1/0.032 = 31 Hz. (c) A longer one for "stay" and "slow", because there the pitch decides, and the tone doesn't change. A shorter one for "come", because there the gap decides. (d) 393 mel and 694 mel. So at the bottom, an octave counts for less, because the scale is still almost straight there. (e) You get four times as many columns, so the picture becomes smoother. But each column still comes from the same window. Neither time nor pitch becomes sharper.

## 4. CNN

**4.1** (a) 98 → 49 → 24 → 12 and 40 → 20 → 10 → 5, so 12 × 5. (b) "Left" and "right" are swapped, because rising becomes falling. "Stay" and "slow" get mixed up too, because higher becomes lower. Only "come" remains two short tones. (c) 20 · log₁₀(4) = 12 dB less, and the same everywhere in the picture. (Except where you only see the microphone's own noise: this doesn't get quieter.) (d) 89 %, because the app is meant for new people. And add that it depends on the person. (e) Twelve. The clips of one person are like siblings.

## 5. Augmentation

**5.1** (a) 10 · log₁₀(9) = 9.5 dB. (b) g = √(0.09/(0.01 · 10)) = 0.95, so a tiny bit *quieter*. (c) Backwards: no, "left" becomes "right". A little faster: yes, everybody whistles at their own speed. (But if you simply play the file faster, the pitch rises too.) Twice as fast: no, nobody whistles like this. Quieter: allowed, but if you subtract the mean from each picture, it has almost no effect. Covering up 0.3 of 0.5 seconds: no. "Come" then only has one tone left, and not even Moira could recognize it. (d) Versions of the same clip are in the training *and* in the exam. That's a leak, and the result is much too good. First divide, then change only the training part. (e) Yes, if the app is used outdoors. Report both numbers, so that everybody can see the price.

## 6. Confusions

**6.1** (a) "Stay" and "slow", both with 78 %. Merged, you'd get 100 and 95 % for these two rows, and 97 % on average over all the rows. (b) If the second tone gets lost in the wind or the gap is blurred, "come" looks like one long tone. The other way round, a gap would have to appear in the middle of a long tone, and that hardly ever happens. (c) "t" and "p". Both are a short gap with a quiet click at the end. This lasts only a few hundredths of a second, and some people don't even say it clearly. (d) For example, repeat the exam with recordings without any noise. If they're still confused just as often, it isn't the noise. (e) Otherwise, "come" has the most mistakes in the table simply because it appears twenty times as often.

## 7. Sentences

**7.1** (a) "stay", "coome" (the two o's are separated by a "–"), and an empty text. (b) For example "t r e – e – –". Without the "–" between them, all the e's are merged into one: "tre". (c) "Right" is missing, and "come" was made up: 2/4 = 50 %. (d) Four made-up words for one real one: 400 %. (e) Over all the words: 2/20 = 10 %. Mean of the sentences: (100 + 0)/2 = 50 %. Report the 10 %.

## 8. Data efficiency

**8.1** (a) The beginner needs 100 examples for 70 %, and the experienced one 10. So 90 of 100. (b) It's worth the most when you have only a few examples. With a lot of data, the beginner catches up. (c) They were drawn at random from everything, and with so few, entire classes are missing. The network can't ever say these words. So draw from each class separately. (d) Otherwise, you're comparing different exams, and a smaller exam also fluctuates more.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 20, 40 and 6 dB. (2) 20 times is 10 times and then twice, so 20 + 6 = 26 dB. 5 times is 10 times divided by 2, so 20 − 6 = 14 dB. In dB, multiplying becomes adding. (3) 20 · log₁₀(32,768) = 90 dB. (4) 6 dB. (5) 20 · log₁₀(100) = 40 dB. Afterwards, it's still 40 dB, because the noise has also become ten times louder. Turning it up doesn't make a recording better.

**2.2** (1) Practically 0, only rounding errors. (2) Yes, immediately: one rises, the other one falls. (3) "Left" now only contains 1,000 to 1,500 Hz, and "right" 2,000 to 1,500 Hz. So they're completely different. You've just invented the spectrogram: cut first, then calculate the spectrum. (4) Like a hiss between 1,000 and 2,000 Hz that lasts the entire time, without any melody. (5) *When* each tone sounds.

**3.2** (1) 5 ms. With 25 ms, the edges of the gap would be too blurred. (2) 5 ms is the shortest one here, but it's still much too long, since the whole call would be in one window. You'd need about 0.3 ms (see Exercise 3.3). (3) 1,000 ms. To tell 2 Hz apart, you need at least half a second. (4) 25 ms. During this time, the mouth hardly changes its shape. (5) For 1, you only know the pitch to within about 200 Hz. For 3, you only know to within a second when the tone sounded.

**4.2** (1) 16,000 and 98 · 40 = 3,920. (2) The phases, the fine differences between high tones, and the exact moment within a window. (3) 1,600,100 and 392,100. (4) 16 · (9 + 1) = 160. Three columns are two hops and one window: 2 · 10 + 25 = 45 ms. (5) 21 · 10 + 25 = 235 ms. "Left" lasts half a second, so that's only a part of it. But it rises by about 470 Hz in this part, and that's enough to recognize the direction.

**5.2** (2) The whistle only sounds for half of the time. So its mean power over the whole second is half as large, and that's 3 dB. (3) At 0 dB, the line stands about 20 dB above the noise, and at −10 dB still about 10 dB. At −20 dB, it's gone. (4) In the curve, you can hardly see it at 0 dB, and at −10 dB you can't see it at all. (5) The noise is spread over all 200 lines of the spectrum, but the whistle sits in a single one. So it only has to be stronger than a 200th of the noise.

**6.2** (1) "No" and "go". The first sound decides: n or g. The rest is the same. (2) Perhaps "go" appears more often in the training. Or the beginning of "no" is so quiet that it gets lost in the noise. (3) The word is at the edge of the clip and was cut off, or it was recorded much too quietly. (4) Of "no" and "go", and preferably from *new* speakers, not more of the same ones. (5) "Six": it has two s sounds, and the "s" is mainly above 4,000 Hz, where nothing is left.

**7.2** (1) The rows are: 0 1 2 3 4 · 1 0 1 2 3 · 2 1 1 2 3 · 3 2 1 1 2. (2) Two: "left" was replaced by "stay", and "now" was made up. There's only this one shortest way. (3) There are still two corrections, but the made-up word is now a missing one. And you now divide by 4 instead of 3: 50 % instead of 67 %. (4) Somebody calculated 1 − WER, with a WER of 400 %. (5) That depends. An invented "left" makes the dog run although nobody has whistled. A missing "stay" can be just as bad next to a road. So report the three kinds of mistakes separately.

**8.2** (1) From scratch, you need 3,000 recordings: 600 €. Pretrained 300: 60 €. (2) 10,000 and 3,000, so 2,000 € and 600 €. (3) For 82 %, the difference is 540 €, and this pays for 18 months of the server. After that, the beginner is cheaper. (4) Surely not at 10,000 (88 and 89 %). At 3,000, it's 5 points, so be careful there and compare on the same draws. (5) It speaks for the pretrained one, because it only needs a few new recordings each time something changes.

## Extra hard

**2.3** (1) $Y[k] = \sum_n x[N - 1 - n] e^{-2 \pi i k n / N}$. With m, this becomes $\sum_m x[m] e^{-2 \pi i k (N - 1 - m) / N}$. (2) Pull out the factor without m: $e^{-2 \pi i k (N - 1) / N}$. What remains is $\sum_m x[m] e^{+2 \pi i k m / N}$, and that's the conjugate of X[k]. The factor has the absolute value 1, and conjugating doesn't change the absolute value either. (3) When you turned the remaining sum into the conjugate: this only works if $x[m]$ is its own conjugate. (4) Only the phases. They've changed their sign (and a shift was added). (5) They all rotate, and the higher the tone, the faster: at 1,500 Hz by 15 full turns. So they look completely different, although it's the same command. In the spectrogram, the order is in the *columns*, and a shift simply moves the picture a little to the right.

**3.3** (1) The derivative of $\frac{1}{T} + cT$ is $-\frac{1}{T^2} + c$. It's zero for $T = 1/\sqrt{c}$. (2) 22 ms, and 89 Hz. (3) A window function fades out at both ends, so the edges hardly count. It really only listens for about half of its length. So it has to be about twice as long. (4) The bat: 50,000 Hz in 5 ms is 10 million Hz per second, so 0.3 ms. The alpha rhythm: 0.1 Hz per second, so 3.2 seconds. (5) No, even at its best, each line is about 37 Hz wide. The trick: multiply the sound by a tone that *falls* at the same speed. Then both become steady tones, 30 Hz apart, and now you can use a long window. Radar devices do exactly this.

**5.3** (1) $\frac{A^2}{2 \sigma^2}$. (2) The fork with the right tone adds up N values that all pull in the same direction. The mean of a squared sine is ½, so the sum is $A \cdot N/2$, and squared you get $A^2 N^2 / 4$. (3) The noise pulls in a different direction each time. So the *squares* add up, N times σ². (4) The ratio is $\frac{A^2 N}{4 \sigma^2}$, so N/2 times the SNR of the curve. For N = 400, that's a factor of 200, or 23 dB. (With a window function, it's about 21 dB.) (5) Only an eighth of the noise is left: 9 dB better. In the spectrogram, nothing changes at the line, because the frequencies were already separated there.

**7.3** (1) "a a b –", with 0.6 · 0.5 · 0.5 · 0.6 = 9 %. Text: "ab". (2) The five blocks are –, a, –, b, –. Only a and b need at least one sign. So you distribute the remaining two signs among five blocks: 15 possibilities. (3) Each single path is rare, but there are 15 of them, and they all mean the same. (4) Each piece: a 40 %, – 60 %. The most likely path is "– –" with 36 %. But "a –", "– a" and "a a" together have 64 %, and all three result in "a". (5) With 100 pieces of sound and 20 letters, there are already about 10³² paths. The table only remembers, for each piece and each place in the text, how likely it is to *be* there. Paths that meet at the same place are added up and then continue together.

**8.3** (1) C. New people, two realistic situations, and both numbers are reported. (2)
- *A:* The sampling rates are different. So a piece from the office lasts a third of a second, and one from the hospital lasts a second. And the room, the microphone and the illness always come together.
- *B:* Nobody coughs backwards. The label might still be right, but it's a sound that doesn't exist.
- *D:* Every person is in both parts. So the network can recognize the person instead of the illness.
- *E:* A smaller hop only gives you more columns. To separate tones that are close together, you need a longer window.
- *F:* The WER counts words and not sentences. With ten words per sentence, only about 20 % of the sentences would be completely right.
- *G:* You don't know whether that's the architecture or the pre-training. For this, you'd also have to train the same architecture without pre-training.
- *H:* The network gets to know these five recordings. For the exam, you need other ones.

(3) Probably the source: the length, the missing high tones, or the sound of the room. Cut out pieces in which *nobody* coughs. If the network can still tell healthy from ill, it's not listening to the cough. (4) For whistles, it's worse, because there the label becomes wrong. For coughs, you only waste time on sounds that never occur.
