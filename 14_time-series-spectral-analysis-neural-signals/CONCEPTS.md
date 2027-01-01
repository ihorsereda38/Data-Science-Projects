# 14 — Concepts: Signals that remember (from sales to brain rhythms)

Companion to [the brief](14_time-series-spectral-analysis-neural-signals.md). Answers to the ✏️ exercises: [CONCEPTS_answers.md](CONCEPTS_answers.md).

## How to use this document

Read a section right before the milestone it belongs to, then go to your notebook. The study path in A1b shows the order.

One idea runs through the whole project: **the next value depends on the last ones.** In Part A, this helps you to predict sales. In Part B, the same idea produces a rhythm like alpha, a spectrum and a look into the next 50 milliseconds. You need the spectra from [B01, Section 6](../B01_signals-dsp-fundamentals/CONCEPTS.md), its filters (Section 7) and the wavelets from [B02, Section 8.2](../B02_neuroscience-eeg-mne-basics/CONCEPTS.md).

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
| 1 Diagnosis | Which memory does the series have? | stationarity, ACF, PACF | 1 |
| 2 Model | Did the model leave anything over? | ARIMA, white residuals, walk-forward | 2 |
| 3 EEG | Is EEG stationary? | time scale, expected scatter | 3 |
| 4 AR model | How does memory make a rhythm? | the swing, Yule–Walker, order | 4 |
| 5 Short windows | What can half a second tell you? | few numbers against many | 5 |
| 6 Time–frequency | When, or how fast? | uncertainty, multitapers | 6 |
| 7 Two parts | Is it the peak or the background? | 1/f line, peak | 7 |
| 8 Drift | Does the brain stay the same? | trend with memory, two days | 8 |
| 9 Forecast | How far can you look ahead? | error against horizon | 9 |

## A1b. Study path (what to do, in which order)

| Step | Read | ✏️ core | ✏️ quick | Then do |
|---|---|---|---|---|
| 1 | §1 | 1.1 | 1.2 | **Milestone 1** |
| 2 | §2 | 2.1 | – | **Milestone 2** |
| 3 | §3 | 3.1 | – | **Milestone 3** |
| 4 | §4 | 4.1 | 4.2 | **Milestone 4** |
| 5 | §5 | 5.1 | – | **Milestone 5** |
| 6 | §6 | 6.1 | – | **Milestone 6** |
| 7 | §7 | 7.1 | 7.2 | **Milestone 7** |
| 8 | §8 | 8.1 | – | **Milestone 8** |
| 9 | §9 | 9.1 | – | **Milestone 9**, then Part C |

## A2. Prerequisite check (3 min)

1. ✏️ $x$ has the variance 4, and $e$ is independent of it with the variance 3. What's the variance of $0.5 x + e$?
2. ✏️ What does a pole close to the unit circle do to the frequency response of a filter? (B01, Section 7.4)
3. ✏️ Why may a model for Monday not be trained on data from Tuesday?

## A3. Reading list (only if you want a second explanation)

| Topic | Source | Where |
|---|---|---|
| ARIMA, step by step | Hyndman & Athanasopoulos, *Forecasting: Principles and Practice* (free: otexts.com/fpp3) | Ch. 9 |
| Honest testing of forecasts | the same book | Ch. 5 |
| Wavelets and multitapers for EEG | Cohen, *Analyzing Neural Time Series Data* | Ch. 12, 13 and 16 |
| Peak and background | Donoghue et al. (2020), and the tutorials of `specparam` | – |

---

# Part B — Concepts

**The example.** An invented park has a **kiosk** and a **swing**. The kiosk sells ice cream, and somebody writes down the sales of each week. After a good week, the next one is usually good as well. The swing hangs in the wind. The gusts come at random, and still, the swing always moves with the same rhythm. The kiosk is Part A of your project. The swing is what an alpha rhythm looks like to a mathematician.

---

## 1. Which memory does the series have?

*prepares **Milestone 1***

### 1.1 Why you first have to calm it down

**The question.** The kiosk sells more every year, and every summer more than in winter. You'd like to learn from the past. But which past? If everything keeps changing, last year's average is useless.

A series is called **stationary** (more exactly: *weakly* stationary) if three things stay the same over time: the mean, the variance, and the way in which neighbouring values are connected. Only then does it make sense to estimate something from the past and use it for the future.

The kiosk isn't stationary, but you can help. Look at the sales per quarter:

20, 50, 80, 30, 24, 55, 83, 34

Instead of the sales themselves, take the difference to the *same quarter of the year before*: $24 - 20 = 4$, then 5, 3 and 4. The season is gone, and so is the trend. What remains is a quiet series around 4. That's called **differencing**. With a lag of 1, it removes a trend, and with the length of the season, it removes the season.

### 1.2 Two kinds of wandering

There are two completely different reasons why a series moves away from its mean.

- **On a leash.** $x_t = 0.8 x_{t-1} + e_t$. Each week, 20 % of the distance to the mean disappears, and a new surprise $e_t$ is added. It wanders, but it's always pulled back.
- **Without a leash.** $x_t = x_{t-1} + e_t$. Every surprise stays forever. This is a **random walk**. Its variance grows with every step, and it has no mean to return to.

In a picture, the two can look alike. So there's a test. Subtract $x_{t-1}$ on both sides:

$$x_t - x_{t-1} = \gamma x_{t-1} + e_t$$

On a leash, $\gamma$ is negative (here $-0.2$): if the value is high, the next step tends to go down. Without a leash, $\gamma = 0$. So do a regression of the steps on the last values, and test $\gamma = 0$. That's the core of the **ADF test** (augmented Dickey–Fuller).

Two warnings:

- The null hypothesis is "**no leash**". So a *small* p-value speaks *for* stationarity. That's the other way round from what you expect.
- It only looks for the leash. It doesn't notice if the variance changes, and a season can confuse it.

### 1.3 Two kinds of memory

Now the series is calm. How does it remember?

- **Memory (AR).** This week depends on the *last values*: $x_t = 0.7 x_{t-1} + e_t$. A good week pulls up the next one, this one pulls up the one after it, and so on.
- **Echo (MA).** This week depends on the *last surprises*: $x_t = e_t + 0.9 e_{t-1}$. A street festival brought many people last week, and some of them come back once more. After that, it's over.

You can tell them apart with two pictures.

