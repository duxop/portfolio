---
id: 0034
title: On large screens the header spans the width, type grows a little, and the chapters fill the right side
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner looked at the site on a 27-inch screen (2560 × 1440 CSS px) and found three problems:

- "The navbar only takes half of the screen." The header's row stopped at 90 rem (1440 px), in the middle of the screen.
- On a project page, "everything goes onto the left. The right side is empty." Each chapter's picture sat at the start of its column, so the right half held only the footage.
- The text was the laptop's size, small on 27 inches: "you can increase them a little bit".

## Decision

1. **The header spans the whole width.** Its ends line up with the film's ruler on the left and the dock on the right, at every width.
2. **The root font size grows on large screens:** 16 px up to 1920 px wide, then up with the width to 19 px at about 2560 px (`clamp(100%, 0.5vw + 0.4rem, 118.75%)`). Everything set in rem grows with it: text, spacing and the widths of the sections. Media queries still use the browser's 16 px, so no breakpoint moves. Sizes set in container units (most of the films) do not change.
3. **A chapter's picture stands in the middle of its column.** From 1920 px (120 rem) the words get 30 rem, the gap 6 rem, and the picture up to 56 rem (64 rem at "Build").
4. **The footer's line sits above the work bar.** The bar stays at the foot of the screen and had covered the footer's email at 2560 px.

## Consequences

- Up to 1920 px nothing changes but the header's width, the centred picture and the footer's padding.
- On a 2560 px screen the text is 19% larger and the sections are 19% wider.

## Revisit when

The site is checked on a screen wider than 2560 CSS px, or the owner wants the sections after the film wider than 72 rem.
