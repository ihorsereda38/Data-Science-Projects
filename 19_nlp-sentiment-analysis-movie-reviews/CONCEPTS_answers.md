# 19 — Answers to the ✏️ exercises

Back to [CONCEPTS.md](CONCEPTS.md). The 🔒 items are your milestones, so they have no answer in any file. The answers to the optional exercises are in the last part.

Try each exercise first, for 20 minutes at most. If you had to look, close this file and write the solution again from memory the next day.

## Prerequisite check (A2)

1. 6 : 1. Independent hints multiply their odds.
2. 50 %.
3. With more columns than rows, it can fit the training data perfectly, even if the columns are pure chance. The brake keeps the weights small.

## 1. What a computer reads

**1.1** (a) For example: good, food, not, a, quiet, place, wifi, didn't, work. The `<br />` has to go *before* you cut, otherwise "foodnot" or "br" comes out. "WiFi" becomes "wifi". "didn't" either stays as one token, or becomes "did" and "n't". The only thing that matters is that you do it the same way everywhere. (b) Left are: good, food, quiet, place, wifi, work. That sounds like a very happy guest! (c) For example: "Be careful with the cups, they're dirty" and "a caring host". Both become "care". (d) 260 − 140 = 120 notes, so 1.2 points. That's 6 spreads, so certainly no chance. (e) On how many of the notes do the two versions disagree, and how often is each of them right? Without this, nobody knows whether 0.2 points are more than noise.

## 2. The first two classifiers

**2.1** (a) $1.15 - 1.34 + 0.05 = -0.14$. An unknown word has no column, so it's left out. (b) The odds are $e^{-0.14} = 0.87$, so the probability is 46 %. (c) $0.46 - 0.64 - 1.34 = -1.52$, so clearly unhappy. A human reads that it was *not* loud, so happy. In the bag, "not" and "loud" are two separate hints, and both speak for unhappy. (d) $(0 + 1)/(10 + 9) = 0.053$ and $(2 + 1)/(11 + 9) = 0.15$. The ratio is 0.35, and its logarithm is −1.05. (e) Every sum is doubled. So the probabilities become more extreme (80 % becomes 94 %), although there's no new information. The decision stays the same, because the sign of the sum stays the same.

**2.2** (a) 6 rows and 9 columns. (b) $54 - 20 = 34$ zeros. (c) Nothing. There's no column for it, so the word is ignored.

## 3. Rare words

**3.1** (a) 0, 2.3, 4.6 and 6.9. Each time a word becomes ten times as rare, it gets the same step more. (b) "very" gets $3 \cdot 1 = 3$ and "quiet" $1 \cdot 2 = 2$. The length is $\sqrt{13} = 3.6$, so the row is (0.83, 0.55). (c) They only have "good" in common: $0.40 \cdot 0.59 = 0.24$. (d) Only that the word is rare. That all three guests were unhappy is something that only the classifier can learn, from the labels. (e) How frequent the words are in the test notes. That's no information about the labels, so the harm is usually small. But it's still a leak, because with a really new note, you wouldn't have it.

## 4. Pairs

**4.1** (a) 7 and 6. (b) "loud very" and "very loud". (c) $5{,}000^3$, so 125 billion. (d) Set `min_df` to 2 or higher. A column with a single note can only help to recognize exactly this note. (e) The one with single words. It's equally good on new notes, much smaller, and easier to read. The 99.9 % only show how much the other one has learned by heart.

## 5. Zeros

**5.1** (a) $1 - 120/100{,}000 = 99.88$ %. (b) 2.5 billion cells with 8 bytes: 20 GB. The sparse one has 3 million entries with 12 bytes: 36 MB. (c) "good". It takes part in 4,000 decisions, "excellent" only in 12. (d) The accuracy is much too high, because the model recognizes Ada's reply and not the mood. Remove the replies from the texts, and measure again. (e) Perhaps it always comes together with "clear", and the two have shared the weight. Or the word is rare, and the brake has kept its weight small.

## 6. Negation

**6.1** (a) Without the pairs: +1.5, +1.2, −1.8, −2.1. With the pairs: "not good" gets +0.2 and "not bad" −1.2. (b) In both. "not good" still looks (barely) happy, and "not bad" unhappy. (c) Less than −1.2. The pair is rare, so a strong weight would only improve a few notes, and the brake doesn't allow this. (d) $-0.3 + 0 + 1.5 = 1.2$, so happy. The pairs "not very" and "very good" don't help. (e) "The showers were not NEG_clean NEG_and NEG_warm. Good food." It's sensible to stop at the next punctuation mark. But in "not clean but warm", the word "warm" would be marked by mistake.

## 7. Three lines