**The ACF** (autocorrelation function) asks: how similar is the series to itself $k$ weeks ago? For AR(1), multiply $x_t = a x_{t-1} + e_t$ by $x_{t-k}$ and take the mean. The new surprise has nothing to do with the past, so it drops out, and you get $\rho_k = a \rho_{k-1}$. So the ACF is $a, a^2, a^3, \dots$ It fades slowly. For an echo, it's zero after one step, because two weeks later, nobody knows about the festival any more.

**The PACF** (partial autocorrelation) asks: what does the week before last still tell you, *if you already know last week*? With a memory of one week: nothing! Everything it had to say went through last week. So the PACF breaks off after one step.

![Bars of ACF and PACF. Memory: the ACF fades slowly, the PACF has one bar. Echo: the ACF has one bar, the PACF fades with changing signs.](img/acf.svg)

| | ACF | PACF |
|---|---|---|
| memory, AR | fades | stops after $p$ |
| echo, MA | stops after $q$ | fades |
| random walk | stays close to 1 | one large bar near 1 |

The second value of the PACF can be calculated by hand. Subtract what goes through last week:

$$\frac{\rho_2 - \rho_1^2}{1 - \rho_1^2}$$

With real data, no bar is exactly zero. If there were no memory at all, 95 % of the bars would lie within $\pm 1.96 / \sqrt n$ (the gray band). So of 20 bars, one lies outside by pure chance. Don't build a model on a lonely bar at lag 17.

**🔒 Milestone 1 — reason like a detective.** Which pattern do you see *before* the differencing, and why would it be useless to read orders from it? What did you remove, the trend, the season or both, and how do you see that it was enough? For each bar that you take seriously: what does it mean in the language of the shop? Write down your $(p, d, q)$ with one reason each before you let a program choose.

**A reviewer would ask:** "Could a simpler model explain these bars as well?"

**✏️ Exercise 1.1** · *Milestone 1 · core* — (a) The ADF test gives $p = 0.40$ for the sales and $p = 0.01$ for their yearly differences. Translate both into words. (b) A calm series of 100 weeks has the ACF 0.60, 0.36, 0.22 and 0.13. Calculate the second value of the PACF. Which model is it? (c) Another one has 0.60 and then 0.60 again at lag 2. What's the second PACF value now, and what does it tell you? (d) How wide is the gray band for 100 weeks? (e) Somebody takes differences of a series that was already calm. Why isn't this harmless? (Think of $x_t = e_t$.)

**✏️ Exercise 1.2** · *Milestone 1 · quick* — Which process is it? (a) ACF: 0.45, then nothing. PACF: 0.45, −0.25, 0.15, … (b) ACF: 0.99, 0.98, 0.97, … (c) All bars within the band. (d) ACF fades. PACF: 0.5, 0.3, then nothing.

> ➡️ **Checkpoint: you now have everything for Milestone 1.** Optional practice for later: 1.3 and 1.4 (Part D).

---

## 2. Did the model leave anything over?

*prepares **Milestone 2***

### 2.1 What the letters mean

**The question.** You have a model for the kiosk. How do you know whether it's good? The fit to the past always looks nice.

**ARIMA(p, d, q)** puts three building blocks together: $p$ last values (memory), $d$ times differencing, and $q$ last surprises (echo). **SARIMA** has the same three once more for the season: not only last week, but also the same week last year.

How is it fitted? The memory part is an ordinary linear regression. The features are the series itself, shifted by one, two or three weeks. So everything you know from [project 04](../04_linear-regression-house-prices/CONCEPTS.md) still holds. Only the echo part is harder, because nobody has measured the surprises. So the computer searches for the numbers step by step, as in logistic regression.

### 2.2 The rest must be noise

A good model has used everything that could be used. What's left over, the **residuals**, must be pure surprise: no pattern, no memory. This is called **white noise**. If this week's error tells you anything about next week's error, the model has left money on the table.

So draw the ACF of the *residuals*. And since many small bars together can also mean something, there's a test that adds them up. The **Ljung–Box test** calculates

$$Q = n (n + 2) \sum_{k=1}^{h} \frac{r_k^2}{n - k}$$

$r_k$ is the autocorrelation of the residuals at lag $k$. Why squares? So that plus and minus don't cancel. If the residuals are white, each $r_k$ wobbles with a variance of about $1/n$. So each term contributes about 1, and $Q$ is about as large as the number of terms (minus the number of fitted memory and echo values). If $Q$ is much larger, something is left. Here, a *large* p-value is the good news.

### 2.3 Walk forward

Now the real exam: predicting. You can't shuffle the weeks for this. I tried it with an invented series that has nothing but memory. With random test weeks, a simple "take the nearest known week" had an error of 1.05. With the last 40 weeks as the test, the same idea had 2.9! In the random split, every test week had its neighbours in the training data, and one of them lies in the future. In real life, nobody gives you next week.

So imitate life: train with everything up to week 100, and predict the next ones. Then walk on, train up to week 104, predict, and so on. The errors of all steps together are your result. That's called **walk-forward validation**.

And compare with a rival that costs nothing: the **seasonal naive** forecast, "like the same week last year". It's surprisingly strong. Report how many percent better you are. If it's 2 %, the simple rule wins, because nobody has to maintain it.

**🔒 Milestone 2 — pass the exam.** What do your residuals still contain, and at which lag? What would this lag mean in the shop? How many weeks ahead do you predict in each step, and why this number? In which weeks are you worse than the naive forecast? And did you choose $(p, d, q)$ with data that appear in the exam?

**A reviewer would ask:** "How much better than 'the same week last year' is it?"

**✏️ Exercise 2.1** · *Milestone 2 · core* — An AR(1) was fitted to 100 weeks. The residuals have the autocorrelations 0.25, −0.10 and 0.15 at lags 1 to 3. (a) Calculate $Q$. (b) Compare with 5.99, the 95 % limit for $3 - 1 = 2$ degrees of freedom. What do you conclude? (c) Which lag is mainly responsible, and what would you try? (d) In three steps of the walk-forward exam, the model has the errors (RMSE) 8, 12 and 10, and the seasonal naive forecast has 9, 10 and 14. How much better is the model on average? What do you write in your report?

> ➡️ **Checkpoint: you now have everything for Milestone 2.** Optional practice for later: 2.2 and 2.3 (Part D).

---

## 3. Is EEG stationary?

*prepares **Milestone 3***

### 3.1 It depends on how long you look

**The question.** Every model needs a signal that stays the same for a while. Does a brain do that?

Take the swing. For a tenth of a second, it only moves forward. Whoever sees nothing else would swear that there's a trend. For ten seconds, it swings back and forth, and everything is in perfect balance. For an hour, the wind changes, and then nothing is balanced any more. So "is it stationary?" has no answer without "**over which time?**"

