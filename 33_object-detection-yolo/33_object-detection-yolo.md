# 33. Object Detection — Custom Object Detector with YOLO

> **Dropped.** This project is no longer part of the plan ([BCI_ROADMAP.md](../BCI_ROADMAP.md)). You don't need to do it.

**Tier:** Advanced (33/50) | **Estimated time:** 10 hours | **Prerequisites:** [29. Transfer Learning for CV](../29_transfer-learning-cnn-fine-tuning/29_transfer-learning-cnn-fine-tuning.md)

## Objective
Move from whole-image classification to object detection: localize and classify multiple objects within an image using a modern YOLO-family model, fine-tuned on a custom, self-annotated (or existing-but-small) dataset, with proper detection-specific evaluation (mAP, IoU).

## Why this matters
Classification answers "what is this image of," but most real vision applications (retail shelf monitoring, autonomous driving, defect detection, wildlife counting) need to answer "what objects are where, and how many." Object detection introduces a genuinely different problem structure — variable numbers of outputs per image, bounding box regression combined with classification, and non-maximum suppression — that classification alone doesn't prepare you for.

## The dataset
A small custom object detection dataset — either annotate ~100–300 images yourself using a free tool like Label Studio or Roboflow on a domain you find interesting (e.g., detecting specific objects around your home, a specific product category), or use a small existing detection dataset (e.g., a subset of the "Open Images" dataset or a Kaggle detection dataset with only 2–5 classes) to reduce annotation burden while still doing your own train/val split and evaluation from scratch.

## Suggested tools
`Ultralytics YOLO` (YOLOv8 or later), `Label Studio` or `Roboflow` (for annotation, if self-labeling), `OpenCV`, `matplotlib`.

## Milestones
1. **Understand the detection problem structure**: before training anything, study how a detection dataset differs from a classification dataset (bounding box coordinates + class per object, variable object count per image) and inspect your dataset's annotation format (e.g., YOLO `.txt` format: class, x_center, y_center, width, height, normalized).
2. **Data preparation and split**: organize images and annotations into the expected directory structure, and create a proper train/validation split, checking that all classes are represented in both splits.
3. **Baseline transfer learning fine-tune**: fine-tune a pretrained YOLO model (already trained on COCO) on your custom classes, and run inference on a handful of validation images to sanity-check that boxes are roughly in the right place.
4. **Understand IoU and NMS**: compute Intersection over Union (IoU) manually for a couple of predicted vs. ground-truth box pairs, and explain how non-maximum suppression (NMS) resolves the common problem of multiple overlapping predicted boxes for the same object.
5. **Evaluate with mAP**: compute mean Average Precision (mAP) at IoU=0.5 (and ideally the COCO-style mAP averaged over IoU thresholds 0.5–0.95), and interpret per-class AP to identify which classes the model struggles with most.
6. **Data augmentation for detection**: apply detection-specific augmentations (random crop, mosaic, horizontal flip) and verify bounding boxes are correctly transformed along with the image — a common bug source — then measure the mAP impact.
7. **Confidence threshold and NMS tuning**: sweep the confidence threshold and NMS IoU threshold, plot precision-recall trade-offs, and choose operating values appropriate for your use case (e.g., prioritizing recall for a safety application vs. precision for a low-false-alarm application).
8. **Error analysis**: categorize detection failures into false positives, false negatives, and localization errors (right class, poorly placed box), and visualize 5–10 representative failure examples with your interpretation of the likely cause.

## Deliverables
- A correctly structured, split annotated dataset.
- A fine-tuned YOLO model with mAP@0.5 and per-class AP reported on a held-out validation set.
- A manual IoU/NMS walkthrough demonstrating you understand the mechanics, not just the library call.
- A confidence/NMS threshold sensitivity analysis with a justified chosen operating point.
- An annotated failure gallery categorized by failure type.

## Skills & concepts covered
- Object detection problem framing (bounding box regression + classification, variable output count)
- Annotation formats and dataset preparation for detection
- Intersection over Union (IoU) and non-maximum suppression (NMS)
- Mean Average Precision (mAP) as the standard detection evaluation metric
- Detection-specific data augmentation (with correct bounding box transformation)
- Confidence/NMS threshold tuning for precision-recall trade-offs
- Detection-specific error analysis (false positive/negative/localization error)

## Time budget
- Data annotation/preparation and understanding the problem structure: 2.5 hr
- Baseline fine-tuning: 1.5 hr
- IoU/NMS understanding and mAP evaluation: 2 hr
- Augmentation and its impact: 1.5 hr
- Threshold tuning: 1.5 hr
- Error analysis and write-up: 1 hr

## Evaluation checklist
- [ ] The annotation format and train/val split are verified correct before training (all classes represented, no leakage of near-duplicate images across the split)
- [ ] IoU is computed manually at least once to confirm understanding beyond the library abstraction
- [ ] mAP@0.5 and per-class AP are reported, not just a single aggregate accuracy-like number
- [ ] Bounding-box-aware augmentation is verified to transform boxes correctly (e.g., by visualizing augmented images with their boxes overlaid)
- [ ] A confidence/NMS threshold is chosen deliberately based on a stated use-case trade-off, not left at default
- [ ] Failures are categorized by type (false positive, false negative, localization error), not just counted

## Common pitfalls
- Applying image augmentations (flips, crops) without correspondingly transforming the bounding box coordinates, silently corrupting labels.
- Having near-duplicate images (e.g., consecutive video frames) split across train and validation, producing an artificially inflated validation mAP.
- Judging model quality from a handful of visually inspected predictions without computing mAP — visual spot checks miss systematic per-class weaknesses.
- Using the default confidence threshold without considering the actual cost of false positives vs. false negatives for your specific use case.

## Stretch goals
- Deploy the fine-tuned model for real-time inference on a webcam feed and evaluate its practical frame rate and latency.
- Compare YOLO against a two-stage detector (e.g., Faster R-CNN) on the same dataset, discussing the speed/accuracy trade-off between single-stage and two-stage detectors.
- Extend to instance segmentation (pixel-level masks instead of just boxes) using a YOLO-seg variant or Mask R-CNN, if your annotation tool supports polygon/mask labeling.

## Further reading / concepts to research
- The evolution of YOLO (v1 through the latest version) and the single-stage vs. two-stage detector design trade-off
- COCO-style mAP calculation methodology (averaging over multiple IoU thresholds)
- Anchor-based vs. anchor-free detection head designs
