# 19. NLP Fundamentals — Sentiment Analysis on Movie Reviews

**Tier:** Intermediate (19/50) | **Estimated time:** 8 hours | **Prerequisites:** [06. Logistic Regression](../06_logistic-regression-customer-churn/06_logistic-regression-customer-churn.md), [17. Gradient Boosting](../17_gradient-boosting-tabular-competition/17_gradient-boosting-tabular-competition.md)

## Objective
Classify movie reviews as positive or negative using classical NLP techniques — text preprocessing, Bag-of-Words, TF-IDF, and n-grams — paired with traditional ML classifiers, before you touch any neural network. Understand exactly what these classical text representations capture and where they fundamentally fall short.

## Why this matters
Modern NLP is dominated by transformers, but classical text representations remain fast, interpretable, and often "good enough" — and understanding them is essential to appreciating what embeddings and transformers actually improve on. This project also teaches text-specific preprocessing and evaluation habits (vocabulary size, sparsity, out-of-vocabulary words) that carry forward into every later NLP project.

## The dataset
The IMDB Movie Reviews dataset (50,000 labeled reviews, available via Kaggle, Hugging Face Datasets, or `tensorflow_datasets`) — a balanced binary sentiment classification benchmark.

## Suggested tools
`pandas`, `scikit-learn` (`CountVectorizer`, `TfidfVectorizer`, `LogisticRegression`, `MultinomialNB`, `Pipeline`, `GridSearchCV`), `nltk` or `spaCy` (for tokenization/lemmatization), `matplotlib`, `wordcloud` (optional).

## Milestones
1. **Text preprocessing pipeline**: implement lowercasing, punctuation/HTML-tag removal (IMDB reviews often contain `<br />` tags), tokenization, stopword removal, and stemming/lemmatization — and critically, test whether each step actually helps or hurts downstream accuracy rather than assuming it does.
2. **Bag-of-Words baseline**: vectorize with `CountVectorizer`, fit a Naive Bayes and a logistic regression classifier, and establish baseline accuracy/F1.
3. **TF-IDF comparison**: switch to `TfidfVectorizer` with the same classifiers and compare performance — explain in writing what TF-IDF weighting changes relative to raw counts.
4. **N-gram exploration**: extend to bigrams and trigrams (`ngram_range=(1,2)` etc.) and measure the accuracy/vocabulary-size trade-off as n-grams grow.
5. **Vocabulary and sparsity analysis**: inspect vocabulary size, sparsity of the resulting document-term matrix, and the most predictive words per class (highest/lowest coefficient logistic regression terms) — sanity-check that they make intuitive sense.
6. **Handle negation explicitly**: investigate how your model handles negation ("not good" vs. "good") with Bag-of-Words alone, demonstrate a failure case, and test whether adding bigrams meaningfully fixes it.
7. **Model comparison at scale**: compare Naive Bayes, logistic regression, and a linear SVM (`LinearSVC`) on the same TF-IDF features, with proper cross-validation and hyperparameter tuning (e.g., `max_features`, `min_df`, `max_df`, regularization strength).
8. **Error analysis**: manually read 15–20 misclassified reviews and categorize *why* they were misclassified (sarcasm, mixed sentiment, negation, rare vocabulary) — this qualitative pass is often more valuable than another metric.

## Deliverables
- A preprocessing ablation table showing accuracy with/without each preprocessing step (lowercasing, stopword removal, lemmatization).
- A comparison table: Bag-of-Words vs. TF-IDF, unigrams vs. bigrams, across at least 2 classifiers.
- A "most predictive words" table per class, sanity-checked for face validity.
- A qualitative error analysis categorizing 15–20 misclassifications by failure type.

## Skills & concepts covered
- Text preprocessing (tokenization, stopword removal, stemming vs. lemmatization)
- Bag-of-Words and document-term matrices
- TF-IDF weighting and its intuition (term frequency vs. inverse document frequency)
- N-grams and the vocabulary-size/accuracy trade-off
- Sparse matrix representations and their computational implications
- Linear classifiers on high-dimensional sparse text features (Naive Bayes, logistic regression, linear SVM)
- Qualitative error analysis as a complement to quantitative metrics

## Time budget
- Preprocessing pipeline and ablation: 2 hr
- Bag-of-Words and TF-IDF baselines: 1.5 hr
- N-gram exploration: 1 hr
- Vocabulary/negation analysis: 1.5 hr
- Model comparison and tuning: 1 hr
- Error analysis and write-up: 1 hr

## Evaluation checklist
- [ ] Each preprocessing step's effect on accuracy is tested individually, not just applied by convention
- [ ] Bag-of-Words and TF-IDF are directly compared on the same classifier and split
- [ ] The most predictive words per class are extracted and checked for plausibility
- [ ] A concrete negation-handling failure case is demonstrated
- [ ] A qualitative error analysis with named failure categories is included, not just a confusion matrix

## Common pitfalls
- Applying aggressive stemming/lemmatization by default without checking whether it actually improves your specific model (sometimes it doesn't, and can even hurt by merging distinct sentiment-bearing words).
- Fitting the vectorizer (`CountVectorizer`/`TfidfVectorizer`) on the full dataset before splitting, leaking test vocabulary statistics into training (fit only on the training set, then `transform` the test set).
- Ignoring `<br />` HTML artifacts and other scraping remnants specific to the IMDB dataset, which pollute the vocabulary with junk tokens.
- Treating this as "done" once accuracy looks good, without ever reading actual misclassified examples.

## Stretch goals
- Add a simple sentiment lexicon-based baseline (e.g., VADER or a word-count-based polarity score) and compare it against your trained models — lexicon methods need no training data at all.
- Extend to a 3-class problem (positive/neutral/negative) using a dataset with neutral labels, and discuss how the added class changes the difficulty.
- Try character n-grams instead of word n-grams and see if they help with typos/rare word forms.

## Further reading / concepts to research
- TF-IDF's mathematical formulation and the intuition behind the inverse-document-frequency term
- The "bag of words" assumption and precisely what structural information it discards (word order, syntax)
- Naive Bayes' conditional independence assumption and why it works surprisingly well for text despite being technically wrong
