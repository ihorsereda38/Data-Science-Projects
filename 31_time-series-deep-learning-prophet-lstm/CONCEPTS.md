# 31 — Concepts: How full will the pool be? (Prophet and LSTM)

Companion to [the brief](31_time-series-deep-learning-prophet-lstm.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

In [project 14](../14_time-series-spectral-analysis-neural-signals/CONCEPTS.md), you forecast a series from its own past. Here, two new tools are added: one that mainly looks at the *calendar*, and a neural network with a *notebook*. And there's an uncomfortable question that goes with them: are they really better than "the same as last week"? You need the forecast rules from project 14 (Sections 2 and 9), and the training of networks from [project 20](../20_neural-networks-mnist-digit-classification/CONCEPTS.md).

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
| 1 Diagnosis | Which rhythms are there? | day, week, year, rhythms that depend on each other | 1 |
| 2 Prophet | Can you describe a series with the calendar? | adding up parts, waves, kinks, baseline | 2 |
| 3 Events | What does a holiday change? | own columns, known in the future? | 3 |
| 4 Windows | How does a series become a table? | windows, order in time, gap | 4 |
| 5 LSTM | How does a network remember? | notebook, gates | 5 |
| 6 Horizons | How far can you see? | error per horizon, fading memory | 6 |
| 7 Uncertainty | How sure is the forecast? | quantiles, coverage | 7 |
| 8 Choice | Which model would you use? | fair comparison, effort | 8 |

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

1. ✏️ What does it mean if the autocorrelation at a lag of 7 days is 0.8? (Project 14, Section 1)
2. ✏️ How does walk-forward validation work? (Project 14, Section 2)
3. ✏️ 0.5 is multiplied by itself 20 times. Roughly how large is the result, and why was this a problem in project 20, Section 7.3?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| Forecasting in general | Hyndman & Athanasopoulos, *Forecasting: Principles and Practice*, 3rd edition (free online) | chapters 2, 5 and 12.2 (Prophet) |
| Prophet | Taylor & Letham (2018), *Forecasting at Scale* | section 3 |
| LSTM with pictures | Christopher Olah, *Understanding LSTM Networks* (blog, free online) | all |
| LSTM with details | Goodfellow et al., *Deep Learning* (free online) | chapter 10 |

---

# Part B — Concepts

**The example.** Emil runs an indoor swimming pool, open daily from 6 to 22 o'clock. For each hour, he knows how many people came in, for four years now. He wants to know: how many will come tomorrow, next week, next month? The number of lifeguards depends on it. Too few would be dangerous, too many expensive.

---

## 1. Which rhythms are there?

*prepares **Milestone 1***

### 1.1 Look three times, from different distances

**The question.** Emil has 35,000 numbers. If he draws them all in one picture, he sees a thick blue bar. What's hidden in it?

He has to look from different distances, each time with averages:

- **By hour.** On weekdays, there are two hills: a small one at 8 (people who swim before work), and a large one at 18.
- **By weekday.** From Monday to Friday, about 780 people come per day. At the weekend, it's 1,350.
- **By month.** In December and January, about 1,200 to 1,400 per day. In July, 600, because everybody is at the lake.

So three rhythms are on top of each other: day, week and year. SARIMA from project 14 can only handle *one* of them directly. That's why new tools are needed.

### 1.2 Check it with a number

Pictures can deceive. So Emil also asks: how similar is the series to itself, shifted by some time? That's the autocorrelation from project 14:

| Shifted by | Similarity |
|---|---|
| 1 hour | 0.93 |
| 24 hours | 0.74 |
| 168 hours (one week) | 0.90 |

One week ago is a better adviser than yesterday! That fits: Sunday is followed by Monday, and they have little in common.

### 1.3 Two things that are easy to miss

**Rhythms can depend on each other.** On weekdays, the hill is at 18 o'clock. At the weekend, it's at 14 to 15 o'clock. So there isn't *one* daily rhythm, but two different ones! Whoever draws the average over all days sees a shape that doesn't exist on any day at all. So draw the daily curve separately for weekdays and weekends.

**Waves can grow.** In winter, there are more people, and the difference between full and empty hours is larger as well. Then the rhythm doesn't *add* 50 people, but *multiplies* by 1.5. You can recognize it in the picture when the fluctuations become larger with the level.

And be careful with the year: four years of hourly data look like a huge amount. But for the yearly rhythm, that's only *four* repetitions.

**In BCI:** an EEG also has rhythms at several speeds on top of each other: the fast waves, the slow change of their strength, tiredness over an hour, and the difference between morning and evening. Here as well, you only see each one from the right distance.

**🔒 Milestone 1 — your rhythms.** Which rhythms do you expect before you look? Which ones do you find, and with which number do you confirm them? Does the daily curve look the same on all weekdays and in all seasons? Do the fluctuations grow with the level? How many complete repetitions of the longest rhythm do you have?

**A reviewer would ask:** "Which pattern did you expect and not find?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — An ice cream stand has these averages per hour: weekday 12 o'clock: 10, weekday 17 o'clock: 30, weekend 12 o'clock: 40, weekend 17 o'clock: 60. (a) Does the effect of the hour depend on the kind of day? (b) In a second stand, the numbers are 10, 30, 40 and 120. What's different? Does it add or multiply? (c) The autocorrelation is 0.3 at 24 hours and 0.85 at 168 hours. What do you conclude? (d) Somebody has 14 months of data and writes: "We found a strong yearly rhythm." What do you reply? (e) Draw (or describe) the average daily curve over *all* days of a place where people come at 8 o'clock on weekdays and at 14 o'clock on weekends. Why is it misleading?

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.2 (Part D).

---

## 2. Can you describe a series with the calendar?

*prepares **Milestone 2***

### 2.1 Adding up parts

**The question.** You want to know how many people will come on Saturday, 14 March, at 15 o'clock. You don't know anything about the last few days. What would you say?

You'd put it together: how many come in general at the moment? Plus what Saturdays do. Plus what 15 o'clock does. Plus what March does. That's exactly what Prophet does:

$$y(t) = g(t) + s(t) + h(t) + \varepsilon$$

g is the **trend** (the slow development), s is the **seasonality** (all the repeating rhythms together), h is for special days, and ε is what's left.

Look at what's on the right: only *time*. Not a single earlier number of visitors. That's the big difference from ARIMA. ARIMA asks: "What was it like recently?" Prophet asks: "What does the calendar say?" So if a strange week begins today, Prophet doesn't notice it at all.

### 2.2 How do you describe a shape? With waves

How does Prophet know what a day looks like? It builds the curve from waves, as in B01: one wave with 1 oscillation per day, one with 2, one with 3, and so on. For each, it needs a sine and a cosine, so two numbers. Here's how well K waves describe Emil's Tuesday:

| Waves | Numbers | Average error |
|---|---|---|
| 1 | 2 | 20 |
| 2 | 4 | 10 |
| 4 | 8 | 3 |
| 8 | 16 | 1 |

With few waves, the curve is too smooth, and with many, it can show every corner, and noise as well. By default, Prophet takes 4 for the day, 3 for the week, and 10 for the year.

And now the surprise: each wave is simply a *column* in a table. Prophet looks for the coefficient of each column. So at its core, it's a **linear regression** with a penalty for large coefficients, as you know from project 12. No magic.

### 2.3 The trend with kinks

The trend consists of straight pieces. At 25 possible places, it may have a kink. So that it doesn't bend all the time, each kink costs something, with the penalty from Lasso (project 12, Section 4): most of them stay at exactly zero.

Two things to remember. The possible kinks are only in the first 80 % of the data, so at the end, the trend is calm. And for the future, the last piece is simply *extended with a ruler*. One month ahead, that's fine. Three years ahead, it's a bold claim.

### 2.4 Where adding up fails

Prophet adds the daily curve and the weekday. So Saturday gets the same daily curve as Tuesday, only higher. Is that right?

![Two bar charts of visitors per hour with an orange line for a model that adds up hour and weekday. On Tuesday, the line is a bit too high at noon. On Saturday, the line has its peak at 17 o'clock, but the visitors have theirs at 14 to 15 o'clock, with 160 instead of the predicted 98.](img/shape.svg)

No! At 14 o'clock on Saturday, 160 people really come, and the sum only says 98. Emil would have half the lifeguards he needs, at the fullest hour of the week. The reason is the one from Section 1.3: the daily curve *depends* on the kind of day, and a sum can't represent that.

With Prophet, I've tried it out on Emil's numbers. With the default settings, it was wrong by 25 people per hour on average. With separate daily curves for weekdays and weekends, it was 14. (Prophet calls this "conditional seasonality".) That was the most important improvement of all, and it came from *looking*, not from a better algorithm.

### 2.5 The opponent that everybody forgets

Is 14 good? Or 25? Emil compares with the simplest thing he can think of: "the same hour last week". This is wrong by 14 people.

So the finished, famous program with default settings was clearly *worse* than copying! And even the improved one was only as good. That's why every forecast needs a **baseline**, before you write down a single other number. And all of them have to be tested in the same way: train on the past, forecast the next piece, move on, as in project 14.

**In BCI:** the same trick is used to describe brain signals: "response to the picture + response to the button + slow drift". Each part is a set of columns in a regression. And the same trap is waiting: if the responses influence each other, a sum doesn't describe them.

**🔒 Milestone 2 — your first forecast.** What does your baseline look like, and how wrong is it? Do the parts that Prophet draws match what you saw in Milestone 1? Where are the errors largest: at which hour, on which day? Is there a pattern that a *sum* can't represent? Does Prophet forecast values that can't exist? How many starting points does your walk-forward test have?

**A reviewer would ask:** "By how much does it beat 'the same as last week'?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — A model adds up: trend 50, weekday (Monday −10, Saturday +20), hour (8 o'clock +5, 15 o'clock +15). (a) What does it forecast for Monday 8 o'clock and Saturday 15 o'clock? (b) In truth, 60 people come on Monday at 8, 40 on Monday at 15, 30 on Saturday at 8, and 110 on Saturday at 15. Show that *no* choice of weekday and hour values can add up to these four numbers exactly. (c) What would you change in the model? (d) A baseline has an error of 20, Prophet one of 18. Is Prophet good? What else would you like to know? (e) Last week, the heating was broken, and only half as many people came. How do Prophet and "the same as last week" react to this?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 💻 2.2 and 🔥 2.3 (Part D).

---

## 3. What does a holiday change?

*prepares **Milestone 3***

### 3.1 A column of its own

**The question.** On 1 May, Emil's model is completely wrong every year. It says "Thursday", but everybody behaves as if it were Sunday. What can you do?

You give the day a column of its own: 1 on this holiday, 0 on all the others. The coefficient then says by how much this day differs from a normal one. Prophet can also include the days before and after, for example for Christmas.

It's simple, but there's a catch. How often has 25 December happened in the training data? Three times. So this coefficient is estimated from *three* examples. That's why there's a penalty here, too, so that it doesn't follow every coincidence.

### 3.2 Measure where it should help

Emil adds five holidays to his calendar model and measures the average error. It falls from 13.0 to 12.4 visitors. That's disappointing, isn't it?

Not if you look closely:

| | Without holidays | With holidays |
|---|---|---|
| on holidays | 55 | 18 |
| on all other days | 12.6 | 12.4 |

On the holidays, the forecast has become *three times* better. But they're only 5 of 365 days, so they disappear in the average. And these are exactly the days on which Emil needs the forecast most urgently! So always measure an improvement at the place where it should have an effect. But be honest as well: in the test year, there were only 3 to 5 of these days. A handful of days is thin evidence.

### 3.3 Do you already know it tomorrow?

Besides holidays, you can also add other numbers, called **regressors**. In summer, the temperature is important. With it, the error falls to 11.7. Great?

Stop. Which temperature did Emil use? The *measured* one, from the day that was to be forecast. But in reality, he doesn't know tomorrow's temperature yet! He only has the weather forecast, and that's wrong too. So 11.7 is a result from a world with a crystal ball.

For each regressor, ask: **do I know this value at the moment when I make the forecast?**

- Holiday, school vacation, opening hours: yes, years in advance.
- Own advertising campaign: yes, if it's planned.
- Temperature, price, number of competitors: no. Here, you need a forecast for the regressor, and you should test with *this* one.

**In BCI:** you know exactly when a picture appeared on the screen. That's a perfect "holiday calendar". So you can estimate the brain's response with a column per point in time after the event, even if the responses to two events overlap.

**🔒 Milestone 3 — your events.** Which special days are in your data, and how often does each of them occur in the *training part*? How large is the improvement on these days, and how large on all others? For each regressor: when is its value known? If not in advance, how do you simulate what you'd really have known? Is there an event that isn't in any calendar (a breakdown, a lockdown), and what do you do with it?

**A reviewer would ask:** "Could you really have made this forecast on the evening before?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) On 5 of 365 days, the error falls from 50 to 15, and on the others it stays at 10. Calculate the average error before and after. (b) Why is the average a bad measure here? (c) A model has a coefficient of its own for 30 different special days, and each occurs twice in the training. What do you fear, and what helps? (d) Sort into "known in advance", "only with a forecast", and "not at all": sunset, number of ill employees, school vacation, rain, yesterday's visitors (for a forecast 7 days ahead). (e) Somebody uses "number of sold sandwiches" as a regressor and gets an almost perfect forecast of visitors. What's going on?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How does a series become a table?

*prepares **Milestone 4***

### 4.1 A window that moves

**The question.** A neural network wants examples: input and correct answer. But Emil only has one long row of numbers. How do you get examples out of it?

You cut them out. Lay a window over the series: the first 168 hours are the input, the next 24 are the answer. That's example 1. Then move the window by one hour: example 2. And so on. From three years (26,280 hours), you get 26,280 − 168 − 24 + 1 = 26,089 examples.

Two decisions are in there. How long is the look back (the input)? It should cover the important rhythms, so at least a week here. And how far do you look ahead (the **horizon**)? That depends on what Emil needs the forecast for.

### 4.2 Never shuffle

![Timeline with three parts: training, validation and test. In each part, there are windows, consisting of a long blue piece (what the model sees) and a short orange piece (what it has to forecast). The training windows are shifted against each other and overlap. Between the parts there are gaps.](img/windows.svg)

Look at two neighboring windows. They share 167 of their 168 hours! If you shuffled all the windows and dealt them out at random, then for almost every test window, there would be a near twin in the training. The network would only have to *remember*, not forecast. The result would be wonderful and worthless.

So you first cut the *time* into three pieces: early for training, later for validation, the latest for the test. Only then do you cut out the windows within each piece. Be careful at the borders: a training window whose *answer* reaches into the validation period gives away what you're going to ask later. The simplest protection is to leave a **gap** there.

*Within* the training part, the order in which the windows are shown doesn't matter. There, you may shuffle. What's forbidden is mixing across the borders.

### 4.3 The scale comes from the past

Networks like small numbers. So you subtract the mean and divide by the standard deviation (or use the minimum and maximum). Both are calculated *only from the training part*. Because if Emil's pool gets much fuller next year, then the mean of the whole series would already give this away.

There's a consequence: in the test part, scaled values may appear that were never there in training, for example 1.3 with a scale from 0 to 1. That's not a mistake, it's reality. But a network has never learned what to do there, and often forecasts poorly.

### 4.4 Fewer examples than you think

26,089 examples sound like a lot. But they overlap so much that there are really only about 156 different weeks in there. For a network with 20,000 weights, that's very little. Keep this in mind when you wonder why the large network isn't better.

**In BCI:** that's the classic mistake with EEG. You cut a trial of 4 seconds into overlapping windows of 1 second and shuffle them. Then pieces of the *same* trial are in the training and in the test, and the accuracy is fantastic. There are published papers with this mistake. (Project 09, Section 2.)

**🔒 Milestone 4 — your windows.** How long are your look back and your horizon, and why? How many windows do you get, and how many *independent* ones would you guess? Where are your borders, and how large is the gap? How do you prove that no test value appears in a training window? On which data is the scaler fitted? How do you test your window function with a tiny series whose answer you know?

**A reviewer would ask:** "Show me the last training window and the first test window, with dates."

**✏️ Exercise 4.1** · *Milestone 4 · core* — (a) The series is 1, 2, 3, …, 10. The input has 4 values, the answer has 2. Write down all the examples. How many are there? (b) Give a formula for the number with N values, input L and horizon H. (c) The training ends at position 6 of this series, and the validation begins at 7. Which training windows would be a leak if you first cut and then split? (d) You shuffle all the windows of a year with hourly data (input 168) and put 20 % into the test set. What's the probability that at least one of the two direct neighbors of a test window is in the training? (e) The scaler was fitted on the whole series, which has a strongly rising trend. What does the network find out in this way?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.2 (Part D).

---

## 5. How does a network remember?

*prepares **Milestone 5***

### 5.1 Reading hour by hour

**The question.** You could simply give all 168 numbers to a normal network at once. But then it would have to learn separately for each position what a peak means. Is there something better for series?

A **recurrent network** reads the series the way you read a sentence: one hour after the other. After each hour, it has a **state**, a list of numbers that summarizes what it has read so far. The new state is calculated from the new hour and the old state, always with the *same* weights:

$$h_t = \tanh(W x_t + U h_{t-1})$$

So $x_t$ is the new hour, $h_{t-1}$ the old state, and W and U are the weights.

It's elegant, but it's forgetful. In each step, the old state is multiplied by something. If this factor is 0.8, then after 24 hours, only $0.8^{24} = 0.005$ is left of a memory. What happened last week is completely gone. And during the training, the message "you should have paid attention last week" fades in just the same way. You know this from project 20, Section 7.3: the vanishing gradient.

### 5.2 A notebook

The **LSTM** (long short-term memory) solves this with a simple idea: the network gets a *notebook*, in which something stays until it's crossed out on purpose.

![Diagram of an LSTM cell. A thick horizontal line is the notebook. The forget gate acts on it with a multiplication, and the input gate with an addition. The output gate reads from the notebook and gives the answer. All three gates receive the new hour and the last answer.](img/cell.svg)

In each hour, the network makes three decisions. Each one is a number between 0 and 1, a **gate**:

- **Forget gate** f: how much of the old note stays? 1 means everything, 0 means cross it out.
- **Input gate** i: how much of the new thing is written down?
- **Output gate** o: how much of the notebook is said out loud right now?

Written as a formula, with c for the notebook and g for the suggestion of a new note:

$$c_t = f_t \cdot c_{t-1} + i_t \cdot g_t$$

An example. The notebook says 3.0 ("it's a full week"). The gates are f = 0.9 and i = 0.5, and the suggestion is 1. Then the new entry is $0.9 \cdot 3 + 0.5 \cdot 1 = 3.2$.

Why does this help? Because there's a *plus* in the formula. If f is close to 1, the note is carried on almost unchanged. With f = 0.999, 85 % of it is still there after a week. And nobody has to set these gates by hand: they're small networks themselves (sigmoid of the new hour and the last answer) and learn when it's worth remembering.

Do you remember the detour from project 20 (residual connections)? It's the same trick, only along time instead of through the layers.

### 5.3 Forecasting several hours

At the end, the network has read 168 hours, and its state contains a summary. How do 24 forecasts come out of it?

- **All at once:** a last layer with 24 outputs. Simple and robust.
- **Step by step:** forecast one hour, feed it back in as if it were true, and then the next. This fits every length, but mistakes feed on themselves (Exercise 5.2).

### 5.4 A sober look

I trained a small LSTM with 21,000 weights on Emil's pool. After 150 steps, it was at its best, and after that it only memorized. The result: an average error of 10.2. A good calendar model (one that multiplies instead of adding) reached 10.9, and the same one with a look at yesterday 8.3 to 10.6.

So the network was good, but not superior, although it was by far the most work. With about 130 weeks of training data, that's no surprise. Networks become strong when there are *many similar series*: a thousand pools instead of one.

**In BCI:** recurrent networks are used where a lot of data comes from the same person. In 2021, a person with paralysis wrote 90 characters per minute by *imagining* handwriting, decoded by a recurrent network from electrodes in the brain. But with the short EEG recordings that you usually have, simpler methods are often just as good.

**🔒 Milestone 5 — your LSTM.** How many weights does your network have, and how many windows are there? What do the training and validation curves look like, and when do you stop? Can your network memorize ten windows perfectly? (If not, there's a mistake somewhere.) Does it beat the baseline from Milestone 2? Do you get the same result with another random seed?

**A reviewer would ask:** "What has it learned that the calendar didn't know already?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — (a) The notebook contains 2. The gates are f = 0.5 and i = 1, and the suggestion is −1. What's the new entry? (b) Which values of f and i mean "don't change anything", and which mean "start again with the new thing"? (c) A simple recurrent network has the factor 0.9 per step, and an LSTM has f = 0.99. How much of a memory is left after 24 and after 168 steps? (d) An LSTM with n inputs and m memory cells has $4 \cdot ((n + m) \cdot m + m)$ weights. Where does the 4 come from? Calculate for n = 10 and m = 48. (e) You have 800 training windows. What do you think of this size?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 and 🔥 5.3 (Part D).

---

## 6. How far can you see?

*prepares **Milestone 6***

### 6.1 One number isn't enough

**The question.** "The model has an average error of 10." For tomorrow or for in four weeks? Is that even a difference?

Emil measures the error separately for each horizon:

![Line chart of the mean error against the days ahead, from 1 to 28. "Same hour last week" rises from 14 to 17. "Calendar" is flat at about 11. "Calendar plus yesterday" begins at 8 and rises to about 11 within ten days, and then lies on the calendar line.](img/horizon.svg)

Three lines, three characters:

- **The calendar** is always equally good (about 11). It doesn't look at the last days at all, so it doesn't matter to it how far away they are.
- **The calendar with a look at yesterday** is clearly better for tomorrow: 8.3. If more people came yesterday than usual, then there will probably be more tomorrow as well. But this advantage fades. After ten days, both lines are the same.
- **Copying last week** is the worst, and it slowly gets even worse.

If Emil had only reported the average over 28 days, he'd have missed the most important thing: for tomorrow, the look at yesterday is worth it. For next month, it's useless.

### 6.2 Why does the memory fade?

Yesterday, 20 % more people came than the calendar says. How much of this is still there later? On Emil's data, it looks like this:

| Days later | Left over |
|---|---|
| 1 | 75 % |
| 2 | 62 % |
| 3 | 50 % |
| 7 | 18 % |
| 14 | 0 % |

Whatever the reason was (a flu wave, a closed pool next door), after two weeks, nothing of it is left. So *no* model in the world can use yesterday to say something about the day in a month. What remains then is the calendar. And a part of the error never disappears, not even for tomorrow: if 58 people come on average, it's sometimes 50 and sometimes 66, just by chance. With Emil, this alone makes up 5.8.

### 6.3 Comparing fairly

- **Same starting points.** All models have to forecast from the same days. Otherwise, one gets the calm weeks and the other one Christmas.
- **The right measure.** The mean absolute error (MAE) is easy to understand: "wrong by 10 people". The percentage error (MAPE) breaks down when the true value is close to zero: if 1 person came and you said 3, that's an error of 200 %.
- **Relative to the baseline.** An error of 10 sounds good or bad, depending on the pool. So divide by the error of "the same as last week": 8.3/14.3 = 0.58. So you need only 58 % of the error. This is called a **skill score** (or MASE, if you divide by the baseline's error on the training data).

**In BCI:** a decoder for a cursor has to look ahead a little, because measuring and calculating take time. 100 milliseconds ahead works well, one second hardly, because people change their minds. So here as well, each horizon has its own error.

**🔒 Milestone 6 — your horizons.** Which horizons are important for the use, and why? How does the error of each model grow? From which horizon on does one model overtake another one? How many starting points do you have per horizon, and how uncertain are the numbers? Does the error also depend on the hour at which the forecast is made?

**A reviewer would ask:** "For which horizon would you use which model?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — Errors for 1, 7 and 30 days ahead: model A 5, 11, 20. Model B 9, 10, 11. Baseline 12, 12, 15. (a) Which model is the best for which horizon? (b) Calculate the average of each over the three horizons. What does it hide? (c) Calculate the error relative to the baseline for A and B. Where is A worse than the baseline? (d) Which of the two probably looks at the last values, and which one mainly at the calendar? (e) The true values are 0, 2 and 100 visitors, and the forecasts are 2, 4 and 90. Calculate the MAE. Why can't you calculate the MAPE?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 💻 6.2 and 🔥 6.3 (Part D).

---

## 7. How sure is the forecast?

*prepares **Milestone 7***

### 7.1 One number is a half-truth

**The question.** "On Saturday at 14 o'clock, 160 people will come." Should Emil plan for exactly 160? What if it's 220?

An honest forecast gives a range: "With a probability of 90 %, between 110 and 215." This is called a **prediction interval**. Whether it's right can't be checked on one single day. But on many days, it can: of 100 such intervals, about 90 should contain the truth. This share is the **coverage**.

### 7.2 Right on average, wrong everywhere

Emil takes the simple way: he looks at the errors of last year. 90 % of them were smaller than 29.5 people. So he always writes "forecast ± 29.5". In the next year, he checks:

| Forecast | Share inside the interval |
|---|---|
| below 30 people | 100 % |
| 30 to 60 | 99.5 % |
| 60 to 120 | 87 % |
| above 120 | 63 % |
| all together | 92 % |

Altogether 92 %, so nearly perfect! But look at the rows. In quiet hours, the interval is ridiculously wide (20 ± 29.5?), and in full hours, where it's about safety, it misses more than every third time. Too wide and too narrow balance each other out.

So always check the coverage in *groups*: full and empty hours, near and far horizons, holidays. Prophet has the same problem on Emil's data, because it assumes the same spread everywhere. (And note: its default interval isn't 90 or 95 %, but 80 %.)

### 7.3 Teach the network to be cautious

How do you get a network to give a limit that's only exceeded in 10 % of the cases? With a clever loss. Imagine that Emil pays for every mistake, but not equally:

- If *more* people come than he said, it costs 0.9 per person.
- If *fewer* come, it only costs 0.1.

What will a clever Emil do? He'll prefer to say a higher number, until both risks are balanced. And this is exactly the case when only in 10 % of the cases more people come. This loss is called **quantile loss** or **pinball loss**. For the quantile q, with the truth y and the forecast f:

$$L = \max\big(q (y - f), (q - 1)(y - f)\big)$$

With q = 0.9, the truth 120 and the forecast 100, it costs $0.9 \cdot 20 = 18$. If the truth is 80, it costs $0.1 \cdot 20 = 2$. So if you train a network with two outputs, one with q = 0.05 and one with q = 0.95, you get a 90 % interval. And it can be wide at noon and narrow in the evening.

### 7.4 The other way: many opinions

With **Monte Carlo dropout**, you leave the dropout from project 20 switched on when forecasting, and ask the network 100 times. Each time, other cells are missing, so you get 100 slightly different answers. Their spread says how unsure the *network* is.

But careful: this is only *half* of the uncertainty. Even if the network knew everything, sometimes 50 and sometimes 66 people would come. This noise doesn't appear in the spread of the opinions. So these intervals are usually much too narrow if you don't add the noise.

**In BCI:** a decoder that says "left, but I'm not sure" can wait for another second. But this only helps if its certainty is *right*. And here as well: check it per person. 90 % on average can mean 99 % for one and 70 % for another.

**🔒 Milestone 7 — your intervals.** What share of the true values lies in your 90 % interval, altogether and in meaningful groups? How uncertain is this share itself, if neighboring hours aren't independent? How wide are the intervals? (100 % coverage is easy, if they're infinitely wide.) Which part of the uncertainty does your method capture, and which one not? How do you explain a deviation?

**A reviewer would ask:** "Where does your interval fail, and would that be dangerous?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) The forecast is 50, and the truth is 70 once and 40 another time. Calculate the pinball loss for q = 0.9 and for q = 0.5. (b) What's the loss with q = 0.5, except for a factor? (c) Of 200 independent intervals of 90 %, 172 contain the truth. Is that still compatible with 90 %? Calculate the standard error $\sqrt{0.9 \cdot 0.1 / 200}$. (d) Model A has a coverage of 91 % with an average width of 80 people, and model B has 90 % with a width of 45. Which one is better? (e) A model always says "between 0 and 10,000". Which coverage does it have, and what does this tell you?

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.2 and 🔥 7.3 (Part D).

---

## 8. Which model would you use?

*prepares **Milestone 8***

### 8.1 More than one column

**The question.** You now have a table with three models, several horizons and intervals. Which one wins?

The smallest error is *one* argument. In reality, others count as well:

- **Can you explain it?** "Saturdays bring +60, holidays +40" can be understood by everybody. The state of an LSTM can't.
- **What does it cost?** Training time, running time, and above all your time when it breaks in a year.
- **What happens if something changes?** A new opening time is one line with Prophet. An LSTM has to see months of new data first.
- **Is there missing data?** Prophet simply skips gaps. ARIMA and LSTM need a complete series.
- **How many series?** With a single pool, the simple model often wins. With a thousand of them, one network for all can be worth it.

And there's always a fourth option: take the average of two models. If their errors are different, they partly cancel each other out (project 17, Section 8).

### 8.2 How sure is the winner?

If one model has an error of 10.2 and another one 10.9, is that a real difference? The errors of neighboring hours depend on each other. So calculate the difference *per day or per week*, and look at how much it fluctuates from week to week. If model A wins in 30 of 52 weeks, that's hardly more than a coin toss.

And did you choose the winner on the same data on which you report its error? Then the number is a little too good (project 17, Section 9).

**In BCI:** you'll make the same decision between LDA and a deep network. In large comparisons, the simple methods do remarkably well, especially with little data per person. "We also tried a simple method" belongs in every paper.

**🔒 Milestone 8 — your recommendation.** Is there a winner for all horizons? Is the difference larger than the fluctuation from week to week? For which user and which decision is your recommendation made? What does your table say about the effort? What would have to change for you to recommend something else?

**A reviewer would ask:** "Why don't you simply use the baseline?"

**✏️ Exercise 8.1** · *Milestone 8 · quick* — Errors per week (A, B): (10, 12), (9, 10), (14, 11), (10, 11), (8, 10), (15, 12), (9, 11), (10, 12). (a) Calculate both averages. (b) In how many weeks does A win? (c) Can you say that A is better? (d) In weeks 3 and 6, there were holidays. What do you learn from this, and what would you recommend?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Do it, then Part C. Optional practice for later: 8.2 and 🔥 8.3 (Part D).

💡 *For the set-up:* install Prophet into an environment of its own. Its default intervals have 80 % (`interval_width`). Holidays and additional columns have to be given for the future as well, otherwise it stops with an error.

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. Why isn't one plot of the whole series enough for a diagnosis? (§1)
2. What does it mean that two rhythms depend on each other? (§1)
3. Which information does Prophet use that ARIMA doesn't, and the other way round? (§2)
4. Why is Prophet basically a linear regression? (§2)
5. Why may the average error hardly change, although the holidays have improved a lot? (§3)
6. Which question do you have to ask for each regressor? (§3)
7. Why mustn't you shuffle the windows before splitting? (§4)
8. How does the LSTM prevent its memory from fading? (§5)
9. Why does the error of some models grow with the horizon, and not that of others? (§6)
10. An interval has the right coverage on average. Why can it still be useless? (§7)
11. Which part of the uncertainty does Monte Carlo dropout miss? (§7)
12. When would you recommend the simpler model, although it has the larger error? (§8)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.2** · *Milestone 1 · optional* — **The unfair month.** On weekdays, 800 people come, and on weekend days 1,300. Nothing else has an influence. January has 31 days with 10 weekend days, and March has 31 days with 8.

1. Calculate the average number of visitors per day for both months.
2. What would somebody claim who only looks at the monthly averages?
3. How do you remove this effect before you look for a yearly rhythm?
4. In some years, Easter is in March, and in others in April. Why is this a problem for a model that describes the year with waves?

**💻 Exercise 2.2** · *Milestone 2 · optional* — **Building a day from waves.** Invent a daily curve with 24 values: 0 at night, and a narrow peak of 100 at 8 o'clock (for example 30, 100, 40 at 7, 8 and 9 o'clock).

