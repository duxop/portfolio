---
id: 0019
title: A living colour field, a lift into each project, and worlds made of real footage
status: accepted
date: 2026-11-29
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

The owner likes the home film's flow, but next to two reference sites the site still reads as a basic website: [federicopian.com](https://www.federicopian.com/) and [aestra-portfolio.vercel.app](https://aestra-portfolio.vercel.app/). Both were recorded frame by frame in headless Chrome on 2026-11-28. The biggest differences:

1. Real pictures. Aestra puts cinematic footage behind almost every screen. Our site has no photograph.
2. One surface. Federico's soft colour field never reloads, and a click turns the project's picture into the next page.
3. Type at two extremes, one idea per screen, texture, and motion with weight.

The plan, with live demos, is round 6 of the design history: https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH.

## Options

The round-6 page set out five questions. Each had a recommendation, and the owner took all five.

## Decision

"Go with your recommendations." In order of work:

1. **The field.** One canvas in the root layout, under every page: three soft glows drift and mix over the world's background colour. It stays alive between pages and blends to the new world's colours in 1 s. Each world's text keeps 4.5:1 over any mix of its palette (`lib/field.test.ts`). It draws at 40% of the screen's pixels. Reduced motion gets a still frame, and no WebGL gets a CSS gradient of the same colours.
2. **The lift.** A click on a work box lifts its screen off the device, rounds it, flies it to the middle and grows it to fill the screen. Then the project's world shows through and its name rises in, letter by letter. It replaces the circular reveal, so ADR 0018 is superseded. Its fallbacks are the same: a plain link with reduced motion, in a new tab, or without JavaScript. The shape is one fixed element animated with the Web Animations API, not a view transition: it covers the page while the route changes, so the browser needs no picture of the old page. The field starts its blend at the click, so the blend has ended when the shape fades. The project's name rising in, letter by letter, comes with the new hero in step 3.
3. **The worlds.** Each project page becomes a film of real places, built like Aestra: full-screen footage first, then the statement, a pixel dissolve, a full screen per chapter, the product screen, the numbers, the case study, and a band into the next world. The 3D scenes are removed from the project pages, so the 136 kB three.js chunk goes.
4. **The footage.** Claude finds it. The owner will not film the sites: an iPhone will not give the quality, and the crusher site is dusty. The order is free stock first, then AI video, then paid clips. The crusher footage can show mines, quarries or a stone crusher. The clinic footage is a front desk seen from behind.
5. **The finish.** The type scale, letters that rise in, a fine grain, and inertia scrolling. Inertia scrolling stays only if the film's autoplay and click hold still work with it.
6. **The move-out** (added by the owner the same day). Going back home from a project plays the lift in reverse: a shape in the world's colour covers the page, home comes in under it at the work boxes, and the shape shrinks into the project's own box. If that box is out of sight, it shrinks to the middle and fades. The browser's Back button gets it too: the site never reloads between pages, so `MoveOut` in the root layout covers the screen before home is painted.
7. **Separate addresses stay.** The owner asked whether the site should be one page. It already works as one application (no reload between pages), and one address would cost three things: Back would leave the site, a project could not be linked to, and search would see one page instead of three.

## The crusher's footage (built 2026-11-29)

A first version steered a ride through the clip with the scroll (stills on a canvas) and turned the heap into the Live Board through flying blocks. The owner rejected it: the stills were soft on his Retina screen, the loop started late behind the stills' downloads, the screen was empty of words during the ride, and the blocks had no purpose. What replaced it, as he asked:

- The clip (Pexels 30911569, by K) plays as a real video, on a loop, full screen, fixed behind the hero, the statement and the four chapters. It runs under a transparent header, which turns solid as the story leaves (a CSS view timeline; where unsupported, the header stays solid). The words scroll up over it, each block on its own soft shade. No scroll scrubbing.
- At "Build", the Live Board rises into view over the footage (a CSS view timeline: it tilts up from below and settles), with its caption: the place, then the system that runs it.
- The chapters' coloured plates are gone from this page. The clinic keeps its stand-ins until its footage is decided.

How the media was made, from the 2560 × 1440 file (ffmpeg 9 and cwebp; the clip is not in the repo):

