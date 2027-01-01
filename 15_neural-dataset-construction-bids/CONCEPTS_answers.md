# 15 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The mean is 23.1, the median 13. The median. The mean lies where there isn't a single channel.
2. $0.1^3 = 0.001$, so one in a thousand.
3. Ten.

## 1. Permission

**1.1** (a) Only the one with CC0. All others have conditions that CC0 would delete. (b) She has to publish the collection under the same licence, CC BY-SA, and name the source. (c) "Without a licence, all rights stay with the author, so you need their permission." (d) No, or only after removing this passage. It's not a question of the licence. The person who uploaded it can give away their own rights, but not the privacy of somebody else. (e) She publishes the list of ids and the program that downloads and processes them. Everybody gets the files from the original place.

## 2. The collector

**2.1** (a) 6 pages and 300 details are 306 requests, so about five minutes. (b) $2 + 4 + 8 + 16 + 32 = 62$ seconds. (c) 60 after one try, $300 \cdot 0.2^3 = 2.4$ after three. (d) 429, timeout and 503. For 404 and 401, it's useless. (e) For example: "9 of 300 recordings (3 %) are missing. All of them come from the same uploader, so this person's recordings are not represented." Then look for the reason: perhaps the account was closed, or the files have a special format.

**2.2** (a) G, F, E, D. You get G for the second time. (b) The list is J, I, G, F, E, D, C. So page 2 is E, D, C and whatever comes next. You've never seen F. (That's the more dangerous case: a double can be found, a gap can't.)

## 3. The catalogue

**3.1** (a) The mean is 32.7, the median 14. For "typical", take the median. (b) 110 of 229, so 48 %. If you put all people into one pot, half of your result describes a single lab with its device and its task. (c) That's the most dangerous way to fill a gap, because an invented licence is an invented permission. Leave it empty, and treat these datasets as "may not be passed on" until you know better. (d) The three electrodes C3, Cz and C4. And frequencies below 100 Hz, half of the smallest sampling rate. (In practice a bit less, because of the filter in the amplifier.) (e) Because otherwise you adapt the criteria to your favourites, without noticing. Written down before, they're also an argument that others can check.

## 4. Names and companions

**4.1** (a) `tower-1`, `tower-10`, `tower-2`. With leading zeros (`tower-01`), the order is right. (b) The first one has spaces, brackets, an opinion, and no pairs. In the second one, the order is wrong, the task is missing, and the numbers don't have the same number of digits. (c) 2.5 seconds, and sample 40,000. (d) 60 Hz for tower 12, because the closer entry wins. 50 Hz for tower 13. (e) The reason, and who decided it by which rule. Everybody who wants to check whether the channel should really be left out will miss it, also Lina herself in half a year.

## 5. The envelope

