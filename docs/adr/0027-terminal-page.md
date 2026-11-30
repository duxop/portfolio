---
id: 0027
title: A terminal page people can type in, and the GitHub profile README that leads to it
status: accepted
date: 2026-11-30
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

The owner wanted a GitHub profile README (`github.com/duxop/duxop`) built like the site: a terminal where a visitor types `whoami` and the answer prints under it.

A README cannot take typing. GitHub strips every script and input from it and shows SVGs as still images, so a terminal there can only be a picture. A first version answered commands typed as issue titles, through a GitHub Action. The owner turned it down: it was slow, and it was not typing in the terminal.

## Options

1. **The README shows one terminal; "Play with it" opens a real one on the site** (chosen). Typing works only on a web page, so the typing lives at `buildwithshivam.in/terminal`.
2. Commands typed as GitHub issues, answered by an Action. Turned down (above).
3. Commands to click in the README, in GitHub's fold-outs. Instant, but no typing. Turned down: the owner wants one view.

## Decision

**The README (repo `duxop/duxop`)** is one animated SVG terminal that runs `whoami`, `show work`, `show lines`, `show stack` and `contact`, with a phone version through `<picture>`. A big "Play with it" button above it opens `/terminal`; a click on the terminal opens the home page. `terminal/build.mjs` in that repo draws it; `terminal/count-lines.mjs` counts the lines on the owner's Mac and saves only totals.

**The page** `/terminal` is one terminal window over the colour field, in the home film terminal's colours.

- `lib/terminal.ts`: the engine, pure and tested: commands, a small file tree (`ls`, `cd`, `cat`, `pwd`), tab completion and "did you mean" for typos.
- `content/terminal.ts`: builds the facts from the site's own content on the server. The browser gets only that small object, not `site.ts`.
- `components/terminal/terminal.tsx`: the window. It opens by typing `fastfetch`, or runs `?run=<command>`; a key press stops the opening. Enter, Tab, ↑ and ↓, Ctrl+L and Ctrl+C work as in a shell. Buttons under the screen run the common commands, for phones.
- **On the home page** the film's terminal carries a "Play in terminal" button to `/terminal`, for visitors who don't come from GitHub. It is a small box at the right end of the terminal's bar, so it moves, shrinks and fades with the terminal. The bar shows only on a desktop; a phone or a tablet leaves the button out, because typing there means a keyboard over half the screen. The page itself still works on a phone, tap first: it never opens the keyboard by itself, and only a tap on the typing line does. The terminal's bar and lines stay hidden from screen readers; the button does not.
- Commands: `help`, `whoami`, `show work | stack | lines | <project>`, `contact`, `open <project | resume | github | linkedin | x>`, `fastfetch` (or `neofetch`), `ls`, `cd`, `cat`, `pwd`, `history`, `!!`, `clear`, `echo`, `date`, `uname`, `home`, `exit`, plus a few jokes (`sudo`, `rm`).

### 2026-11-30: the fetch card

The owner chose the fetch-card look for the README (after fastfetch, in the Dracula colours), with the dashboard's line meters in a titled panel.

- **The card:** role, what I build, building software since 2022 and the education (from `resume.ts`), the work, the commits and the code. `/terminal` opens with it, in the site's colours; it sits beside the art on a wide screen and under it on a phone.
- **Commits:** GitHub's own count, private repos included: 1,331 since the account began, 1,123 in the last 12 months (`terminal/count-commits.mjs` in the duxop repo). GitHub counts commits to each repo's default branch.
- **The README** also shows the stack as logos and the contact as one row of social logos.

## Consequences

- The visitor's words are only ever text: the engine returns text, React renders it.
- The site's JetBrains Mono covers Latin only, so the page uses ASCII for the art and the bars (`=`, `·`, `-`); other characters would come from another font, at another width. The README's SVGs carry their own font, so they keep `█` and `░`.
- Line counts now live in two places: `content/terminal.ts` and the README repo's `terminal/lines.json`. Recount both together.
- The counts differ from the world pages (crusher "86K lines of TypeScript", Shelfstack "40K lines of Swift"): the new count is all languages, non-blank lines, on `main`. [CHECK: the owner decides which numbers the site shows.]
- The home and project pages ship no new JavaScript; `/terminal` has its own.

## Revisit when

- The owner wants the terminal on the home page too.
- A new project joins the site: add it to `builds` in `content/terminal.ts` and to the README's `content.mjs`.
