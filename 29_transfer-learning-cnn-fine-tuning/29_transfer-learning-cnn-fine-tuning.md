# 29. Transfer Learning for Computer Vision — Fine-Tuning a Pretrained CNN

> **Don't start this version.** It is the old text and will be replaced by a BCI project: cross-subject transfer ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). Some links and datasets below are out of date.

**Tier:** Advanced (29/50) | **Estimated time:** 9 hours | **Prerequisites:** [21. Convolutional Neural Networks](../21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md)

## Objective
Build an image classifier for a custom, small, real-world image dataset (not a standard benchmark) by fine-tuning a large pretrained CNN (e.g., ResNet50 or EfficientNet), and rigorously compare feature extraction vs. full fine-tuning vs. training from scratch — quantifying exactly how much transfer learning saves you in data and compute.

## Why this matters
Training a CNN from scratch requires huge labeled datasets most real projects don't have. Transfer learning — reusing features learned on a massive dataset like ImageNet — is the practical default for almost every real-world computer vision task with limited data. Understanding *when* to freeze layers vs. fine-tune them, and how learning rates need to change accordingly, is what makes transfer learning work well instead of catastrophically forgetting the pretrained features.

## The dataset
A small, real-world image classification dataset with limited samples per class — good options include "Intel Image Classification" (natural scenes), "Food-101" (or a subset), or a niche dataset you care about (e.g., plant disease, dog breeds) with a few hundred to a few thousand images per class. The scarcity of data relative to CIFAR-10/MNIST is the point.

## Suggested tools
`PyTorch` (`torchvision.models`) or `TensorFlow/Keras` (`tf.keras.applications`), pretrained ImageNet weights, `matplotlib`.

**Graphics card (GPU):** not required, but training is much faster with one. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **From-scratch baseline (deliberately weak)**: train a CNN of similar depth to Project 21 from random initialization on your limited dataset, and observe how poorly it performs given the small data size — this is your motivating floor.
2. **Feature extraction**: load a pretrained model (e.g., ResNet50) with its convolutional base frozen, replace only the final classification head, and train just that head on your dataset; compare accuracy against the from-scratch baseline.
3. **Fine-tune the top layers**: unfreeze the last few convolutional blocks (not the whole network) and continue training with a small learning rate, comparing accuracy against pure feature extraction.
4. **Full fine-tuning**: unfreeze the entire network and fine-tune end-to-end with an even smaller learning rate, and compare against partial fine-tuning — including checking for overfitting given your limited dataset size.
5. **Learning rate strategy**: implement differential/discriminative learning rates (lower rate for early frozen-then-unfrozen layers, higher rate for the new head) and compare against a single global learning rate for the full fine-tuning case.
6. **Data efficiency curve**: train your best transfer learning setup on progressively smaller fractions of your training data (e.g., 100%, 50%, 25%, 10%) and plot accuracy vs. training set size, comparing this curve against the same experiment for the from-scratch model.
7. **Architecture comparison**: repeat feature extraction with a second pretrained architecture (e.g., EfficientNet vs. ResNet) and compare accuracy, parameter count, and inference speed.
8. **Failure case analysis**: inspect the most confidently wrong predictions from your best model, and discuss whether they reveal dataset issues (mislabeled images, ambiguous classes) or genuine model limitations.

## Deliverables
- A comparison table: from-scratch vs. feature extraction vs. partial fine-tuning vs. full fine-tuning, all evaluated on the same test set.
- A data efficiency curve comparing transfer learning vs. from-scratch training across dataset size fractions.
- A second-architecture comparison (e.g., ResNet vs. EfficientNet) on accuracy, size, and speed.
- A failure case gallery with discussion of root causes (data vs. model).

## Skills & concepts covered
- Transfer learning: feature extraction vs. fine-tuning
- Freezing/unfreezing layers and progressive unfreezing strategies
- Differential/discriminative learning rates
- Data efficiency and why transfer learning matters most when labeled data is scarce
- Comparing pretrained architectures on the accuracy/size/speed trade-off
- Failure analysis distinguishing data quality issues from model limitations

## Time budget
- From-scratch baseline: 1.5 hr
- Feature extraction: 1.5 hr
- Partial and full fine-tuning: 2 hr
- Learning rate strategy comparison: 1.5 hr
- Data efficiency curve: 1.5 hr
- Architecture comparison and failure analysis: 1 hr

## Evaluation checklist
- [ ] The from-scratch baseline is trained on the identical dataset/split as all transfer learning variants for a fair comparison
- [ ] Feature extraction, partial fine-tuning, and full fine-tuning are all compared under matched training budgets
- [ ] A discriminative/differential learning rate strategy is tested against a single global rate
- [ ] A data efficiency curve is produced comparing transfer learning against from-scratch training as data shrinks
- [ ] At least two pretrained architectures are compared, not just one
- [ ] Failure cases are inspected and categorized (data issue vs. model issue), not just displayed

## Common pitfalls
- Using the same (relatively high) learning rate for full fine-tuning as you would for training a head from scratch, causing the pretrained weights to be destructively overwritten ("catastrophic forgetting" of useful pretrained features).
- Forgetting to preprocess images with the exact normalization statistics (mean/std) the pretrained model was originally trained with — mismatched preprocessing silently degrades transfer performance.
- Fine-tuning the entire network on a very small dataset without adequate regularization, leading to severe overfitting despite starting from good pretrained weights.
- Concluding "transfer learning always wins" without checking the specific scenario — with very large task-specific datasets, from-scratch or full fine-tuning can sometimes match or exceed frozen feature extraction.

## Stretch goals
- Apply Grad-CAM to visualize which regions of an image your fine-tuned model attends to when making a prediction, and check if it focuses on sensible regions.
- Experiment with progressive unfreezing (gradually unfreezing one block at a time over training epochs) instead of an all-at-once unfreeze.
- Try a model pretrained on a more task-relevant dataset than ImageNet (if one is available for your domain) and compare transfer quality against the generic ImageNet-pretrained model.

## Further reading / concepts to research
- Catastrophic forgetting in neural network fine-tuning
- Discriminative fine-tuning and slanted triangular learning rates (concepts popularized in ULMFiT, applicable to vision too)
- Grad-CAM and other CNN visualization/interpretability techniques
