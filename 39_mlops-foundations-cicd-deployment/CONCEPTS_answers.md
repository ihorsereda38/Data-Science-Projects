# 39 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. Because you chose it for that very reason. Among 50 attempts, the one in front is usually also one that had luck with this data.
2. If you run it twice, the result is the same as if you'd run it once.
3. The same as for 30. It ends up in the same leaf.

## 1. The lab notebook

**1.1** (a) The data had changed in the meantime, the seed was different, or a library had a new version. (Or the code for the preparation was different.) (b) Two things: you forget what doesn't work and try it again in three months. And you no longer know how many attempts the winner was chosen from, so how much luck was involved. (c) Run 6: 4.7 minutes on the training data, but 24.7 in the practice exam. (d) Then it's no longer a final exam, because it helped to choose. The best of 50 looks better than it is. (e) With another library version, on another computer, or when calculating on several cores at once. And if the seed is fixed somewhere, that's exactly the information that belongs in the entry.

## 2. The shelf

**2.1** (a) The version is the jar with its contents, and it never changes. The label says what the jar is used for at the moment, and it can move. (b) First, move the label back to version 3, so that there's good bread again. Second, look in the diary in peace and quiet to see what went wrong. (c) The way back: version 3 is no longer what it was when it was good. And all the old entries in the diary that say "version 3" now mean something different. (d) You can't say that, because the exams were different. Let both take the one from June. (e) Nothing at all. They keep using version 3, and nobody notices.

## 3. The hatch

