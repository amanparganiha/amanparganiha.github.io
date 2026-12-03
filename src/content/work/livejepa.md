---
title: "LiveJEPA: does deciding when to caption really save work?"
summary: "My M.Tech thesis rebuilds VL-JEPA's selective decoding for streaming video captioning from released models, then tests its central claim against fair baselines."
role: "M.Tech thesis, IIIT Naya Raipur"
period: "2026, in progress"
order: 2
stack: [Python, PyTorch, V-JEPA 2, SONAR, FastAPI, OpenCV]
metrics:
  - value: "≈2.5×"
    label: "fewer decodes on clean streams (EgoExo4D keysteps)"
  - value: "0.846"
    label: "held-out cosine, up from 0.667 with 9× the data"
  - value: "29.9M"
    label: "trained parameters; encoder and decoder stay frozen"
links:
  - label: "GitHub"
    href: "https://github.com/amanparganiha/livejepa"
  - label: "Every result with its command"
    href: "https://github.com/amanparganiha/livejepa/blob/main/RESULTS.md"
---

## The idea

Captioning live video frame by frame is wasteful. Consecutive moments usually mean the same thing, and the text decoder is the most expensive part of the pipeline (1.37B parameters here). Meta FAIR's VL-JEPA proposed **selective decoding**: keep a cheap, continuous stream of meaning embeddings, watch it for semantic shifts, and decode text only when the meaning moves. It reports 2.85× fewer decoding operations at similar quality.

VL-JEPA has no public code or weights. So my thesis rebuilds the pipeline from released parts, trains the missing piece, and then asks whether the claim holds up under fair comparison.

## How it works

1. **Watch.** A frozen V-JEPA 2 encoder (ViT-L, 326M parameters) reads the latest 8 seconds of video: 16 frames sampled at 2 fps.
2. **Predict.** A predictor I trained, a 4-layer transformer with 29.9M parameters, maps that window into SONAR's 1024-dimensional sentence space. It's trained with InfoNCE plus a cosine loss.
3. **Decide.** The stream is smoothed, and a trigger measures how far the newest step has moved from the centroid of the last eight. Past a threshold (τ = 0.15) it closes the current segment.
4. **Speak.** The frozen SONAR decoder turns the closed segment's mean embedding into one caption. Otherwise the decoder stays off.

A FastAPI web app runs this live on a sample video, an upload or a webcam. It shows the semantic-shift meter against the threshold, decode counters and a caption track you can download as subtitles.

## Testing the claim fairly

The evaluation is the core of the thesis. I compared four decoding schedules: adaptive (selective decoding), uniform (one step every 1/f seconds), uniform with the same pooling that adaptive gets, and one caption per video as a timing-free reference. Every score uses real SONAR decoding and the paper's time-aligned CIDEr-D, with paired bootstrap significance tests.

- **On clean, redundant streams it works.** Adaptive matched uniform's quality with about 1.6× fewer decodes on COIN steps, and about 2.5× fewer on EgoExo4D keysteps.
- **On dense streams it doesn't.** On the paper's own benchmark (EgoExo4D atomic descriptions, 218 takes) an event arrives every couple of seconds, leaving nothing to segment, and uniform decoding wins at all 8 rates.
- **On the predicted stream, the gain is averaging.** Adaptive beat single-point uniform at 7 of 8 rates, but a uniform baseline given the same pooling tied it at 6 of 8, with one significant win each way.

![Time-aligned CIDEr-D against decoding rate on 40 held-out EgoExo4D takes (predicted stream): adaptive and pooled uniform sit together, well above single-point uniform](/work/livejepa/quality-vs-rate.png)

## The result I had to take back

An early version of this work reported "≈9.9× fewer decodes". That number compared pooled adaptive decoding with *unpooled* uniform decoding. Once the uniform baseline got the same pooling, the headline didn't survive, so the thesis reports the corrected result. Catching exactly this kind of gap is why the fair baseline exists.

## The predictor: data was the bottleneck

Same architecture and training recipe; only the amount of training data changed. Held-out cosine similarity to the true SONAR embedding, on 956 samples:

| Training clips | Held-out cosine |
|---:|---:|
| 2,962 | 0.667 |
| 5,529 | 0.733 |
| 26,360 | 0.846 |

The curve was still climbing at the largest size. Training on Action100M, VL-JEPA's own data, didn't help at my scale, while an in-domain EgoExo4D predictor raised CIDEr on that benchmark from 0.012 to about 0.33.

## Limitations

- The predictor says things close to what it was trained on: how-to steps (COIN) or everyday first-person actions (EgoExo4D). It can't caption arbitrary scenes.
- The live demo needs a CUDA GPU with about 8 GB. On the laptop GPU I developed on, the first caption takes about 50 seconds of context.
- One demo session runs at a time.

## Reproducibility

Every number in the repository's results file comes with the command that produced it, the selective-decoding logic has unit tests that run without a GPU, and a smoke test on synthetic embeddings shows the mechanism in seconds.
