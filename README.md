# Best AI Video Formula for Animation

[![make.fun](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ikbal1309/ai-video-formula-makefun/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/ikbal1309/ai-video-formula-makefun/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?ref=1g1wfec7)

A compact, repeatable formula for AI animation video — prompt template, workflow, tool chain and settings that lock one character, one sound and one look across every scene — for make.fun's **"Best AI Video Formula for Animation — Lock Character, Sound & Quality"** bounty ($2 in USDC).

## The formula

> FORMULA — Character: Milo, small orange tabby, big green eyes, blue knitted scarf; seed 4242 + reference image in every prompt. Template: '[Milo] + [action] + [setting], Pixar-style 3D, 9:16, 24fps, soft warm light, slow smooth motion, seed 4242'. Chain: Midjourney stills → Runway Gen-4 motion → ElevenLabs voice M1 → CapCut edit. Sound: soft rain loop, gentle piano, Milo's warm meow, one voice. S1: Milo walks in gentle rain, lantern unlit. S2: lantern lights warm gold, rain turns to sparkles. S3: Milo shares the light with friends under one big umbrella. Carry: same sheet, seed, ref, voice and style line every scene; check frame 1 against scene 1 before rendering on.

The formula is applied scene by scene to the published example story, *Milo the Orange Cat and the Rain Lantern*. No video file is needed: the entry is the written formula, and the judge compares formulas on clarity, character lock, sound design and visual quality.

## How it works

`main.ts` writes that formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–1000 characters, one line, not only white space.

## Run it

```sh
node main.ts
```
