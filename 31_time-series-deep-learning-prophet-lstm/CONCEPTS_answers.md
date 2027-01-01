# 31 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. The series is very similar to itself a week earlier: high values are usually followed by high ones 7 days later.
2. Train on the past, forecast the next piece, move the border forward, and repeat. Never train on data that comes after the forecast piece.
3. About one millionth ($0.5^{20} \approx 10^{-6}$). In the same way, the message for the first layers became so small during training that they no longer learned anything.

## 1. Rhythms

**1.1** (a) No. From 12 to 17 o'clock, 20 more come on both kinds of day. (b) Now it's three times as many on both. So it multiplies, and the waves grow with the level. (c) The week is the stronger rhythm. Yesterday is often a different kind of day. (d) "You've only seen the year once. A hill in summer could also have been a coincidence or a trend." (e) Two medium hills, one at 8 and one at 14 o'clock. No real day looks like this.

## 2. The calendar model

**2.1** (a) 45 and 85. (b) With a sum, the step from 8 to 15 o'clock must be the same on all days. But on Monday, it's −20, and on Saturday +80. (c) Separate daily curves for weekdays and weekends, or a model that multiplies. (d) It's only 10 % better than copying. You'd like to know whether this also holds in other weeks, and whether it's better where it matters. (e) Prophet hardly reacts: one week barely changes its parts. "The same as last week" copies the broken week completely, and is wrong by half in the following week.

## 3. Special days

**3.1** (a) Before: $(5 \cdot 50 + 360 \cdot 10)/365 = 10.5$. After: 10.1. (b) It shows an improvement of 5 %, but on the days it's about, the error has fallen by 70 %. (c) That the coefficients learn coincidences. A penalty helps, or putting similar days together ("public holiday in summer"). (d) In advance: sunset, school vacation. Only with a forecast: rain, number of ill employees. Yesterday's visitors: not at all, if you forecast 7 days ahead, because "yesterday" is then still in the future. (e) The sandwiches are sold *because* of the visitors, and on the same day. In the evening before, the number isn't known. That's a leak.

## 4. Windows

**4.1** (a) Five: (1–4 → 5, 6), (2–5 → 6, 7), (3–6 → 7, 8), (4–7 → 8, 9), (5–8 → 9, 10). (b) $N - L - H + 1$. (c) All those starting at 2 or later. Their answers contain the value 7 or later ones. (d) $1 - 0.2^2 = 96$ %. (e) That the values will still rise a lot later. The training values lie far below the mean, and this already gives away the future.

## 5. Memory

**5.1** (a) $0.5 \cdot 2 + 1 \cdot (-1) = 0$. (b) Don't change anything: f = 1, i = 0. Start again: f = 0, i = 1. (c) With 0.9: 8 % after 24 steps, practically nothing after 168. With 0.99: 79 % and 18 %. (d) Three gates and the suggestion for the note, each with its own weights. $4 \cdot (58 \cdot 48 + 48) = 11{,}328$. (e) That's 14 weights per window, and the windows overlap. It will quickly learn them by heart. Begin smaller, and stop early.

## 6. Horizons

**6.1** (a) 1 day: A. 7 days: B (just). 30 days: B. (b) A 12, B 10, baseline 13. The average hides that A is almost twice as good as B for tomorrow. (c) A: 0.42, 0.92, 1.33. B: 0.75, 0.83, 0.73. At 30 days, A is worse than the baseline. (d) A looks at the last values, B at the calendar. (e) $(2 + 2 + 10)/3 = 4.7$. For the MAPE, you'd have to divide by 0.

## 7. Uncertainty

**7.1** (a) q = 0.9: 18 and 1. q = 0.5: 10 and 5. (b) The absolute error (divided by 2). So q = 0.5 looks for the median. (c) 86 %, with a standard error of 2.1. So it's 1.9 standard errors too low. Possible, but suspicious: collect more data. (d) B. Almost the same coverage, but the statement is much more precise. (e) 100 %. So coverage alone doesn't say anything. You always have to look at the width as well.

## 8. The choice

**8.1** (a) A 10.6, B 11.1. (b) In 6 of 8. (c) Hardly. Even with a coin, you'd get 6 or more wins in 14 % of the cases. (d) A is much worse on holidays. Give A a holiday column, or use B for these weeks. And then test for longer than 8 weeks.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) January: $(21 \cdot 800 + 10 \cdot 1300)/31 = 961$. March: 929. (2) "In January, people go swimming more often." (3) Compare weekdays with weekdays, or first subtract the weekly rhythm. (4) The waves repeat on exactly the same date each year, but Easter moves. So it needs a column of its own.

**2.2** (1) The peak reaches 21, 34, 58, 89 and 100. (2) The curve is above or below zero there, for K = 4 between about −11 and 7. Smooth waves can't stand still, so they swing around zero. (3) From K = 7 on. (4) No. In my simulation with a noise of 25, the error was smallest at about 8 waves. With more, the curve follows the noise. (5) It has too few waves. Increase the order, but check with data that it hasn't seen.

**3.2** (1) For 1 day: close to 20, a little above it. For 10 days: about 35, because the forecast then knows hardly more than the calendar. (2) With the old weather *forecasts*, as they were known at that time. (3) The model learns to trust the temperature exactly as much as the forecast deserves. Otherwise, it trusts it too much. (4) For example, "number of patients on the ward today" for a forecast that's made in the morning.