For a decoder, the relevant time is the window from which it calculates its features, and then the time from the calibration to the use. You'll meet the first one here and the second one in Section 8.

### 3.2 What the ADF test sees, and what it doesn't

The ADF test only asks for a leash. A swing is always pulled back to the middle, so with enough data, the test is satisfied, even if the wind becomes ten times stronger in the second half. The *variance* isn't its job.

And what does "enough data" mean? I simulated a series with a long leash ($a = 0.95$, so it *is* stationary):

| Values | The test finds the leash in |
|---|---|
| 50 | 9 % of the cases |
| 100 | 13 % |
| 500 | 96 % |

With 50 values, the test is almost blind. So "not significant" means nothing at all there.

### 3.3 How much scatter is normal?

Now you draw the alpha power of all two-second windows in a row, and it goes up and down wildly. "Not stationary!" Wait a moment. How much would it scatter if *nothing* had changed?

A band that is $B$ Hz wide only contains about $2B$ independent values per second. (You know that from the sampling theorem in B01: with $2B$ values per second, you know everything about it.) So a window of $T$ seconds contains $2BT$ independent values. The power is the mean of their squares, and a mean of few values is shaky. As a rule of thumb, the relative scatter is

$$\frac{1}{\sqrt{B T}}$$

For a rhythm that's 2 Hz wide and windows of 2 seconds: $1/\sqrt 4 = 50$ percent! I checked it with the swing in a wind that never changes: the power of the two-second windows scattered by 42 %. Among the 30 windows of one minute, the strongest one typically had more than five times the power of the weakest one. And nothing had changed.

So up and down isn't proof. Compare your curve with a **twin**: a simulated signal with the same spectrum that is guaranteed to be stationary. Only what goes beyond the scatter of the twin is a change of the brain.

**🔒 Milestone 3 — three windows and a twin.** Before you run the tests: for which window length do you expect which result, and why? How many waves of alpha fit into each of them? In your plot of the two-second windows: how large is the relative scatter, and how large would it be by the rule of thumb? What do you conclude for a decoder that uses windows of one second? And for one that was calibrated ten minutes ago?

**A reviewer would ask:** "Does your test have any power at this window length?"

**✏️ Exercise 3.1** · *Milestone 3 · core* — (a) Which property of a stationary series is violated? *First:* a signal that slowly gets louder. *Second:* a random walk. *Third:* a signal that alternates between 10 Hz and 6 Hz every minute. *Fourth:* sales with a summer. (b) In which of these cases will the ADF test probably say "everything in order"? (c) The mu rhythm is about 3 Hz wide. How large is the normal scatter of its power in windows of 1 second and of 12 seconds? (d) Two windows of 1 second have the powers 4 and 9. A colleague says: "The rhythm has doubled." Your answer?

> ➡️ **Checkpoint: you now have everything for Milestone 3.** Optional practice for later: 3.2 (Part D).

---

## 4. How does memory make a rhythm?

*prepares **Milestone 4***

### 4.1 Two values are enough

**The question.** An AR model only says "the next value is a mixture of the last ones". How can something like this *swing*?

Take a pure wave, $x_n = \cos(\theta n)$. ($\theta$ is the angle per sample: $2 \pi f / f_s$.) There's an old school formula:

$$\cos(\alpha + \theta) + \cos(\alpha - \theta) = 2 \cos\theta \cos\alpha$$

Put $\alpha = \theta n$. Then the left side is the next value plus the last one, and the right side contains the value in the middle. Move the last one to the other side:

$$x_{n+1} = 2 \cos\theta \cdot x_n - x_{n-1}$$

Read this slowly. **If you know two neighbouring values of a wave, you know all the following ones.** And the frequency sits in a single number, $2\cos\theta$. With only *one* past value, it wouldn't work: you wouldn't know whether the swing is just moving forward or back.

A real swing gets slower through friction. Each value is a bit smaller than it would have been, by a factor $r$ just below 1. Put $x_n = r^n \cos(\theta n)$ into the same formula, and you get

$$x_n = 2 r \cos\theta \cdot x_{n-1} - r^2 x_{n-2}$$

That's an AR(2) model. $a_1 = 2r\cos\theta$ and $a_2 = -r^2$.

### 4.2 The wind

Without wind, the swing comes to rest. So add a random push in every step, $e_n$. Now it swings forever, but not regularly: sometimes stronger, sometimes weaker, as the gusts happen to come.

![Top: the swing in the wind goes up and down with waxing and waning strength, and below it a single push dies away within half a second. Bottom: its spectrum has one peak at 10 Hz.](img/swing.svg)

Does this look familiar? It looks like alpha. Nobody has told the signal "now become stronger". The waxing and waning comes from the random pushes alone.

How long does the swing remember one push? After $n$ steps, $r^n$ is left. With 100 values per second and $r = 0.95$, about a third is left after 0.2 seconds, so after two waves. With $r = 0.98$, it takes 0.5 seconds. And the longer the memory, the **narrower the peak** in the spectrum. In B01's language: $r$ is the distance of the pole from the centre, and $\theta$ is its angle.

### 4.3 Finding the numbers

For a real signal, you don't know $a_1$ and $a_2$. Use the trick from Section 1.3: multiply $x_n = a_1 x_{n-1} + a_2 x_{n-2} + e_n$ once by $x_{n-1}$ and once by $x_{n-2}$, and take the mean. The surprise drops out again. Divided by the variance, two equations remain:

$$\rho_1 = a_1 + a_2 \rho_1$$

$$\rho_2 = a_1 \rho_1 + a_2$$

The left side you can measure: it's the ACF. Two equations, two unknowns. These are the **Yule–Walker equations**. With $p$ past values, there are $p$ equations. (`AutoReg` uses a regression on the past values instead. It gives almost the same.)

### 4.4 How many past values?

Each additional past value makes the error on the data smaller, even if it's useless ([project 12, Section 2](../12_regularization-hyperparameter-tuning-housing/CONCEPTS.md)). So you need a price for each one. Two usual prices:

- **AIC:** $N \ln s^2 + 2p$
- **BIC:** $N \ln s^2 + p \ln N$

$s^2$ is the variance of the residuals. The smallest value wins. An additional number must lower the error by enough to earn its price. BIC is stricter, since $\ln N$ is larger than 2 as soon as you have more than 7 values.

One thing about real EEG: it isn't a clean AR process. There are several rhythms, a background, and the noise of the amplifier. So the best order is much larger than 2, and it grows with the sampling rate, because 10 past values at 160 Hz cover only 60 milliseconds.