1. Describe it with K = 1, 2, 4, 8 and 12 waves (a linear regression with sines and cosines of the periods 24, 12, 8, … hours). Draw the results.
2. What happens at night, where the true value is 0? Why?
3. From which K on is the peak at least 80 high?
4. Now add random noise and only use 5 days for fitting. Is more always better?
5. What does this tell you about a model whose curves look "too round"?

**✏️ Exercise 3.2** · *Milestone 3 · optional* — **The crystal ball.** A forecast for an outdoor pool uses the temperature. With the *measured* temperature, the error is 20, and without any temperature 35. The weather forecast for the next day is good, but for the day in 10 days, it's hardly better than the average of the month.

1. Which error do you expect with the weather forecast, for 1 day and for 10 days ahead? Give a range and explain.
2. How would you have to build the test so that it shows the truth?
3. The model was trained with the measured temperature and is now used with the forecast one. Why could it be better to train with old *forecasts* as well?
4. Name a regressor in your favorite field that looks great in the test and isn't available in reality.

**✏️ Exercise 4.2** · *Milestone 4 · optional* — **How much gap?** You forecast 24 hours ahead from 168 hours. The training ends on 31 December at midnight.

1. Which is the first input window that contains no training hour at all? When does its *answer* begin?
2. Is it a leak if the input of a test window contains hours from the training period? Distinguish input and answer.
3. When *is* it a leak? Give an example with the answer of a training window.
4. Why do some people leave a gap even if there's no overlap at all? Think of the fading memory in Section 6.2.
5. How large would you choose the gap for Emil's pool?

