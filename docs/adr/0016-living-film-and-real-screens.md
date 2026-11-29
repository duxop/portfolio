---
id: 0016
title: A living home film, the real product screens, the wave and the résumé viewer
status: accepted
date: 2026-11-28
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

ADR 0015 built the home film as six still frames: each chapter was one layout, things moved only when the chapter changed, and the opening waited 2.5 s. The owner said it only "changes after some time", and that the work boxes at the end were "very basic" and should look like the real Crusher ERP and ClinicXpert. Round 5 on the design page (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH) planned the fix: a morph map, a 34-second beat sheet, and four options for the boxes. The owner approved the morph map and the beat sheet, picked option B (coded copies of the real screens) inside option D (a device in its world), and kept "the film plays once; scrolling back to the top stops it".

## Decision

1. **One clock, many windows.** ScrollFilm gains `data-tl`: an element names eased windows of progress (`--in 0.44 0.47`), and the engine writes each one as a CSS variable, smoothstep between 0 and 1. The home film writes its timeline in seconds of autoplay, so something changes about every second and scrolling plays it both ways. The opening holds 0.4 s, not 2.5 s (`firstHold`; the project films keep 2.5 s).
2. **Objects turn into the next thing.** Each message flies into its business step; the sheet becomes the Prisma model, then drops into the data layer; the layers land bottom up; each pipeline line lights the tool that ran it; at the end the data pours into the work boxes. See the morph map on the design page.
3. **Layout is three regions.** The stage is a size container. Every board object holds fractions of a region, and the region moves between A (the bench, chapters 0–4), B (the full stage, Run) and C (the top, over the work boxes). The region is computed once on the board through registered properties (`--R-l`, `--R-t`, `--R-w`, `--R-h`, `--R-s`).
4. **The work boxes are the real main screens, rebuilt.** Crusher's Live Board (a truck is weighed out live, priced and sent to checkout) on a laptop in the crusher's world; ClinicXpert's Today (a visit is completed and billed on WhatsApp, and the queue moves on) on a monitor in the clinic's world. The layout and colours come from the apps' code; every name, number and plate is made up, and each box says "Demo data". The screens are 40em by 25em with an em of 2.5% of the screen, so they scale like a picture. Their 8-second loops are CSS, and run only while the boxes are on screen.
5. **The wave** (replaced by a circular reveal in ADR 0018). A click on a box sweeps the project's colour over the screen from the click, led by its accent, and the project page arrives under it. It is a plain link without JavaScript, with reduced motion, or for a new tab.
6. **The résumé viewer is the browser's own PDF viewer** (replaced by a designed page in ADR 0017) in a dialog, with Download PDF and Open in a new tab. Where `navigator.pdfViewerEnabled` is false (most phones), the link opens the PDF as before.

## Options for the boxes (round 5)

- **A, screen recordings:** the most real, but needs recordings and a frame-by-frame data check. Later, in the same boxes.
- **B, coded copies (chosen, inside D):** sharp at any size, no real data possible, about 9 kB gzipped of HTML.
- **C, the 3D worlds, small:** shows the world, not the product, and loads three.js on home.
- **D, a device in its world (chosen, around B).**

## Consequences

- Home's initial JavaScript is unchanged at 189 kB gzipped. Home HTML grew from 49 kB to 58 kB gzipped (the two screens and the per-object timing).
- The film's moving objects get their own compositor layers (`will-change`). On a production build in headless Chrome without a GPU, the film holds 60 fps on average at 1280 and 360 px, with single dropped frames at chapter changes.
- On a small desktop (64–80rem) the tools' names join when the stack opens at Run; the bench is too narrow for all of them.
- Next 16 no longer turns smooth scrolling off during navigation. `<html data-scroll-behavior="smooth">` asks it to, so a project film doesn't rewind while the page scrolls to the top.
- (Until ADR 0017.) `X-Frame-Options` is `SAMEORIGIN` for the résumé PDF only, so the viewer can frame it; every page stays `DENY`. The viewer loads the PDF from `?embed`, so a copy cached under the old header is never reused.
- The project films still show the 3D scenes. The owner wants them to look more real later; that is a separate round.

## Revisit when

Screen recordings of both apps exist (swap them into the boxes), or the phone test at M6 shows the home film below 50 fps.