**4.2** (1) 1 to 7 January. Its answer begins on 8 January. (2) In the input: no. At the moment of the forecast, this past would really be known. In the answer: yes. (3) The training window with the input from 25 to 31 December and the answer on 1 January. The network has then already seen this day as a solution. (4) Neighboring days are similar. The first test days are then easier than the later ones, and the result is too optimistic if the model has to run for months without new training. (5) Two weeks. After that, nothing is left of the memory, and it costs little data.

**5.2** (1) 1.9, 3.61, 6.86, 13.03. Errors: 0.1, 0.39, 1.14, 2.97. (2) 1.9, 3.8, 7.6, 15.2. Errors: 0.1, 0.2, 0.4, 0.8. (3) The first one. You don't know the true intermediate values. (4) In use, they see slightly wrong inputs, as never in training. They haven't learned to correct their own mistakes. (5) It doesn't feed anything back, so no mistake can grow in this way.

**6.2** (2) In my simulation (stays / mean / third rule): 1 step 8.3 / 15.1 / 8.0. 3 steps 13.2 / 15.1 / 11.8. 7 steps 17.7 / 15.1 / 14.3. 20 steps 20.9 / 15.1 / 15.1. The third rule is always the best one. (3) From 5 steps on, when $0.85^k$ falls below 0.5. (4) Towards the error of the mean. (5) "Stays" is like "same hour last week", the mean is like the calendar, and the third rule is like the calendar with a look at yesterday.

**7.2** (1) 13 wide (±6.6). (2) $\sqrt{4^2 + 10^2} = 10.8$. (3) Only 46 %. (4) ±17.7, so 35 wide. (5) The 4 becomes smaller, because the network knows more. The 10 stays, because that's chance in the world.

**8.2** (1) Too few is three times as expensive as too many. So he should rather plan for more. (2) One more place helps if more than n people come, and it was unnecessary if not. (3) It's worth it as long as $30 \cdot P(y \gt n) \gt 10 \cdot P(y \le n)$. At the best n, both are equal, so $P(y \gt n) = 10/40 = 25$ %. (4) $120 + 0.67 \cdot 20 = 133$. (5) The pinball loss with q = 0.75.

## Extra hard

**2.3** (1) $k t + \delta_1 \max(0, t - 10) + \delta_2 \max(0, t - 20)$. (2) The columns t, max(0, t − 10) and max(0, t − 20). Rows: (5, 0, 0), (15, 5, 0), (25, 15, 5). (3) Most of the kinks become exactly zero, and only the important ones remain. The squared penalty would make all of them small, but hardly any zero. So the trend would bend a little everywhere. (4) In the forecast, the last slope is extended. If it comes from a random wave, the error grows with every day. In the fit, the next kink repairs it. (5) After 1 month, it's narrow, and after 24, very wide, because many possible kinks add up. With a weaker penalty, the past kinks are larger. So larger ones are assumed for the future too, and the interval becomes even wider.

**5.3** (1) x = 1: f = 1, i = 1, g = 1. x = 0: f = 0, and g = 0 (then i doesn't matter). (2) w = 20, b = −10 gives sigmoid(10) ≈ 1 and sigmoid(−10) ≈ 0. (3) The same w and b for the input gate. For g, w = 10 and b = 0: tanh(10) ≈ 1, tanh(0) = 0. (4) 1, 2, 0, 1, 2, 3. (5) Its state always lies between −1 and 1. It would have to squeeze all the numbers from 0 to 20 in there, and with each step, tanh distorts the distances. The notebook of the LSTM has no such limit.

**6.3** (1) Inserted k times: $x_{t+k} = \phi^k x_t$ plus noise terms that all lie in the future. Their mean is zero, so the best forecast is $\phi^k x_t$. (2) The error is $e_{t+k} + \phi e_{t+k-1} + \dots + \phi^{k-1} e_{t+1}$. Independent terms: the variances add up. Closed form: $\sigma^2 \frac{1 - \phi^{2k}}{1 - \phi^2}$. (3) Towards $\sigma^2/(1 - \phi^2)$. That's exactly the variance of the series. So at some point, you know nothing more than the mean and the spread. (4) $\sqrt{1 - \phi^{2k}}$: 53 %, 79 % and 95 %. (5) From k = 8 on. Beyond this, the most complicated memory isn't worth it. A good calendar is enough.

**7.3** (1) If y lies above, the loss falls by q. If y lies below, it rises by 1 − q. (2) $-q (1 - P) + (1 - q) P = P - q$. (3) At P = q. So f is the point below which the truth lies with the probability q: the quantile. (4) 118, 108, 108 and 108. Between 120 and 200, every f is equally good, because exactly 9 of 10 values lie below it. (5) For q = 0.5, nothing changes: the best f lies between 80 and 90. The mean jumps from 92 to 272. So a model with absolute errors isn't impressed by single outliers, and one with squared errors is.

**8.3** (1) C. It separates the horizons, compares on the same weeks, says in how many weeks the model was better, and recommends it only where there's a real advantage. (2)
- *A:* Shuffled windows are almost copies of each other. And the two models were tested on different data.
- *B:* The measured temperature isn't known in advance.
- *D:* Right on average can mean too wide in some hours and too narrow in others.
- *E:* The column was fitted to exactly this one day, and then checked on it.
- *F:* A straight line was extended for five years. Nobody knows whether a kink is coming.
- *G:* At 4 in the morning, hardly anyone rents a bike. Then a mistake of two bikes is a huge percentage. The measure is useless, not the model.
- *H:* They picked out the good seeds. All of them have to be reported.

(3) Split by time, leave a gap, and have both models forecast the same days from the same starting points. (4) The mean absolute error, perhaps divided by the error of the baseline. It doesn't divide by the true value.