**✏️ Exercise 5.2** · *Milestone 5 · optional* — **Mistakes that feed themselves.** The truth doubles in each step: 1, 2, 4, 8, 16. Your model has learned "times 1.9".

1. Forecast four steps, each time feeding in your own forecast. What's the error in each step?
2. Now forecast each step from the *true* previous value. What are the errors now?
3. Which of the two corresponds to reality if you want to forecast four steps ahead?
4. Many networks are trained with the true previous values and then used with their own. What's the problem?
5. What advantage does the version "all at once" have here?

**💻 Exercise 6.2** · *Milestone 6 · optional* — **A memory that fades.** Simulate a series in which each value is 0.85 times the previous one plus noise (standard deviation 10).

1. Forecast 1, 3, 7 and 20 steps ahead with three rules: "stays as it is", "the mean (0)", and "0.85 to the power of k times the last value".
2. Calculate the mean absolute errors. Which rule is the best for which horizon?
3. From which horizon on is "stays as it is" worse than the mean?
4. Towards which value does the error of the third rule grow?
5. Which of the three rules corresponds to the three lines in the picture of Section 6.1?

**✏️ Exercise 7.2** · *Milestone 7 · optional* — **Half the uncertainty.** An LSTM is asked 100 times with dropout. The answers have a standard deviation of 4. The noise in the data has a standard deviation of 10, independent of this.