**3.1** (a) 422, 500, 200 and 404. (For the missing model, there's also the more precise 503: "not ready right now".) (b) The answer looks sensible, but it belongs to another kitchen. A crash is noticed immediately, and this isn't noticed for weeks. (c) Don't reject it, because this kitchen really exists. Better an answer with a warning, "outside of my experience", and a note in the diary, so that there are such loaves in the next training. (d) The bakery can't do anything with it. It doesn't know which field is wrong. And if it was the form, it should be 422 and not 500. (e) Send the same 1,000 forms through both, and compare the results number by number. Even better: don't have it twice at all.

## 4. Tests

**4.1** (a) Unit, integration, integration. (b) None of them. In all four cases, there's an answer. (c) More kilometers: cheaper. Newer: more expensive. (d) Because mistakes love the limits: somebody writes "less than" instead of "less than or equal to". (e) You know that everything you've thought of works. You don't know whether the predictions are good, and you don't know what you haven't thought of.

## 5. The box

**5.1** (a) The image can be started ten times. The container contains the changes since this morning. (b) The program, and everything above it: the libraries and the model, so more than 180 seconds. Better: empty kitchen, libraries, model, program. Then it's only the last step. (c) It disappeared together with the old container, unless it was stored outside. (d) No. It's still in the layer below. Build the image without it, and change the password. (e) The container can still use something from your computer, such as a shared folder, a setting, or a program that happens to be running there. Only on another computer do you notice it.

## 6. The robot

**6.1** (a) The file is only on your computer, and you forgot to add it to the repository. (b) 0.8⁵ = 33 %. (c) Unit tests (0.3/15 = 0.02 per second), spelling (0.05/3 = 0.017), training (almost 0). The first two are almost equally good, what matters is that the training comes last. (d) It'll turn red every now and then, although nothing is broken. Fix the seed, or measure the spread over several runs and set the limit further away, for example at 88 %. (e) If it checks something that nobody wants any more. Then you delete it, with an explanation. Never just because it's red.

## 7. Delivery

**7.1** (a) The versions of the libraries, if they're fetched on another day, and the kind of processor. (b) It means something different every day. So you don't know which program is really running. (c) In the box: build and deliver a new one. Otherwise: move the label. (d) No. You'd expect 2, and 3 or more happen by chance in about a third of the cases. Keep waiting. (e) With delivery, a human presses the button at the end. Everybody for whom a wrong version is dangerous chooses this, for example a hospital.

## 8. Monitoring

**8.1** (a) It only checks whether somebody answers, and not whether the answer is right. (b) For example: "Did the complaints begin with version 4?" (c) Find out where the questions come from: is it hot, or is somebody measuring in Fahrenheit? Collect true values for these cases, and prepare a new training. Don't wait until the error rises. (d) Mean: (99 · 10 + 5,000)/100 = 60 ms. Median: 10 ms.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) 22.5 minutes, so 1.5 better than it really is. (2) With 5 runs, it's 23.1, and with 100 runs 22.0. The more you try, the luckier the winner. (3) Only in about 30 % of the cases. (4) In about 80 %. The spread becomes smaller by a factor of √5. (5) If the settings hardly differ, more repetitions. Few candidates, well measured.

**2.2** (1) v3 (looked at 9:00), v3 (also 9:00), v4 (9:30), v4 (10:00, and the label was still there), v3 (10:30). (2) From 9:30 to 10:30, so one hour, but not at the same time as the label. (3) Look in the diary: each answer contains the version. It says v3. So the boss is wrong, and you have to look for another reason. (4) It would have answered with v3 all day, and a program that was restarted at 9:30 would stay on v4. So the bakeries would have different versions. (5) For example, a second hatch that tells the program to look at the shelf right now. Or it looks every minute, which costs a little more.

**3.2** (1) 200. (2) Both can be justified: convert it to lower case and answer, or 422 with the list of allowed words. Just decide on one and write it down. (3) 422: "`starter_percent`: between 5 and 50 expected, got 0.2". Somebody probably meant 20 %. Without the lower limit, nobody would notice. (4) 200, with a warning that the model has never seen anything like it. (5) Many libraries secretly turn the text into a number. That's fine here, but it should be your decision and not a coincidence. (6) 422: "`salt_percent` is missing". (7) 500 or 503. The bakery did nothing wrong. (8) You may ignore it. But rejecting it has an advantage: if somebody misspells an *optional* field, they find out.

**4.2** (1) (i) None, if the noted example happens to have the normal amount of salt! (ii) D. (iii) B and C: the model now gets values around 75, so it always answers 3.2 hours, and warmer is no longer shorter. (iv) C, because 5.54 becomes 6. B also, if both temperatures fall into the same hour. (v) B, and D as well. (2) Mistake (ii), only by D. (3) A direction: "more salt takes longer". (4) Because C asks exactly the one question that the service can answer. (5) The one with four. Asking the same thing 300 times isn't 300 questions.

**5.2** (1) From bottom to top: base, libraries, model, instructions, program. So sorted by how often something changes. (2) Libraries: 198/30 = 6.6 s. Model: 18/7 = 2.6 s. Instructions: 3 s. Program: 20 · 2 = 40 s. Altogether, it's 52 seconds. (3) Every change of the program then also triggers the 180 seconds: 20 · 182 s, so about an hour. (4) With every new box, 400 MB have to be sent to thirty bakeries. And the model and the program change independently of each other. (5) The first layer is different every time, so *everything* above it is built again every time.

**6.2** (1) 0.99¹⁰⁰ = 37 %. (2) About 19 per day. (3) A test is only red if it fails three times in a row: one in a million. With 100 tests, that's practically never. (4) 1 − 0.2³ would be the chance if it failed in 20 % of the cases and one green were enough: 99.2 %. (5) It buys you peace and quiet, and it costs you exactly those mistakes that only show up sometimes. And those are the most difficult ones to find. Better: repair the flaky tests. Until then, put them on a separate list with a date, and count how often they're red.

**7.2** (2) From 6. Then a good version is stopped in only 1.6 % of the cases. (From 5, it'd be 5.2 %.) (3) In 56 %. (4) 500 questions: alarm from 10, found in 93 %. 1,000: from 16, 99.8 %. 2,000: from 29, practically always. (5) After 200 questions, you find it in 8 % of the cases, and after 2,000, in only 60 %. A canary sees disasters, but not small deteriorations. For these, you need a longer comparison, for example both versions on the same questions.

**8.2** (1) Mean 39 ms, median 20 ms. (2) 0.95¹⁰ = 60 %. (3) The mean falls to 29.5 and 29 ms, so it's almost the same. But nobody notices 10 ms, and everybody notices it if 400 ms become 200. (4) The model is only loaded with the first question. So load it at the start, ask it a noted example once, and only then report "I'm ready". (5) At the bakery, there's also the way through the network and the time spent in the queue. The program only starts its clock when it gets going.

## Extra hard

**1.3** (1) The measurement is the truth plus an independent error. So its variance is τ² + σ², and the covariance with the truth is τ². The regression line of the truth on the measurement has the slope covariance/variance, and it goes through the point (24, 24). With normal distributions, this line is the best estimate. (2) The slope is 0.25/0.89 = 0.28. So 24 − 0.28 · 2 = 23.4 minutes. (3) No. If you know x, it doesn't matter why you looked at this setting. The formula has already taken the luck out. (A simulation confirms it: winners with 22.0 have a true value of 23.4 on average.) The mistake only happens if you take the 22.0 at face value. (4) If τ is large compared with σ, the settings really differ, and you can see it. Then it's worth searching. If τ is small, you're choosing luck. Then measure better first. (5) The public leaderboard is the measurement. Whoever's at the top there is usually good *and* was lucky. On the private one, the luck is distributed again.

**4.3** (1) For example $h = 5.54 \cdot 2^{-(T - 24)/1000}$, as long as the noted example is at 24 °C. The answer is between 0 and 48, a tiny bit shorter when it's warmer, and exactly right for the example. But it's practically always 5.5 hours, no matter what the starter and the flour are. (Test D only checks the doorkeeper.) (2) Take a function that looks up the noted examples in a list and says 1 hour for everything else. There are infinitely many possible forms, but your list is finite. (3) The directions. Each one applies to infinitely many pairs of questions, and you can choose new ones at random each time. Nobody can learn that by heart. But they only say *where to*, and not *how far*. So you need both. (4) The function from 1 now fails, because it's bad on real loaves. But the mean error depends on the 200 loaves, so the test can turn red by chance. (5) For example 23 + 3 · 0.8, so about 25.5 minutes. Then there's practically never a false alarm, and you notice a deterioration of 3 to 4 minutes. With a limit of 30, you'd only notice it at 7.

**6.3** (1) $t_1 + (1 - p_1) t_2 + (1 - p_1)(1 - p_2) t_3$. (2) Everything before and after is the same. For i before j, the pair costs $t_i + (1 - p_i) t_j$, and the other way round $t_j + (1 - p_j) t_i$. The first one is smaller exactly when $p_i t_j \gt p_j t_i$, so when p/t is larger for i. (3) Every order that isn't sorted contains two neighbors in the wrong order. If you swap them, it gets faster. So an unsorted order can never be the best. (4) 0.02, 0.0125, 0.0022, 0.0002: it's already sorted. 5 + 0.9 · 20 + 0.675 · 90 + 0.54 · 240 = 213 seconds. (5) Then you wait for at most 240 seconds instead of 355, and a red light appears as soon as the first step fails. That's better if your time is more expensive than the machines. What you lose: the image is built even if there's only a comma missing.

**7.3** (1) In both cases, one side sends a name that the other one doesn't know, and there's a 422 in many bakeries. (2) Step 1: the service understands both names. Step 2: the bakeries update, whenever they like. Step 3: the service forgets the old name. (3) The old service only works with old bakeries. The service with both names works with all of them. The new service only works with new bakeries. So at every moment, you have to be in the middle row, as long as there's a mixture. (4) When nobody has sent the old name for two weeks. For this, the diary has to contain which name was used. (5) Step 3 is always harmless, because you then go back to "both". Step 1 is only harmless as long as no bakery has updated yet.

**8.3** (1) D. It's clear which program and which model are running, what was tested is what's delivered, and they've practiced the way back. (2)
- *A:* The best of 200 was also lucky. Only a fresh exam shows how good it really is.
- *B:* The service gives a plausible answer, although the most important information is missing, and nobody finds out.
- *C:* Tests only check what somebody has thought of. Whether the predictions are good is shown by the error on new days.
- *E:* This way, real mistakes that only occur sometimes get through as well, and everybody learns to ignore red.
- *F:* It's alive. That doesn't mean it's right.
- *G:* Summer is easier than the flu winter. These are two different exams.
- *H:* Then there's no way back, and nobody knows what "version 1" meant in March.

(3) The mean error per week: the truth is known after one day, so you only have to put it next to the answer from the diary. (4) Both predict the same days, for example last winter and this summer. Or the old one keeps calculating in the background without anyone using its answers.
