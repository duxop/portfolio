---
id: 0035
title: The stack becomes the app - the tools' cards land as the parts of the first project's screen
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

In ADR 0031 the tools streaked into the middle of the work index's screen, their glow gathered there, and the screen came in out of the glow. On 2026-12-02 the owner found this and Round 9's other moves "very basic": "We need to be a little bit creative… make the viewer feel and think, 'This is something different.'"

Round 10 of the design history (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH) showed five moves, from Awwwards' scroll transitions and two Codrops tutorials. The owner chose concept 2: "I liked your choice. The stack becomes the app."

## Options

1. **It was on my screen:** the camera pulls back from the laptop's screen.
2. **The stack becomes the app** (chosen): each logo's card flies into the laptop and lands as a part of the app.
3. **Built from the tools:** the logos break into dots that settle into the screen.
4. **Windows through the tools:** each logo is a window onto the project's scene.
5. **Departure board:** tiles flip over in a wave and their backs make the scene.

## Decision

1. **The move**, in seconds of autoplay:
   - 34 to 34.35: the line over the stack, the lanes and the tools' names go. A dark glass card comes up around each logo.
   - 34.2 to 34.6: the first project's laptop comes in, its screen dark.
   - From 34.3: the cards fly in reading order, the top row first, each in 0.85 s; the last one leaves 1 s after the first. Each card flies on an arc, grows into its part's box, turns white like the app's surfaces, and its logo fades.
   - As a card lands, its part of the real screen shows, and the card fades. The parts are 18: the sidebar, the five items of the top bar, the title and its two buttons, the four figures, the search, the materials and the three truck cards. A part shows when the first of its cards lands. The date and the title have no surface of their own, so they bring the screen's light with them.
   - 35.7 to 36.6: the project's still comes in behind. 36.1 to 36.45: the screen's own light fills in. Then the screen's loops start, and the names come in, 36.45 to 37 s.
2. **Autoplay rests on the index at 37.1 s** (was 36.4 s). The film is 52.1 s (was 51.4 s), and its scroll is 1194svh (was 1178svh), so each second of film has the same scroll as before. (ADR 0036 then gave this move twice the scroll: 1265svh in all.)
3. **The screen is the live one**, not a picture: the cards land on the real parts of the index's Crusher ERP screen. `stack-build.tsx` measures each part on load and on every resize, and gives each part the time it shows. The film's own windows do the rest in CSS.
4. **The screen is never scaled** while it builds, so the cards land where the parts are. The index's links and names stay out of reach until the screen is whole.
5. **Reduced motion and no JavaScript** are not changed: the stack and the index stand as they are.

## Consequences

- The move is 0.7 s longer than the streak. The film's checkpoints treat the whole move as one move, as before.
- The cards land only on Crusher ERP's screen, the first project's. If the projects' order changes, the new first screen needs its parts listed in `stack-build.tsx`.
- No new dependency. The client script is about 1 kB.

## Revisit when

The order of the projects changes, or the Crusher ERP screen gets new parts.