1. Somebody writes: "90 % interval = forecast ± 1.64 · 4". How wide is it?
2. How large is the true standard deviation of the error?
3. How many of the true values does the interval roughly contain? (Use the normal distribution.)
4. How wide would it have to be?
5. What changes with 100 times as much training data, and what stays?

**✏️ Exercise 8.2** · *Milestone 8 · optional* — **Not the middle.** For a certain hour, the forecast is 120 people with a standard deviation of 20 (normally distributed). Each place too few costs Emil 30 € (annoyed people, risk), each place too many costs 10 €.

1. Why isn't 120 the best plan?
2. He plans for the number of people n. Increase n by 1: with which probability does this help, and with which one was it unnecessary?
3. Show that the best n is exceeded with a probability of 25 %.
4. Calculate it (the 75 % quantile of the normal distribution is 0.67 standard deviations above the mean).
5. Which loss from Section 7.3 would you use for training?

## Extra hard

**🔥 Exercise 2.3** · *Milestone 2 · extra hard* — **Kinks are columns.** A trend has the slope k at the beginning, and it changes by δ₁ at the time 10 and by δ₂ at the time 20.

1. Write the trend as a formula with the function max(0, t − 10).
2. So which columns does the table of the linear regression need? Write down the rows for t = 5, 15 and 25.
3. Prophet puts a penalty on the sum of the absolute values of δ. What's the effect on most of the kinks, and why isn't the squared penalty used?
4. With a very weak penalty, the trend follows every wave. Why does this hurt the forecast much more than the fit?
5. For the uncertainty of the future, Prophet assumes that new kinks appear as often and as strongly as in the past. What does the interval look like 1 and 24 months ahead? What happens to it if you make the penalty weaker?

