---
id: 0024
title: A glass header, one contact container, a quiet scrollbar, a résumé in colour and a dot grid
status: accepted
date: 2026-11-30
needed-by: M2
reversibility: easy
decided-by: shivam
---

## Context

After the power-on (ADR 0023) the owner listed seven changes on 2026-11-29. The header was nearly black (the page colour at 85%) and hid the colour field. Its links were not centred on the screen, because the two sides have different widths. The contact section was 1031 px tall on the owner's 876 px screen, so its heading was cut at the page's end. The browser's default scrollbar showed on the right. The résumé was almost all grey. Without the floating logos, the field looked plain.

## Options

### The scrollbar

1. **The browser's own, styled** (chosen): `scrollbar-width: thin` and a grey thumb over a clear track. No JavaScript; every native way to scroll still works.
2. A custom scrollbar drawn with JavaScript over a hidden native one: any look, but it costs code and has to copy the native behaviour.

### The texture

Three mockups on the live page (design round 9, https://claude.ai/artifact/Y8dM4g5a59Xvx86U4AZjA9):

1. **A dot grid** (chosen, recommended): fine dots, fading at the edges.
2. Film grain: the quietest, almost invisible on a phone.
3. A blueprint grid: the most character, and the busiest behind the stack.

## Decision

The owner confirmed each reading of the request, option 1 for the scrollbar, and the dot grid: "go with A, the dot grid".

- **The header is glass.** Its background is the page colour at 25%, with a strong blur and more saturation, so the field's colour shows through. On a world page it still starts clear over the footage.
- **The links are centred on the screen.** From a tablet up, the header is a grid of three columns (`1fr auto 1fr`): the name or "← All work" on the left, the links in the middle, the buttons on the right. Measured at 1414 and 768 px, the links' centre is the screen's centre.
- **The scrollbar is thin and quiet:** a grey at 45% (`rgb(169 176 194 / 0.45)`) that reads on the dark and the light worlds, over a clear track. Safari without `scrollbar-color` gets the same pill through `::-webkit-scrollbar`.
- **Contact is one container.** The heading, the person, the WhatsApp button and the email are on the left; the form is on the right, with no box of its own. The form is shorter: name beside business name, phone beside email, a message of four lines, fields 44 px tall. The photo (or its "SS" stand-in) is a 64 px circle. From a desktop up the section is a screen minus the header and the footer, with the container in its middle, so at the page's end the whole section and the footer fit one screen (checked at 1414 × 876 and 1280 × 720). A failed submit still focuses the first wrong field, in the new visual order.
- **Home's field has a dot grid.** One fixed layer over the field's canvas and under everything else (`.field-dots`, rendered by `field.tsx`): a small, sharp dot every 34 px, white at 30%, strongest near the top middle and gone at the corners. The dot has a hard edge, 1.2 px across on a 2× screen; a 1× screen gets 1.8 px, because a smaller dot vanishes there. Only on home (the owner, after the first build: the dots were too close and too big, and not wanted on the project pages); it fades out over 1 s with the field's blend on the way into a world. Pure CSS, so it is the same with reduced motion and without JavaScript.
- **The résumé has colour.** The layout and the words stay the same. The header has a wash of the world's `--pulse` and the clinic's teal; the contact chips have icons (a phone, an envelope, the LinkedIn and GitHub logos); the figures are in `--pulse`; each section heading ends in a fading line; the current job's dot glows; each project card has its project's colour (`--ink-crusher`, `--ink-clinic`, which pass contrast on every theme) as an edge, a tint and its name's colour; the skills are lightly tinted. Every link works (the phone, the email, LinkedIn, GitHub, both case studies, clinicxpert.in), and Download PDF serves the real file, the same bytes as `resume.pdf`.

## Consequences

- The header shows whatever scrolls under it, blurred. Over busy footage it relies on the blur.
- The contact section is taller than its content on a big screen; the container sits in its middle.
- `content/resume.ts` gains a `project` key on each project, for its colour.
- No new dependency. The changes are CSS and markup; the résumé's chunk loads only when the dialog opens.

## Revisit when

The header's text loses contrast over a new world's footage, or the dots read as noise on a real phone.
