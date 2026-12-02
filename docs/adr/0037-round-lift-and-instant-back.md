---
id: 0037
title: The lift's colour keeps round corners as it opens, and Back puts the scroll back at once
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner looked at the lift from the work index (ADR 0033) and the way back:

- When the colour opened out of the screen, its corners were square. "I want it to have round edges like we had earlier." The first lift (ADR 0019) rounded the shape in the middle of its flight, then squared it off as it covered the window.
- Back from ClinicXpert showed the index on ClinicXpert, then on Crusher ERP, then on ClinicXpert again: "I feel this is some kind of error." The browser puts the scroll back on Back, and with `scroll-behavior: smooth` on the page it scrolled there smoothly, from the top of the film. The film played through to the index under the colour, and the scroll passed Crusher ERP's step, which picked it.

## Decision

1. **Round corners to the end.** Every lift (from the index, the work bar or the dock's pop-up) ends with the colour as a rectangle with round corners, and the shape reaches 30% of the radius past each edge, so the corners leave the window fully covered. The way back starts from the same shape. The radius is 5.5% of the window's shorter side, from 24 px to 64 px: about 48 px on a laptop, 24 px on a phone. From a laptop or a monitor in the index, the colour has that radius from the moment it shows; a phone's colour starts with its screen's own corners.
   - A first try used a quarter of the shorter side (219 px on a laptop). The owner found it "too rounded for the screen" the same day.
2. **Back puts the scroll back at once.** While the colour shrinks back into home, the page's smooth scrolling is off, so the browser restores the place the visitor left in one step. The film doesn't play under the colour, and the index keeps the project the visitor comes back from.

## Consequences

- Smooth scrolling for in-page links is back as soon as the colour has gone.
- The `data-scroll-behavior="smooth"` attribute on `<html>` only covers Next.js's own scrolls; the browser's scroll on Back needs this step.

## Revisit when

A browser restores the scroll on Back before home is in the document, or the owner wants the corners square again.