<details>
<summary>Hint</summary>

Draw the function max(0, t − 10) first. What is its slope before and after 10?

</details>

**🔥 Exercise 5.3** · *Milestone 5 · extra hard* — **Build a counter.** An LSTM with a single memory cell should count how many hot days there have been *in a row*. The input x is 1 on a hot day and 0 on a cool one. After a cool day, the counter should be at 0 again.

1. Which values do the forget gate, the input gate and the suggestion g have to take for x = 1 and for x = 0?
2. The forget gate is sigmoid(w · x + b). Find numbers for w and b so that it's (almost) 1 for x = 1 and (almost) 0 for x = 0.
3. Do the same for the input gate and for g = tanh(w · x + b).
4. Calculate the notebook for the days 1, 1, 0, 1, 1, 1.
5. Why can't a simple recurrent network with tanh count to 20?

<details>
<summary>Hint</summary>

Sigmoid is almost 1 for +10 and almost 0 for −10. Which w and b give these two values?

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **The limit of foresight.** A series follows $x_t = \phi x_{t-1} + e_t$, with $\lvert \phi \rvert \lt 1$, and noise with the variance $\sigma^2$.

1. Show that the best forecast for k steps is $\phi^k x_t$.
2. Show that the error variance is $\sigma^2 (1 + \phi^2 + \phi^4 + \dots + \phi^{2(k-1)})$, and write it in closed form.
3. What does it approach for large k? Compare this with the variance of the series itself.
4. For φ = 0.85: how large is the share of the error that's left, compared with a forecast without a memory, for k = 1, 3, 7?
5. For which k is the gain in the standard deviation smaller than 5 %? What does this mean for the choice of the model?