**7.1** (a) 0, 0, 0.6 and 1.5. The SVM only listens to the last two. (b) $\ln(1 + e^{-3}) = 0.05$ and $\ln(1 + e^{0.5}) = 0.97$. (c) For the SVM, nothing at all changes. The logistic regression changes a tiny bit, because each of them still has a loss of 0.0003. Naive Bayes changes a lot: it counts the words of *all* notes, and 1,000 additional ones change the frequencies. (d) $3 \cdot 2 \cdot 4 = 24$ combinations, and with 5 folds 120 models. (e) For the 20 most unhappy ones, the order is enough, so the SVM will do. For "more than 30 %", she needs real probabilities.

## 8. Errors

**8.1** (a) Irony, mixed opinion, and negation (it's a happy guest!). (b) 40 % of 15 %, so 6 points. (c) No. 8 against 5 in only 20 texts can easily be chance. (d) 3 of 20 errors are 15 %, so $0.15 \cdot 15 = 2.3$ points. No model can get much past 98 % in this test. (e) The two with 99 %. There, something has misled the model completely: a wrong label, irony, or a suspicious word. The ones near the border are simply difficult notes.

---

# Part D — Answers to the optional exercises

## Optional exercises

**1.2** (1) clean, clean, cleanli, friend, fami, bus (only two letters would be left), glass, hope. (2) For example: cleaning and cleaned, showers and shower. (3) For example: "friendly" and "friend", or "hopeful" and "hopeless", if you also cut off "-less". With these rules, "wing" stays, but "string" becomes "str". (4) It matters if the words have a different mood, as "hopeful" and "hopeless" do. "fami" is ugly, but harmless, as long as every "family" becomes "fami" and nothing else does.

**2.3** (1) In my simulation, naive Bayes was ahead with 30 and 100 notes (58 % against 56 % with 100). With 300, both were equal, and with 1,000 and 3,000, the logistic regression was ahead (70 % against 69 % with 3,000). (2) Naive Bayes. It counts the same hint three times. The logistic regression shares the weight among the three columns. (3) Naive Bayes, and with the copied words even more. (4) Strong assumptions help with few trials, even if they're a bit wrong. With many trials, they become a disadvantage.

**3.2** (1) Both get the same value, so (0.71, 0.71). (2) $0.71 \cdot 0.56 + 0.71 \cdot 0.56 = 0.79$ and $0.71 \cdot 0.52 = 0.37$. (3) Both contain "showers". The similarity only asks whether two notes talk about the *same things*, and not whether they have the same opinion. (4) Nothing. For the table, "calm" and "quiet" are as different as "calm" and "loud". It doesn't know any meanings. Word embeddings solve exactly this problem.

**4.2** (1) In my text, there were 4,600 different words after 10,000 words, 23,000 after 100,000, and 57,000 after a million. The curve becomes flatter, but it doesn't stop before the vocabulary is used up. (2) The pairs grow almost as fast as the text, and nearly every triple is new. (3) 91 % with a million words. (4) Only a few percent of the columns are left. But because these are the frequent pairs, they cover a much larger share of the text.

**5.2** (1) Values: 2, 1, 3. Columns (counted from 0): 1, 3, 0. Beginnings: 0, 2, 2, 3 (the last number says where the list ends). (2) For a row, you only need its beginning and that of the next row. For a column, you have to go through the whole list. So there's also a version that's sorted by columns. (3) An entry costs 12 bytes instead of 8. So it pays off if less than two thirds of the cells are filled, which means from one third of zeros on. (4) EEG values are practically never exactly zero. So you'd need more memory instead of less.

**6.2** (1) For example: not, no, never, nobody, nothing, without, hardly, don't (and all words with n't). (2) At the next punctuation mark, at a "but", or after three to five words. (3) "not only quiet but also clean": "quiet" is marked, although it's meant in a positive way. "nobody complained": works if "nobody" is in the list. "I can't say that I liked it": with a limit of three words, "liked" isn't marked any more. "no problem at all": "NEG_problem" is a *happy* word, and that's fine. The classifier can learn this. (4) The function has fixed rules. It has learned nothing from the data. The vectorizer learns the vocabulary and the idf.

**7.2** (1) −1, −1 and 0. (2) −0.88, −0.38 and −0.05. (3) With both, the strength is about 1. So the worst note pulls as strongly as a moderately bad one, but not more. With a squared error, it would pull more than ten times as strongly. (4) For example, a hinge loss that stays constant below $z = -1$. The price is that the loss isn't a simple valley any more. It can have several low points, and the result depends on where you begin.

**8.2** (1) Negation $14/50 \cdot 11 = 3.1$ points, mixed opinion 2.6, irony 2.0, rest 2.0, wrong label 1.3. (2) Negation: $0.5 \cdot 3.1 = 1.5$ points for one day. Irony: $0.2 \cdot 2.0 = 0.4$ points for about 20 working days, so 0.02 per day. (3) Wrong labels. You could correct the labels in the test set, by a rule that you write down first, and for *all* notes, not only for the errors. (4) Because you've used the old ones to develop your solution. They've become training data. And the new version makes new errors.