**🔒 Milestone 4 — from the numbers to the spectrum.** You'll derive this yourself. Take it in steps. Bring all $x$ in the model to one side. Where have you seen this equation before (B01, Section 7.2, and look at the signs)? What goes into this filter, and what comes out? What does the spectrum of the input look like, and how high is it? What does a filter do to a spectrum (B01, Section 7.3)? Now write down your formula. Check it with the swing: where must the peak be, what happens if $r$ goes to 1, and what must the area under the curve be equal to?

**A reviewer would ask:** "Is the area under your AR spectrum equal to the variance of the signal?"

**✏️ Exercise 4.1** · *Milestone 4 · core* — A signal with 100 values per second has $\rho_1 = 0.60$ and $\rho_2 = -0.12$. (a) Solve the two Yule–Walker equations. (b) Calculate $r$ and $\theta$. At which frequency does it swing? (c) After how many milliseconds has a push faded to about a third ($r^n = 0.37$)? How many waves is that? (d) Start with $x_0 = 1$ and $x_{-1} = 0$, without wind, and calculate the next five values. (e) Another signal has $a_1 = 0.5$ and $a_2 = 0.3$. Why doesn't it swing? (Try to calculate $r$.)

**✏️ Exercise 4.2** · *Milestone 4 · quick* — 390 values, AR models with 1 to 4 past values. The residual variances are 6.68, 1.040, 1.036 and 1.036. (a) Calculate AIC and BIC for $p = 2$ and $p = 3$ ($\ln 390 = 5.97$). Which order wins? (b) Why does the variance never rise? (c) With which $p$ would a picture of the residual ACF have shown a clear pattern?

> ➡️ **Checkpoint: you now have everything for Milestone 4.** Optional practice for later: 4.3 and 🔥 4.4 (Part D).

---

## 5. What can half a second tell you?

*prepares **Milestone 5*** · 🔁 *Answer review question Q11 first, if it's still open.*

### 5.1 Too many questions for too few numbers

**The question.** An online BCI can't wait for a minute. It has half a second, 80 values at 160 Hz. How do you get a spectrum out of that?

Welch first asks: "How strong is the signal at 0, 2, 4, 6, … 80 Hz?" That's 41 questions to 80 numbers. Each answer rests on about two numbers, so it's extremely shaky. To calm it down, Welch cuts the window into shorter pieces and averages. But with pieces of a quarter of a second, the steps are already 4 Hz wide, and alpha and beta begin to run into each other.

The AR model asks differently: "**Which swing would produce such a signal?**" With 8 past values, that's 8 numbers and the strength of the wind. The whole spectrum follows from these nine numbers, as a smooth curve at every frequency that you like.

### 5.2 Where does the additional sharpness come from?

It looks like magic: the AR peak can be narrower than Welch's 2 Hz steps allow. But nothing is free. Welch assumes nothing about what happens outside of the window. The AR model assumes that the signal *continues by the same rule*. If that's true, you win. If it isn't, you get a beautiful, sharp, wrong spectrum.

And the order decides how it goes wrong. I let the swing (which has one single peak) run for one second, 100 values, and fitted it with different orders:

| Order | Number of peaks in the spectrum, on average |
|---|---|
| 2 | 1.0 |
| 6 | 1.0 |
| 16 | 2.6 |
| 30 | 8.1 |

With 30 numbers from 100 values, the model sees swings in pure chance. With too *few*, several real things are pressed into one wide hill.

### 5.3 Stable isn't the same as right

You're going to compare how much the alpha estimate jumps from window to window. Be careful: a method that always answers "9" has no scatter at all. It's perfectly stable and perfectly useless. So look at two things: how much an estimate **scatters**, and whether it's right **on average** (compared with the spectrum from a long recording). You know this pair from project 12: shaky and wrong on purpose.

**In BCI:** what counts in the end is a third thing: can you still tell rest and imagination apart with this estimate? An estimate may be a bit wrong as long as it's equally wrong in both.

**🔒 Milestone 5 — a fair duel.** Write down your guess before you start: which method scatters less at 0.5 seconds, and which one at 4? Do both get the same windows, the same band and the same unit? Do you compare the power or its logarithm, and why? After the comparison: which of the two is closer to the truth, and what do you take as "the truth"? How much scatter would be normal anyway (Section 3.3)?

**A reviewer would ask:** "Is the more stable estimate also an unbiased one?"

**✏️ Exercise 5.1** · *Milestone 5 · core* — A window of 0.5 s at 160 Hz. (a) How far apart are the frequency steps of a single periodogram? And if Welch uses three overlapping pieces of 0.25 s? (b) How many of these steps lie in the alpha band (8–12 Hz) in both cases? (c) You fit an AR model of order 30 to the 80 values. How many equations does the regression have, and how many unknowns? What do you expect? (d) Method A gives alpha powers of 9, 11, 10 and 10 for four windows, method B 4, 7, 5 and 4. The truth is 5. Which is more stable, which is more right, and which would you use to tell "5" from "3"?

> ➡️ **Checkpoint: you now have everything for Milestone 5.** Optional practice for later: 5.2 (Part D).

---

## 6. When, or how fast?

*prepares **Milestone 6***

### 6.1 The same area, another shape

**The question.** You'd like to know when the mu rhythm starts to fade, and at the same time exactly at which frequency. Can one picture show both?

In B02, you saw the rule: a wavelet of the width $s$ in time is $1/(2 \pi s)$ wide in frequency. Multiply the two: the product is always $1/(2\pi)$. It doesn't matter which wavelet you take. So each measurement is a small tile in the time–frequency picture, and **all tiles have the same area. You can only choose the shape.**

![Time–frequency tiles. With 3 waves they are narrow in time and tall in frequency. With 10 waves they are long in time and flat in frequency.](img/tiles.svg)

- **Few waves (3):** narrow and tall. You know *when*, but 10 and 14 Hz look the same.
- **Many waves (10):** long and flat. You can tell 10 from 12 Hz, but the moment is smeared over a third of a second.

The **STFT** (short-time Fourier transform) uses the same window for all frequencies, so all tiles have the same shape. With wavelets, the shape changes with the frequency: high frequencies get shorter ones, because the same number of waves takes less time. That fits EEG well, where fast rhythms usually change faster.

### 6.2 Multitapers: several looks at the same window

Every single tile is shaky: one look, one value (Section 3.3). Averaging over epochs helps. But is there a way to get several independent looks at *one* window?

