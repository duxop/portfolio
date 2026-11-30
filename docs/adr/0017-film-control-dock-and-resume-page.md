---
id: 0017
title: Film control for readers, a ruler rail, the dock, and a designed résumé
status: accepted
date: 2026-11-28
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

The owner tested the living film (ADR 0016) and asked for five changes on 2026-11-28:

1. A visitor who is reading must be able to keep the screen still, while the film stays automatic.
2. After the film has played, it must not start again when the visitor scrolls back into it, only from the very top.
3. The work boxes sometimes stayed on screen all the way back to the top.
4. A floating way to the work, with the social profiles (LinkedIn, X, Instagram) beside it.
5. The rail should look like a ruler, as on safeworld.ai.

He also asked for the résumé on the page to be designed, not the PDF.

## Decision

1. **A click holds the film for 10 seconds.** A click anywhere on the film that is not a link or a button holds autoplay for 10 s. A ring on the play button counts the time down, and a second click lets the film go on at once. Scrolling still hands the visitor the wheel for 1.6 s, and no input cuts a longer hold short. A dialog open over the film holds it too.
2. **The film has three modes: playing, paused, done.** When the film reaches its end, by autoplay or by scrolling, it is done. It then stays wherever the visitor scrolls it and plays again only when the page is back at the very top, after a 1.2 s beat. The pause tray shows only for a pause the visitor chose. That also fixes point 3: the old code treated a finished film as paused, so the tray stayed.
3. **The rail is a ruler.** It has a short tick every 0.5rem and a longer one every 2.5rem, and a long tick at each chapter. The spine and the ticks light up as the film passes them, and a needle marks the point. The chapters sit evenly on the ruler, and the engine writes `--r`, the film's place on that scale, so the needle reaches each chapter's tick as the chapter starts. The phone shows the same ruler along the top.
4. **The dock.** On a desktop, a pill on the right edge holds Work and four profiles: LinkedIn, X (@duxtsx), Instagram (dux.tsx) and GitHub. On a phone it is a slim Work tab on the right edge. Work opens the two work boxes in the middle of the screen, with the profiles on their right (under them on a phone); a box leads into its world with the wave. The film's regions stop short of the dock.
5. **The résumé is a designed page in a dialog.** It uses the same words as the PDF (`content/resume.ts`, from `resume.tex`), set in the site's type, with a band of figures, a timeline and grouped skills. It takes on the world it opens in. Download PDF gives the real file. The email shown is the site's public address, not the PDF's personal one.

## Consequences

- ADR 0016's résumé viewer (the browser's PDF viewer in a frame) is replaced. Its `SAMEORIGIN` exception for the PDF is gone; every response is `X-Frame-Options: DENY` again.
- The work boxes and the résumé load only when their dialog first opens, and are fetched early when the pointer reaches the button. The copy the browser needs for the dock and the résumé link lives in `content/links.ts`, apart from the big content files. Home's initial JavaScript rose from 189 kB to 195 kB gzipped (the dock, the two dialogs, four logos). Home HTML is 60 kB gzipped.
- A dialog keeps the page behind it still (`html:has(dialog[open])`).
- Two copies of the résumé exist: `resume.tex` (the PDF) and `content/resume.ts` (the page). Change both together.

## Revisit when

Visitors don't find the dock, or the click hold surprises people in the phone test at M6.

**Amended 2026-11-29:** the ruler is counted from the chapters, not in rem: between two chapters, ten short ticks and a medium one halfway; at each chapter the longest, brightest line, with its number centred on it (beside it on a desktop, above it on a phone). The owner saw the labels sitting between the old 2.5rem ticks instead of on them.

**Amended again 2026-11-29:** the owner found the counted ruler less premium than the first one, whose short ticks were closer and longer. Now: 20 short ticks between two chapters on a desktop (10 on a phone), every fifth one longer, the short ones 0.5rem long; each chapter's line still the longest, with its number on it.
