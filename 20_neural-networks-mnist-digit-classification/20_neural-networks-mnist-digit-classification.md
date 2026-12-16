# 20. Neural Networks From Scratch — Handwritten Digit Classification (MNIST)

**Tier:** Intermediate (20/50) | **Estimated time:** 9 hours | **Prerequisites:** [11. Spatial Decomposition of EEG](../11_eeg-spatial-decomposition-pca-ica-tsne/11_eeg-spatial-decomposition-pca-ica-tsne.md), [12. Regularization](../12_regularization-hyperparameter-tuning-housing/12_regularization-hyperparameter-tuning-housing.md)

## Objective
Understand neural networks from the ground up by first implementing a basic feedforward network's forward and backward pass with plain `numpy` (no deep learning framework), then reproducing it with a real framework (Keras/PyTorch) on MNIST — so the framework never feels like magic.

## Why this matters
Deep learning frameworks hide an enormous amount of machinery (autograd, optimizers, initialization schemes) behind a `.fit()` call. If you jump straight to Keras/PyTorch without ever computing a gradient by hand, backpropagation stays a black box forever, and debugging a training run that isn't converging becomes guesswork instead of diagnosis. This project is the one time in the curriculum you build the engine before driving the car.

## The dataset
MNIST handwritten digits (70,000 28×28 grayscale images, 10 classes) — available built into Keras/PyTorch/`fetch_openml`, or as a Kaggle CSV.

## Suggested tools
`numpy` (for the from-scratch implementation), then `PyTorch` or `TensorFlow/Keras` (for the framework version), `matplotlib`.

## Milestones
1. **From-scratch forward pass**: implement a small feedforward network (e.g., 784 → 128 → 64 → 10) in raw `numpy`: weight initialization, matrix multiplications, ReLU and softmax activations — verify output shapes at each layer.
2. **From-scratch backward pass**: manually derive and implement backpropagation (chain rule through each layer) to compute gradients for every weight and bias, and implement a basic gradient descent update step.
3. **Gradient checking**: implement numerical gradient checking (finite differences) on a small subset of parameters to verify your analytical backpropagation is correct before trusting it to train anything.
4. **Train the from-scratch network**: train on a subset of MNIST (e.g., 5,000 images, for tractable runtime) using mini-batch gradient descent, and plot the training loss curve to confirm it's decreasing.
5. **Reproduce with a real framework**: build the identical architecture in PyTorch or Keras, train it, and confirm you get comparable accuracy to your from-scratch version — this is your proof that you understand what the framework is doing internally.
6. **Hyperparameter sensitivity**: in the framework version, systematically vary learning rate, batch size, and number of hidden units, and plot training curves for each to build intuition for what each hyperparameter actually controls.
7. **Activation and initialization experiments**: compare ReLU vs. sigmoid activations, and compare a sensible initialization (He/Xavier) vs. all-zeros initialization, observing and explaining the failure mode of zero initialization (symmetry — all neurons learn identically).
8. **Regularization in a neural net**: add dropout and/or L2 weight decay to your framework model, and show its effect on the train/validation loss gap versus the unregularized version.

## Deliverables
- A working from-scratch `numpy` implementation with a passed gradient check.
- A training loss curve from the from-scratch model showing convergence.
- A side-by-side accuracy comparison: from-scratch model vs. framework model with matched architecture.
- A set of hyperparameter sensitivity plots (learning rate, batch size, hidden units) from the framework model.
- A documented zero-initialization failure case and its fix.

## Skills & concepts covered
- Forward propagation through a multi-layer network
- Backpropagation and the chain rule, implemented manually
- Gradient checking as a debugging technique
- Mini-batch gradient descent
- Deep learning framework fundamentals (PyTorch/Keras tensors, autograd, optimizers)
- Activation functions (ReLU, sigmoid) and their trade-offs (vanishing gradients)
- Weight initialization schemes (He, Xavier) and the symmetry-breaking problem
- Dropout and weight decay as neural-network-specific regularization

## Time budget
- From-scratch forward pass: 1.5 hr
- From-scratch backward pass and gradient checking: 2.5 hr
- Training the from-scratch model: 1 hr
- Framework reproduction: 1.5 hr
- Hyperparameter and initialization experiments: 1.5 hr
- Regularization and write-up: 1 hr

## Evaluation checklist
- [ ] Gradient checking passes (numerical vs. analytical gradients agree within a small tolerance) before the from-scratch model is trained
- [ ] The from-scratch model's training loss visibly decreases and its final accuracy is reported
- [ ] The framework-based model matches the from-scratch model's architecture exactly for a fair comparison
- [ ] At least 3 hyperparameters are varied individually with their effect plotted
- [ ] The zero-initialization symmetry failure is demonstrated and explained, not just asserted
- [ ] Dropout/weight decay's effect on the train-validation gap is shown quantitatively

## Common pitfalls
- Skipping gradient checking and debugging a silently wrong backpropagation implementation by staring at loss curves alone — this wastes far more time than the check itself costs.
- Forgetting to divide gradients by batch size (or double-dividing), which silently changes the effective learning rate.
- Initializing all weights to zero and being confused why the network doesn't learn — this is meant to happen once, deliberately, in Milestone 7.
- Comparing your from-scratch model to a framework model with a *different* architecture or hyperparameters, making the "comparison" meaningless.

## Stretch goals
- Implement a second optimizer from scratch (e.g., momentum or Adam) on top of your basic gradient descent, and compare convergence speed.
- Extend the from-scratch implementation to support an arbitrary number of layers via a simple list-based architecture definition.
- Visualize the learned first-layer weights as images (each hidden unit's weight vector reshaped to 28×28) to see what patterns the network has learned to detect.

## Further reading / concepts to research
- The vanishing/exploding gradient problem and why it motivated ReLU and modern initialization schemes
- Automatic differentiation (autograd) and how it differs from manual/numerical differentiation
- The universal approximation theorem, and its (limited) practical relevance to why neural networks work
