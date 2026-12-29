# 21. Convolutional Neural Networks — Image Classification (CIFAR-10)

**Tier:** Intermediate (21/50) | **Estimated time:** 9 hours | **Prerequisites:** [20. Neural Networks From Scratch](../20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md)

## Objective
Build and train convolutional neural networks (CNNs) from a simple custom architecture up to a deeper design with modern regularization, on the CIFAR-10 image classification benchmark — a genuinely harder task than MNIST where a plain feedforward network struggles.

## Why this matters
CNNs are the foundational architecture for computer vision, and understanding convolution, pooling, and receptive fields is prerequisite knowledge for every later vision project in this curriculum (transfer learning, object detection, segmentation, GANs). CIFAR-10's small, low-resolution, but genuinely varied natural images are the standard proving ground for these concepts before moving to transfer learning on larger images.

## The dataset
CIFAR-10 (60,000 32×32 color images across 10 classes) — built into PyTorch/`torchvision` and Keras/`tf.keras.datasets`.

## Suggested tools
`PyTorch` or `TensorFlow/Keras`, `torchvision.transforms` (or `tf.keras` image augmentation layers), `matplotlib`.

**Graphics card (GPU):** not required, but training is much faster with one. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Feedforward baseline**: flatten the images and fit a simple feedforward network (like Project 20's architecture) on CIFAR-10, and observe how much worse it performs than on MNIST — this motivates why spatial structure matters.
2. **Build a basic CNN**: implement a small CNN (2–3 convolutional blocks with pooling, followed by fully connected layers) from the framework's layer primitives, and explain each layer's role (convolution = local feature detection, pooling = spatial downsampling/invariance).
3. **Visualize what convolution does**: apply a few hand-picked or randomly initialized filters to a sample image and visualize the resulting feature maps, connecting the abstract operation to a concrete visual output.
4. **Train and diagnose**: train your basic CNN, plot training/validation loss and accuracy curves per epoch, and diagnose whether you're overfitting, underfitting, or well-fit.
5. **Data augmentation**: add random crops, horizontal flips, and color jitter to the training pipeline, and quantify the effect on the train-validation gap and final validation accuracy.
6. **Batch normalization and deeper architecture**: add batch normalization layers and increase network depth, comparing convergence speed and stability with and without batch norm.
7. **Regularization**: add dropout and weight decay, and tune them via a validation set to reduce overfitting further, tracking the effect on the loss curves.
8. **Learning rate scheduling**: implement a learning rate scheduler (step decay or cosine annealing) and compare final accuracy and convergence speed against a fixed learning rate.

## Deliverables
- Training/validation loss and accuracy curves for at least 4 model variants (baseline feedforward, basic CNN, +augmentation, +batch norm/regularization/scheduling).
- Visualized feature maps from at least one convolutional layer on a sample image.
- A final results table comparing all variants on a held-out test set.
- A short write-up on which single change produced the largest improvement, and why that makes architectural sense.

## Skills & concepts covered
- Convolution, kernels/filters, stride, padding, and receptive fields
- Pooling layers and spatial downsampling
- CNN architecture design (stacking conv/pool blocks, then dense layers)
- Data augmentation for images
- Batch normalization and its effect on training stability/speed
- Dropout and weight decay in a CNN context
- Learning rate scheduling (step decay, cosine annealing)
- Diagnosing overfitting/underfitting from loss curves

## Time budget
- Feedforward baseline and basic CNN: 2 hr
- Feature map visualization: 1 hr
- Training, diagnosis, and augmentation: 2 hr
- Batch norm and deeper architecture: 1.5 hr
- Regularization and LR scheduling: 1.5 hr
- Final comparison and write-up: 1 hr

## Evaluation checklist
- [ ] The feedforward baseline is shown to underperform the CNN, with a stated reason grounded in spatial structure
- [ ] At least one convolutional layer's feature maps are visualized on a real image
- [ ] Training/validation curves are plotted and correctly diagnosed (overfitting vs. underfitting) for each variant
- [ ] Data augmentation's effect on the train-validation gap is quantified, not just described
- [ ] Batch normalization's effect on convergence speed/stability is shown with a direct before/after comparison
- [ ] A final held-out test accuracy is reported for the best model, distinct from validation accuracy used during development

## Common pitfalls
- Judging model quality from training accuracy alone — CIFAR-10 overfits easily with a moderately deep network, so validation curves are essential.
- Applying data augmentation to the validation/test set as well as training (augmentation should only be applied during training).
- Using a learning rate that's too high (loss diverges/oscillates) or too low (painfully slow convergence) without doing a basic learning rate sweep first.
- Forgetting to normalize input pixel values (e.g., to [0, 1] or standardized per-channel), which can stall or destabilize training.

## Stretch goals
- Implement a residual connection (a mini ResNet block) and compare training stability/depth-scaling behavior against your plain CNN.
- Use `torchsummary`/`model.summary()` to compute parameter counts per layer, and discuss where most of your model's capacity is concentrated.
- Try training the exact same architecture on a grayscale version of CIFAR-10 (averaging channels) and quantify how much accuracy is lost by discarding color information.

## Further reading / concepts to research
- The role of receptive field size and how it grows with network depth
- Batch normalization's original "internal covariate shift" motivation and the ongoing debate about why it actually helps
- Residual connections (ResNet) and why they enabled training much deeper networks
