---
id: 0036
title: The stack-to-app move has twice the scroll and settles at autoplay's pace, and the film's end ignores a click
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner tried the stack-to-app move (ADR 0035) and liked it. Two problems were left:

- "The transition when we do it with the mouse is too fast… It feels like everything goes there too quickly." The 3.1 s move had only about 6 wheel ticks of scroll. When the scroll stopped inside it, the film finished the move in 0.9 s at most (ADR 0032), about 3 times as fast as autoplay.
- A click near the end showed the "Click to play" mark while the film was still building the screen, then held it on the work index, where the film has nothing left to play.

## Decision

1. **A stretch.** The move, 34 s to 37.1 s of autoplay, has twice the scroll of a second elsewhere: 142svh (was 71svh). Autoplay goes through that scroll twice as fast, so it still takes 3.1 s. The film's scroll is 1265svh (was 1194svh); every other second has the same scroll as before.
2. **In the stretch, a move finishes at autoplay's pace.** If the visitor's scroll rests in it, the film goes on, or back, at autoplay's pace, never faster: up to 3.1 s. Everywhere else the 0.9 s limit of ADR 0032 stays.
3. **The mark waits for the film to stand still.** A pause or a hold still shows at once on the play pill, and the move under way still plays to its end. The "Click to play" mark, and the still film's idle motion (ADR 0029), wait until the picture has stopped.
4. **A stop in the last move is no stop.** A click, or Pause, in the move that ends on the work index lets the film come to rest on the index. It does not hold.
5. **A click on the index at rest does nothing.** Replay stays on the pill. A click on the film after the visitor scrolled back from the index still plays it on from there.

## Consequences

- The engine (`scroll-film.tsx`) takes a `stretch`: a range of progress with `by` times the scroll for its time. The home film's `at()` places its seconds on the stretched scroll, so the times in `home-film.tsx` are still seconds of autoplay.
- The section has a new state, `data-moving`, while a move finishes or the picture catches up with the scroll.

## Revisit when

Another long move feels too fast with the mouse, or a visitor expects a click at the end to do something.