```sh
# 10–30 s of the flight; its last 1.2 s faded into its first, so the loop joins without a jump (18.8 s).
F='[0:v]trim=10:30,setpts=PTS-STARTPTS,fps=30,split[a][b];[a]trim=1.2:20,setpts=PTS-STARTPTS[m];[b]trim=0:1.2,setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=1.2:offset=17.6,format=yuv420p'
ffmpeg -i ride-1440.mp4 -filter_complex "${F}[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 25 -movflags +faststart belt-1440.mp4
ffmpeg -i ride-1440.mp4 -filter_complex "${F},crop=810:1440:875:0,scale=720:1280:flags=lanczos[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 26 -movflags +faststart belt-portrait.mp4
ffmpeg -i belt-1440.mp4 -frames:v 1 still.png && cwebp -q 78 -m 6 -resize 1920 0 still.png -o belt-1440.webp
```

Sizes: 15.8 MB (2560 × 1440) for landscape screens, 3.7 MB (720 × 1280, the middle of the frame) for portrait ones, and a 128 kB still that shows until the video plays. The video plays only while on screen; with reduced motion it is never fetched.

The media is in `apps/web/public/media/`, which git ignores: the repo is public, and the licence does not allow handing out the raw files. Before launch it moves to a media store (Vercel Blob or similar).

**Amended later the same day**, after the owner's review: the four chapters no longer scroll past one by one. They hold still in the middle on the same film engine as home (`ScrollFilm`, class `wf`), over the playing footage, with the ruler on the left, autoplay once pinned and a click to hold. At "Build" the Live Board turns in from the right while the footage behind pulls out of focus and dims (blur, brightness, a slight zoom), so the software is the subject rather than a picture laid over the place; with the next chapter the footage comes back into focus. Reduced motion shows the four chapters one under another, with the screen under "Build".

**Amended once more**: the owner saw that the chapters and the case study below them told the same four steps twice. On the crusher's page they are now one story: each pinned chapter carries its case-study step's paragraph, the flow chips at "Observe", and its picture on a frosted card on the right (the real Live Board at "Build", where the footage still pulls out of focus). The case-study section is gone from that page; "Under the hood" stays as a short section after the numbers, and the hero's pill reads "The story ↓". The clinic gets the same merge with its page.

**Amended for the clinic, 2026-11-29**: one layout for both worlds. The clinic's page now has the crusher's structure: the hero, the statement and the four pinned chapters (each with its case-study step and picture, the real "Today" screen at "Build") over a background layer, then the numbers and "Under the hood". Until its footage is chosen, that layer is the clinic's light stand-in plate. The story's shades, glows and glass follow the world (dark on the crusher, chalk and white on the clinic). The old layout's parts are gone: the dissolve band, the plate-chapters film, the separate product section and the case-study component.

**The clinic's footage, 2026-11-29 (free, for now)**: two clips from one Pexels shoot by Pavel Danilyuk (6997942, a hallway; 6997944, the reception), chosen for their white and pale-teal clinic, which matches ClinicXpert's colours. Cut into one 17.4 s loop: the hallway (0–8.4 s), a 1 s dissolve into the reception (0.5–11.5 s), and the end faded into the start. 1920 × 1080 for landscape screens (4.7 MB, not upscaled), a 720 × 1280 cut from the middle for portrait ones (1.4 MB; since ADR 0026, a cut that follows the nurse, then the couple), and a 40 kB still. The actors at the reception wear 2021 face masks; if the owner finds that, or the 1080p softness, unsatisfactory, the next step is an AI clip from the round-6 prompt.

## Consequences

- No page has its own background now. The field is the background, so a part that needs a backdrop must run edge to edge, or its edges show over the glows.
- Between a dark world and the light clinic, the blend passes through grey at about 0.4 s. In the lift, it shows as a pale wash around the flying shape, and it has ended before the shape fades. A plain page change (the back button, the Next project link) still shows the grey for about half a second.
- Home's initial JavaScript goes from 195 kB to 196 kB gzipped. The field draws every frame while the tab is visible.
- The footage is the largest risk. The repo is public, and stock licences do not allow sharing the raw files, so the media lives outside git (Vercel Blob or a similar store). No picture shows a client's name, a patient or a number plate.
- ADR 0010's scenes and `3D_DESIGN.md` no longer apply: step 3 removed `components/three`, the project film and the `three` package. A project page's initial JavaScript is 194 kB gzipped, and the 136 kB three.js chunk is gone.
- The chapters film sits below the hero, so the film engine now autoplays only once its stage is pinned. On home the film is at the top, so nothing changes there.

## Revisit when

- A mid-range Android phone drops below 50 fps on home with the field running: draw at a lower scale, or at 30 fps.
- No usable footage is found for a world after free stock, AI video and one paid clip: keep that world on stills.
