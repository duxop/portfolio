---
id: 0018
title: A circular reveal into a project's world
status: superseded-by: 0019
date: 2026-11-29
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

ADR 0016 built the way into a project as a wave: the project's colour filled the screen from the click, then the project page loaded under it. The owner said it read as "one wave, and then it is loading after that". He wants the page to transform, not be replaced. A thin line grows from the click, everything inside it is already the project's world, everything outside is still the page he was on, and the change happens in real time.

That is a circular reveal (Material Design's name for it on Android). On the web it is a known pattern for theme switches, built on the View Transitions API.

## Decision

`WaveLink` starts a same-document view transition. Inside it, the router moves to the project and the transition waits until the project's page is in the document. Then the new page, live, is clipped to a circle that grows from the click to the farthest corner in 1.1 s (`cubic-bezier(0.65, 0, 0.35, 1)`). The browser holds a picture of the old page outside the circle. The default cross-fade is turned off (`:root.reveal`). A thin line in the world's accent (crusher orange, clinic teal) with a soft inner glow sits on the circle's edge. It is an element of the new page, so the live picture carries it, and it is removed when the transition ends.

## Consequences

- No solid colour covers the screen, and there is no loading moment. The project's film and 3D scene are already running inside the circle.
- Browsers without the View Transitions API navigate straight away. Reduced motion, no JavaScript, and a new tab keep the plain link.
- The `.wave` overlay styles are gone. ADR 0016's point 5 is superseded.

**Superseded 2026-11-29** by [ADR 0019](0019-field-lift-and-footage-worlds.md): the lift replaces the reveal. The lift replaced it in the code the same day (`lift-link.tsx`).
