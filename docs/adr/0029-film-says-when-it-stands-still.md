---
id: 0029
title: The home film says when it stands still, and keeps moving a little while it does
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

On 2026-12-02 the owner reviewed the home film and found four problems:

- The work boxes came in late. The stack had finished lighting at about 28.4 s, and the boxes came in at 31.8 s. The owner said it "feels like it's waiting or it's stuck there".
- A click holds the film for 10 s, and nothing on screen said so. A visitor did not know "whether it is playing or not".
- The play/pause button sat at the foot of the ruler, in the bottom left, where "nobody's eyes go".
- When the film stood still, everything on it stood still too. The owner wants the site to feel live, so that a stopped film does not look stuck.

The owner also asked for a link to the terminal page (ADR 0027) in the header.

Later the same day the owner found three more problems:

- A pause or a click could stop the film halfway through a move, with the words half faded and things in mid-flight. The owner asked for checkpoints: "If someone clicks in between, it can continue till that and stop there."
- After the Run chapter (from 29.6 s, where the film counts as ended), a paused film showed no sign, and a tap on it did nothing. Only the button played it.
- The work boxes were still slow at the end. The morph raised them only after the page had not scrolled for 200 ms, and autoplay scrolls the page on every frame until 32.6 s.

The first fix played on to the next still moment, faster if it was far. The owner turned it down: "It is stopping after a long time and this looks broken." The owner asked for short sections of about 0.5 s (0.7 s at most), more waiting animations like the messages' three typing dots, and research on how others stop an animation midway. After the film has ended, a click on it should also play it again.

The research: a response within 0.1 s feels instant, and after about 1 s people feel they wait (Nielsen Norman Group, "Response times: the 3 important limits"). Apple's "Designing Fluid Interfaces" (WWDC 2018) asks for motion that responds at once and can be interrupted. The owner chose short beats from three options (slow the clock to a stop in 0.4 s; short beats; stop at once).

## Options

For the sign that the film has stopped:

1. **A play mark with "Click to play" in the middle of the screen** (chosen). Video players do this, and the owner asked for it "on the front of the screen". It covers some words while the film stands still: the Backend label in the Build and Run chapters on a desktop, and a message on a phone. After 3 s it fades to 40%, and the words under it read through.
2. A sign at the bottom centre, above the work bar. It covers nothing, but it sits near the bottom of the screen, where the owner says people do not look.

## Decision

1. **The header's links** end with "Terminal", to `/terminal`, from a tablet up. On a phone the header has no links.
2. **The end of the film comes 1.4 s sooner.** The production log and the steps' counts run from 28.4 s to 29.6 s, the film ends at 29.6 s (was 31 s), and the work boxes come in from 30.4 s to 31.6 s (was 31.8 s to 33 s). The film is 32.6 s long (was 34 s). Its scroll length is 575svh (was 600svh), so each second of film keeps the same scroll.
3. **The play control** is a pill with a rounded icon and a word: Play, Pause or Replay. On a desktop it sits on top of the ruler (it was at the foot). On a phone it stays at the right end of the ruler. The skip link stays at the foot of the ruler. The 10 s ring of a hold now runs round the pill.
4. **The sign:** while the film is paused or held, the middle of the screen shows a play mark with "Click to play" ("Tap to play" on a touch screen). A soft ring goes out from the mark, and the hold's 10 s ring also runs round it. A click anywhere on a paused film now plays it. Before, only the button did.
5. **The film still moves while it stands still** (home only): the tools bob 0.2rem and now and then twinkle, the steps and the messages glow in turn, the sheet's red cells blink, and a cursor blinks after the terminal's last line. These use only properties that the film's clock never writes (the icon's `translate`, `filter`, `border-color` and `box-shadow`), so the film starts again from where it stood.
6. **A stop comes between moves, never in one.** The click shows at once: the pill's word and the sign change within 0.1 s. The film's clock-driven moves (its data-tl windows) are short beats, 0.7 s at most, with still gaps between them. The move under way finishes at its own pace, and the film stops after it. If no gap comes within 0.8 s, the film stops at once. A stop never crosses into the next chapter. Changes that CSS runs (a line that appears, the words fading between chapters) finish by themselves, so they never hold a stop back. If the visitor scrolls or presses a key on the way, the film stops where it is. On 2026-12-02 the opening, Read and Model are cut into beats; Build, Ship and Run follow after the owner's review.
7. **After the end of Run,** a paused film shows the sign, and a tap plays it, as before the end. After the film has ended and the visitor scrolls back up, no sign shows, but a click on the film plays it again from there.
8. **The work boxes come up with the film.** While autoplay moves the page, the film section has `data-autoplay`, and the work morph ignores those scrolls. So the boxes come up at 30.4 s, with the film. A scroll by the visitor still makes them wait until the page stops.

With reduced motion, the film is the static layout as before: no sign, no pill and no idle motion.

## Consequences

- The sign and the new pill are in the film engine, so each project's chapters film gets them too. The idle motion is on the home film only.
- The sign covers a few words for 3 s each time the film stops (option 1).
- Until Build, Ship and Run are cut into beats, a pause there stops at once, sometimes in the middle of a move. (Superseded by ADR 0032: a stop now always lets the move finish, in 0.9 s at most, and a scroll rests only at checkpoints too.)
