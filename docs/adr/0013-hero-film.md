---
id: 0013
title: The hero as a self-playing film, after safeworld.ai
status: accepted
date: 2026-11-28
needed-by: M4
reversibility: costly
decided-by: shivam
---

## Context

On 2026-11-28 the owner handed the build to Claude and named a quality bar: https://www.safeworld.ai/. They liked "the thing on the left, the automatic animation, and then, if we scroll, we can fast forward it." Their hero, checked in the browser the same day:

- A 47-second video plays on its own.
- The page scrolls itself in step with the video, about 130 px per second.
- The visitor's own scroll jumps the film ahead.
- A one-screen stage is `position: sticky` inside a section about 7,400 px tall.
- A rail on the left lists the chapters (00 Opening to 04) on a ruler of small ticks.
- Lower down, a case section uses a vertical stepper ("Scroll or select a view") beside a picture that changes per step.

ADR 0011 planned a one-screen GSAP pin, driven only by the visitor's scroll. It had no autoplay, no chapters and no rail.

## Options

### Option 1: keep ADR 0011 (scroll only, one screen)

- **Pros:** already designed; the visitor is always in control.
- **Cons:** it doesn't match the reference the owner chose. Nothing moves until the visitor scrolls, so the story is easy to miss.
- **Cost to reverse:** easy.

### Option 2: a self-playing film, with scroll as the clock (chosen)

The hero section is 520svh tall, and its stage is sticky. Progress (0 to 1) is the scroll position inside the section. Autoplay moves the page itself, at a speed that plays the whole film in 30 s. The visitor's scroll, wheel, touch or key press moves the same position, so it fast-forwards or rewinds, and autoplay waits 1.6 s before it takes over again.

- **Pros:** one source of truth (the scroll position), so autoplay, manual scroll and the rail can never disagree. The pin is CSS sticky, so no GSAP is needed. It matches the reference.
- **Cons:** a page that scrolls itself is unusual. It needs a visible pause control (WCAG 2.2.2 Pause, Stop, Hide) and must stop for reduced motion. The hero costs about four screens of scroll for a visitor who wants to skip it, so the rail has a "Skip the story" link.
- **Cost to reverse:** costly once the chapters' copy exists, easy in code.

### Option 3: a time-driven film, separate from scroll

- **Cons:** two clocks, time and scroll, then disagree about where the film is. Fast-forward by scroll needs a rule to merge them.

## Recommendation

Option 2.

## Decision

Option 2. The owner chose "our look, their motion" on 2026-11-28: keep the two themes, the tokens and the fonts, and borrow safeworld's structure and motion.

## Consequences

- **Chapters.** Chapter 00 is the hero copy (h1, sub, button). Chapters 01 to 04 tell the current theme's story: the crusher in dark, the clinic in light. They start at progress 0, 0.12, 0.35, 0.58 and 0.82, which match the scene's keyframe bands. The copy is in `content/site.ts`.
- **Static first.** The server renders the static hero. The client turns the film on (`data-film="on"`) only when reduced motion is off. With reduced motion, or without JavaScript, the hero is the headline and the still, and nothing moves.
- **Autoplay rules.** Autoplay waits 2.5 s on the opening, plays once, and stops at the end. It runs only while the hero is on screen. Any input holds it for 1.6 s. The rail has pause, play and replay.
- **3D.** Plain three.js in an effect, without React Three Fiber, because one imperative scene per theme needs no reconciler. GSAP, `@gsap/react` and Fiber were removed. Only the current theme's scene loads (`import()`), as before.
- **Camera.** It pans from the raw side to the refined side over the film. The crusher dashboard moved to (4.1, 2.1, 0.2) at 1.2× scale, so it no longer overlaps the hopper. A seated patient now sits at seat height (0.44), because 3D_DESIGN §5.2's −0.22 put them in the floor.
- **Case studies** use the stepper pattern: a sticky step list, the steps' text, and a sticky picture for the step in view. On a phone, each step carries its own picture.
- **Spike.** Stage 5 was folded into this work. Measured on the build of 2026-11-28: the three.js chunk is 136 kB gzipped and loads after the page; the page's first JavaScript is 199 kB gzipped. Frame rate on a real mid-range Android phone is still unmeasured and moves to the M6 checklist.

## Revisit when

The phone test at M6 shows the scroll under 50 fps, or visitors complain that the page moves on its own.
