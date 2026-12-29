# 35. Generative Adversarial Networks — Synthetic Image Generation

**Tier:** Advanced (35/50) | **Estimated time:** 10 hours | **Prerequisites:** [21. Convolutional Neural Networks](../21_cnn-image-classification-cifar10/21_cnn-image-classification-cifar10.md)

## Objective
Build and train a Generative Adversarial Network (GAN) from a simple fully-connected version up to a DCGAN (deep convolutional GAN), generating synthetic images, and confront GAN training's notorious instability directly — mode collapse, non-convergence — as a hands-on diagnostic exercise, not just a warning in a textbook.

## Why this matters
GANs introduced the adversarial training paradigm (two networks in competition) that reshaped generative modeling and remains conceptually foundational even as diffusion models have become dominant for image generation. Training a GAN yourself is the best way to internalize why generative model training is fundamentally harder to diagnose than supervised learning — there's no single loss curve that tells you "it's working."

## The dataset
MNIST or Fashion-MNIST for the simple fully-connected GAN (fast to train, easy to visually judge quality), then CIFAR-10 or CelebA (a subset, for tractable training time) for the DCGAN, where color and more complex textures make quality assessment and instability more apparent.

## Suggested tools
`PyTorch` or `TensorFlow/Keras`, `matplotlib`, `torchvision.utils.make_grid` (for visualizing generated image grids over training).

**Graphics card (GPU):** you practically need one here. On a normal processor, training can take many hours or even days. If your computer has no NVIDIA card, use a free online notebook such as Google Colab.

## Milestones
1. **Understand the adversarial game**: before coding, write out in your own words what the generator and discriminator are each trying to optimize, and why their losses moving in "opposite directions" doesn't mean one loss going down is progress (unlike supervised learning).
2. **Build a simple GAN**: implement a fully-connected generator (noise vector → flattened image) and discriminator (flattened image → real/fake probability) on MNIST, and train them in the standard alternating fashion.
3. **Diagnose training by eye, not loss alone**: track generator and discriminator loss curves, but primarily judge progress by periodically sampling and visualizing generated images across training — explicitly show why loss curves alone are insufficient (e.g., losses can look "stable" while images are garbage, or vice versa).
4. **Reproduce mode collapse deliberately**: intentionally create conditions prone to mode collapse (e.g., too strong a discriminator, poor learning rate balance) and document the resulting failure — generated images collapsing to a small number of repeated patterns regardless of input noise.
5. **Stabilization techniques**: apply known GAN stabilization tricks (label smoothing, balanced learning rates between generator/discriminator, or a different loss formulation) and show the resulting improvement in sample diversity.
6. **Build a DCGAN**: replace fully-connected layers with convolutional/transposed-convolutional layers (following DCGAN architectural guidelines — batch norm, specific activation choices, no fully-connected hidden layers), and train on CIFAR-10 or a CelebA subset.
7. **Latent space exploration**: interpolate between two random noise vectors in latent space and generate the images along the interpolation path, checking whether the generator has learned a smooth, meaningful latent space (smoothly morphing images) rather than a disconnected one.
8. **Quantitative evaluation**: compute a basic quantitative image quality/diversity metric (e.g., Fréchet Inception Distance, FID, or Inception Score if compute allows — otherwise a simplified diversity proxy) to complement your qualitative visual judgments.

## Deliverables
- A training progression grid of generated images (e.g., a sample every N epochs) showing visible improvement over training.
- A documented mode collapse failure case with generated image evidence.
- A before/after comparison showing the effect of at least one stabilization technique.
- A DCGAN with a latent space interpolation visualization.
- A quantitative image quality metric (FID or equivalent) for your final DCGAN.

## Skills & concepts covered
- The adversarial training paradigm (minimax game between generator and discriminator)
- GAN training instability: mode collapse, non-convergence, and why loss curves alone are insufficient diagnostics
- GAN stabilization techniques (label smoothing, learning rate balance, architectural choices)
- DCGAN architectural guidelines (transposed convolutions, batch norm placement)
- Latent space structure and interpolation
- Generative model evaluation metrics (FID/Inception Score) as an alternative to supervised accuracy metrics

## Time budget
- Conceptual setup and simple GAN implementation: 2 hr
- Training diagnosis via visual sampling: 1.5 hr
- Mode collapse reproduction: 1.5 hr
- Stabilization techniques: 1.5 hr
- DCGAN implementation and training: 2.5 hr
- Latent space exploration and quantitative evaluation: 1 hr

## Evaluation checklist
- [ ] Generated image samples are tracked visually across training, not just loss values
- [ ] A genuine mode collapse failure case is reproduced and documented with image evidence
- [ ] At least one stabilization technique's effect is shown with a clear before/after comparison
- [ ] The DCGAN follows established architectural guidelines (not just "add some conv layers")
- [ ] Latent space interpolation produces a visually smooth transition between generated images
- [ ] A quantitative metric (FID or equivalent) accompanies the qualitative visual assessment

## Common pitfalls
- Judging GAN quality purely from the generator/discriminator loss values — a "converged-looking" loss can coexist with terrible or collapsed outputs.
- Letting the discriminator become too strong too quickly (perfect real/fake separation), which starves the generator of useful gradient signal and stalls learning.
- Forgetting to normalize input images to match the generator's output activation range (e.g., tanh output means images should be scaled to [-1, 1], not [0, 1]).
- Training for a fixed number of epochs regardless of visual output quality, rather than periodically checking generated samples to catch collapse or stagnation early.

## Stretch goals
- Implement a conditional GAN (cGAN) that generates images of a specified class on command, and evaluate whether conditioning improves training stability.
- Compare your DCGAN's outputs and training stability against a Wasserstein GAN (WGAN or WGAN-GP), which was specifically designed to address the training instability you've now experienced firsthand.
- Briefly compare your GAN samples' quality against a small pretrained diffusion model's samples on the same dataset, and discuss why diffusion models have largely supplanted GANs for state-of-the-art image generation despite GANs' faster sampling speed.

## Further reading / concepts to research
- The original GAN minimax objective and its connection to Jensen-Shannon divergence
- Wasserstein GAN and why the Earth Mover's distance formulation improves training stability
- Fréchet Inception Distance (FID) as a standard generative image quality metric