<details>
<summary>Hint</summary>

Insert the equation into itself k times. For 2, all the noise terms are independent, so their variances add up.

</details>

**🔥 Exercise 7.3** · *Milestone 7 · extra hard* — **Why this loss finds the quantile.** The truth y is random. The forecast is a fixed number f.

1. Increase f by a tiny step. By how much does the loss change if y is above f, and by how much if y is below f?
2. Write the average change with P = P(y ≤ f).
3. When is it zero? What's the meaning of this f?
4. Check with the values 40, 50, 60, 70, 80, 90, 100, 110, 120, 200 and q = 0.9: calculate the sum of the losses for f = 110, 120, 150 and 200. What do you notice?
5. The value 200 was a typing mistake and should be 2,000. Does the best f change for q = 0.5? And the mean? What does this mean for forecasts with outliers?

<details>
<summary>Hint</summary>

For y above f, the loss is q times the distance. What happens to this distance if f grows by one?

</details>

**🔥 Exercise 8.3** · *Milestones 1–8 · extra hard* — **Check the report.** Exactly one of these statements from an invented report about a bike rental is fine. Find it, and explain for each of the others what's wrong.

> **A.** "We cut the series into windows, shuffled them, and put 20 % into the test set. The LSTM reaches an error of 2 bikes. SARIMA was tested on the last three months and has an error of 11."
>
> **B.** "With the temperature as a regressor, the error fell by 40 %. We used the measured temperature of the forecast day."
>
> **C.** "For 1 day ahead, the LSTM has an error of 7.9 and the calendar model one of 9.6; it was better in 44 of 52 weeks. For 30 days ahead, both are at 12 (28 of 52 weeks). So we recommend the LSTM only for planning the next few days."
>
> **D.** "The 90 % intervals contain 90.3 % of the true values. So the uncertainty is right for every hour."
>
> **E.** "The holiday column for 29 February improved the forecast of the last 29 February. (It's the only one in the data.)"
>
> **F.** "Prophet shows a clear upward trend. So in 5 years, we'll have 2.4 times as many rentals."
>
> **G.** "The model has a MAPE of 380 %, so it's useless. Most of the large errors are at 4 o'clock in the morning."
>
> **H.** "The LSTM was better with the seeds 3 and 8 than Prophet, so we report the average of these two."

1. Which statement is fine, and what makes it good?
2. What's wrong with the others?
3. For A: what would you have to do to compare the two?
4. For G: which measure would you use instead, and why?

<details>
<summary>Hint</summary>

For each statement, ask: could they have known this on the day of the forecast, and would it look the same with other weeks?

</details>
