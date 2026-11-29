---
id: 0023
title: The stack's power-on and one terminal through the film
status: accepted
date: 2026-11-29
needed-by: M2
reversibility: easy
decided-by: shivam
---

## Context

ADR 0022 left the stack's logos as they were, because the owner wanted a new look and a "power-on" start for them. In design round 7 the owner turned down bare logos that float in the opening and turn to colour at once at Run: "the idea is all right, but the look and feel is not great". The owner asked for the logos to come into place first, then a flicker "like it got electricity now", and then each tool charging up. Design round 8 (https://claude.ai/artifact/CBLrzmcv4wPqDybYQa8seD) was a playable prototype with three looks.

## Options

### The look of a logo

1. **Etched:** a thin outline; the colour rises into it from a line under the row.
2. **Charge ring:** a grey logo in a ring that fills like a charging circle.
3. **Neon** (chosen): an unlit outline that strikes on like a neon sign and holds a glow.

### How the power reaches the tools

1. **A current along each row** (in the prototype): a spark runs along a line under each row, from DevOps up to Frontend, and charges each tool as it passes. It took about 2.7 s.
2. **Random groups** (chosen): after the flicker, the tools light in four random groups, all within about 2 s.

### The code in the film

1. **Two boxes** (before): the API call at Build and the pipeline log at Ship.
2. **One terminal through the whole film** (chosen, the owner's idea): every chapter types its commands, so the coder seems to drive what happens on the right.

## Recommendation

Etched, with the current along the rows: you see the power come into each logo. The owner preferred the neon look, without the line and with less glow, and a terminal for the whole journey.

## Decision

The owner, after the prototype: "Let's go with the neon thing only, but you can reduce the lightning a bit." "It should flicker, and everything should start like I have seen in animation." "It should start in 3, 4 groups … It should only take 1, 2 seconds." And the terminal: "It shows the full journey on the left, like the icons are doing on the right."

- **No tiles, no floating.** A logo has no box. The floating logos and the lines that reached between them in the first 15 s are gone; the opening is the headline, the colour field and the terminal.
- **Into place.** At Build each logo drops into its slot from just above, as an unlit outline (the muted grey at 45%).
- **Ship checks, it does not light.** Each pipeline step makes the tools that ran it blink white. The colour waits for the power.
- **The power-on (Run).** At 26.8 s the stack flickers for 0.6 s, like a tube light that just got power, with a faint warm flash behind it. The 27 tools then strike on like neon in four random groups (27.35, 27.65, 27.95 and 28.25 s, each tool up to 0.1 s late), each with one of three flicker patterns. All are lit by about 28.7 s. The glow is one soft shadow, 0.5rem at 40% of the brand colour; the prototype's neon had two shadows, the wider at 55%. The steps start counting at 28.9 s, and the packets run down the wires from 28.6 s. This replaces ADR 0016's "each pipeline line lights the tool that ran it".
- **One terminal.** `content/home.ts` holds its script: 40 lines, each with the film second it shows at. Each command comes just before what it makes on the right:

  | Chapter | The terminal                                                                      | On the right                     |
  | ------- | --------------------------------------------------------------------------------- | -------------------------------- |
  | Opening | `mkdir`, `git init`, `npm init -y`, `git add`                                     | the empty stage                  |
  | Read    | `open orders.xlsx`, then notes from the owner's words                             | the sheet, the messages          |
  | Model   | `prisma init`, `docker compose up -d db`, `migrate`                               | the schema drops into the data   |
  | Build   | `npm install` for the backend, then the frontend; `npm test` with the three rules | the rows land after each install |
  | Ship    | `git push` and the pipeline's checks, then `● live`                               | DevOps lands, each check blinks  |
  | Run     | `tail -f logs/access.log` and requests                                            | the power-on, the counts         |

  On a desktop the terminal opens large on the empty stage, then glides on a diagonal into place under the words and shrinks as it goes (3.3–4.2 s). First the headline shrinks to 85% and fades out (3–3.6 s), so the terminal crosses an empty stage; the Read chapter's words come in at 4 s, above it, as it lands. The owner asked for the diagonal after the first build. A first version, where the headline shrank under the passing terminal and faded on its own timer as the new words came in, looked muddled. The newest lines stay in view and the oldest scroll off the top. A caret waits after the newest command. On a phone or tablet it is a strip of three lines under the words, which now sit higher; the stack's region ends at `min(60cqb, 100cqb − 21rem)` so a short phone keeps the rows clear of the words.

- **Run keeps the left column.** On a desktop the Run chapter's words stay on the left, above the terminal, with their note. The stack grows only a little on the right. On a small desktop (64–80rem) the tools' names join when the stack lifts at the end, because the bench is too narrow for them at Run.
- **The sheet comes in at 4.6 s**, after `open orders.xlsx`, instead of at 4 s.
- With reduced motion or without JavaScript, the stack shows powered (each logo in its colour, no tile) and the terminal is hidden.

## Consequences

- The terminal's lines carry their own seconds. A change to the film's timeline has to move them too.
- The flicker and the neon strike are CSS animations that play in real time when the film crosses their second. They play again when the visitor scrubs back and forward over Run, and when home opens at the film's end (Back from a project): the stack powers on again there.
- The package counts and the request times in the terminal are made up, like the products' demo data.
- At 360 × 740 the stack's rows are close together.
- No client JavaScript changes. Home's initial JavaScript stays 193.1 kB gzipped and a project page's 185.4 kB. Home's HTML is 60.8 kB gzipped, down from 61.6 kB, because the floating positions are gone.

## Revisit when

The owner watches the film on a phone and finds the flicker or the groups too slow or too fast, or the film's timeline changes.