**5.1** (a) Four of six are unique (the two women aged 24 look the same). With groups, each combination appears twice, so $k = 2$. (b) The distances of 7 and 14 days are right. The real date, the season, and perhaps the day of the week are gone. (41,000 isn't a multiple of 7, so the weekday has changed.) (c) The distances between the sessions, and with them every question about time. Perhaps even the order. (d) $30 + 14 = 44$, so one event is missing. Search for it: which run, which time? Often, it's the first or the last one of a recording. (e) Probably not. Before, it was µV, and now it's volts: a factor of a million. But check that the unit is written beside it.

## 6. Bad channels

**6.1** (a) None. The loud one has $z = 2.45$, and the dead one −0.7. (b) The median is 20.5. The distances are 0.5, 1.5, 1.5, 0.5, 2.5, 0.5, 20.4 and 139.5, so the MAD is 1.5. With the factor 1.48, one robust spread is 2.2. So the dead channel has $z = -9.2$, and the loud one $z = 63$. (c) Downward, there isn't much room: a spread can't be less than zero. Use the logarithm, because then "200 times smaller" is as far away as "200 times larger". (d) The first one has more hum (4 against 1). The second one has the larger ratio (0.5 against 0.1). Check the electrode of the second one. Its own signal is weak compared with the hum, and that's typical for a bad contact. (e) $0.02/(0.02 + 0.98 \cdot 0.02) = 51$ %. Even with such a good rule, every second flag is a false alarm.

**6.2** (a) The two electrodes are connected by gel (a bridge), or the same channel was saved twice. (b) The person moved, or somebody touched the cable or the reference. It's not the channels. (c) Somebody has already filtered the hum out of this recording. "Can't be tested here." (d) The cable was out, or the amplifier was switched off. A real signal always moves a little.

## 7. The same tomorrow

**7.1** (a) After "doubles": $294 - 12 = 282$, but 281 came out. And 281 come out of "convert", but only 279 arrive at "too short". (b) Both are losses without a reason. Start with the first one, because everything after it depends on it: compare the lists of ids before and after this step. (c) $281 \le 294$ is true. Anything can vanish, and the check stays happy. Better: "in = out + number of ids in the list of removed ones", and "the ids that come in are the same that came out of the step before". (d) Harmless: the rows have another order, or the file contains the time. Not harmless: some *values* differ, for example because of a random number without a fixed start. (e) So that no result from last week can be mistaken for a new one. If a step fails, its result is missing, and you notice it.

## 8. The leaflet

**8.1** (a) For example: "In ten people, more hum went along with more rejected trials (r = 0.5), but with so few people, the true value could be anywhere between −0.2 and 0.9." (b) About 20. There, the range begins at 0.07. (Exactly: from 16 on.) (c) "You have 10 people and not 140. The runs of one person are alike. Calculate one value per person." (d) For example: "80 % of the recordings come from one museum and were made with the same device" and "small bells from private houses are almost missing". (e) For every question about bells *in general*, for example "how loud are church bells on average?"

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) CC0 and CC BY: 180 recordings. (2) These 180 plus the 70 with CC BY-SA: 250. CC0 and CC BY allow being passed on under CC BY-SA. (3) Yes, as a collection of separate works, if each file keeps its own licence. Then every user has to look at the licence of each recording and fulfil it. That's allowed, but it's inconvenient. (4) The ones with CC0 and CC BY. CC BY-SA would also be possible, but then the company must share its changes under the same licence. CC BY-NC isn't possible without asking. (5) The column with the licence of each recording.

**2.3** (1) Nobody ever gets through. 100 requests arrive at the same time, the server is only busy with refusing, and after one second, all 100 come back. After 400 seconds, there were 40,000 requests. (2) There are only about 1,100 requests, but still nobody gets through. (3) After about 28 seconds, everybody is done, with about 390 requests in total. (4) They're polite, but all in the same rhythm. They wait longer and then knock on the door at the same moment again. What helps isn't the waiting, but the *different* waiting.

**3.2** (1) At least $48/300 = 16$ %, at most $(48 + 60)/300 = 36$ %. Everything in between is possible. (2) People with a phone probably never thought about the number of microphones and left the field empty. (3) Open 20 of the 60 recordings at random and count the channels. That takes less than an hour and narrows the range down a lot. (4) At least three: from the 240 to the 300, from this library to all bell recordings, and from a description that somebody typed in to the truth.

**4.2** (1) 48,000, 60 Hz, "R8". (2) 48,000, 60 Hz, "unknown". (3) For all recordings that don't have a value of their own further down. The danger: the entry changes, but the files don't. Afterwards, every time and every frequency is wrong by 9 %. (4) If the value really belongs to a single recording (for example the device or the length), or if single files are often passed on alone. Then they lose everything that was written at the top.

**5.2** (1) See the table. (2) 83, 17 and 3 %. In a small study, almost everybody is unique. (3) 89 % of the left-handed people in 100, while it's 38 % on average. Whoever belongs to a small group is found first. In a dataset about a rare disease, one more detail is often enough. (4) For example, only two or three groups of ages, without sex and handedness.

**6.3** (1) Mean and standard deviation: about half of the bad ones, no false alarm. Median and MAD: 95 %, with 0.3 false alarms per recording. With logarithms: all three, with 0.1 false alarms. (2) The dead one. The loud channels blow up the spread, and zero is never far enough away from the mean. (3) Only the one with logarithms (97 %). The mean finds nothing any more, and the simple robust rule loses most of the dead channels. (4) All of them fail. If the majority is broken, "like the others" means "broken". Then you need a comparison from outside, for example typical values of other recordings.

