---
title: "DDPM from scratch: teaching a network to undo noise"
summary: "The 2020 diffusion paper reimplemented in PyTorch without any diffusion library: noise schedule, training objective, UNet and sampler."
role: "Personal project"
period: "2026"
order: 6
cover: "/figures/ddpm-epochs"
coverCaption: "64 samples after 5, 15 and 30 epochs of training on Fashion-MNIST, each made from pure noise."
stack: [Python, PyTorch, Diffusion Models, UNet, Self-Attention]
metrics:
  - value: "1.6M"
    label: "parameters in the UNet"
  - value: "1,000"
    label: "denoising steps for every image"
  - value: "≈45 min"
    label: "to train 30 epochs on one NVIDIA T1000"
links:
  - label: "Code on GitHub"
    href: "https://github.com/amanparganiha/ddpm-from-scratch"
---

## Why build it

I wanted to understand diffusion at the level of the math, not just the API. So this is the paper (Ho, Jain and Abbeel, 2020) written out directly in PyTorch.

## The idea

Take a real image and add a little Gaussian noise, a thousand times over, until nothing of it is left. That direction needs no learning. Then train a network to go the other way, one step at a time. Start it from pure noise and it arrives at a new image.

Two facts make this practical. The noise can be added in one jump to any step, so training never has to walk through all thousand. And the network doesn't have to predict the cleaner image, only the noise that was added.

## The training objective

That leaves very little code. This is all of it:

```python
def p_losses(self, x0: torch.Tensor) -> torch.Tensor:
    b = x0.shape[0]
    t = torch.randint(0, self.timesteps, (b,), device=x0.device).long()
    noise = torch.randn_like(x0)
    x_t = self.q_sample(x0, t, noise)
    pred_noise = self.model(x_t, t)
    return F.mse_loss(pred_noise, noise)
```

Pick a random step for each image, add that much noise, ask the network what was added, and take the mean squared error.

## The network

The network is a small UNet: two stages down, a bottleneck, two stages up, with skip connections so fine detail isn't lost on the way.

It has to know how noisy its input is, so the step number becomes a sinusoidal embedding, as in a transformer, and goes into every residual block. Self-attention runs only at the low resolutions, where it lets distant parts of the image agree with each other.

## Training and sampling

I trained it on Fashion-MNIST for 30 epochs. The samples come from an exponential moving average of the weights, which gives noticeably cleaner images than the latest weights.

Sampling runs the whole process backwards: predict the noise, remove a little of it, add a touch of fresh noise, and repeat, a thousand times. The last step adds none.

Before any long run, `selftest.py` takes twenty training steps on random tensors and samples a few images. It takes about ten seconds and catches a wiring mistake before it costs any GPU time.

## What it isn't

- It's a study of the fundamentals: 28 × 28 greyscale images and no text prompts. The code can also train on CIFAR-10 with a wider network, but the results here are Fashion-MNIST only.
- There is no quality score such as FID. The sample grids are the evidence.
- Every image takes the full thousand steps. DDIM sampling would cut that to between 10 and 50, and is the natural next thing to add.
