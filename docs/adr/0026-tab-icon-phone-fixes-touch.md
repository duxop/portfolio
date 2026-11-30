---
id: 0026
title: Our own tab icon, a cleaner phone film, the work boxes only on a stop, phone cuts on the subject, and autoplay that waits for touch
status: accepted
date: 2026-11-30
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

After the launch on 2026-11-30 the owner listed six things:

1. The browser tab showed Vercel's triangle: `app/favicon.ico` was still the default from `create-next-app`.
2. On a phone, the home film's opening sat low, with a large empty space above it. The tools' names crowded the row below them.
3. The contact photo cut off the chin.
4. A jump past the end of the home film (the header's "Let's talk") made the work bar's capsule grow into the boxes and shrink back on the way.
5. On a phone, the clinic's footage showed the space between the reception desk and the people walking in, and Shelfstack's cut the pill box at its edge. The portrait cuts were the middle of the frame (ADR 0019, ADR 0021), and a phone shows only about a quarter of the frame's width.
6. On the project pages, a touch scroll sometimes did nothing.

## Options

### The tab icon

1. **"SS" in the site's yellow on its near-black, as a rounded square** (recommended): the owner's name; it matches the "SS" that stands in for the photo.
2. `>_`, a terminal prompt: ties to the film's terminal, but common on developer sites.
3. A heart: friendly, but it says nothing about the work.

### The clinic's phone cut

1. **A crop that follows the people** (chosen): the nurse in the hallway, then the couple to the desk.
2. A fixed crop: none fits. The couple enters at the left of the frame and the desk is at the right; a phone's quarter of the frame cannot hold both.

In the hallway, the nurse and the couple together span about 40% of the frame's width, more than a phone shows. The owner asked for all three, or else the nurse in the centre: the crop centres the nurse.

The source clips are not on this machine, so the new cuts come from the landscape loops. The clinic's source was 1080p, the same as its loop, so the loss is one more encode.

## Decision

The owner said "go" to the list and the recommendation.

- **The tab icon is option 1.** `app/favicon.ico` holds the mark at 16, 32 and 48 px; `app/apple-icon.png` is the same mark at 180 px on a square, because iOS rounds the corners itself. The mark is Albert Sans Bold, `#ffd166` on `#0a0c11`, drawn once in headless Chrome and kept as files: no code runs for it.
- **The phone film.** Below 48rem, the tools show as icons only; the names stay in the page for screen readers. The terminal shows exactly four whole lines in a larger type (0.6875rem; it was three lines at 0.625rem), like a real terminal: the newest line and the cursor at the bottom, older lines gone off the top, no half line fading out above them. The output's height is four line heights, not a share of the box, so it does not depend on how a browser sizes the grid row (the bar is hidden on a phone). The chapters' words sit higher (`padding-bottom: 10.9rem`). The ruler sits 20 px under the header (`top: 4.25rem`, was 3.5rem), and the bench starts under it (`--A-t: 8.4rem`, `--C-t: 5.25rem`) and ends above the words (`--A-b: min(57cqb, 100cqb - 22.5rem)`), so the counts over the steps never meet the ruler's numbers. The logos take a tenth of the bench's height (at most 1.9rem), so a short phone's rows never touch. The opening's words sit in the middle of the free space above the terminal (`padding-bottom: max(10.9rem, 50cqb - 9rem)`), not on it. A tablet and a desktop do not change.
- **The photo** is a wider crop of the same original (1980 px square from x 522, y 250, down to 512 px, without metadata), so the whole face fits the circle. The stranger at the edge of the original stays out.
- **The work boxes come up only on a stop.** `work-morph.tsx` grows the capsule into the boxes only when the page has not scrolled for 200 ms. A page that scrolls past them leaves the capsule as it is. The boxes still shrink back at once when they leave.
- **The phone cuts follow the subject.** The clinic's crop holds the nurse in the centre of the hallway (75% to 84% of the width, 0 to 4.5 s). As she walks out past the camera, it turns to the couple and on through the dissolve to the reception (5 to 7.4 s), follows the couple to the desk (9.2 to 14 s), and turns back to the nurse in the fade at the loop's end (16.2 to 17.4 s), so the loop still joins. Shelfstack's crop is fixed at 57% of the width, which holds the near jar, the hand and the pill box together. The files have new names, so the old cuts stay live until the deploy, and no browser keeps a stale copy (ADR 0025).
- **Autoplay waits for touch.** The film engine (`scroll-film.tsx`, home and the worlds) does not play while a finger is on the screen, and it counts any scroll it did not make as the visitor's. Before, a finger that rested for 1.6 s let autoplay move the page under it, and iOS then drops the drag. A flick that glides on after the finger lifts was also cut short by autoplay at 1.6 s. Now autoplay starts 1.6 s after the page stops.

How the phone cuts were made, from the loops in `public/media` (ffmpeg 9):

```sh
# The clinic: the crop's centre as a share of the width, eased between the times above.
X='clip((0.75+(0.09)*clip((t-0)/4.50,0,1)*clip((t-0)/4.50,0,1)*(3-2*clip((t-0)/4.50,0,1))+(-0.64)*clip((t-5.0)/2.40,0,1)*clip((t-5.0)/2.40,0,1)*(3-2*clip((t-5.0)/2.40,0,1))+(0.26)*clip((t-9.2)/4.80,0,1)*clip((t-9.2)/4.80,0,1)*(3-2*clip((t-9.2)/4.80,0,1))+(0.14)*clip((t-14.0)/2.20,0,1)*clip((t-14.0)/2.20,0,1)*(3-2*clip((t-14.0)/2.20,0,1))+(0.15)*clip((t-16.2)/1.20,0,1)*clip((t-16.2)/1.20,0,1)*(3-2*clip((t-16.2)/1.20,0,1)))*1920-304,0,1312)'
ffmpeg -i clinic/clinic-1080.mp4 -vf "crop=608:1080:'$X':0,format=yuv420p" -an -c:v libx264 -preset slow -crf 24 -movflags +faststart clinic-portrait-3.mp4
ffmpeg -i shelf/pillbox.mp4 -vf "crop=760:1350:1080:0,scale=720:1280:flags=lanczos,format=yuv420p" -an -c:v libx264 -preset slow -crf 25 -movflags +faststart pillbox-portrait-2.mp4
node --env-file=.env.local scripts/upload-media.mjs clinic/clinic-portrait-3.mp4 shelf/pillbox-portrait-2.mp4
```

### 2026-11-30: the tab icon becomes "s."

The owner found the yellow "SS" on near-black the one odd thing left on the site. Rejected on the way: an orb in the colour field, a terminal prompt `❯_`, the three project dots, a photo, and the orb and prompt together ("no relation to me"). The owner chose a mark from the name: option 5 of six initials ideas.

- **The mark:** a white Albert Sans 600 "s" and a coral full stop (`#ff7b72`, the site's coral-400), on the colour field's indigo-to-amber (`#3b46c9` → `#6b3fb8` → `#c9822f`, top left to bottom right), in a tile with rounded corners (22%).
- **Centred by its ink, not its text box:** the font puts space left of the "s" and under its baseline, so the first try sat left and high (the owner saw both). The s and the dot's ink box is centred, then moved right by 1.5% of the tile, because the dot is much lighter than the s. Measured at 512 px: 139 px above and 139 px below; 115 px left, 99 px right.
- **Files:** `app/favicon.ico` (16, 32 and 48 px, each drawn at its own size so 16 px stays sharp) and `app/apple-icon.png` (180 px, square). Drawn in headless Chrome with a canvas, as before; no code ships for it.

## Consequences

- The phone cuts: the clinic's 1.5 MB (was 1.4 MB), Shelfstack's 2.0 MB (was 1.8 MB). The clinic's is 608 × 1080, its source's own height, not scaled up.
- The clinic's phone cut has a camera move that the landscape loop does not have.
- `upload-media.mjs` can now put named files only.
- The old cuts (`clinic-portrait.mp4`, `pillbox-portrait.mp4`) are still in the store and in `public/media`, and a first try at the clinic (`clinic-portrait-2.mp4`, never deployed) is in the store. Delete them after the deploy. (Deleted on 2026-11-30, after the deploy.)
- The work boxes come up 200 ms after the page stops, also at the end of autoplay.
- No change to the initial JavaScript (home 198 kB, a project page 190 kB, measured the same way as the live site).

## Revisit when

The source clips are back on this machine (cut the phone versions from them), or a visitor on a phone reports a drag that does nothing.
