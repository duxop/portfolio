---
id: 0033
title: The work index's heading is a label over a rule, and every lift opens out of a grown screen
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner looked again at the work index (ADR 0031) and found two problems:

- The heading "selected work" was set almost as large as the names. It "currently looks like four different points", not a header for the three names.
- The lift from a laptop or a monitor grew the screen until it covered the window: "it looks like it's very into the face". The phone's lift, which grows only until the screen fits and then opens the colour out of it, was fine.

Round 9 of the design history (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH) showed three headings and two lifts, each playing on the real screens.

## Options

For the heading, each with the names 15% larger:

1. **A label with a rule** (chosen): a small label in capitals, the hint on the same line, a thin rule under them, and the names hanging from the rule.
2. **A heading with a count and a bracket:** the heading stays large, with "3" beside it and a line down the left to the names.
3. **A spine:** the label runs up the side of the names.

For the lift:

1. **Grow to 70%** (chosen): the screen moves to the middle and grows until it is 70% of the window wide, then the colour opens out of it. It is the phone's lift, so all three projects lift alike.
2. **Grow a little:** the screen grows about 12% where it is, then the colour opens out.

## Decision

1. **The heading** is option 1. The label is 500 weight, 0.75 rem to 1.125 rem; the hint sits on its right; the rule is mist at 35%. The names are 15% larger: up to 7.5 rem on a desktop (was 6.5 rem), 2 rem on a phone (was 1.75 rem).
2. **Every lift from the index** grows the screen and then opens the project's colour out of it. A laptop or a monitor grows until its screen is 70% of the window wide, or 80% of the height that would fit, whichever is smaller, and never shrinks. A phone grows as before, until it is 86% of what fits. The shape starts as the grown screen, with the screen's small corner radius on a laptop or monitor, and opens to the window. (ADR 0037: its corners now round as it opens, to the end.)

## Consequences

- The three projects lift the same way. The screen never touches the window's edges before the colour comes.
- The move from the stack to the index (ADR 0031's streak and glow) was still open. Round 10 of the design history had five new concepts for it; the owner chose "the stack becomes the app" (ADR 0035).

## Revisit when

The owner picks a stack-to-index move that changes what the index shows first.
