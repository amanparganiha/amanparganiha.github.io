---
title: "mAP Said 0.995. The Corners Were Still 10 Pixels Off."
date: 2026-12-03
tags: [Computer Vision, Evaluation, YOLO]
excerpt: "On a production vision system, the standard pose metric looked perfect while the robots needed millimetres. Here's the metric I chose checkpoints by instead, and why the framework's 'best' checkpoint wasn't."
---

This autumn I built a vision system for a client's aluminium casting line. Moulds ride a moving conveyor, a YOLO11s-pose model finds the four corners of every mould in each camera frame, and the system tells the skimming robots when each mould arrives, where its centre is and at what angle it sits. ([The full case study is here.](/work/mould-tracking-vision))

Halfway through training, the numbers said I was done. Pose mAP50 was 0.995 and mAP50-95 was about 0.99. The model wasn't done, and the reason is worth writing down.

## What mAP can't see

Keypoint mAP is built on object keypoint similarity (OKS). OKS scores each predicted keypoint by its distance to the label, scaled by the size of the object, and a prediction counts as a hit when the similarity clears a threshold. That scaling is the right idea for a benchmark full of people at different distances from the camera. It's the wrong idea for a mould that fills a large part of a high-resolution frame: there, a corner that's 10 pixels off barely moves the score at all.

10 pixels on this line is roughly 3 mm at the mould. The robots don't care about intersection or similarity. They care about millimetres at the point they skim and degrees of rotation. A metric that rounds a 3 mm error down to "correct" is measuring something the robot never asked about.

## The metric in the units of the decision

So I wrote the metric the decision actually needs:

- **Centre error:** the distance between the centre of the four predicted corners and the centre of the four labelled corners, in pixels and, through the line's calibration, in millimetres.
- **Angle error:** the difference between the predicted and labelled mould angle, in degrees.
- **Misses:** any mould on the test sets that the model failed to find at all.

Then I evaluated every saved checkpoint with it. The checkpoint the training framework saves as "best" is picked by a fitness score built from mAP, and because mAP had saturated near 1.0, that choice was close to arbitrary for what I cared about. Choosing by centre error instead gave a model with **0 missed moulds on all test sets**, a **median centre error of about 2.6 mm** and an **angle error of about 0.8°**, running live at about 12 frames per second.

## The labels set the floor

A metric this precise is only as good as the labels it compares against. If two people would click a corner 5 pixels apart, no model can be judged more precisely than that. So before training, I wrote a strict corner-labelling rule and labelled every frame myself, across empty and filled moulds and both dark and bright lighting. The data came from live captures of the line with repeated and near-duplicate frames filtered out. That matters for evaluation too: without it, near-identical frames can land on both sides of the train/test split and flatter the score.

## Checking against the physical world

Offline metrics were step one. On the line, the system checks itself against things it already knows: the spacing between consecutive moulds and their size. Those are fixed by the hardware, so if the measured spacing drifts, something is wrong (a bumped camera, a bad calibration), and the system raises a warning instead of quietly sending wrong offsets to the robots. It's the same idea as the centre-error metric: measure in the physical units the decision depends on, against a reference you trust.

## What I'd tell myself before the next one

1. **Pick the metric in the units of the decision.** If the consumer is a robot that skims in millimetres, the metric is millimetres.
2. **Don't let the framework choose your checkpoint.** "Best" means best by *its* fitness score. Save every checkpoint and choose by yours.
3. **A saturated metric is a warning, not a result.** When a score sits at 0.995, it has stopped distinguishing the models you're choosing between. That's the moment to find one that still can.
