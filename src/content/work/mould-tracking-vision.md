---
title: "Real-time mould tracking on an aluminium casting line"
summary: "A computer vision system that tells the skimming robots when each mould arrives and exactly where it sits. It replaced a physical sensor and runs live in production."
role: "Robotics Programming Intern, Janyu Tech"
client: "Hindalco (Aditya\u00a0Birla Group)"
period: "Oct–Nov 2026"
order: 1
cover: "/figures/mould-pipeline"
coverCaption: "From the camera to the robots. The monitoring dashboard sits off to the side, and never writes to the line's control system."
stack: [Python, PyTorch, Ultralytics YOLO11-pose, OpenCV, FastAPI, SQLite, React, TypeScript, Playwright, EtherNet/IP]
metrics:
  - value: "0"
    label: "missed detections on the test sets"
  - value: "2.6 mm"
    label: "median position error"
  - value: "0.8°"
    label: "angle error, at 12 FPS live"
  - value: "109"
    label: "backend tests (pytest), plus Playwright E2E"
---

*Client work for Hindalco, part of the Aditya Birla Group. The code is private; every number below comes from the deployed system, its test sets and its test suite.*

## The problem

Molten aluminium is poured into moulds that ride a moving conveyor, and industrial robots skim the dross (the oxide layer) off each one. To do that, the robots need two answers: **when** a mould has arrived, and **where exactly** it sits across the conveyor, including its angle. The line answered the first question with a physical distance sensor.

My job was to replace that sensor with a camera and deliver both answers, from the camera image all the way to trusted values in the line's control system, plus a monitoring website for the plant. The robot and PLC programs belong to other engineers, so my software writes only an agreed set of values and never changes their programs.

## Data and model

There was no dataset, so I built one. A capture script pulled live frames from the line and skipped repeated and near-duplicate frames. I hand-labelled 600+ frames with a strict corner-labelling rule, covering empty and filled moulds in both dark and bright lighting.

The model is a YOLO11s-pose keypoint model that finds the four corners of every mould. Corners rather than boxes, because the robots need position *and* angle, and four keypoints give both.

## Why mAP wasn't enough

The standard metric looked perfect: pose mAP50 of 0.995. But mAP counts a corner that is 10 pixels off as a hit, and 10 pixels on this line is roughly 3 mm of skimming error. So I wrote my own metric, the error at the mould's centre, and chose checkpoints by that instead of the "best" checkpoint the training framework picks.

On the test sets the chosen model has **0 missed detections**, a **2.6 mm median position error** and a **0.8° angle error**, running live at about **12 frames per second**.

## From pixels to millimetres

The robots work in millimetres; the camera works in pixels. A homography calibration from a checkerboard target maps one to the other. The system then checks itself against things it already knows, the spacing between moulds and their size, and raises a calibration warning if the measured spacing drifts (for example, if someone bumps the camera) instead of quietly sending wrong offsets.

## The trigger

Tracking gives every mould an ID as it moves and measures the conveyor's speed. When a mould's centre crosses a virtual trigger line under the robot's skimming pad, the system sends a short trigger pulse together with that mould's offsets and angle. That camera trigger is what replaced the physical sensor.

The values reach the line's PLC over EtherNet/IP, and the write order matters: the trigger is written last, so the PLC can never see a new trigger paired with the previous mould's data. A heartbeat lets the PLC notice within seconds if the vision PC stops.

## Making it run 24/7

A model that works in a notebook isn't a plant system. Before every start, a preflight check verifies the configuration, the camera, the PLC connection and the model file itself, by SHA-256 checksum, so the line can never silently run the wrong weights. Around that:

- a supervisor restarts the program with back-off if it crashes, and the camera reconnects on its own;
- a single-instance lock makes sure two copies never write the same values;
- health is reported as HEALTHY, DEGRADED or FAULT, always with a plain-language reason;
- logs rotate, and alarms fire for conveyor speed out of range, memory pressure and calibration drift;
- regression tests cover tracking, robot assignment, the trigger, calibration, the lock, preflight and the supervisor, against a mock PLC so they run without the real hardware.

## The monitoring dashboard

The plant also needed to see what the system was doing. I built a full-stack dashboard with FastAPI and SQLite on the backend and React with TypeScript on the front end: the live camera view with detections, a conveyor-speed chart, production numbers (moulds detected and skimmed, completion rates per robot) and a daily CSV export. It reads the robots' "cycle complete" signal to count the moulds that were actually skimmed.

The dashboard is **read-only to the PLC**, and a test fails if a PLC write call ever appears in its backend. A separate admin panel covers user management, machine health, verified backups and audit logs, with optional two-factor (TOTP) login and lockout after repeated failures. The backend has 109 pytest tests, and Playwright end-to-end tests drive the browser against a throwaway copy of the system, never the real database.

## On site

Some problems only show up on a real line. During commissioning I tracked down:

- programs stopping because the PC went to sleep;
- camera link drop-outs;
- the frame rate halving because a second program was reading the same camera;
- a calibration failure caused by a bent cardboard target, fixed by specifying a rigid board.

I also analysed **195 production cycles** of robot feedback. That analysis found an undercount in the logic that matches trigger pulses to skimmed moulds, and I proposed a fix.

## What's next

- A more accurate calibration once the rigid calibration board is in place.
- Shipping the fix for the skim-count undercount.

## What I took from it

The model was the easy part. Choosing the metric that matched the robot's tolerance, making every failure loud instead of silent, and debugging on the shop floor with the plant's engineers were what turned a good detector into a system the line runs on.
