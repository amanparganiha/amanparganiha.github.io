---
title: "The 9.9× Speed-Up That Didn't Survive a Fair Baseline"
date: 2026-12-03
tags: [Research, Evaluation, Video Captioning]
excerpt: "My thesis rebuilds selective decoding for streaming video captioning. An early result said 9.9× fewer decodes. A baseline that got the same pooling said otherwise."
---

My M.Tech thesis, LiveJEPA, rebuilds an idea from Meta FAIR's VL-JEPA called **selective decoding**. A live video becomes a continuous stream of meaning embeddings, and the expensive text decoder runs only when that meaning shifts, instead of captioning every few seconds whether or not anything happened. VL-JEPA reports 2.85× fewer decoding operations at similar quality. ([The full case study is here.](/work/livejepa))

Early on, my reconstruction reported something much better: **about 9.9× fewer decodes**. This post is about why that number is gone from the thesis.

## Two things changed at once

The comparison was adaptive decoding against uniform decoding at the same caption quality (time-aligned CIDEr-D). On paper, the only difference between them is *when* to decode.

In practice there was a second difference. Adaptive decoding closes a segment and decodes the **mean** embedding of everything in it. Uniform decoding, as I first implemented it, decoded a **single step** every 1/f seconds. So adaptive was getting two advantages: smarter timing, and averaging, which smooths out a noisy stream before the decoder ever sees it. The 9.9× number couldn't tell me which of the two was doing the work.

## The fix: a baseline that changes one thing

I added a schedule called `uniform_pool`: the same number of decodes at the same timestamps as uniform, but each one decodes the mean of its fixed block, which is the same pooling adaptive gets (and the protocol VL-JEPA itself uses). Now adaptive versus `uniform_pool` isolates the one thing the method claims: timing.

I also added a timing-free reference, `take_mean`: one caption per video, from the mean of the whole stream. If that scores well, the benchmark isn't rewarding timing much in the first place.

## What the fair comparison showed

On 40 held-out EgoExo4D takes, decoding the stream my predictor produces:

- Adaptive beat single-step uniform at 7 of 8 decoding rates.
- But it **tied `uniform_pool` at 6 of 8 rates**, with one significant win each way (paired bootstrap per take), and `uniform_pool` posted the best score overall: 0.358 against adaptive's 0.348.
- Pooling alone lifted uniform decoding by 5% to 26% at every rate.
- One caption per video scored 0.284, about what single-step uniform got with 1,412 decodes at 0.2 Hz (0.287). This benchmark barely rewards timing at all.

On this stream, the gain over uniform decoding comes from **averaging, not placement**. The 9.9× headline was comparing pooled adaptive against unpooled uniform, and it doesn't survive.

## Where selective decoding does work

The idea isn't wrong; it's conditional. On clean, redundant streams it does what it promises: on ground-truth embeddings, adaptive matched uniform's quality with about **1.6× fewer decodes on COIN steps** and about **2.5× fewer on EgoExo4D keysteps**. On dense streams, like the paper's own benchmark of atomic descriptions where an event arrives every couple of seconds, there's nothing to segment and uniform decoding wins at all 8 rates.

That's a more useful result than a single big number: it says *when* deciding when to speak pays off.

## What I'm keeping from this

1. **If your method changes two things, your baseline has to change one.** Otherwise you're measuring the bundle, not the idea.
2. **Add a reference that removes the thing you're claiming.** `take_mean` showed how little this benchmark rewards timing, which put every other number in context.
3. **Test per sample, with paired significance.** Averages alone couldn't tell me that most of the rate-by-rate differences weren't significant; per-take paired tests could.
4. **Report the corrected result.** The thesis has the smaller, true number, and the repository keeps every result next to the command that produced it so anyone can check.
