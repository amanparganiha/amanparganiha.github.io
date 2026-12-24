---
title: "Keyway: a setup plan the model can't make up"
summary: "An onboarding assistant for a password manager. A language model personalizes each plan, but it can only choose from steps that exist."
role: "Personal project"
period: "2026"
order: 7
cover: "/work/keyway/plan.webp#1280x800"
coverAlt: "A Keyway setup plan: the first of eight steps is done on an iPhone, and a banner offers help with a failed password import"
coverCaption: "A developer's plan in a local demo, made by the rule-based planner. The first step was finished on the simulated iPhone, and a failed import brought up the banner."
stack: [TypeScript, Next.js, React, Fastify, zod, PostgreSQL, Redis, OpenAI API, SwiftUI, Playwright]
metrics:
  - value: "18"
    label: "steps in the catalog, the only ones the model can use"
  - value: "15 s"
    label: "for the model to answer before the rules take over"
  - value: "0"
    label: "emails or user IDs sent to the model"
links:
  - label: "Code on GitHub"
    href: "https://github.com/amanparganiha/keyway"
---

## The problem

Setting up a password manager is a list of small jobs, and the right list depends on who you are. A developer wants the command-line tool and the SSH agent. A team admin needs invites, shared vaults and single sign-on. A model is good at tailoring that list, but in a security product it must not invent a step or a link.

## The model chooses, it doesn't write the rules

A new user says what they do, which tools they use and how comfortable they are with security. The model gets those answers and the catalog steps that suit them. It picks up to eight, puts them in order and rewrites the wording.

Its reply is then treated as untrusted input:

- unknown and repeated steps are dropped;
- links are stripped and lengths are capped;
- steps that depend on others are moved after them.

If fewer than three steps survive, or the call fails or takes too long, a rule-based planner writes the plan instead. It also takes over when the user hasn't agreed to AI or there is no API key, so the product works fully without a model.

## In sync between phone and web

Finish a step on the iPhone and the web page ticks it off. The API saves it in PostgreSQL and announces it through Redis, so every server can pass it on to the browsers connected to it, over Server-Sent Events. A unique index on user and step means a double tap or a retry changes nothing.

## Help at the right moment

The apps report what happens, and one function reads the recent events for signs of trouble: an error, a guide opened twice, a step left open for ten minutes. Each sign brings up one short offer of help, and never the same one twice.

![The help panel: a four-step guide to importing passwords, and an answer that names the help articles it came from](/work/keyway/help.webp#1280x800 "The guide for a failed import. Below it, the assistant answers from the help articles and names them.")

Passwords, keys and email addresses are removed from a question before it reaches the model, and the questions are never stored. AI is opt-in, and one click deletes everything Keyway knows about you.

## For team admins

Admins can invite people in bulk and see where setup gets stuck.

![Onboarding insights: completion for each step, with the password import marked as the biggest drop-off](/work/keyway/insights.webp#1280x800 "The insights page, filled with synthetic users.")

## Limits

- I wrote the iOS app on Windows, so it has only ever been built and tested in CI, on a macOS machine.
- Email is simulated: codes and invites are logged, not sent. Push notifications need an Apple developer account.
- Redaction works by pattern, so a secret in an unusual form could get through.
