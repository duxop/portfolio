---
id: 0021
title: Shelfstack as a third project world
status: accepted
date: 2026-11-29
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

The owner builds a third product, Shelfstack: a native iPhone app for the things in a routine that run out (supplements, skincare, check-ups). Its repo is `../personalReminder` (the HQ docs) with the app in `app/`. It is not in production: it runs on the owner's phone, Android comes first (decided 2026-11-28), and shelfstack.dev has a waitlist. It is public under the owner's name since 2026-11-09 (his bios and post 008), and it is his own product, not client work, so the confidentiality rules for clients and Deloitte do not block it.

The owner asked for its page. He is redesigning how home shows the work, so home, the work boxes and the dock stay as they are in this change.

## Options

1. **A full world, the same layout as the other two** (chosen): `/work/shelfstack` with its own theme, the four pinned chapters, the real Today screen at "Build", the numbers and "Under the hood".
2. A smaller card or a page of its own design: less work, but the site then has two kinds of project page.

## Decision

Option 1, with these choices by the owner on 2026-11-29:

- **Theme: Paper (light)**, the app's own colours from its `Theme.swift`: cream `paper-50` `#F5F1E8`, `paper-25` `#FFFDF8` surfaces, `moss-900` `#1F2420` text, `moss-600` `#5B5F58` secondary text, forest green `shelf` `#2E5E4E` for links, focus and buttons, and `shelf-amber` `#F2C46B` (the logo's jar) in pictures. The field's palette for it keeps text at 4.5:1 over any mix (`lib/field.test.ts`).
- **Footage: a stock clip**, found the same way as the clinic's (ADR 0019). The owner chose Pexels 8844916, "A Person Putting Supplements on a Pill Box" by Yaroslav Shuraev (see below).
- **The hero's pill links to shelfstack.dev**, as ClinicXpert's links to its live site.
- **Facts come from the Shelfstack repo**, not the résumé, which does not list it: ROADMAP.md, FEATURES.md, COMPETITORS.md and the app's code. The numbers were counted on 2026-11-29: 452 tests, about 40K lines of Swift, one dependency (GRDB), no server.
- **The order is crusher, clinic, Shelfstack**: the two production systems first. "Next project" runs in that circle.
- **The status says "In build"**, never "in production" or "live".

## Consequences

- `Project` and the field's `World` gain `shelf`; `worldOf` maps `/work/shelf…` to it. The lift's shape and the "Next project" band have a `shelf` colour.
- The product screen is the app's Today, rebuilt in HTML from its UI.md §3.1 with the app's own made-up sample data (Alex Morgan). It sits on a phone, sized by the stage's height. The app's Fraunces gives way to the system serif, so no font is added. Like the other two screens on a world page, it holds its first state; the loops run only in the work boxes.
- `ShelfScreen` lives in `work-boxes.tsx` beside the other two screens, so it is ready for the home redesign. The dock loads that file lazily, so it adds a little to that lazy chunk, not to any page's initial JavaScript.
- A step's picture and caption are now optional: Shelfstack's "Build" step has only the real screen.
- Home still says "Two systems in production". That stays true.

## The footage (2026-11-29)

Hands fill a pill box with capsules from glass jars: no face, no brand, no text. The source is 4096 × 2160 at 24 fps, 19.2 s. It was cut like the crusher's (ADR 0019): the whole clip, its last 1.2 s faded into its first, so the loop joins without a jump (17.9 s).

```sh
F='[0:v]trim=0:19.1,setpts=PTS-STARTPTS,fps=24,split[a][b];[a]trim=1.2:19.1,setpts=PTS-STARTPTS[m];[b]trim=0:1.2,setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=1.2:offset=16.7,format=yuv420p'
ffmpeg -i src-4096.mp4 -filter_complex "${F},scale=2560:-2:flags=lanczos[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 25 -movflags +faststart pillbox.mp4
ffmpeg -i src-4096.mp4 -filter_complex "${F},crop=1215:2160:1960:0,scale=720:1280:flags=lanczos[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 26 -movflags +faststart pillbox-portrait.mp4
ffmpeg -ss 1.2 -i src-4096.mp4 -frames:v 1 first.png   # the loop's first frame, from the source
cwebp -q 78 -m 6 -resize 1920 0 first.png -o pillbox-1920.webp && cwebp -q 80 -m 6 -resize 2560 0 first.png -o pillbox-2560.webp
```

Sizes: 6.7 MB (2560 × 1350) for landscape screens, 1.8 MB (720 × 1280, cut right of the middle so the pill box stays in view; since ADR 0026, a 2.0 MB cut that also holds the near jar) for portrait ones, a 72 kB still until the video plays, and a 114 kB still for the band. They are in `apps/web/public/media/shelf/`, which git ignores, like the other two.

The clip has a dark table under a light page, so this world gets a stronger cream wash over the footage, a cream band behind the ruler on a desktop, and a higher shade in its "Next project" band. At "Build" the footage blurs and goes pale (`brightness(1.1)`), not dark as on the other two pages.

## Revisit when

- Shelfstack ships to a store: change the status line, the pill and the "Now" chapter.
- The home redesign decides how home shows the third project.