Yes. Multiply the same piece of signal by several different window shapes, the **tapers**. They're constructed in such a way that they have nothing to do with each other (they're orthogonal), and each of them collects power only from a band of $\pm W$ around the frequency. Calculate a spectrum with each, and take the mean. In a window of $T$ seconds, there's room for about

$$K = 2 T W - 1$$

good tapers. With $T = 1$ s and $W = 3$ Hz: 5 looks instead of 1, so the scatter falls by $\sqrt 5$. The price is visible in the formula: everything is smeared over $\pm 3$ Hz. So multitapers are the right tool if you're asking about a *band* and not about a fine line.

**In BCI:** a decoder's window slides over the signal. If you choose long windows, the features are calm, but the cursor reacts late. This project's trade-off is the same one that the user feels in their hand.

**🔒 Milestone 6 — one figure, one decision.** Calculate the tiles for your settings before you draw. Which two of your pictures should look almost the same? Where do you see the smearing in time best, and where the one in frequency? Then decide: which setting for the question "when does it begin", and which for "at which frequency is the peak"? Would your answer be the same for beta?

**A reviewer would ask:** "Could this early onset be the width of the wavelet?"

**✏️ Exercise 6.1** · *Milestone 6 · core* — (a) Calculate the width in time and in frequency for wavelets with 3 and with 10 waves, at 10 Hz and at 20 Hz. (Width in time: $n / (2 \pi f)$, in frequency: $f/n$.) (b) Which one do you need to tell two people with peaks at 10 and 12 Hz apart? (c) An STFT uses windows of 0.25 s. How many waves of 10 Hz and of 30 Hz fit into one? How wide are the frequency steps? (d) You have windows of 0.5 s and want 5 tapers. How large must $W$ be? Is this a good idea for the mu rhythm? And for the band from 60 to 90 Hz?

> ➡️ **Checkpoint: you now have everything for Milestone 6.** Optional practice for later: 6.2 and 🔥 6.3 (Part D).

---

## 7. Is it the peak or the background?

*prepares **Milestone 7***

### 7.1 A line and a hill

**The question.** Person A has an alpha power of 6, and person B has 4. So A has the stronger alpha rhythm. Right?

An EEG spectrum always falls toward high frequencies, even without any rhythm. This background looks like

$$S(f) = \frac{b}{f^\chi}$$

$b$ says how high it lies, and the exponent $\chi$ ("chi") how steeply it falls. Take the logarithm on both sides:

$$\log S = \log b - \chi \log f$$

That's a straight line! So if you draw the spectrum with two logarithmic axes, the background is a line with the slope $-\chi$. Rhythms sit on it like hills.

![Two spectra with logarithmic axes. Person A has a high background line with a small hill, 4 plus 2. Person B has a low line with a larger hill, 1 plus 3.](img/tilt.svg)

Now look at the two people. At 10 Hz, A has a background of 4 and a hill of 2. B has a background of 1 and a hill of 3. The simple band power adds both: 6 against 4. But the *rhythm* is stronger in B!

### 7.2 What makes the background change?

Many things that have nothing to do with a rhythm: age, falling asleep, medication, a thicker skull (it changes the height), and muscle tension (it lifts the high end). If the line becomes steeper, the power in *all* bands changes at once: more theta, less beta. Whoever only looks at the bands reports two discoveries where only one line has tilted.

### 7.3 How `specparam` separates them

In words, the program does this:

1. Fit a line to the spectrum with logarithmic axes, but leave out the points that stick out, because they're hills.
2. Subtract the line. Now only the hills are left.
3. Take the highest one, and describe it by three numbers: where, how high, how wide. Subtract it. Repeat until nothing is clearly above the noise any more.
4. Subtract all hills from the original spectrum, and fit the line once more, now undisturbed.

The result is a table: height and slope of the line, and for each hill its frequency, height and width. The height of a hill is measured from the line, in *logarithmic* units. So "1.0" means "ten times the background".

What can go wrong: a frequency range that's too narrow for a line, line noise at 50 or 60 Hz, a filter that bends the lower end, and real hills that are so wide that they're taken for the background. So always look at the fit.

**🔒 Milestone 7 — the table and the counterexample.** Which range of frequencies do you use, and why? Look at every single fit: for whom is the line wrong? Rank your ten people once by band power and once by the height of the hill. Who changes places, and why? Which conclusion about this person would have been wrong? And is there a person without any hill at all? What should be written in the table then?

**A reviewer would ask:** "Did the rhythm change, or did the whole spectrum tilt?"

**✏️ Exercise 7.1** · *Milestone 7 · core* — (a) A background has the power 40 at 2 Hz and 4 at 20 Hz. Calculate $\chi$ and $b$. What's the background at 10 Hz? (b) The measured spectrum has 24 at 10 Hz. How high is the hill, as a difference and as a factor? What does `specparam` show as its height ($\log_{10}$)? (c) After a cup of coffee, the value at 10 Hz is 18, and at 2 and 20 Hz you measure 20 and 2. Has the hill changed? Has the alpha band power changed? (d) Write a sentence about the coffee that's true.

**✏️ Exercise 7.2** · *Milestone 7 · quick* — True or not? (a) "A person without a hill at 10 Hz has an alpha band power of zero." (b) "If $\chi$ rises and the value at 10 Hz stays the same, then theta (6 Hz) rises and beta (20 Hz) falls." (c) "If I divide by the total power, the problem with the background is solved."

> ➡️ **Checkpoint: you now have everything for Milestone 7.** Optional practice for later: 7.3 and 7.4 (Part D).

---

## 8. Does the brain stay the same?

*prepares **Milestone 8***

### 8.1 A trend with memory

**The question.** You draw the mu power of 144 trials in the order in which they were recorded. It seems to rise. Is that a real trend?

A line through the points and its p-value are calculated quickly. But the formula for the standard error assumes that the trials are *independent*. They aren't: if somebody is tired in trial 50, they're still tired in trial 51. Your series has a memory.

What does this do? In [project 02, Section 7.3](../02_descriptive-statistics-world-happiness/CONCEPTS.md), you calculated how much similar values are worth. There, all pairs were equally similar. Here, the similarity fades: $\rho$, $\rho^2$, $\rho^3$, … If you add up this series on both sides, the factor becomes $1 + 2\rho/(1-\rho) = (1+\rho)/(1-\rho)$. So:

$$n_\text{eff} = n \cdot \frac{1 - \rho}{1 + \rho}$$

With 144 trials and $\rho = 0.5$, only 48 are left. I simulated series *without any trend* and tested them in the ordinary way:

