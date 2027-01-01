# 16 — Concepts: The control room of a cable car (dashboards)

Companion to [the brief](16_eeg-bci-monitoring-dashboard.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

A dashboard is a picture that somebody uses to decide something. So this project is half about people (what do they see, and what do they do then?) and half about signals that arrive in small pieces. For the second half, you need [B01, Sections 7 to 9](../B01_signals-dsp-fundamentals/CONCEPTS.md) (filters, delay, causality), and for the results [project 09, Sections 3 and 5](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md) (chance, comparing two decoders) and [B04, Section 8](../B04_motor-imagery-bci-csp/CONCEPTS.md) (bits).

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
| 1 Audiences | Who looks, and what do they decide? | key numbers, limits of attention | 1 |
| 2 Structure | What comes first? | overview, filters, wireframe | 2 |
| 3 Overview page | How do you see the bad one at once? | colour, position, status | 3 |
| 4 Drill-down | What's wrong with it? | scales, thinning out points | 4 |
| 5 Replay | What if data comes in pieces? | filter memory, delay, queue | 5 |
| 6 Comparison | Which program is better? | pairs, chance line, mixing | 6 |
| 7 Speed | Why is it slow? | profile, cache, summary | 7 |
| 8 User test | Can somebody else use it? | tasks, watching, one change | 8 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | – | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | 3.2 | **Milestone 3** |
| 4 | §4 | 4.1 | – | **Milestone 4** |
| 5 | §5 | 5.1 | 5.2 | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | – | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ A filter computes $y[n] = 0.9 y[n-1] + 0.1 x[n]$. The input is always 10. Which output do you expect after a long time?
2. ✏️ 16 sensors: 15 of them show about 13, and one shows 95. What's the mean? Does it describe any of the sensors?
3. ✏️ Two decoders were tested on the same nine people. Why do you compare the differences per person, and not the two means?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Pages for one glance | Few, *Information Dashboard Design* | the chapters on common mistakes and on what the eye sees |
| Honest pictures | Tufte, *The Visual Display of Quantitative Information* | Chapters 2 and 4 |
| Position, length, colour | Cleveland & McGill (1984) | the ranking in the middle of the paper |
| User tests | Krug, *Rocket Surgery Made Easy* | the whole book, it takes two hours |

---

# Part B — Concepts

**The example.** A cable car goes up a mountain. It hangs on 16 pillars, and on each pillar, a sensor measures how strongly the rollers shake. In the control room sits Rosa. She has to notice when something goes wrong, while the cabins are moving. Next door, Paul compares two computer programs that predict from the shaking when a roller has to be replaced. He has the records of nine cable cars.

Rosa is the person who runs an EEG recording, and the pillars are her electrodes. Paul is the researcher, his programs are decoders, and his nine cable cars are nine participants. Both look at the same data. But they need two completely different pages.

---

## 1. Who looks, and what do they decide?

*prepares **Milestone 1***

### 1.1 A number that changes nothing

**The question.** The system measures about forty things: shaking, temperature, wind, power, number of cabins, and so on. Which of them belong on Rosa's screen?

Most people start with the data: *what do we have?* Turn it around and start with the decisions. What can Rosa do? She can slow the cable car down, stop it, or send a mechanic to a certain pillar. That's all. So for each number, ask:

> "If this number were twice as high, what would you do differently?"

If the answer is "nothing", it doesn't belong on her page, no matter how interesting it is. The number of cabins sold this year is important for the director. For Rosa, it's wallpaper.

Numbers that lead to a decision are called **key performance indicators**, KPIs. The word sounds like business, but the idea is simple: a KPI is a question from a certain person with an answer that changes what they do.

### 1.2 What makes a number good?

Look at four drafts for Rosa's first number:

| Draft | Problem |
|---|---|
| "Mean shaking: 18" | 15 pillars at 13 and one at 95 also give 18 |
| "3 warnings" | of how many, and since when? |
| "Quality index: 0.73" | nobody knows what 0.73 means |
| "Pillar 7: seven times as strong as usual" | none |

The last one is good because it says *where*, and because it contains a **comparison**. A number without a comparison is only a number. So a good KPI has a name that everybody understands, a unit or a "of how many", something to compare it with, and a time ("in the last 10 seconds").

And be careful with means. If something is only bad when *one* part is bad, show the worst one and not the average. A chain isn't as strong as its average link.

### 1.3 Why so few?

People can keep about four things in mind at the same time. A page with 30 numbers isn't 30 times as useful. It's a puzzle, and Rosa has to solve it every time she looks up. While she's searching, she overlooks the one thing that matters.

That's why leaving something out is the main work here. It hurts, because you know how much work is behind every number. But you don't throw it away. It moves to another page, where somebody can find it if they need it.

### 1.4 When a number becomes a goal

One warning. The director announces: "Whoever has the fewest warnings per month gets a bonus." What happens? The warnings will decrease. Perhaps the rollers are better. Or somebody has raised the limit.

As soon as a number is rewarded, it's no longer a good measurement, because people change the number and not the thing. That's **Goodhart's law**. So ask for each KPI: how could somebody make this number better without making the thing better? If you find an easy way, put a second number beside it that would get worse.

**In BCI:** the person at the recording needs to know *now* whether an electrode is bad, because they can only repair it now. The researcher needs to know half a year later whether a decoder is better. And there's Goodhart as well: "share of accepted trials" looks great if nobody rejects anything.

**🔒 Milestone 1 — your two audiences.** For both of them: which three decisions can this person make while looking at your page? Which number leads to which decision? Write down what each KPI is compared with. Then cross out until at most six are left, and write one sentence on why the last one that you crossed out had to go. And how could each KPI become better without anything getting better?

**A reviewer would ask:** "What does the operator do differently because of this number?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — Rosa has six candidates: (i) number of cabins on the way, (ii) pillars that shake more than three times as much as usual, with their names, (iii) mean shaking of all pillars, (iv) wind at the top station, compared with the limit for stopping, (v) kilometres since 1987, (vi) seconds since the last signal from each pillar. (a) Which ones lead to a decision? (b) Why is (iii) dangerous? (c) What does (vi) protect against? (d) The team is rewarded for a small (ii). Name a way to improve this number without repairing anything. (e) Which of the six belong to Paul's page?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. What comes first?

*prepares **Milestone 2***

### 2.1 From the mountain to the screw

**The question.** Rosa has five numbers, a map of the pillars, curves, spectra and a list of old repairs. In which order should she see them?

In the order in which the questions come up in her head:

1. *Is something wrong?* One look, one second.
2. *Where?* Pillar 7.
3. *What is it?* The curve and the spectrum of pillar 7.

There's a short rule for this by Ben Shneiderman: **overview first, then zoom and filter, then details when somebody asks for them.** Each page answers one question and leads to the next one. Going deeper into the data by clicking is called **drill-down**.

If you put all three levels on one page, they disturb each other. The spectrum is only interesting if you already know that something is wrong with this pillar.

### 2.2 Where the eye begins

In languages that are written from left to right, people begin in the upper left corner. So the most important thing is there, and it's big. What belongs together stands close together, and there's empty space between the groups. You don't need boxes and lines for this, because distance alone is enough.

A test that takes three seconds: show somebody the page for three seconds and take it away. Ask: "Was everything all right?" If they can't say it, the overview isn't an overview.

### 2.3 Filters are promises

At the top, Paul chooses "only winter". Then everything on the page has to change. If one chart still shows the whole year, without saying so, the page is lying. So for every filter, settle three things:

- **What does it change?** Everything on the page, or only one chart? If it's only one, it has to be *at* this chart.
- **Can you see it?** Two weeks later, somebody opens the page and is surprised at the small numbers. In the title, it must say: "only winter, 212 days".
- **Does it stay?** If Paul clicks from the overview on cable car 5, "only winter" should still be active. Otherwise he compares two different things without noticing.

And think about the empty case. What does the page show if no day fits to the filter? An empty chart looks like "nothing happened". A sentence like "No days with these settings" is honest.

### 2.4 Paper is faster than code

A **wireframe** is a drawing of the page with boxes instead of charts. It takes ten minutes, and nobody is sad when it's thrown away. In code, the same idea takes three hours, and after three hours, you love it. That's the whole reason for drawing first.

And you can already test paper. Put the sheet in front of somebody and say: "Find out which pillar is broken. Point with your finger to where you'd click." When the finger hesitates, you've found a problem for the price of a sheet of paper.

**In BCI:** the lab assistant has one hand on the gel syringe and looks at the screen from two metres away. This alone decides about the size of the letters.

**🔒 Milestone 2 — your pages.** For each page, write down the one question that it answers. Where does the eye go first, and what stands there? Which filters are valid for all charts, and where can you see which ones are active? What stays when somebody goes from the overview to the detail and back? Then test the paper version with somebody before you write code.

**A reviewer would ask:** "How many clicks are there between 'something is wrong' and 'this is the reason'?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — (a) Sort these into the three levels: spectrum of pillar 7, "2 of 16 pillars need attention", map of the pillars with their status, raw curve of the last ten seconds, list of the last repairs on pillar 7. (b) Paul's page has the filter "cable car". It changes three charts, but the big number at the top still counts all cable cars. Which mistake will somebody make? (c) Name two ways to repair it. (d) After choosing "cable car 4, August", the page is white. What should it show? (e) Why is the paper test valuable *before* you've learned the tool?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 (Part D).

---

## 3. How do you see the bad one at once?

*prepares **Milestone 3***

### 3.1 What the eye finds without searching

**The question.** 16 pillars, and one is broken. How do you draw it so that Rosa sees it *before* she starts searching?

Imagine a page full of black letters, and one of them is red. You see it immediately, no matter whether there are 20 or 200 letters. Now imagine that you have to find a `Q` among many `O`s. That takes longer, and with every additional letter, it takes even longer. So there are a few properties that the eye checks everywhere *at the same time*: colour, size, direction, and place. Everything else, you have to search for.

But this only works as long as there's *one* exception. If the page has red, green, yellow, blue and purple tiles, nothing stands out any more. So: **everything that's fine is quiet and grey. Colour is for the thing that needs attention.**

### 3.2 Numbers with positions, kinds with colours

How well do people read a value from a picture? Researchers have tested this, and the order is always similar. Best are **positions** on a common scale, then lengths, then angles and areas, and at the end shades of colour. You see that one dot is a bit higher than another one. But "this blue is 15 % darker" can't be seen by anybody.

So use position if somebody should compare *numbers*. Use colour if they should tell apart *kinds*: good, bad, unknown.

💡 A bar says its value with its *length*. So it has to begin at zero. If the axis begins at 74, a bar for 76 looks twice as long as one for 75. With dots, this problem doesn't exist, because a dot only has a position.

### 3.3 What a colour means

About one in twelve men can't tell red and green apart well. For them, your traffic light has two lamps of the same colour. So never use colour alone: add a symbol, a word, or another shape.

And a colour must have *one* meaning in the whole dashboard. If red means "broken" on the first page and "program A" on the second one, then program A looks broken. Write a small list: which colour stands for what. It's three lines, and it saves you from this mistake forever.

### 3.4 A table or a map?

You can draw the 16 pillars as a simple grid of tiles or as a map of the mountain. What does the map tell you in addition? *Who stands beside whom.* If pillars 7, 8 and 9 are shaking, the cause is probably the cable between them. In the grid, you might overlook this.

But some maps fill the area between the points with smooth colours. That looks beautiful, and it has a price: these colours were never measured. Somebody has calculated them from the neighbours. And a single broken sensor becomes a big coloured cloud, as if the whole slope were shaking. So for the question "which one is broken?", single points are more honest than a painted surface.

### 3.5 From a number to a status

Somewhere, a limit has to decide: fine or not fine. Three things go wrong here.

**The lamp flickers.** The limit is 5, and the value of pillar 3 is moving around 5. In a simulation, the lamp switched 88 times in ten minutes. After an hour, Rosa no longer looks at it. The remedy is to use *two* limits: it turns on above 6, but it only turns off again below 4. In between, it stays as it was. This is called **hysteresis**, and with it, the lamp only switched 16 times. (Your fridge does the same, otherwise it would start every few seconds.)

**Silence looks like peace.** The cable of pillar 12 is broken, and nothing arrives any more. No shaking, no warning, so the tile is grey and everything seems fine! "No data" must be a status of its own, and it has to look different from "fine".

**Too many alarms.** You have 32 sensors, and each is checked once per second. A false alarm happens only once in 1,000 checks. That sounds good, but it makes 115 false alarms per hour. People who are warned all the time stop reacting. That's called **alarm fatigue**, and it's a serious problem in hospitals.

**In BCI:** the map of the electrodes on the head is the most important picture for the operator. Neighbours tell you something here as well: three bad electrodes in a row on the forehead are often sweat, and a whole bad half of the head is often the reference or a plug.

**🔒 Milestone 3 — the overview page.** Which status does your page know, and what does each one look like without colour? Where do your limits come from (from your report of project 15, or by feeling)? What does a tile show if the data is missing? What changes when somebody chooses another person or run, and how does one see what's chosen? Then do the three-second test.

**A reviewer would ask:** "What does your page look like if a channel sends nothing at all?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Rosa's page uses red, orange, yellow, green and blue for five levels of shaking. Most of the day, 14 tiles are green and 2 are yellow. What's wrong, and what would you do? (b) Two bars show 92 % and 94 % on an axis that begins at 90 %. How many times longer does the second one look? (c) 20 sensors are checked every two seconds, with a false alarm in 0.5 % of the checks. How many false alarms are there per hour? (d) For which question is the map better than the grid, and for which one is it the other way round? (e) Someone draws the map with smooth colours. Pillar 7 is broken. What does Rosa believe?

**✏️ Exercise 3.2** · *Milestone 3 · quick* — The lamp turns on above 6 and off below 4. The values are 4.5, 5.5, 4.8, 6.2, 5.5, 4.8, 5.3 and 3.9, and at the beginning, the lamp is off. (a) When is it on? (b) How often does it switch, and how often would it switch with a single limit at 5? (On if the value is above 5.)

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.3 and 🔥 3.4 (Part D).

---

## 4. What's wrong with it?

*prepares **Milestone 4*** · 🔁 *Answer review question Q08 first, if it's still open.*

### 4.1 The scale decides what you see

**The question.** Rosa opens three pillars and sees three curves that look equally lively. But the sensor of pillar 2 has been dead for an hour. Why doesn't she see it?

Because the program stretched every curve until it filled its lane. That's what most plotting tools do by default. A dead sensor still delivers a tiny electronic noise, and stretched a hundred times, this noise looks like a signal:

![The same three curves twice. On the left, each curve is stretched to fill its lane, and all three look alive. On the right, they share one scale, and the second one is a flat line.](img/scale.svg)

With the same scale for all, it's obvious. So here's the rule: **if you want to compare, share the axis.** And write the scale beside it, for example a small bar with "50 µV". It should only change if somebody asks for it, and then visibly.

But what if one channel is so loud that all others look flat on the common scale? Then cut it off at the edge of its lane and mark it. Its exact height isn't interesting anyway.

### 4.2 More points than pixels

Ten seconds at 250 values per second are 2,500 points. The picture is 500 pixels wide. So five points share each column of pixels. What should the program draw?

The simplest idea is to take every fifth point. This has two consequences, and both are bad for Rosa:

- **Spikes vanish.** A crackle that lasts only one sample is hit with a probability of 1 in 5. In four of five cases, the curve looks clean.
- **Hum vanishes.** Now you only have 50 values per second. A hum of exactly 50 Hz is caught at the same point of its wave every time, so you see a straight line. That's aliasing from [B01, Section 2](../B01_signals-dsp-fundamentals/CONCEPTS.md), and this time, *your own picture* causes it.

A better idea: for each column, find the **smallest and the largest** value and draw a line between them. Now no spike can get lost, and a hum appears as a broad band. The picture is as fast as before, and it's honest.

💡 For calculations, the same rule holds: never throw points away for speed without a filter. Otherwise the spectrum gets peaks that don't exist.

### 4.3 A spectrum needs a neighbour

The spectrum shows at which frequencies a pillar shakes. Two details decide whether anybody can read it.

First, the power at 1 Hz can be a thousand times larger than at 50 Hz. On a normal axis, you see one mountain on the left, and the rest is a flat line. On a **logarithmic** axis, every step up means "ten times as much", and the small peaks become visible.

Second, one curve alone says nothing. Is this peak normal? Rosa can't know. So draw the usual range of all good channels as a grey band behind it. Then a glance is enough: the curve leaves the band at 50 Hz. Comparison again!

### 4.4 Since when?

Finally, draw the quality over time, for example one value for each minute. Then you see whether the electrode was bad from the beginning, got worse slowly (the gel is drying), or jumped at 14:32, when somebody moved the cable. Each of these stories leads to another repair.

How long should the pieces be? Short pieces show exactly when it happened, but the curve trembles. Long pieces are calm but blurred. You know this trade-off from Welch's method.

**In BCI:** with this page, you answer the question "can we keep this recording?" in a minute instead of an hour. It's the page you'll use most yourself.

**🔒 Milestone 4 — the detail page.** Which scale do your raw curves have, and can one see it? How many points do you draw per pixel, and what happens with a spike of one sample? (Put one into the data and look whether your page shows it.) What's your spectrum compared with? Which length do you choose for the pieces over time, and why?

**A reviewer would ask:** "Could a dead channel look alive on this page?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — You show 30 seconds at 250 samples per second on 600 pixels. (a) How many samples share one column? (b) You draw only every 12th sample. A crackle lasts 3 samples. How likely is it that you see it? (c) How many values per second are left, and up to which frequency can the picture show a wave correctly? (d) How do you draw it so that the crackle is always visible? (e) A channel is stretched to fill its lane. Its highest value is 0.4 µV. What would a label on the axis have saved Rosa from?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. What if the data comes in small pieces?

*prepares **Milestone 5***

### 5.1 The conveyor belt

**The question.** Until now, every recording was finished, and you could look at it from the beginning to the end. Rosa can't do that. Her data is being created right now. What changes?

You never have the whole signal. You get a small packet, a **chunk**, for example 100 ms long. With 250 samples per second, that's 25 values per channel. Calculate something, show it, and then the next one is already there. It's like a conveyor belt: you can't look ahead, you can't stop it, and you have to be finished with one parcel before the next one arrives.

### 5.2 A filter has a memory

Take the simplest filter that smooths a signal. Each new output is 90 % of the *previous output* and 10 % of the new input:

$$y[n] = 0.9 y[n-1] + 0.1 x[n]$$

Suppose that the input has been 10 for a long time. Then the output is also 10: $0.9 \cdot 10 + 0.1 \cdot 10 = 10$. Everything is calm.

Now the next chunk arrives, and your program calls the filter function again. The function knows nothing about the past, so it starts with $y = 0$. The outputs are 1, 1.9, 2.7, 3.4, … and after ten values, it has climbed to 6.5. Then the next chunk arrives, and it starts at zero again:

![A flat blue line at 10 for the filter that remembers. Below it, ten orange curves in one second. Each climbs from 1 to 6.5 and then jumps back.](img/restart.svg)

The input is a flat line, and the output has a *rhythm*. With 100 ms chunks, it has exactly 10 waves per second. And now think of your project: you're looking for the rhythm of the motor cortex around 10 Hz!

I tried it with simulated EEG. An electrode had an offset of 20 µV, which is small in practice. The band filter was restarted in every chunk. The power at 10 Hz was **33 times** as large as with a correct filter, and there were more false peaks at 20 and 30 Hz. You'd discover a wonderful mu rhythm, and it would come from your own program.

The remedy: what the filter remembers (its **state**) has to be saved at the end of a chunk and given to the next one. For our small filter, it's a single number, the last $y$. For a real band filter, it's a few numbers per channel. Each channel needs its own.

There's a wonderful test for this, and it can really fail: filter the whole recording in one go, and filter it again in chunks. Both results must be *exactly* equal, for every chunk length. In my simulation, the difference was 0.0.

💡 And the very first chunk? At that moment, there's no past. The filter needs some time to settle. So either start with a state that fits to the first value, or don't show the first second.

### 5.3 How old is what you see?

Rosa's screen says: "processing time: 30 ms". Is she looking at the present?

No. Follow a single shock on its way to her eyes:

| Station | Time |
|---|---|
| waiting until its chunk is full | up to 100 ms |
| calculating | 30 ms |
| delay of the filter | 60 ms |
| band power over the last 500 ms: the middle is that old | 250 ms |
| drawing | 50 ms |
| **together** | **up to 490 ms** |

So it's half a second, although only 30 ms were measured. The largest part isn't the computer, but the *window*. If you want to be faster, a better processor hardly helps. A shorter window does, and the price is a more restless value. That's why you have to know all stations, and say clearly which ones your number contains.

### 5.4 Keeping up

A chunk lasts 100 ms. What if the calculation takes 120 ms? Then you lose 20 ms each time. That sounds harmless, but the delay adds up: after one minute, the picture is 12 seconds behind, and it gets worse all the time.

So the calculation has to be faster than the chunk. But "on average" isn't enough. Suppose that it needs 80 ms on average, but irregularly: sometimes 20, sometimes 300. Whenever one chunk takes too long, the next ones have to wait in a line, like at a supermarket checkout. In a simulation with an average of 80 ms, half of all chunks were shown after more than 145 ms, and every twentieth one after more than 600 ms. With an average of 50 ms, every twentieth one took longer than 190 ms.

Two rules follow from this: leave plenty of room, and don't report the mean but the slow cases: the **95th percentile** ("95 % of the chunks were faster than …") and the maximum.

### 5.5 A calm number from a wild one

The power in a single chunk jumps around a lot. You need an average over the last moments. One way is a window, for example the last ten chunks. Another one is the small filter from 5.2, now used for the power:

$$P_\text{new} = (1 - \alpha) P_\text{old} + \alpha \cdot p$$

$p$ is the power of the newest chunk, and $\alpha$ says how much you believe it. With $\alpha = 1$, only the newest chunk counts, and the number trembles. With a small $\alpha$, it's calm but slow. You can calculate how slow: the values are on average $(1 - \alpha)/\alpha$ chunks old. And it's as calm as the mean of $(2 - \alpha)/\alpha$ independent values. With $\alpha = 0.1$, that's as calm as 19 values, and 9 chunks old, so 0.9 seconds.

Calm *and* fresh at the same time isn't possible. That isn't a weakness of the program. It's the same trade-off as with every average.

**In BCI:** this is the step from analysis to a real interface. If the feedback comes one second late, people have trouble learning to control it, because they no longer know which thought caused it.

**🔒 Milestone 5 — the replay.** What does your filter have to remember, for how many channels, and where do you store it? How do you prove that your chunks give the same result as the whole recording? Measure the time per chunk. Which stations are included, and which ones aren't? Show the 95th percentile and the maximum as well. How old is the mu power on your screen all in all? And what happens if you take chunks of 20 ms or 500 ms: what gets better, and what gets worse?

**A reviewer would ask:** "Is there a peak in your live spectrum at one over the chunk length?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — The filter is $y[n] = 0.8 y[n-1] + 0.2 x[n]$, and the input is always 5. (a) Which value does the output have in the long run? (b) The filter starts at 0 in each chunk of 4 values. Calculate the four outputs. (c) The chunks are 50 ms long. At which frequency does the false rhythm appear? (d) The calculation takes 55 ms per chunk. How far behind is the picture after five minutes? (e) Somebody reports: "Latency 12 ms." Which three questions do you ask?

**✏️ Exercise 5.2** · *Milestone 5 · quick* — The chunks are 100 ms long. (a) $P_\text{old} = 20$, the newest chunk has 60, and $\alpha = 0.2$. What's the new value? (b) How old is the value on average, in milliseconds? (c) You'd like to be twice as fast. What happens to the trembling?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.3, 🔥 5.4 and 🔥 5.5 (Part D).

---

## 6. Which program is better?

*prepares **Milestone 6***

### 6.1 Nine lines instead of two numbers

**The question.** Paul compares the old and the new program on nine cable cars. On average, the old one is right in 74 % of the cases and the new one in 76 %. Should they switch?

The two means can come from completely different stories:

![Three charts. On the left, only the means, 74 and 76. In the middle, nine lines that all rise a little. On the right, nine lines that cross wildly, four rising and five falling.](img/pairs.svg)

In the middle, the new program is a little better *everywhere*. That's a clear result ($p = 0.004$ with the paired test from [project 09, Section 5](../09_bci-decoder-evaluation-cross-validation/CONCEPTS.md)). On the right, it's much better for some and much worse for others, and on average, nothing can be said ($p = 0.5$). But this story is the more interesting one: *why* does it fail for five of them?

If you only show the means, nobody can see which story is true. So connect the two points of each person with a line. That's all it takes.

### 6.2 The line that isn't at 50 %

Every chart with accuracies needs a line for "nothing but luck". With two classes, many people draw it at 50 %. But a coin often gets more than half of the answers right. The limit that only 5 % of all coins reach depends on the number of trials: with 40 trials, it's 65 %, with 80, it's 60 %, and with 288, it's 55 %.

So if your people have different numbers of trials, *one* line for all is wrong. Either each group gets its own line, or each person gets a small mark at their own limit.

### 6.3 Apples and pears

Now Paul looks at all results in one pot. Some tests were easy (same season as the training data), and others were hard (another season):

| | easy | hard | all |
|---|---|---|---|
| Program A | 80 % (40 tests) | 60 % (10 tests) | **76 %** |
| Program B | 84 % (10 tests) | 64 % (40 tests) | **68 %** |

B is better in the easy tests *and* in the hard ones, by four points each. But in the last column, A wins by eight! How is this possible? A was mostly tested on easy cases, and B mostly on hard ones. The total doesn't compare the programs any more, it compares the *mixtures*. That's **Simpson's paradox**, and a dashboard with filters is its favourite place to live: one click on "all", and the order turns around.

So never mix within-session and cross-session results in one number. Show them in separate charts, or beside each other with a clear label.

### 6.4 If you click long enough …

Paul's page has filters for four pairs of programs, three seasons and three kinds of pillars. That's 36 views. In each of them, there's a small *p* in the corner. Suppose that no program is better than any other. How probable is it that at least one view shows $p \lt 0.05$? If the views were independent: $1 - 0.95^{36} = 84$ %.

So whoever clicks long enough always finds something. You know this from [project 13, Section 4](../13_hypothesis-testing-ab-and-neural-data/CONCEPTS.md). The remedy here: decide on *one* main comparison before you build the page, and only show a p-value there. Everything else is for discovering ideas, and it should say so.

And show the number of people in every view. With the filter "winter, steep pillars", perhaps only three are left. And three can't prove anything.

**In BCI:** this page is the first figure of your paper. If it shows every person, the right limit and separate regimes, half of all reviewer questions are already answered.

**🔒 Milestone 6 — the researcher page.** What's one point in your chart: a fold, a run or a person? Where's the chance line, and for which number of trials is it valid? How do you keep the regimes apart when somebody chooses "all"? Which comparison did you choose as the main one, and when? And the bits per minute: which trial length did you use, and does it include the pause?

**A reviewer would ask:** "Is the new decoder better for everybody or only on average?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Calculate the mixed accuracy: program A has 82 % in 30 easy and 62 % in 10 hard tests, program B has 85 % in 10 easy and 65 % in 30 hard ones. Who seems to win, and who is better? (b) Which mixed value would *both* have if each of them had been tested on 20 easy and 20 hard cases? (c) A page has filters for 4 datasets, 2 regimes and 3 pairs of decoders. How probable is at least one false "significant" view, if they're independent? (d) One person has 62 % with 40 trials, another one 58 % with 288. Who is above the limit of luck? (e) The means are equal, and all lines cross. What's the next question you'd ask?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 (Part D).

---

## 7. Why is it slow?

*prepares **Milestone 7***

### 7.1 Three borders

**The question.** When Paul changes a filter, the new picture appears after two seconds. Is this bad?

There's an old rule of thumb with three borders. Below **0.1 seconds**, it feels immediate. Up to **1 second**, you notice the delay, but you don't lose your train of thought. From **10 seconds** on, people do something else. At two seconds, Paul tries fewer things. And who tries fewer things discovers less.

### 7.2 Measure first, then repair

Everybody has a feeling for what's slow, and it's usually wrong. So measure first. Each step of the two seconds gets a number (that's a **profile**):

| Step | Time |
|---|---|
| loading the file | 1.4 s |
| calculating | 0.4 s |
| drawing | 0.2 s |

Suppose that you spend a weekend making the calculation ten times as fast. Then it takes $1.4 + 0.04 + 0.2 = 1.64$ seconds. Nobody will notice. But if the file is only loaded once, you're at 0.6 seconds at once.

The general law behind this (**Amdahl's law**): if a part makes up the share $s$ of the time, then you can save at most this share, even if the part becomes infinitely fast. Here, the calculation is 20 %. More than 20 % can't be gained there.

### 7.3 Remembering answers

Why does the program load the same file again and again? Because it forgets everything between two clicks. A **cache** is a notebook: when a question comes up for the first time, the answer is calculated and written down. The next time, it's only looked up.

Two things can go wrong, and both are worse than slowness:

- **The question isn't written down completely.** The cache remembers "band power of person 3". But which frequency band was it? If the band isn't part of the question, Paul gets the old answer for the new band. So everything that changes the answer belongs into the **key**.
- **The answer is out of date.** The file has changed, and the cache doesn't know it. When must an entry be thrown away?

Also keep in mind what a cache does to the numbers. If 90 % of all clicks are answered in 0.02 seconds and 10 % still take 2 seconds, the mean is 0.22 seconds. That sounds like a complete success. But every tenth click still takes two seconds, and Paul remembers exactly those. So report the slow cases here as well.

### 7.4 Calculate at night

Some things never have to be calculated during a click at all. Ten cable cars with 14 recordings each, 64 sensors and 30,000 values: that's 270 million numbers. But for the overview, you only need one row per recording and sensor: $10 \cdot 14 \cdot 64 = 8{,}960$ rows. Calculate this table once, store it, and the page only reads the small one. That's called **pre-aggregation**. You've already built such a table in project 15.

**In BCI:** the operator page has to react at once, because somebody is standing there with a syringe. The researcher page may take a second. So spend your time where somebody is waiting.

**🔒 Milestone 7 — faster.** Which action do you measure, on which computer, and how often? Write down the times of all steps *before* you change anything. Which share does the slowest one have, and what's the most you could gain there? What's in the key of your cache, and when does an entry expire? Then measure again in exactly the same way. Did the slow cases get better as well, or only the mean?

**A reviewer would ask:** "How do you know that the cache never shows an old result?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — A click takes 4.0 s: loading 3.0, filtering 0.6, drawing 0.4. (a) You make the filtering ten times as fast. What's the new total? (b) Instead, the file is loaded from a cache in 0.05 s. What's the total now? Which of the three borders are you close to? (c) How fast could it get at most if you only work on the drawing? (d) The key of the cache is the name of the file. Somebody changes the limits of the filter and sees the old curve. What's missing in the key? (e) In 95 % of the clicks, the cache helps (0.05 s instead of 3.0 s for loading). What's the mean loading time, and which number would you report as well?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Can somebody else use it?

*prepares **Milestone 8***

### 8.1 Watch and be silent

**The question.** You show the dashboard to a friend. "Cool!" they say. Was that a user test?

No, that was politeness. In a user test, somebody gets a **task**, and you watch. A good task has a clear end, and the word on the button doesn't appear in it: not "click on the channel quality map", but "one sensor has a problem. Find out which one, and what's wrong with it."

Then comes the hardest part: say nothing. If the person is stuck, every fibre of your body wants to help. But this moment is exactly what you came for! Ask them to think aloud ("what are you looking for now?"), and write down what happens: where does the eye go first, what do they click on by mistake, how many seconds does it take, and was the answer right?

In the end, one sentence is worth more than any praise: *"Ah, I thought the grey one was the broken one."*

### 8.2 How many people do you need?

Suppose that a problem trips up one person in three (31 %, a much-quoted average). One tester finds it with a probability of 31 %. With five testers, the chance that *all* of them walk past it is $0.69^5 = 16$ %. So five testers find it with 84 %. After that, each further one brings less and less.

But this is only true for *frequent* problems. A problem that hits one person in ten stays hidden in 59 % of the cases with five testers. So "five people found nothing" doesn't mean that there's nothing.

With a single tester, as in your project, you find the big stumbling blocks. That's a lot, and it's far more than none.

### 8.3 One change, and a fresh pair of eyes

Afterwards, you'll have a list of ten things. Change the one that cost the most time, and test again. But not with the same person: they already know where the broken sensor is hiding. If the second attempt is faster, you don't know whether the page got better or the person did.

**In BCI:** this way of working continues in the lab. At some point, a participant will sit in front of your interface. If they don't understand the task, they'll look like a person with bad brain signals.

**🔒 Milestone 8 — the test.** Write down your task and what you'll measure *before* the test: time, wrong clicks, right answer. What did the person do in the first ten seconds? At which place did they hesitate, and what did they expect there? Which change did you make, and which observation led to it? What will you look at to find out whether it helped?

**A reviewer would ask:** "What did you change because of the test, and how do you know that it's better now?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) Rewrite this task so that it gives nothing away: "Click on 'Channel quality' and look for the red field." (b) A problem trips up 31 % of all people. How likely is it that three testers find it? (c) A tester needs 95 seconds. You change the colours, and the same person needs 30 seconds. What have you shown? (d) "What do you like about the page?" Why isn't this a good question? (e) The tester clicks on the title of a chart three times, and nothing happens. What did they expect, and what does this tell you?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. With which question do you decide whether a number belongs on the page? (§1)
2. Why is the mean of all sensors a bad number for an operator? (§1)
3. What are the three steps from the overview to the detail? (§2)
4. Why should the good channels be grey? (§3)
5. What does hysteresis do, and why? (§3)
6. How can a dead channel look alive? (§4)
7. Why isn't it enough to draw every fifth point? (§4)
8. Where does the false 10 Hz rhythm come from, and how do you prove that you don't have it? (§5)
9. Which stations does a signal pass through before somebody sees it? (§5)
10. How can B be better in every group and worse in total? (§6)
11. What belongs into the key of a cache? (§7)
12. Why do you stay silent during a user test? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The wrong reward.** A lab wants better recordings. The boss announces that the team with the smallest share of rejected trials gets a prize.

1. Name three ways to win the prize without better recordings.
2. Which second number would expose each of them?
3. Another lab rewards "hours recorded per week". What will happen there?
4. Design a pair of numbers that's hard to cheat. Explain what's still possible.

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **Repair this page.** An invented page for Rosa looks like this, from top to bottom: the logo of the company, a greeting with her name, a pie chart with the share of each pillar in the total shaking, 16 curves on top of each other in 16 colours, a table with all values of the last hour, and at the very bottom the sentence "Pillar 7 has exceeded the limit."

1. Which decision can Rosa make within three seconds?
2. Find at least five problems and say which rule from Sections 1 to 4 each one breaks.
3. Draw a better page on paper with at most four elements.
4. What do you do with the elements that you've removed?

**💻 Exercise 3.3** · *Milestone 3 · optional* — **The flickering lamp.** Create a quality value that wanders around 5: each second, $q_\text{new} = 5 + 0.9 (q_\text{old} - 5)$ plus random noise with a spread of 0.45.

1. How often does a lamp with a single limit at 5 switch in ten minutes?
2. Now use two limits, 4 and 6, and then 3.5 and 6.5. How many switches are left?
3. What's the price of a wide gap? Let the value really jump to 5.8 and stay there.
4. Another idea: smooth the value first and use a single limit. Compare the two remedies.

**✏️ Exercise 4.2** · *Milestone 4 · optional* · 🔁 — **The vanished hum.** A curve has 1,000 samples per second and shows 4 seconds on 200 pixels. Only the first sample of each column is drawn.

1. How many samples share a column? How many values per second does the picture contain?
2. In the signal, there's a hum of 50 Hz. What does it look like in this picture?
3. In another country, the hum has 60 Hz. What does the picture show now? Why is this especially unpleasant in your field?
4. The window is made a little narrower, to 196 pixels. Suddenly, the hum of 50 Hz becomes a slow wave. Which frequency does it have?
5. Now the smallest and the largest value are drawn for each column. What does the hum look like, and what can you *no longer* see?

**💻 Exercise 5.3** · *Milestone 5 · optional* — **Your own rhythm.** Create 60 seconds of noise with a falling spectrum, 250 samples per second, and add a constant offset of 20.

1. Filter it with a causal band filter, 8 to 30 Hz, in one go, and then in chunks of 100 ms *without* passing on the state. Compare the two spectra.
2. Predict the peaks for chunks of 40 ms and 200 ms, then check.
3. Set the offset to 0. Does the false rhythm disappear completely? Explain what you see.
4. Now pass the state on, and show that the difference to the filter in one go is zero.

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Build the paradox.** You want to show Paul that the order can turn around just by mixing.

1. Program A has the accuracies $a_1$ (easy) and $a_2$ (hard), and B has $a_1 + d$ and $a_2 + d$. A share $s$ of A's tests is easy, and a share $t$ of B's. Write down the difference of the mixed accuracies.
2. From which difference of the shares on does A seem to win?
3. With 20 points between easy and hard and $d = 4$: how different do the shares have to be at least?
4. Which single change in the design of the test prevents the paradox for all values?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Ninety percent.** A page answers from the cache in 0.02 s, and without it in 2 s.

1. Calculate the mean waiting time for hit rates of 0, 50, 90 and 99 %.
2. What are the median and the 95th percentile for 90 % and for 99 %?
3. Paul makes 20 clicks per session. How likely is it that at least one of them is slow, at 90 % and at 99 %?
4. Which of these numbers tells you best how Paul feels?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Two versions.** You have two versions of a page, and eight people are willing to help.

1. Everybody tries version 1 and then version 2, with the same broken sensor. Version 2 is twice as fast. Why does this show nothing?
2. Repair the plan without more people. (There are two things to change.)
3. Version 1 takes 60, 45, 80, 50, 70, 55, 90 and 65 seconds. Version 2 takes 50, 40, 60, 52, 55, 45, 70 and 60. What do you report: two means, or something else?
4. In how many of the $2^8$ patterns of signs is version 1 slower in at least seven cases? What does this tell you?

## Extra hard

**🔥 Exercise 3.4** · *Milestone 3 · extra hard* — **An alarm that one can believe.** 32 sensors are checked once per second. Each check of a healthy sensor is "bad" by accident with the probability $q = 0.05$. An alarm is only raised after $k$ bad checks in a row.

1. Suppose that the checks are independent. Show that there are about $32 \cdot 3600 \cdot (1 - q) q^k$ false alarms per hour.
2. Which $k$ do you need for less than one false alarm per hour? How long does a real failure stay unnoticed?
3. Now reality: bad seconds come in groups. After a bad second, the next one is bad with a probability of 0.8, and on average, still 5 % of all seconds are bad. How many false alarms are there now with the $k$ from question 2?
4. By which factor was the first calculation wrong? Which $k$ would you need now?
5. Someone suggests: "Raise an alarm only if two *neighbouring* sensors are bad at the same time." For which faults is this brilliant, and for which one is it a disaster?

<details>
<summary>Hint</summary>

A run begins with a good second followed by a bad one. For question 3, first find out how probable a bad second is after a good one.

</details>

**🔥 Exercise 5.4** · *Milestone 5 · extra hard* — **Calm or fresh.** You smooth the power with $P_\text{new} = (1 - \alpha) P_\text{old} + \alpha p$. The powers of the chunks are independent, with the same variance.

1. Write $P$ as a sum over all past chunks. Which weight does the chunk have that's $j$ chunks old?
2. Show that the mean age is $(1 - \alpha)/\alpha$.
3. Show that the variance is smaller by the factor $\alpha/(2 - \alpha)$, so it's as calm as the mean of $(2 - \alpha)/\alpha$ chunks.
4. Now compare with a simple mean of the last $N$ chunks that's equally calm. How old is that one on average? What surprises you?
5. A sudden jump happens. Which of the two reaches the new level completely, and after how long? Which one reaches the first half faster?
6. So what would you choose for feedback, and why?

<details>
<summary>Hint</summary>

Geometric series: the sum of all r to the power of j is 1/(1 − r), and its derivative gives you the mean age.

</details>

**🔥 Exercise 5.5** · *Milestone 5 · extra hard* — **The best chunk.** A program needs 30 ms per chunk for the administration, plus 0.2 ms for every millisecond of signal. The chunk is $L$ milliseconds long.

1. From which $L$ on can the program keep up at all?
2. How old is the oldest value of a chunk when its result is finished? Write it as a function of $L$.
3. So which $L$ would be the best? Why would you never choose it in practice?
4. You want the processor to be busy for at most half of the time. Which $L$ is the best now, and how old are the values at most?
5. The measuring device sends its data in packets of 40 ms. Which chunk lengths make sense now?
6. A colleague shortens the administration to 10 ms. Another one halves the 0.2 ms. Who helps you more?

<details>
<summary>Hint</summary>

The age of the oldest value is waiting plus calculating. Keeping up means: calculating takes less time than the chunk lasts.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **The cache that lies.** A function returns the band power of a recording: `power(person, run, band)`. It reads the list of bad channels from a file, uses a global variable for the length of the window, and adds the current value of a slider called "smoothing". Its answers are stored with the key (person, run, band).

1. Name all things that change the answer but aren't in the key.
2. For each one, describe a click sequence after which Paul sees a wrong number.
3. Repair the function in such a way that the key is complete *by design*.
4. The key contains the list of chosen people. Paul chooses "3, 5" and later "5, 3". What happens? Is this an error?
5. The raw file is replaced by a corrected one with the same name. Design a key that notices this, and say what it costs.
6. Two users use the page at the same time, and the global variable is shared by both. What can happen, and why does it never happen in your tests?

<details>
<summary>Hint</summary>

A function whose answer only depends on its arguments can be cached safely. Turn everything else into an argument.

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about an EEG dashboard is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We show 34 numbers on the operator page, so that no information is lost."
>
> **B.** "All channels are green, so all electrodes have good contact. Channel 9 sent no data, and there was no warning."
>
> **C.** "In the replay, a strong 10 Hz rhythm appeared on all channels, including the unused ones. We use chunks of 100 ms. This shows how sensitive our system is."
>
> **D.** "The latency is 18 ms. We measured the time that the filter function needs."
>
> **E.** "Decoder B has 71 % and decoder A 75 % over all tests. A was mainly tested within sessions and B across sessions. So A is better."
>
> **F.** "The filter keeps its state between the chunks. Output in chunks and output in one go were identical for chunks of 20, 100 and 250 ms. The time per chunk of 100 ms was 21 ms in the median and 44 ms in the 99th percentile. The total delay, including chunk, filter and window, is about 0.45 s."
>
> **G.** "We looked at all 48 combinations of the filters. In four of them, B was significantly better than A. We report these four."
>
> **H.** "The same tester needed 80 seconds before the change and 25 seconds after it. So the change made the page three times as fast to use."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For C: with which single experiment would you prove your suspicion?
4. For G: how many of the 48 would you expect by luck alone?

<details>
<summary>Hint</summary>

In C, ask what the unused channels and the chunk length have in common.

</details>
