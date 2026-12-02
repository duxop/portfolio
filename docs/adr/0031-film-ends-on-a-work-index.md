---
id: 0031
title: The film ends on a work index, and AI joins the stack
status: accepted
date: 2026-12-02
needed-by: M2
reversibility: easy
decided-by: shivam
---

## Context

On a 27-inch screen (2560 × 1440) the film's end gave the stack the top half and the three work boxes the bottom half, so the work was small. The owner said on 2026-12-02 that a tech stack means little now that AI helps everyone write code, and asked for the stack to become a prop: the tools power the projects, AI tools join them, then they go and only the work stays. The capsule stays where it is. Design round 8 showed three endings (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH): A, the tools pour into the capsule, which opens into three tall panels; B, one project at a time on the full stage; C, an index of the names with one large screen.

## Options

### Option A: the capsule opens into three panels

- **Pros:** all three projects in view at once; reuses the capsule's morph.
- **Cons:** each screen is still a third of the width; the capsule leaves the screen.

### Option B: one project at a time

- **Pros:** each screen gets the full stage.
- **Cons:** no list; a visitor sees one project and must wait or find the next.

### Option C: a work index

- **Pros:** the names list all three projects, and the picked one's screen is large. It leaves room for the terminal later.
- **Cons:** only one screen at a time; the turns need a pause on hover and focus.

## Recommendation

A, for all three screens in view at once.

## Decision

C, the owner's choice: "names on the left, sliding". The names take turns. A click on the screen goes into the project, and the screen grows to fill the window on the way. The heading keeps the site's words, "Selected work · Step into any one". The AI row shows Claude Code and ChatGPT, and the résumé lists them too.

After a first look on the same day, the owner added: "if someone is scrolling, it should go to the next, next, next, and then move to the next part"; no ruler on this screen; the worlds' photos behind it; and a smoother lift from the phone, which a plain zoom broke.

After a second look: the tools' exit was "too simple"; a line over the stack should say what it is before the work comes in; "Selected work" and "Step into any one" were too small to read; and the phone was too small.

## Consequences

- The end, in film seconds (51.4 s in all): the stack spreads over the middle of the stage from 29.6 s, with room above it for a line; the AI row lands above Frontend at 30.5 s, where the business steps were, and strikes on at 31.6 s; the line "The tools I build with" comes in at 31.9 s and holds.
- From 34 s the tools streak into the middle of the work index's screen, each at its own moment in 0.4 s, with a trail in its own colour. Their glow gathers there from 34.3 s, the screen comes in out of it from 34.9 s, and the heading and the names follow from 35.5 s. (Replaced on 2026-12-02 by ADR 0035: the stack becomes the app.)
- Autoplay rests at 36.4 s, on Crusher ERP (`restAt` in `ScrollFilm`), and `#work` lands there. From there each 5 s of film is a step: Crusher ERP from 36.4 s, ClinicXpert from 41.4 s, Shelfstack from 46.4 s, and at 51.4 s the film ends and the page goes on. The film is 1178svh tall (ADR 0032), so a step is about 1.15 screens of scrolling.
- The heading is a real heading at the size of the chapter headings, with "Step into any one" under it. In the index the phone stands as tall as the screen's column lets it.
- `work-index.tsx` draws the index; `work-pick.tsx` moves the pick. Since ADR 0032 the pick changes only on scroll or click: scrolling into a step picks that step's project, and a click on a name picks it and scrolls to its step. The hover pick and the 8 s turns are gone. The picked project shows a link, "The making of {name} →".
- Behind the index, the picked project's poster still from its world, darkened. The three stills (156, 72 and 72 kB) load only once the film has ended. The ruler and "Skip to the work" fade out while the index is on.
- The capsule no longer turns into the boxes: `work-morph.tsx`, `data-boxes`, `data-morph` and the film's `data-autoplay` are gone. The dock's pop-up keeps the work boxes.
- The lift from the index is new: a laptop or monitor screen grows until it covers the window, then the project's colour fades in over it. The phone's screen grows only until it fits the window, then the colour opens out from it. Back and "← All work" land on the index, with the project the visitor left picked.
- `resume.tex` and `content/resume.ts` gain "AI Tools: Claude Code, ChatGPT". The page still fits one page. The site's PDF must be rebuilt and copied in with it.

## Revisit when

The owner wants all three screens in view at once. (A terminal in the index was proposed and dropped on 2026-12-02.)