| $\rho$ | "Significant trend" (allowed: 5 %) |
|---|---|
| 0 | 5 % |
| 0.3 | 16 % |
| 0.5 | 26 % |
| 0.8 | 51 % |

With a strong memory, every second series without a trend shows one.

**What helps:** take the mean of blocks (for example 12 trials each), because blocks are almost independent, and then fit the line to the block means. Or correct the standard error for the memory (`statsmodels` calls it HAC). Or ask across people: does the slope have the same sign in most of them? For this, each person is one number (project 13, Section 6).

### 8.2 Two days

Between two sessions, more changes than the person: the cap sits two millimetres further to the left, the gel is fresh, the amplifier is set differently. In the features, you see a **shift** of the whole cloud of points, a different **spread**, or both.

How do you measure this? Put the two distributions next to each other. Give the shift in units of the spread within a day (that's Cohen's d again), and compare the spreads. And then ask the question that really counts: is the shift large compared with the *difference between left and right*? If the classes are 0.5 apart and the day moves everything by 1.0, the decoder from yesterday is lost.

This is called **covariate shift**: the features move, but "left" and "right" still mean the same. It's the good kind of change, because you can measure it *without knowing the answers*. So you could correct it in a running system.

**🔒 Milestone 8 — drift with numbers.** How strong is the memory from trial to trial in your data, and how many effective trials do you have? Is the trend still there after that? For how many people do you find it, and in the same direction? How large is the shift between the days compared with the distance between the classes? Then put it next to your results from project 09: do the people with the largest shift also have the largest loss? With so few people, how carefully do you have to say this?

**A reviewer would ask:** "Does your trend test know that neighbouring trials are similar?"

**✏️ Exercise 8.1** · *Milestone 8 · core* — (a) 288 trials with $\rho = 0.6$. How many independent ones are they worth? (b) An ordinary test gives $t = 2.4$ for the trend. By which factor is the standard error too small, and what's left of $t$? (c) You take the mean of 24 blocks of 12 trials. Why is this more honest, although you have fewer points? (d) On day 1, the log power at C3 is 1.0 for "left" and 0.6 for "right", with a spread of 0.4. On day 2, it's 1.5 and 1.1. What has changed, and what hasn't? The decoder from day 1 has its limit at 0.8. What does it answer on day 2? (e) How could a system notice and repair this without knowing the answers?

> ➡️ **Checkpoint: you now have everything for Milestone 8.** Optional practice for later: 8.2 and 🔥 8.3 (Part D).

---

## 9. How far can you look ahead?

*prepares **Milestone 9***

### 9.1 The memory fades

**The question.** Your AR model knows how the next value depends on the last ones. So it can predict. One step? Ten? A second?

Start with the kiosk, $x_t = 0.8 x_{t-1} + e_t$. You know this week. Nobody knows the next surprise, so the best guess for it is zero. Then the forecast for next week is $0.8 x$, for the week after next $0.64 x$, and so on. It creeps back to the mean. In the far future, your forecast is only "the average week".

And the error? One step ahead, you miss one surprise. Two steps ahead, two surprises, the older one already weakened by 0.8. Add up the variances ($1 + 0.64 + 0.41 + \dots$), and compare them with the whole variance of the series. The share that you can still predict after $h$ steps is

$$0.8^{2h}$$

After one week 64 %, after two 41 %, after five 11 %. Then there's nothing left.

### 9.2 The swing

For the swing, the forecast isn't a creeping curve but a wave that dies away: "it goes on swinging, but I'm less and less sure". Roughly the same law holds, with $r$ instead of 0.8. For $r = 0.95$ at 100 values per second:

| Ahead | Share that can be predicted |
|---|---|
| 10 ms | 94 % |
| 50 ms | 60 % |
| 100 ms | 36 % |
| 200 ms | 13 % |
| 300 ms | 5 % |

What decides isn't how fast it swings, but how long it remembers. And you can *see* the memory in the spectrum: a narrow peak means a long memory, and a wide one a short memory (Section 4.2).

### 9.3 Why would you want that?

Remember the filters from [B01, Section 9](../B01_signals-dsp-fundamentals/CONCEPTS.md): a good filter looks into the past *and* into the future. At the end of a real-time window, there's no future. So either the filter is late, or its last values are wrong. Think about what a forecast of a few dozen milliseconds could do there.

**🔒 Milestone 9 — plot, then explain.** Before you plot: at which horizon do you expect half of the variance to be lost, given the width of your alpha peak? What's the error of the laziest forecast, "always the mean", and where does your curve meet it? Then answer the two questions of the brief in your own words. Why does a forecast help at the end of a real-time window? And why can no model look further than a few waves, not even a better one? Did you fit the model on data that come *before* the predicted ones?

**A reviewer would ask:** "Is this better than predicting the mean, and better than repeating the last wave?"

**✏️ Exercise 9.1** · *Milestone 9 · core* — (a) The kiosk ($a = 0.8$, surprises with the variance 1) is 50 above its mean this week. What do you predict for the next three weeks? (b) What's the variance of the error after 1, 2 and 3 weeks? Compare it with the variance of the whole series, which is $1/(1 - a^2)$. (c) A swing has $r = 0.98$ at 100 values per second. What share can you predict after 100 ms and after 500 ms? (d) Two people have alpha at 10 Hz, one with a peak of 1 Hz width, the other with 4 Hz. For whom can you look further ahead? (e) Your model predicts 50 ms ahead with an error that's only 5 % smaller than "always the mean". Is it a bad model, or a bad signal?

> ➡️ **Checkpoint: you now have everything for Milestone 9.** Do it, then Part C. Optional practice for later: 9.2, 🔥 9.3 and 🔥 9.4 (Part D).

---

# Part C — Readiness self-test

Answer in your own words, without this document. There are no answers here: if you can't answer one, read the section again.

1. What stays the same in a stationary series? (§1)
2. What does a small p-value of the ADF test mean, and why is that confusing? (§1)
3. How do you tell memory and echo apart in the two pictures? (§1)
4. Why must residuals be white? (§2)
5. Why is a random split wrong for a series? (§2)
6. Why does the power of a rhythm jump from window to window, even if nothing changes? (§3)
7. Why does an AR model need two past values to swing? (§4)
8. What does the AR spectrum assume that Welch doesn't? (§5)
9. What do all time–frequency tiles have in common? (§6)
10. How can the alpha power rise without a stronger rhythm? (§7)
11. Why does an ordinary trend test find trends that don't exist? (§8)
12. What decides how far you can look ahead? (§9)

