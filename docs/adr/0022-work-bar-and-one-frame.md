---
id: 0022
title: The work bar, one frame for the work, and a finer ruler
status: accepted
date: 2026-11-29
needed-by: M2
reversibility: easy
decided-by: shivam
---

## Context

The owner reviewed the home page on 2026-11-29 and found three problems. The work boxes did not look like one set: the crusher's box was dark brown, the clinic's was white, and on the dark page the white box was the brightest thing on screen. The work was on screen only in the last 3 s of the 34 s film, and the dock's Work button did not say what the work is. A third project, Shelfstack (ADR 0021), meant the boxes, the pop-up and the film's end had to hold more than two. The owner chose from mockups on the live page (design round 7: https://claude.ai/artifact/VSUhK7pHxe3RiqQ9z7JDxE).

## Options

### Work boxes

1. **One dark frame for every project** (chosen): the same surface, edge and caption bar; each project's colour only as a glow behind its device and in "Enter →".
2. Each box in its own world's colours, both dark: still three looks side by side.

### Keeping the work in reach

1. **A work bar at the foot of the screen** (chosen, the owner's idea): a glass pill with each project's name that opens into a card per project.
2. Only the dock's Work button: it is always there, but it does not say what the work is.

## Recommendation

One frame and the work bar. The frame makes the boxes one set on any page, and the bar tells a visitor what the work is at every moment of the film. The cost is a second way into the work beside the dock's pop-up; the owner keeps the dock as it is.

## Decision

Went with the recommendation, plus the owner's changes to the ruler:

- **One frame.** Every box is the same dark frame from the home palette. Each project's colour is light only: `signal` for the crusher, `clinic` for the clinic, `shelf-amber` (the jar in Shelfstack's icon) for Shelfstack. The screens do not change: the clinic's and Shelfstack's stay light, as the real apps are. The faded world pictures and the desk go; the device sits in the middle of its box on a soft shadow. Shelfstack shows on a phone.
- **Three in a row.** From a tablet up the boxes sit in one row; on a phone the row scrolls sideways, with the next box at the edge. One data stream pours into each box at the film's end (on a phone, into the two in view). The label's two parts move to the ends of the row, clear of the streams.
- **The work bar** (`components/work-bar.tsx`, `app/work-bar.css`). Closed: a glass pill with each project's name and colour dot (on a phone, the dots and a count). Open: a card per project with its real screen, status, name and one line. Hover or keyboard focus opens it on a desktop; a tap opens it as a native popover, which closes on a tap outside or Escape. It has no JavaScript of its own. For now it is on the home page only; it moves to every page when the worlds are ready for it.
- **The capsule becomes the boxes** (`components/work-morph.tsx`, added the same day at the owner's request). When the film's work comes up (31.8 s) and the row is on screen, a glass shape for each box flies from the capsule to its box, and each box flies the same path inside its shape, scaled to fit, so its screen grows with it and shows from halfway; the glass fades as the screen takes over. When the boxes leave the screen, by scrolling on below the film or back up into it, copies of the boxes, fixed to the screen, shrink into the capsule with the glass gathering around them, and the bar returns. With reduced motion the two swap without moving; on a reload or the Back button they swap at once.
- **The work takes the full width.** On a desktop, from the film's end (31 s), the ruler shortens over 1 s to end above the work, with fewer ticks (5 a chapter) and no labels, and the boxes run from the left edge to just short of the dock.
- **Each box says what the project is**: the project's one line under its name, in the boxes and the dock's pop-up.
- **The way back is split by intent** (the owner's choice, the same day). The browser's Back button returns to the exact place the visitor left on home, and the project's shape shrinks into what they clicked to go in: a film box, the work bar's capsule, or the dock's Work button. "← All work" lands at the boxes at the film's end and shrinks into that project's box. If the target is not on screen, the shape shrinks into the capsule; failing that, to the middle. Into a project from the bar, the card's screen lifts, the same move as from a box, and the bar fades with the page. For Back to restore the place, the film no longer writes `#work` into the address: a page opened at `/#work` goes to the film's end and then drops the anchor.
- **The pause tray goes.** It showed the work when the film was paused; the bar does that at all times. On a phone the chapter's words stay on screen when paused and sit above the bar.
- **One project list.** `projects` in `content/home.ts` drives the boxes, the dock's pop-up, the film's end and the bar. A new project is one entry there, its screen in `work-boxes.tsx` and its world.
- **A finer ruler.** Every line of the film's ruler is a hairline, one device pixel on a sharp screen, and the needle is a plain line with no glow. On a phone the ruler hangs from its line: the ticks point down and the numbers sit under them.

The stack's logos stay as they are. The owner wants a new look and a "power-on" start for them; that is decided in [ADR 0023](0023-stack-power-on-and-terminal.md).

## Consequences

- Home has a second way into the work beside the dock's pop-up. The two show the same projects from the same list.
- The morph is the bar's only JavaScript: about 0.6 kB gzipped. Without it (if it fails to run), the boxes fade in with the film as before.
- The bar renders each product's real screen, so home's HTML carries the three screens twice (61.6 kB gzipped in all), and no new image has to be kept in step with the screens. Home's initial JavaScript measured 192.6 kB gzipped after the change.
- The boxes and the bar use the home palette directly, like the home film's tiles, so they look the same on every page.
- `components/hero-stills.tsx` and the `stills` copy are gone: the faded world pictures were their last use.
- The ruler is shared, so the project pages get the hairlines, the plain needle and the hanging ticks on a phone too.

## Revisit when

A fourth project is added (check that the row and the bar's cards still fit at 768 px), or the worlds are ready for the bar.
