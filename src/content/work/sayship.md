---
title: "SayShip: from a sentence to a running app"
summary: "A multi-agent platform that plans an app from a plain-English prompt, writes its code, runs it in a sandbox and repairs its own errors."
role: "Personal project"
period: "2026"
order: 4
cover: "/work/sayship/editor.webp#1600x1000"
coverAlt: "The SayShip editor: the plan on the left, generated code in the middle, and the finished task board app running below it"
coverCaption: "A finished run: the plan, the code and the working app. The screenshot is from a local run on the mock model, which always builds this task board."
stack: [TypeScript, React 19, Vite, Express 5, PostgreSQL, Drizzle ORM, esbuild, zod, OpenAI API, Playwright]
metrics:
  - value: "77"
    label: "automated tests, and none of them needs an API key"
  - value: "2"
    label: "automatic runtime fixes in a row at most, then it waits for you"
  - value: "1"
    label: "run per project at a time, held by a database lease"
links:
  - label: "Code on GitHub"
    href: "https://github.com/amanparganiha/SayShip"
---

## The problem

Asking a language model for code is the easy part. The result then has to build, run without putting anyone at risk, keep its data, and survive its own mistakes. SayShip is mostly about that second half.

## From prompt to app

![The six steps of a run, from the plan to the runtime fix](/figures/sayship-loop "One run. A failed build goes back a step to be repaired, and a crash in the preview starts a new, automatic fix.")

**Plan.** A planner agent turns the prompt into a structured plan: the data collections with their fields, the features, and the files in dependency order. OpenAI Structured Outputs guarantee its shape.

**Write.** A writer agent produces one file at a time and streams it to the browser over Server-Sent Events. A plan needs a guaranteed shape, but code should appear as it is written, which half-finished JSON makes awkward. So code is streamed as plain text.

**Build and repair.** The server bundles the files with esbuild, using the same bundler as the preview. If that fails, the compiler's `file:line` errors go back to the model, which rewrites the affected files. It rewrites whole files because that is more reliable than diffs, and the files are small.

**Run and fix.** The preview reports its own crashes: uncaught errors, rejected promises and React error boundaries. A fixer agent gets the report and saves a new version, at most twice in a row.

## Running code nobody has read

Generated code is untrusted. The server only bundles it, over an in-memory file system, so it never touches the disk and never runs there.

In the browser it runs in an iframe without `allow-same-origin`, and the page also carries a `Content-Security-Policy: sandbox` header. Without those, a generated app could call SayShip's own API with the visitor's session. The header protects published pages that are opened directly, too.

A sandboxed page can't send cookies, so each app gets a small data API behind a key that can't be guessed, with separate data for the preview and the published app. The generated code just calls `useCollection()`.

## Testing a product built on a model

SayShip has a mock model that always gives the same answers. The whole product runs on it without an API key: 67 Vitest and supertest tests and 10 Playwright tests, all in CI.

The mock can also fail on purpose. A prompt with `[syntax]` in it produces code that doesn't compile, and `[broken]` produces an app that crashes, so both repair paths are tested as well.

![SayShip after an automatic fix: version 1 was created, version 2 is marked fixed and the task board runs](/work/sayship/runtime-fix.webp#1600x1000 "The mock model wrote an app that crashes. The preview reported the error, the fixer changed App.jsx, and version 2 runs.")

## Keeping runs correct and affordable

- One run per project at a time, enforced by a lease in the database, so it holds across several servers. The lease expires, so a crashed server can't block a project.
- Every generation is a new version that never changes. You can open or restore any of them.
- Closing the tab stops the model calls.
- Every user has a daily limit on runs, and so does the site as a whole.

An app can be published to a public link, downloaded as a runnable Vite project, or pushed to a new GitHub repository.

## What it doesn't do yet

- Generated apps share SayShip's domain. A production version would serve them from a separate one.
- App data is stored as loosely structured JSON, not in real tables per app.
- Generated apps have no server code of their own, only the data API.