---

# Part D — More practice (optional)

No milestone needs this part, and it doesn't count in the evaluation. It's for the days when you want to go deeper, or when you want to know whether you have really understood something.

- **When?** Best a few days after the milestone. Then you have to remember the idea instead of copying it from the page you have just read.
- **Which?** Pick what interests you. The number shows the section with the theory, the tag shows the milestone.
- **How long?** ✏️ on paper: 5 to 20 minutes. 💻 a small simulation with invented data: 20 to 40 minutes. 🔥 extra hard: it needs several ideas at once, so plan up to an hour.
- **Stuck?** Every 🔥 exercise has a hidden hint. All answers are in the last part of [CONCEPTS_answers.md](CONCEPTS_answers.md).

## Optional exercises

**✏️ Exercise 1.3** · *Milestone 1 · optional* — **Once too often.** A calm series is nothing but surprises: $x_t = e_t$ with the variance 1. Somebody takes differences "to be on the safe side": $d_t = e_t - e_{t-1}$.

1. What's the variance of $d_t$?
2. Calculate the autocorrelation at lag 1 and at lag 2.
3. Which pattern do you see in the ACF, and which model would you wrongly choose?
4. How can you recognise in practice that you've taken differences once too often?

**💻 Exercise 1.4** · *Milestone 1 · optional* — **Two drunks, one story.** Simulate pairs of independent random walks with 100 steps each. Calculate their correlation and the usual p-value.

1. Predict in how many per cent of the pairs the correlation is "significant", then count over 1,000 pairs.
2. What happens to this share with 400 steps instead of 100? Does more data help?
3. Now correlate the *differences* of the two walks. What do you find?
4. A newspaper shows two curves from 1990 to 2020 that rise together, with a correlation of 0.95. What's your first question?

**✏️ Exercise 2.2** · *Milestone 2 · optional* — **The unbeatable lazy one.** A series is a random walk, and the surprises have the variance 1.

1. What's the best forecast for tomorrow, and what's the best one for ten days from now?
2. What's the variance of the error after 1, 4 and 9 days?
3. Somebody shows you a plot in which the forecast follows the real curve almost perfectly, only one day late. What do you suspect?
4. Which two numbers do you ask for?

**💻 Exercise 2.3** · *Milestone 2 · optional* — **The neighbour tells tales.** Simulate 200 weeks with $x_t = 0.9 x_{t-1} + e_t$.

1. Predict each test week by the nearest known week. Compare a random split (40 test weeks) with the last 40 weeks as the test.
2. Which error would you report? Which one will you have next month?
3. Put a gap of 10 weeks between training and test. What changes?
4. Trials in an EEG session have neighbours, too. What's the matching mistake in project 09?

**💻 Exercise 3.2** · *Milestone 3 · optional* — **The twin that never changes.** Simulate the swing with $a_1 = 1.54$ and $a_2 = -0.9025$ at 100 values per second for one minute.

1. Calculate the power from 8 to 12 Hz in windows of two seconds, and draw it. Would you have called this stationary?
2. How large is the relative scatter? Compare it with the rule of thumb.
3. Repeat the minute 200 times. How large is the ratio of the strongest to the weakest window, typically?
4. Now let the wind become 30 % stronger in the second half. Can you see it? How many minutes do you need to prove it?

**✏️ Exercise 4.3** · *Milestone 4 · optional* — **Which of them swings?** Four AR(2) models at 100 values per second: **A** (1.6, −0.8), **B** (1.2, −0.72), **C** (0.5, 0.3), **D** (1.9, −1.02).

1. Show that a model swings if $a_1^2 + 4 a_2 \lt 0$.
2. Calculate frequency and $r$ for those that do.
3. One of the four can't exist as a stationary process. Which one, and what would it do?
4. How would you change A so that it has the same frequency but remembers longer?

**💻 Exercise 5.2** · *Milestone 5 · optional* — **Peaks out of nothing.** Simulate one second of the swing (100 values), 300 times.

1. Fit AR models with the orders 2, 6, 16 and 30, and count the peaks in each spectrum. What do you expect?
2. Do the same for white noise, which has no peak at all.
3. Choose the order with AIC each time. Does this protect you?
4. In a paper, an AR spectrum of order 40 from half-second windows shows "three sub-bands of mu". What would you like to see?

**✏️ Exercise 6.2** · *Milestone 6 · optional* — **Counting tiles.** A recording of 4 seconds contains the band from 8 to 30 Hz.

1. A tile with the width $s$ in time and $1/(2\pi s)$ in frequency stands for one independent complex value per "second times hertz". How many such values does the recording contain?
2. A picture of it has 400 time points and 45 frequencies. How many pixels are that per independent value?
3. So what do the smooth, beautiful islands in such a picture consist of?
4. Connect this to the blobs in project 13, Section 8.1.

**✏️ Exercise 7.3** · *Milestone 7 · optional* — **The famous ratio.** Some papers use the ratio of theta power (4–8 Hz) to beta power (13–30 Hz) as a measure of attention.

1. Calculate the ratio for a pure background $1/f$ without any rhythm. (The integral of $1/f$ is the logarithm.)
2. Calculate it for $1/f^{1.5}$.
3. By which factor has the "attention measure" changed, although there isn't a single rhythm in the signal?
4. What would you report instead of the ratio?

**💻 Exercise 7.4** · *Milestone 7 · optional* — **The hill that bends the line.** Build a spectrum: $100/f$ plus a hill of height 20 at 10 Hz with a width (standard deviation) of 1 Hz, from 2 to 40 Hz.

1. Fit a line with logarithmic axes to all points. How large is the exponent that you get?
2. Leave out the range from 7 to 13 Hz and repeat.
3. Now use only the range from 2 to 15 Hz, with the hill. What happens?
4. Where would the line lie in a person with a huge alpha hill if you forgot step 1 of Section 7.3? Would the hill be over- or underestimated?

**💻 Exercise 8.2** · *Milestone 8 · optional* — **Trends from nowhere.** Simulate 144 trials with a memory of $\rho = 0.5$ and without any trend.

1. How often does an ordinary regression find a trend with $p \lt 0.05$?
2. Repair it with blocks of 12 trials, and count again.
3. Shuffle the order of the trials and test against the shuffled ones. Does this repair it as well? Why not?
4. Which kind of shuffling would keep the memory?

**✏️ Exercise 9.2** · *Milestone 9 · optional* — **Read the horizon from the spectrum.** A push to the swing fades like $e^{-t/\tau}$. A peak of the width $B$ (at half height) belongs to $\tau = 1/(\pi B)$.

