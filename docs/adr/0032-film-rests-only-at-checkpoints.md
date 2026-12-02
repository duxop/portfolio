---
id: 0032
title: The home film rests only at checkpoints, and the work index picks only on scroll or click
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner tried the new end of the film (ADR 0031) on a laptop and found three problems:

- Scrolled by hand, the film was too fast: "whenever we are scrolling it, the things are moving too fast".
- A slow scroll could stop in the middle of a move: "if someone is scrolling very slowly and stops in between, then the things are still in transition". This was worst on the tools streaking into the work. ADR 0029 makes a pause stop between moves, but a scroll could still stop anywhere.
- On the work index, the pointer changed the project. With the pointer on Shelfstack, a scroll went to ClinicXpert, back to Shelfstack, then on. The owner said: "remove this based on the mouse movement. The user can click on the name or slide to see that." A picked project should also show a clear way into its page, "something like 'Get into the making of this app'".

The owner kept the autoplay's timing: "let's not make the film longer. When it is auto-playing, let's keep the same thing, but scroll can be a little extra". And: "we should have checkpoints. We cannot stop anywhere else apart from that."

## Options

For the checkpoints:

1. **CSS scroll snap** at each still moment. It is native, but a mandatory snap every 1 to 2 s of film makes the whole film scroll in notches, and the browser can't tell a move from a still gap.
2. **The film settles itself** (chosen). When the visitor's scroll comes to rest inside a move, the film plays on to the move's end, in the direction of the scroll, or back to its start. The still gaps between moves are free.
3. **The clock slows to a stop.** This was turned down for pauses in ADR 0029: it stops late and looks broken.

## Decision

1. **More scroll, the same autoplay.** The film's scroll length is 1178svh (was 906svh), 1.3 times as much scroll for each move. Autoplay plays it in the same seconds: it rests on the work index at 36.4 s, as before.
2. **Checkpoints.** The film's moves are its data-tl windows. Where windows overlap they make one move, and the still gaps between moves are the checkpoints. If the visitor's scroll rests for 150 ms inside a move, with no finger on the screen, the film goes on to the end of the move in the direction they scrolled, or back to its start. It plays at autoplay's pace, or faster, so that it takes 0.9 s at most. A scroll on the way stops it, and it settles again from where that scroll rests. (ADR 0036: in the stack-to-app move, at autoplay's pace only.)
3. **A pause or a hold** shows at once, and the move under way plays on to its end, at the same pace. (ADR 0036: the mark waits until the film stands still, and a stop in the last move lets the film rest on the index.) It no longer stops at once when no gap comes within 0.8 s (ADR 0029, point 6). A stop still never crosses into the next chapter. For that, Build's Frontend row now lands at 0.22 s steps (was 0.25 s), so Build's tools end at 19.87 s, before Ship starts at 20 s.
4. **The picture eases to the scroll.** The film's picture follows the scroll position over about 0.3 s, so a flick plays its moves instead of jumping over them. A jump of more than 5% of the film (a link, the Back button) shows at once.
5. **The ruler's chapter buttons** land just before the chapter's start, which counts as inside the chapter. If that lands in a move, the film goes forward into the chapter.
6. **The work index picks only on scroll or click.** The pointer and keyboard focus no longer pick, and the 8 s turns are gone. A name is a button: a click or a tap picks its project and, in the film, scrolls the page to that project's step, so the next scroll goes on from there. The steps passed on the way do not pick. The picked project shows its line and a link, "The making of Shelfstack →", in the project's colour. The screen is still a link too. With reduced motion a click only picks. Without JavaScript every name shows its line and link.

## Consequences

- The rest is in the film engine, so every scroll film gets it. The project worlds' chapters film has no data-tl windows, so nothing changes there.
- Build's tools landing is one move of about 5 s (15 s to 19.87 s), because the tiles' windows overlap. A scroll that rests in it goes to one end, in 0.9 s.
- Each step of the work index is about 1.15 screens of scroll (5 s of film).
- With the turns gone, the picked screen changes only when the visitor asks. The screen's own 8 s loop still plays.

## Revisit when

A visitor finds a glide unexpected, or Build is cut into shorter moves.