**7.2** (1) The files of the folder were read in another order. Sort by name. (2) Chance without a fixed start, for example in an ICA or when drawing trials. Set a seed and write it down. (3) Another number of processor cores or another version of a library for matrices. Compare with a tolerance. (4) An old result is still there. Delete everything at the beginning of each run. (5) The report contains the date or the time. Leave it out of the comparison.

**8.2** (1) In about 52 % of the cases. (2) In 5 %, as it should be. (3) Then the recordings of one tower resemble each other less, and each one brings more that's new. With a variance of 3 within a tower, it's 13 %. (4) For example: "If you ask ten people for the way and each of them answers 14 times, you've still only asked ten people."

## Extra hard

**2.4** (1) It crashes between T and S. The id is ticked off, the result was never saved, and the recording is skipped from now on. (2) It crashes between S and T. The result is there, but it isn't ticked off, so it's saved again. (3) Between two separate steps, there's always a moment for a crash. After it, exactly one of the two is done. If it's T, something is missing, and if it's S and saving means adding, something is there twice. (4) After the crash, the same file is simply written again with the same content. Twice has the same result as once. (So "at least once" plus "idempotent" looks like "exactly once".) (5) Write into a temporary file first, and rename it to the final name when it's complete. Renaming either happens or it doesn't. Half files have a different name and are deleted at the start. (6) Both take the same next id and do the work twice, or one reads the list while the other one is changing it. They need a place where an id can be *reserved* in a single step, for example a database, or a fixed split such as "even and odd ids".

**5.3** (1) A shift changes the days of the week. All sessions must have been on working days before. Of the seven possible values of "shift modulo 7", only those are left that put all sessions on Monday to Friday. You only learn this remainder, not the number itself. (2) Each further session on another day of the week excludes more shifts. With eight sessions, mostly all five working days are used, and then there's only one possibility. (3) One distance: with 30 possible values and 100 people, about four people have the same one. So you have a chance of one in four, and together with age or sex, you're often done. Both distances: 900 combinations, and in 88 % of the cases, your colleague is the only one. (4) It protects against somebody who looks up a date (in a calendar, in the access log of the building). It doesn't protect against somebody who knows the *pattern*. (5) Only give the distances in groups, for example "1 to 7 days, 8 to 14 days, more", and no dates at all. Or publish only the finished table with accuracy and group, and give the recordings to researchers who sign a contract.

**6.4** (1) The mean is $a/n$. The sum of the squared distances is $a^2 (1 - 1/n)^2 + (n - 1) a^2/n^2 = a^2 (n - 1)/n$. Divided by $n - 1$, the variance is $a^2/n$, and the standard deviation $a/\sqrt{n}$. So $z = (a - a/n)/(a/\sqrt{n}) = (n - 1)/\sqrt{n}$. The $a$ is gone. (2) $(n - 1)/\sqrt{n} \gt 3$ is true from 11 channels on. With up to 10 channels, the rule can never raise an alarm. (3) Half of all values. So the MAD reaches from the median to the 75 % quantile, and that's 0.6745 standard deviations. $1/0.6745 = 1.4826$. (4) The median survives until just below one half. The mean doesn't even survive a single one. If 5 of 8 channels crackle with about the same spread, they're the majority: the median is one of them, and the three good channels are flagged. (5) Both are 0. Then the program divides by zero, and all good channels have an infinite $z$. So first remove flat channels by an absolute limit (for example 0.1 µV), then calculate the median of the rest, and raise a special alarm if too many were flat.

**8.3** (1) F. The numbers fit ($300 - 6 - 12 - 9 = 273$), every loss has a reason, and the authors say in which direction the gap pulls their result. (2)
- *A:* Without the names, there are still dates, ages and the signals themselves. And consent is always necessary.
- *B:* No licence means no permission.
- *C:* With 8 channels, one outlier can reach at most 2.47 standard deviations. The check can't fail.
- *D:* More likely, the hum had been filtered out of this recording.
- *E:* 140 runs are treated like 140 people. With r = 0.55 and 10 people, the range is about −0.1 to 0.9.
- *G:* The validator checks the form. It doesn't notice swapped labels.
- *H:* Twenty requests per second and no waiting after a failure: that's how you get blocked, and it harms others.

(3) Break a channel on purpose, for example by multiplying it by 1,000, and see that the rule stays silent. (4) A. What's on the internet has been copied, and you can't take it back.