1. Calculate $\tau$ for a peak that's 2 Hz wide and for one that's 0.5 Hz wide.
2. The predictable share after the time $t$ is $e^{-2t/\tau}$. Calculate it for both after 50, 100 and 200 ms.
3. Show that after the time $0.11/B$, half of it is left.
4. Somebody wants to trigger a stimulus exactly at the top of an alpha wave, 100 ms in advance. For which people will this work?

## Extra hard

**🔥 Exercise 4.4** · *Milestones 4, 5 · extra hard* — **Why EEG needs so many past values.** The brain is a perfect swing, $x_n = a_1 x_{n-1} + a_2 x_{n-2} + e_n$. But your amplifier adds white noise: you see $y_n = x_n + w_n$.

1. Express $y_n - a_1 y_{n-1} - a_2 y_{n-2}$ with $e$ and $w$. Is the right side white noise?
2. Calculate its autocorrelation at the lags 1, 2 and 3 (variances $\sigma_e^2$ and $\sigma_w^2$). Which model from Section 1.3 is that?
3. So $y$ is no longer an AR(2). Show with a single echo, $u_n = v_n + b v_{n-1}$, that an echo can be written as an *endless* memory.
4. I simulated 4 seconds (400 values) with as much noise as signal. AIC chose the order 2 without noise and about 8 with noise. Explain this.
5. What happens to the peak if you fit an AR(2) to the noisy signal anyway? Think of the autocorrelations: which one does the noise change, and which ones not?
6. A colleague concludes from the order 8: "So there are four rhythms in the signal." What's wrong?

<details>
<summary>Hint</summary>

White noise only changes the autocovariance at lag 0. Divide the others by the new, larger variance, and put them into the Yule–Walker equations.

</details>

**🔥 Exercise 6.3** · *Milestone 6 · extra hard* — **Seen before it happened.** In a simulation, the power of a 10 Hz rhythm falls to half at exactly $t = 0$. You measure it with a wavelet of 10 waves ($s = 159$ ms).

1. The power at the moment $t$ is a mean of the true power around $t$, weighted with the *square* of the bell curve. Show that this square is again a bell curve, with the width $s/\sqrt 2$.
2. So at which moment can you already see 16 % of the drop? And 5 %?
3. With many epochs, a test becomes significant at −180 ms. A paper concludes: "The brain prepares the movement before the cue." What do you answer?
4. How large is the effect with 3 waves? Which price do you pay?
5. The baseline runs from −500 to 0 ms. What does the smearing do to it, and to the size of the ERD? Suggest a better baseline.
6. Design a wavelet that can't see into the future. What would you lose?

<details>
<summary>Hint</summary>

Squaring a bell curve doubles its exponent. And for a step, the smeared curve is the area of the bell up to the step.

</details>

**🔥 Exercise 8.3** · *Milestone 8 · extra hard* — **Harmless and harmful drift.** A decoder uses two features, the log power at C3 and at C4. "Left" has the mean (−0.7, +0.7), and "right" (+0.7, −0.7). All spreads are 1, and the features are independent. The decoder calculates C3 − C4 and decides by the sign.

1. How many per cent does it get right? (The difference of two features with the spread 1 has the spread $\sqrt 2$.)
2. In the afternoon, the person is tired, and *both* features rise by 1. What happens to the accuracy?
3. Now only C3 rises by 1, because its gel dries out. Calculate the accuracy.
4. Both move by the same amount in total in 2 and 3? Compare the lengths of the two shifts. Which number predicts the damage, the length of the shift or something else?
5. Suggest a measure of drift that only counts the harmful part. What do you need to know for it?
6. A system subtracts the mean of the last 50 trials from each feature. When does this repair case 3, and when does it do damage itself?

<details>
<summary>Hint</summary>

Draw the two clouds and the line between them. Then push both clouds along the line, and then across it.

</details>

**🔥 Exercise 9.3** · *Milestone 9 · extra hard* — **The prophet with the filter.** A colleague reports: "My AR model predicts alpha 200 ms ahead and explains 90 % of the variance." Their steps: filter the whole recording from 8 to 12 Hz with a zero-phase filter, train on the first half, and predict in the second half.

1. I did exactly the same with *pure white noise*. The result was also 90 %. How is this possible? Training and test were cleanly separated!
2. What does a zero-phase filter do with the value at the moment $t$? Which samples does it use?
3. With a causal filter, 31 % was left after 200 ms, and nothing after 300 ms. Where does this remaining predictability come from? Is it a cheat as well?
4. So what has to be true for a fair test? Describe the steps for a single forecast at the moment $t$.
5. Which quantity should be predicted in the end: the raw signal, the filtered signal, or the phase? Discuss what each of them would be worth for a stimulator.
6. Name two other steps in an EEG pipeline that can look into the future in the same hidden way.

<details>
<summary>Hint</summary>

Ask for every number that the model gets as input: at which moment would it have been known in a running system?

</details>

**🔥 Exercise 9.4** · *Milestones 1–9 · extra hard* — **Check the report.** Exactly one of these statements from an invented report is fine. Find it, and explain for each of the others what's wrong.

> **A.** "The ADF test on windows of one second was not significant. So EEG is not stationary within one second."
>
> **B.** "The alpha power rose over the session (regression over 300 trials, p = .01). The person got tired."
>
> **C.** "With wavelets of 10 waves, we found that the ERD begins 150 ms before the movement."
>
> **D.** "The residuals still had an autocorrelation of 0.3 at lag 1. Since the R² was 0.95, we kept the model."
>
> **E.** "Older people had less alpha power. The spectra were also flatter. So the alpha rhythm becomes weaker with age."
>
> **F.** "With windows of 0.5 s, we chose the AR order by AIC on separate training segments. The alpha estimate scattered less than Welch's, but it was 15 % too low compared with the spectrum of the whole recording. Since this was the same in both conditions, we used it for the comparison."
>
> **G.** "An AR spectrum of order 30 from 80 samples showed five separate rhythms."
>
> **H.** "Our sales model was tested on 50 randomly chosen weeks and was 40 % better than last year's values."

1. Which statement is fine? Which weakness does it admit, and why is this allowed here?
2. What's wrong with the others?
3. For E: which analysis would decide the question?
4. For B: name two explanations that have nothing to do with tiredness, and one reason why the p-value is too small.

<details>
<summary>Hint</summary>

For F, ask whether an estimate that's wrong by the same factor everywhere can still compare two conditions.

</details>
