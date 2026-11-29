---
id: 0020
title: One light family for the whole site, after Federico Pian's Safiro
status: accepted
date: 2026-11-29
needed-by: M2
reversibility: cheap
decided-by: shivam
---

## Context

The owner found the big text not premium: the worlds' names and headings were Barlow Condensed, a narrow poster face, in bold capitals. He likes the type on federicopian.com. Checked in Chrome on 2026-11-29, that site uses one family, Safiro (atipo), for everything: project names in Regular italic at about 94 px, lower case, tracking −0.05em; descriptions at 15 px; labels, nav and meta in small capitals at 10–12 px; counters in Medium. The light look is Safiro Regular at large sizes.

Safiro's web licence is pay what you want from €20 (one site, paid once); its free download is desktop only. The owner asked for a free font that is very close to it. Six free candidates were set in Safiro's layout and compared with Safiro on our own words (design page, round 7): Albert Sans, Figtree and Satoshi at weight 300 came closest; Albert Sans closest of all.

## Decision

"Go with Albert Sans, lowercase like Federico", and take his whole type system, not only the big name:

- **One family**, Albert Sans (Google Fonts, OFL), upright and italic, for everything except code. It replaces Geist and Barlow Condensed. JetBrains Mono stays only for code-like content: the home film's schema and logs, and the product screens' data.
- **Big words** (`type-display`): weight 300, lower case, tracking −0.035em. **Mid headings** (`type-title`): weight 400, lower case.
- **Project names**: light italic, lower case, about 8.5% of the screen wide, centred on the world's hero, with a row of small capitals under it (case study, status), then the intro and a pill. Not edge to edge any more.
- **Labels** (`type-label`): small capitals in Albert Sans, tracking 0.03em, each use with its own size, for eyebrows, captions, dates, nav, notes and the figures' labels. They replace the spaced-out mono labels.
- **Buttons**: outlined or filled pills in small capitals, like Federico's "Visit".
- Home's headline ends in italic for emphasis: "i build the whole system, _from the database to the deploy._"

Lower case is CSS only (`text-transform`), so screen readers and copied text keep the real capitals.

## Consequences

- The fonts the page preloads total 104 kB (Albert Sans upright and italic, and JetBrains Mono). JavaScript is unchanged.
- Product names and acronyms appear in lower case in the big type ("crusher erp", "gst"), as on Federico's site.
- If Safiro itself is wanted later, its web licence is pay what you want from €20; the change is one font import.

## Revisit when

- A page needs a weight Albert Sans lacks, or the owner buys Safiro's web licence.