## Extra hard

**2.4** (1) The probability of a note with the counts $x_j$ is proportional to $\prod_j p_j^{x_j}$ for happy guests, and $\prod_j q_j^{x_j}$ for unhappy ones. The logarithm of the ratio is $\sum_j x_j \ln(p_j/q_j)$, and the odds before reading come on top: $b = \ln(P(\text{happy})/P(\text{unhappy}))$. (2) Both models have the form "constant plus sum of weights". Logistic regression chooses the one with the smallest log loss among *all* of these, and naive Bayes is one of them. (On new data, it can still be better.) (3) For naive Bayes, the part with the words is doubled, so it becomes much too sure of itself. Logistic regression gives each copy half of the weight, and the sum stays the same. (4) $2^5 = 32 : 1$, so 97 % instead of 67 %. (5) Only the constant $b$. Subtract $\ln 2$ from it, in both models. The weights of the words are about the ratio *within* the groups, and this hasn't changed.

**3.3** (1) With the weights $w_j/c_j$ on the new table, every sum is the same as before. So both tables allow exactly the same predictions, and the best one is the same. (2) With $v_j = w_j c_j$ (the weight that the old column would need), the sum is the same, and the punishment is $w_j^2 = v_j^2/c_j^2$. (3) Words with a large factor, so the rare ones. That's often useful, because they say more. But they're also the ones about which you know the least. That's why `min_df` belongs to it. (4) A tree doesn't change at all, since its questions move along with the scale. K-means changes a lot, because the rare words get more influence on the distances. (5) Without $b$ and with *fixed* weights, the decision can't change: dividing by a positive number doesn't change any sign. With $b$, it can: $w = 1$, $x = 3$, $b = -2$ gives $+1$, but with the length 1, it's $1 - 2 = -1$. And during the learning, the weights also change without $b$, because long notes no longer pull more strongly than short ones.

**6.3** (1) Words: it 3, was 3, the comma 2, good, bad and over once each, in both notes. Pairs: "it was" 3, ", it" 2, and "was good", "good ,", "was bad", "bad ,", "was over" once each, in both notes. (2) The triples are also the same. Only with four words are they different: the first note contains ", it was bad", the second one ", it was good". (3) If you leave out the last word of every n-gram, you get all the groups that are one word shorter, except for the very last one of the note. So if the n-grams are the same, these are the same too, except perhaps for one at the edge. Then the same argument again for the next shorter ones. (4) For example: "I can't say, after three nights right next to the motorway, that it was good." For every length $n$, there's a sentence in which the two words are farther apart. And the longer the groups, the rarer each of them is. (5) While reading, it would have to remember that there's an open "can't", and then let it act on a later word, no matter how far away it is. So the meaning of a word must be able to depend on any other word. (You'll meet this again in project 32.)

**7.3** (1) The distance of a point from the plane $w^T x = 0$ is $\lvert w^T x \rvert/\Vert w \Vert$. For $w^T x = 1$, that's $1/\Vert w \Vert$. The street reaches from −1 to +1, so its width is $2/\Vert w \Vert$. (2) Before the bend, the derivative of the hinge with respect to $w$ is $-y_i x_i$, and behind it, it's 0. Setting the sum to zero gives $w = C \sum_i y_i x_i$ over the notes before the bend. (For notes exactly at the bend, the factor lies between 0 and $C$.) (3) Nothing happens to the border, because the deleted notes didn't contribute anything. With logistic regression, it moves a bit, because every note contributes a little. (4) At most with the factor $C$. So a small $C$ limits the damage by wrong labels. (5) If *every* model makes zero errors in the training, the errors can't tell you which one is good. Then you need another criterion. A wide street means: small changes in a note don't turn the decision around.

**8.3** (1) E. It measures the small effect on all reviews and the large one on the test pairs, explains why they're so different, and reports both. (2)
- *A:* The list contains "not". After that, nobody could find anything else.
- *B:* The vocabulary and the idf have seen the test reviews.
- *C:* 0.1 points are noise, as long as nobody shows the opposite.
- *D:* This word comes from the way in which the reviews were collected. The model recognizes the form and not the mood.
- *F:* A large weight isn't a large influence. 9 reviews can't be responsible for most of the correct answers.
- *G:* The errors were chosen because they were interesting, and irony is interesting.
- *H:* An SVM gives a distance to the border, and not a probability.

(3) Because the information was removed before the investigation. Without the "not", "good" and "not good" are the same text. (4) Draw 20 or better 50 errors at random, and let two people sort them independently. If 20 of 50 are ironic, one may say: "about 40 % (between 26 % and 55 %)".
