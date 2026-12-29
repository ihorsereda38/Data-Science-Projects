# 46. Semantic Segmentation & Real-Time Video Pipeline — Autonomous-Driving-Style Perception System

> **Dropped.** This project is no longer part of the plan ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). You don't need to do it.

**Tier:** Expert (46/50) | **Estimated time:** 12 hours | **Prerequisites:** [33. Object Detection](../33_object-detection-yolo/33_object-detection-yolo.md), [29. Transfer Learning for CV](../29_transfer-learning-cnn-fine-tuning/29_transfer-learning-cnn-fine-tuning.md)

## Objective
Build a pixel-level semantic segmentation model (classifying every pixel in a scene, e.g., road/car/pedestrian/sky) and integrate it into a real-time video processing pipeline with frame-by-frame inference, temporal smoothing, and a hard latency budget — the perception-system pattern underlying autonomous driving and video analytics products.

## Why this matters
Object detection (Project 33) draws boxes; segmentation delineates exact shapes, which matters enormously for tasks like drivable-area detection, medical imaging, or precise scene understanding. Beyond the modeling, running a heavy model against a live video stream while hitting a real-time frame budget — and handling the temporal flicker that comes from scoring each frame independently — is a systems problem most tutorials skip entirely.

## The dataset
The Cityscapes dataset (urban street scenes with detailed pixel-level segmentation labels) or CamVid (a smaller, more tractable alternative) for training; any dashcam-style video (your own recording or a public sample) for the real-time pipeline portion.

## Suggested tools
`PyTorch` (`segmentation_models_pytorch` or a U-Net/DeepLabV3 implementation), `OpenCV` (video I/O and processing), `torchvision`, `matplotlib`.

## Milestones
1. **Understand the segmentation label format**: inspect the pixel-level mask format (each pixel labeled with a class index), visualize a few images with their ground-truth masks overlaid, and compute class frequency to check for severe class imbalance (sky and road usually dominate; pedestrians are rare).
2. **Build/fine-tune a segmentation model**: fine-tune a pretrained segmentation architecture (e.g., DeepLabV3 or U-Net with a pretrained encoder) on your dataset, using an appropriate loss for imbalanced pixel classes (weighted cross-entropy or a Dice/IoU-based loss).
3. **Segmentation-specific evaluation**: evaluate with mean Intersection over Union (mIoU) per class and overall, and identify which classes (likely the rare ones) have the worst IoU — connect this back to the class imbalance observed in Milestone 1.
4. **Static image inference pipeline**: build a clean inference function that takes a raw image and returns a colored segmentation mask overlay, and verify visual quality on held-out test images.
5. **Real-time video pipeline — naive version**: apply your segmentation model to every frame of a video independently, measure frames-per-second (FPS) achieved, and observe the "flicker" artifact — inconsistent segmentation between consecutive nearly-identical frames.
6. **Meet a latency budget**: if naive per-frame inference doesn't hit your target FPS (e.g., 15-30 FPS for "real-time"), apply at least one optimization — model quantization, a lighter/faster architecture, reduced input resolution, or frame skipping with interpolation — and measure the resulting speed/accuracy trade-off.
7. **Temporal smoothing**: implement a temporal consistency mechanism (e.g., exponential moving average of class probabilities across frames, or optical-flow-based mask propagation) and show it measurably reduces frame-to-frame flicker compared to independent per-frame inference.
8. **End-to-end pipeline demonstration**: produce a final annotated video output combining your optimized model and temporal smoothing, and write a short report on the achieved FPS, mIoU, and the specific trade-offs you made to hit your latency budget.

## Deliverables
- A class frequency / imbalance analysis of the segmentation dataset with example ground-truth mask overlays.
- A fine-tuned segmentation model with per-class and overall mIoU reported.
- A naive per-frame video pipeline with measured FPS and a documented flicker artifact.
- At least one latency optimization with a measured speed/accuracy trade-off.
- A temporal smoothing implementation with a quantified flicker reduction.
- A final annotated demonstration video with an accompanying performance report.

## Skills & concepts covered
- Semantic segmentation architectures (U-Net, DeepLabV3) and pixel-level classification
- Class-imbalanced loss functions for segmentation (weighted cross-entropy, Dice loss)
- Mean IoU as the standard segmentation evaluation metric
- Real-time video processing pipeline construction and FPS measurement
- Model optimization techniques for latency (quantization, architecture choice, resolution trade-offs)
- Temporal consistency/smoothing techniques for per-frame model outputs
- End-to-end systems thinking: balancing model quality against a hard latency constraint

## Time budget
- Label format understanding and imbalance analysis: 1.5 hr
- Model fine-tuning: 2.5 hr
- mIoU evaluation: 1.5 hr
- Static inference pipeline: 1 hr
- Naive video pipeline and flicker observation: 1.5 hr
- Latency optimization: 2 hr
- Temporal smoothing: 1.5 hr
- Final demonstration and report: 0.5 hr

## Evaluation checklist
- [ ] Class imbalance in the segmentation labels is quantified before model training
- [ ] mIoU is reported per-class and overall, with the worst-performing classes connected back to the imbalance analysis
- [ ] The naive per-frame video pipeline's FPS is measured and the flicker artifact is explicitly documented (e.g., via a comparison of consecutive frame outputs)
- [ ] At least one latency optimization is applied with a measured before/after speed and accuracy trade-off
- [ ] Temporal smoothing's flicker reduction is quantified, not just visually asserted
- [ ] The final report explicitly states the achieved FPS and mIoU trade-off

## Common pitfalls
- Using plain (unweighted) cross-entropy loss on a heavily class-imbalanced segmentation task, causing the model to essentially ignore rare but important classes (e.g., pedestrians) in favor of dominant classes (sky, road).
- Reporting only overall mIoU, which can look deceptively good while rare-class performance is very poor.
- Measuring "real-time" performance on a single warmed-up frame rather than sustained throughput across a full video, missing effects like memory pressure or thermal throttling over time.
- Confusing model accuracy improvements with pipeline latency improvements — a more accurate but much slower model may fail to meet the actual real-time constraint the system requires.

## Stretch goals
- Combine segmentation with your Project 33 object detector into a combined perception output (e.g., segmentation for drivable area, detection for discrete objects like vehicles and pedestrians).
- Deploy the optimized model with a proper inference runtime (ONNX Runtime or TensorRT) and measure the additional speedup over a standard PyTorch inference loop.
- Extend temporal smoothing with optical flow-based mask warping (propagating the previous frame's mask forward using estimated motion) instead of simple probability averaging, and compare flicker reduction and computational cost.

## Further reading / concepts to research
- Encoder-decoder segmentation architectures (U-Net) and dilated/atrous convolutions (DeepLab family) for preserving spatial resolution
- Dice loss and Intersection-over-Union-based loss functions, and why they're often preferred over cross-entropy for imbalanced segmentation
- Model quantization (post-training and quantization-aware training) as a latency optimization technique
