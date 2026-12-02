# Progress

## 2026-10-03: Setup decisions

**Built:** nothing yet. Claude rewrote `CLAUDE.md` for the "Claude is the docs, I write the code" method, added `.claude/settings.json` to lock code and config files, and updated the brief.

**Decided:**

- Monorepo laid out like crusher: pnpm workspaces + Turborepo, `packages/config`, `packages/contracts`.
- Current versions, not crusher's: Next 16 and Tailwind 4 (clinicXpert's `apps/site` is the reference for the Tailwind 4 setup).
- `apps/api` (Express, crusher style) from Phase 0, not later.
- TypeScript learned step by step, as each step needs it.

**Versions at time of writing:** Node 22.23, pnpm 11.18, turbo 2.11, next 16.3, tailwindcss 4.3, react 19.3, typescript 7.0. Check which TypeScript version Next 16 supports before installing; 7.0 is the new native compiler.

**Next:** run `git init`, then start Phase 0 step 1.

**Open questions:** where the API is hosted; what the API's first job is (enquiry email, storage, or both).

## 2026-10-03: Switched to an industry project lifecycle

**Built:** nothing yet. `git init` done; step 0 (root `.gitignore`, first commit) in progress. Claude rewrote brief §7 as a lifecycle and updated `CLAUDE.md` to match.

**Decided:**

- The project runs like a product team's: kickoff → requirements (PRD) → design (architecture, ADRs, UI design) → planning (milestones, tickets) → M0 foundation → 3D spike → build milestones M1–M5 → M6 launch readiness → post-launch.
- Claude writes the planning docs (`PRD.md`, `ARCHITECTURE.md`, `UI_DESIGN.md`, ADRs, spike reports) after we plan each one in conversation; I decide, review and approve. (First set as "I write, Claude reviews", changed the same day.) I still write all the code.
- Tickets are GitHub Issues under milestones. One ticket = one branch = one PR; one step = one commit. Merge on GitHub with "Create a merge commit".
- The repo is public.
- In M0 the pipeline comes before features: CI on every PR and Vercel previews come before tokens, fonts and the API.
- The 3D spike moves from the start of the old Phase 4 to right after M0, measured on a real phone.

- Stage 0 done: `.gitignore` and the first commit (`4451e78`), public repo `duxop/portfolio` (the old one is archived as `portfolio-v1`). The crusher figures were held back from the brief before the push, pending the owner's permission.
- PRD approved, with Q2–Q5 as proposed: WhatsApp → form → email; the FR-10 fields; the NFR-3 browsers; launch without the project scenes. So launch is renumbered M5, and the project scenes become M6, after launch.

- Stage 2 drafted: `ARCHITECTURE.md` and ADRs 0001–0007. Hosting is Vercel, Hobby while building and Pro from launch (decided; ask Vercel support before the M0 deploy). Research findings that changed the plan: Vercel Hobby excludes commercial use; typescript-eslint doesn't support TypeScript 7 yet (pin 6.0.3); Resend needs a verified domain, so the domain moves from M5 to M2; Express 5 needs no async wrapper.

- Later the same day, three changes:
  - **Hosting:** Vercel Hobby before and after launch, the owner's call. There is no Pro upgrade and no support email. ADR 0003 was rewritten.
  - **Domain:** buildwithshivam.in is already owned, so it only needs verifying with Resend before M2.
  - **Launch:** launch waits for everything, so the project scenes are back to M5 and launch is M6 (PRD Q5 reversed, A5 withdrawn).
  - Hobby has no custom analytics events, so contact actions are counted from the messages' prefilled text (ADR 0007, PRD FR-9, FR-15).
- PR #1 merged (`d3fb25f`): the settings lock now denies GitHub writes (PR create/merge/close, repo create/edit/rename/archive/delete) and allows read-only `gh`. Tested live both ways. The eight deny lines were given to me on my request, as a one-off exception to the "I write the code" rule.
- ADRs 0004–0007 accepted as recommended: Resend; TypeScript 6.0.3; honeypot plus a Vercel WAF rule; Vercel page views plus counting messages by hand.

- PR #2 merged (`dafb381`): the PRD, the architecture doc, and ADRs 0001–0007. `ARCHITECTURE.md` approved.
- `UI_DESIGN.md` drafted. Decided: a slim sticky header; my photo and bio in Contact; the hero pinned for about one screen of scroll. Both contrast failures are fixed without new tokens: form borders use `stone-400`, and orange buttons have dark text.

- `UI_DESIGN.md` approved, footer included. Stage 2 is done.

- Stage 3 done: milestones M0–M6 created, and M0's nine tickets filed as issues #4–#12.
- ADR 0008: pnpm pinned at 10.34.6, because Vercel supports pnpm 6–10 with zero config and 11+ only through experimental Corepack.

**Next:** M0, ticket #4 (workspace and Turborepo), starting at step 1.

**Open questions:** none new. The open questions in brief §11 now each name the doc that answers them.

## 2026-10-08: Visual design and two themes

**Built:**

- M0 tickets #4–#8 merged: the workspace, shared config, the Next.js app, CI with a `main` ruleset, and the Vercel project `portfolio` (production at portfolio-nine-chi-kvitgiuopr.vercel.app).
- Ticket #9 (tokens and fonts) is paused on `feat/9-tokens-fonts`, waiting for the visual design.

**Decided:**

- **Stage 2b:** a high-fidelity visual design on a Claude design canvas before more UI code: https://claude.ai/artifact/7Apk46w4uQHykactJcTyZA
- **Two themes, each telling one project's story.** Dark is the crusher (basalt and orange). Light is the clinic (white and teal: a chaotic reception becomes an orderly system).
- **Theme rules:** the first visit follows the device setting. A toggle with crusher and clinic icons sits in the header.
- **3D:** one 3D scene per theme, in the hero only. The case studies use still images. The 3D is designed as storyboards before any code.
- **Contrast:** teal and orange both fail as text on white, so the light theme adds `clinic-700` `#0E7C71` for links and focus, and `signal-700` `#B5470F` for errors and crusher accents.

**Approved** the same day: the visual design and the two-theme revision of `UI_DESIGN.md`, with dark background B (warm brown-black: `basalt-950` `#15120F`, `basalt-900` `#1E1A16`, `stone-600` `#5E574F`, `stone-400` `#A39C93`).

**Next session, in order:** Claude updates `CLAUDE.md`'s token table (B's values and the four light tokens), then amends the PRD (hero scenes, a theme-toggle requirement, the case-study stills), ARCHITECTURE (theme set before paint; one scene loaded per theme), adds an ADR on how themes are built, and updates issue #9's criteria. Then #9 resumes.

**Open questions:** the Node and pnpm lines from Vercel's build log (ADR 0008's assumption is still unverified).

## 2026-11-28: Claude builds the site

**Decided** (the owner, this session):

- Claude takes over the build. Code included, and the project `CLAUDE.md` is rewritten for it. The owner reviews, tests and commits. The lock in `.claude/settings.json` now blocks only push, merge, deploy and GitHub writes.
- The quality bar is https://www.safeworld.ai/: a self-playing hero film with a chapter rail, scroll that fast-forwards it, and a stepper for the case studies. "Our look, their motion": the two themes, tokens and fonts stay (ADR 0013).
- The enquiry endpoint is a Next.js route handler, not a separate Express API (ADR 0014). Tickets #10, #11 and #12 are obsolete; close them.
- WhatsApp +91 74140 07642 and hello@buildwithshivam.in go public. Facts come from the October 2026 resume.

**Built** on branch `feat/complete-site`, uncommitted:

- The hero film: the 3D crusher scene (dark) and clinic scene (light) in plain three.js, played by autoplay and scrubbed by scroll, with five chapters, a rail, pause and replay, and "Skip the story". With reduced motion or no WebGL it falls back to the static still.
- The proof strip with count-up; both case studies as steppers with eight SVG pictures (recreations and dummy-data screens); How I work; Contact with WhatsApp, email and the enquiry form in all five states; the footer; the 404.
- `POST /api/v1/enquiries`: zod validation shared with the form, honeypot, Resend email through `fetch`, logs with no personal data, and 7 tests. 4 more tests for the keyframes.
- SEO and sharing: metadata, an Open Graph image, robots, sitemap. Security headers. Vercel Web Analytics.
- Checked in Chrome at 1280 px and, through DevTools emulation, at 360 px, in both themes and with reduced motion. CI's checks all pass: format, lint, typecheck, build, test.
- Measured: initial JavaScript 199 kB gzipped; the three.js chunk 136 kB gzipped, loaded after the page.

**Next:**

1. Review and commit (suggested units in the session's handover).
2. Deploy: push the branch, open a PR, merge. Then in Vercel set `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` on the web project, add the WAF rate-limit rule (ARCHITECTURE §5), verify buildwithshivam.in with Resend, and point the domain at production.
3. Content: a photo at `apps/web/public/shivam.jpg` (then set `contact.photo` in `content/site.ts`), and a mailbox or forwarding for hello@buildwithshivam.in.
4. M6 checks: frame rate and LCP on a real mid-range Android phone; the five-second test; a screen-reader pass; a CSP with the theme script's hash.

**Open questions:**

- Is the draft copy true as written? In particular: "I followed the front desk through a day" (clinic), and "I sat at the weighbridge" (crusher).
- The step durations in How I work (~1 week, ~1 week, ~4–8 weeks, ~1–2 weeks), and the reply time promised after a sent enquiry ("one working day").
- The crusher owner's permission for figures and a quote. Until then the crusher case study is qualitative.

## 2026-11-28 (later): A home identity, and the home film

**Decided** on the concept page (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH, rounds 1–4) and recorded in ADR 0015:

- Home gets its own dark, techy identity. Crusher ERP and ClinicXpert become worlds on their own pages, in their own themes. The theme toggle is gone.
- Software first: "Full-stack software engineer · I build the whole system, from the database to the deploy." The business sense is the second line.
- One story for companies and clients, with no gate. The résumé is a PDF anyone can download.
- The home film: Read → Model → Build → Ship → Run. It ends on the owner's stack, readable, with data flowing into two moving work boxes.

**Built** on `feat/complete-site`, uncommitted:

- `ScrollFilm`, one engine for every film. The home film is server-rendered HTML, with logos from Simple Icons. The project pages are at `/work/crusher-erp` and `/work/clinicxpert`, running the 3D films on the same engine.
- Static first in CSS (`film.css`). With reduced motion or no JavaScript, home is the headline, the stack and the work boxes.
- Checked in Chrome at 1400 px and, through DevTools emulation, at 360 and 375 px, plus reduced motion. Format, lint, typecheck, build and 13 tests all pass. Home's initial JavaScript is 189 kB gzipped.

**Next:** the wave takeover from a work box into its project; the on-page résumé viewer; then motion polish and the phone test.

## 2026-11-28 (evening): A living film, real product screens, the wave, the résumé viewer

**Decided** on the concept page (round 5) and recorded in ADR 0016: the morph map and the 34-second beat sheet; the work boxes as the products' real main screens, rebuilt with demo data, on a device in each world (option B in D); recordings can replace them later. The film still plays once and stops when the visitor scrolls back to the top.

**Built** on `feat/complete-site`, uncommitted:

- The home film rides one clock: every object has its own eased windows (`data-tl`), so something changes about every second, and the opening starts at once. Messages become business steps, the sheet becomes the model and drops into the database, the layers land bottom up, each pipeline line lights its tool, and the stack's data pours into the work boxes.
- The work boxes: crusher's Live Board on a laptop (a truck is weighed out live and priced) and ClinicXpert's Today on a monitor (a visit is completed and billed on WhatsApp, and the queue moves on).
- The wave from a box into its project, and the résumé in a dialog with Download PDF.
- Checked at 360, 768, 1024, 1280 and 1920 px, with reduced motion, and the wave and the dialog in real Chrome. Format, lint, typecheck, build and 13 tests pass. Home's initial JavaScript is still 189 kB gzipped; home HTML is 58 kB gzipped (was 49 kB).

**Next:** the owner's review of the film and the boxes; screen recordings of both apps (optional, later); making the project pages' 3D look more real; then the deploy.

## 2026-11-28 (night): Film control for readers, the ruler, the dock, the designed résumé

**Decided** with the owner and recorded in ADR 0017: a click holds the film for 10 s and a second click lets it go on; a finished film stays put and plays again only from the very top; the rail is a ruler like safeworld.ai's; a dock on the right holds Work and the profiles (LinkedIn, X, Instagram, GitHub); the on-screen résumé is a designed page, and Download gives the PDF.

**Built** on `feat/complete-site`, uncommitted. Fixed on the way: a finished film counted as paused, so the work tray stayed on screen back to the top.

**Checked** in headless Chrome with a scripted run (hold, release, the 10 s expiry, rest after the end, replay from the top), at 1280 and 360 px, in the light clinic world, and with reduced motion. Format, lint, typecheck, build and 13 tests pass. Home's initial JavaScript is 195 kB gzipped (was 189); home HTML 60 kB.

**Open:** the proof strip and the crusher case study say "under nine weeks"; the résumé says "solo in 10 weeks". One of them needs to change.

## 2026-11-28 (late): A circular reveal into each project

**Decided** with the owner (ADR 0018): the way into a project is a circular reveal, not a wave. A thin accent line grows from the click; inside it the project's page is already live; outside it the page stays as it was.

**Built** with the View Transitions API in `wave-link.tsx`. Checked in headless Chrome at normal speed and at a tenth of it, into both worlds; the line shows in orange and in teal.

## 2026-11-29: Round 6, step 1: the colour field

**Decided** with the owner on the round-6 plan page and recorded in ADR 0019: a colour field behind every page; the lift into a project replaces the circular reveal; the project pages become films of real footage and lose their 3D scenes; Claude finds the footage (free stock, then AI video, then paid clips); inertia scrolling is tried in the finish and kept only if the film still works.

**Built** on `feat/complete-site`, uncommitted:

- `components/field.tsx`: one WebGL canvas in the root layout. Three glows drift over the world's background colour and blend to the next world's colours in 1 s when the page changes. It draws at 40% of the screen's pixels, allocates nothing per frame, and sets no React state per frame. Reduced motion gets a still frame; no WebGL gets the CSS gradient that the server renders under the canvas.
- `lib/field.ts`: the palettes and the world of a path. Its test checks every world's text at 4.5:1 or more over any mix of the palette. The first, brighter home palette failed it at 3.3:1.
- The project page wrapper has no background of its own now. On a phone, the project copy's backdrop runs edge to edge, so its sides don't show over the field.

**Checked** in headless Chrome at 1280 and 360 px on home and both project pages, with reduced motion, and through a page change from the crusher to the clinic. Format, lint, typecheck, build and 17 tests pass. Home's initial JavaScript is 196 kB gzipped (was 195).

**Known:** between the dark worlds and the light clinic the blend passes through grey for about half a second. The lift (step 2) covers that moment.

**Next:** step 2, the lift; the footage search runs alongside it.

## 2026-11-29: Round 6, step 2: the lift

**Built** on `feat/complete-site`, uncommitted. `lift-link.tsx` replaces `wave-link.tsx` and the circular reveal (ADR 0019 supersedes ADR 0018):

- A click on a work box, on the home film's end or in the dock's Work pop-up, puts a shape in the project's colour over the box's screen. The shape lifts, rounds, flies to the middle at the screen's own proportions, and grows to cover the screen in 1.1 s. The page behind fades out, and the field starts its blend at the click (`blendField`).
- Under the full shape the router changes page. When the project's page is in the document, the shape fades in 0.52 s.
- With reduced motion, without JavaScript, or with a modifier key or a new tab, it stays a plain link.

**Checked** in headless Chrome at 1280 and 360 px, from the dock into both worlds and from the film's end into the crusher, frame by frame, and with reduced motion. No script errors. Format, lint, typecheck, build and 17 tests pass. Home's initial JavaScript is still 196 kB gzipped.

**Not in this step:** the project's name rising in, letter by letter (step 3 builds the hero it belongs to); the Next project band (step 3); a reverse lift for Back (later, if wanted).

**Next:** step 3, the worlds; the footage search alongside it.

## 2026-11-29: Round 6, step 3: the worlds, and the move-out

**Decided** with the owner (ADR 0019): going back home plays the lift in reverse, on the page's back links and on the browser's Back button. The site keeps separate addresses: one address would send Back off the site, and lose project links and search results.

**Built** on `feat/complete-site`, uncommitted:

- `components/lift.tsx` (moved from `home/lift-link.tsx`): the lift in; `BackLink` for "← All work", the header's Work and "← Back to all work"; `MoveOut` in the root layout, which covers the screen before home paints and shrinks the shape into the project's box.
- `components/work/world.tsx` and `app/world.css`: each project page is now footage first (stand-in plates until step 4), the name across the full width with rising letters, a statement whose words light up on scroll, a pixel dissolve into the field, the four chapters on the film engine, the product's main screen at full size (the work box's screen, reused), the numbers, the case study, and a "Next project" band that runs the lift.
- The film engine autoplays only once its stage is pinned, and its rail can number from 01. Its per-frame callback went with the 3D.
- Removed: `components/three`, `work/project-film.tsx`, `useWebGL`, the 3D-only keyframe helpers and their tests, and the `three` and `@types/three` packages (copies kept outside the repo while this is reviewed).

**Checked** in headless Chrome: both worlds at 1280 px, part by part; the crusher world at 360 px; reduced motion (the chapters stack, the name doesn't move); the names fit their width at 360, 768 and 1280 px; the move-out from "← All work" into the crusher box; the Back button after a lift (cover at once, then shrink); the band's lift from crusher into clinic. No script errors. Format, lint, typecheck, build and 15 tests pass. Initial JavaScript: home 196 kB, a project page 194 kB; no three.js chunk.

**Known:** on a phone the Work tab covers the right end of long lines (the statement, for example), as on every page.

**Next:** the footage (step 4): candidates for the owner to approve, then encoding and the media store.

## 2026-11-29: The crusher's ride (option A)

**Decided** with the owner: the crusher's hero is the conveyor clip he chose (Pexels 30911569): the belt loops at the top, scrolling rides along it, and the heap turns into the Live Board through blocks (option A, no AI). The clinic waits until he has seen this.

**Built** on `feat/complete-site`, uncommitted: `components/work/ride.tsx` (the loop, 117 frames on a canvas, the pixelation, the blocks' flight into the screen's measured layout and colours, the hand-over to the live screen), its CSS in `world.css`, the ride's media in `apps/web/public/media/crusher/ride` (git ignores the folder), and the crusher page built around it. ADR 0019 records how the media was made.

**Checked** in headless Chrome at 1280 and 360 px through the whole ride and back to the top, and with reduced motion (no video, no frames, the still and the screen). Format, lint, typecheck, build and 15 tests pass. Initial JavaScript: home 196 kB, a project page 196 kB (the image component was swapped for a preloaded background to keep it there).

**Next:** the owner judges the ride in a real browser. Then the clinic's footage, and the media store before launch.

## 2026-11-29: The crusher's footage, done again

**The owner rejected the ride:** the stills looked soft on his Retina screen (1280 px stills drawn 2400 px wide), the loop started seconds late behind 117 still downloads, the screen held no words during the ride, and the flying blocks had no purpose. He also disliked the chapters' coloured plates.

**Built instead** (ADR 0019): the clip plays as a real video, full screen, fixed behind the hero, the statement and the chapters, under a clear header; the words scroll over it on soft shades, chapters left then right; at "Build" the Live Board rises over the footage. `components/work/ride.tsx` and its stills are gone; `components/work/background-video.tsx` plays the loop. Fixed on the way: the backdrop trick (a sticky picture with a negative bottom margin) kept the picture on screen for one screen too long, on both worlds.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen (the owner's setup), at 390 × 844 on a 3× screen (the portrait cut), and with reduced motion (no video fetched, nothing moves). The video plays; the header is clear over it and solid after; no sideways overflow. Format, lint, typecheck, build and 15 tests pass. Initial JavaScript: home 196 kB, a project page 194 kB.

**Next:** the owner judges it in his browser; then the clinic.

## 2026-11-29: Type, after Federico Pian

**Decided** with the owner (ADR 0020): Albert Sans, the free near-twin of Federico Pian's Safiro, for the whole site, with his type system: light lower-case big words, small-capital labels, nav and pill buttons, and project names in light italic, centred on the hero. Compared first on the design page (round 7): Safiro, then six free look-alikes on our own words.

**Built** on `feat/complete-site`, uncommitted: the font swap in `layout.tsx` and `globals.css` (`type-display`, `type-title`, `type-label`); every heading, label and button moved to them; the mono labels in `film.css`, `work-boxes.css` and `world.css` moved to Albert Sans small capitals (code-like content keeps JetBrains Mono); a new world hero (`world.tsx`, `world.css`): the name in the middle, a row of small capitals, the intro and a pill ("see it live ↗", or "case study ↓" on the crusher); home's headline ends in italic.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen (crusher, clinic, home, How I work, the résumé dialog, the 404) and at 390 × 844 on a 3× screen. Format, lint, typecheck, build and 15 tests pass. JavaScript unchanged; preloaded fonts 104 kB.

**Next:** the owner's three points: the ruler on the left for the chapters, the chapters pinned in the middle while scrolling, and the Live Board's moment.

## 2026-11-29: The ruler, pinned chapters, the Live Board's moment

**Built** on `feat/complete-site`, uncommitted, the owner's three points:

- The ruler (`film.css`, `scroll-film.tsx`): ticks counted from the chapters (ten short and a medium one between two chapters), the chapter's line the longest and brightest, its number centred on it. Applies to home's film and the crusher's.
- The crusher's chapters (`world.tsx`, `world.css`): on the film engine, pinned in the middle over the footage, the ruler on the left.
- The Live Board's moment: at "Build" the words step left, the screen turns in from the right, and the footage blurs and dims behind it; it comes back into focus with the next chapter.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen and at 390 × 844 on a 3× screen: each chapter's number sits exactly on its line (0 px off on the phone), the chapters change in place, the footage blurs only at "Build", the screen clears the ruler and the dock; reduced motion stacks the chapters. Format, lint, typecheck, build and 15 tests pass. JavaScript unchanged.

**Next:** the owner's review; then the clinic.

## 2026-11-29: One story on the crusher's page; a finer ruler

**Decided** with the owner: the chapters and the case study told the same four steps twice, so they become one story (ADR 0019). The ruler's short ticks go back to being close together and a little longer (ADR 0017).

**Built** on `feat/complete-site`, uncommitted: each pinned chapter now carries its case-study step's paragraph, the flow chips at "Observe", and its picture on a frosted card on the right; "Build" keeps the real Live Board and the focus pull. The case-study section is gone from the crusher's page; "Under the hood" follows the numbers; the hero's pill reads "The story ↓". The ruler: 20 short ticks between two chapters on a desktop (10 on a phone), every fifth one longer, still aligned to the chapters.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen (all four chapters, the ruler, Under the hood) and at 390 × 844 on a 3× screen (each chapter fits one screen), and with reduced motion (the four chapters stack, with their pictures). Format, lint, typecheck, build and 15 tests pass. JavaScript unchanged; the crusher page's HTML is 19 kB gzipped (was 22).

**Next:** the owner's review; then the clinic, with the same merge.

## 2026-11-29: The clinic page, rebuilt like the crusher's

**Built** on `feat/complete-site`, uncommitted: one world layout for both projects (`world.tsx`): the background layer is the footage, or the clinic's light stand-in plate until its clip is chosen. The clinic now has the centred hero, the statement, the four pinned chapters with its case-study pictures and the real "Today" screen at "Build", the numbers and "Under the hood". The story's shades and glass follow the world (`--shade`, `--glow`, `--glass` in `world.css`). Removed with the old layout: the dissolve band, the plate-chapters film, the product section, `sections/case-study.tsx` (a copy is outside the repo), and their CSS. The clinic's "5 → 1" figure became "1 · App in place of five tools" (it ran into the next figure).

**Checked** in headless Chrome at 1414 × 876 on a 2× screen and at 390 × 844 on a 3× screen (each chapter fits one screen), and with reduced motion; the crusher page unchanged. Format, lint, typecheck, build and 15 tests pass.

**Next:** the clinic's footage.

## 2026-11-29: The clinic's footage (free, for now)

**Decided** with the owner: try free footage first, any hospital scene with teal in it; an AI clip only if this is not good enough.

**Built**: two clips from one Pexels shoot by Pavel Danilyuk (a white and pale-teal clinic: a hallway, then the reception), cut into one 17.4 s seamless loop in `apps/web/public/media/clinic/` (git ignores it): 4.7 MB landscape, 1.4 MB portrait, 40 kB still. `content/site.ts` gives the clinic its video and credit; the page needed no other change.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen (the hero, the statement, the chapters, the focus pull at "Build") and at 390 × 844 on a 3× screen (the portrait cut plays); with reduced motion no video is fetched. Format, lint, typecheck, build and 15 tests pass.

**Known:** the actors at the reception wear 2021 face masks, and the source is 1080p. If either is not good enough: an AI clip from the round-6 prompt.

## 2026-11-29: Sharper stills

**Fixed** after the owner's review: the stills looked soft. They had been cut from the already-compressed loops at 1920 px and compressed again, and the band at the foot of each page draws its still about 2,800 px wide on a 2× screen. Now every still is cut from the source clip: the crusher's band still at 2560 px (338 kB, quality 88), its video still at 1920 px (156 kB), the clinic's at 1920 px, its source size (72 kB, quality 88). The band shows its still as a lazily loaded image, so it costs nothing until it is near; its name is lower case like the heroes' (an old `uppercase` was overriding it), on a soft shade so it reads over any part of the picture.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen: both bands sharp and readable; the band still loads only when the band is near. Format, lint, typecheck, build and 15 tests pass.

## 2026-11-29: Shelfstack, a third world

**Decided** with the owner (ADR 0021): Shelfstack gets a full world in the same layout, in the app's Paper colours, with a stock clip once approved and a pill to shelfstack.dev. Home, the work boxes and the dock stay as they are: the owner is redesigning how home shows the work.

**Built** on `feat/shelfstack-world`, uncommitted: `/work/shelfstack` with its four chapters (The problem, Research, Build, Now), the app's Today rebuilt on a phone at "Build", three new step pictures (the alarms and the empty jar, the loop, the Lock Screen), the numbers (452 tests, 40K lines of Swift, 1 dependency, 0 servers) and "Under the hood". The fourth theme and its field palette; the clinic's "Next project" band now leads to Shelfstack, and Shelfstack's to the crusher.

**Checked** in headless Chrome at 1414 × 876 on a 2× screen, at 390 × 844 on a 3× screen, at 360 × 740, and with reduced motion; the clinic's band into Shelfstack.

**Known:** at 360 × 740 the second chapter of every world (the crusher's too) runs under the ruler, and its rail label sits on the "03". It is the shared mobile layout, not this change.

**Next:** the owner picks the clip; then the loop and stills as in ADR 0019.

## 2026-11-29: Shelfstack's footage

**Decided** with the owner: Pexels 8844916, hands filling a pill box from glass jars, by Yaroslav Shuraev.

**Built**: a 17.9 s seamless loop in `apps/web/public/media/shelf/` (git ignores it): 6.7 MB landscape at 2560 × 1350, 1.8 MB portrait at 720 × 1280, stills cut from the 4K source (72 kB and 114 kB). The commands are in ADR 0021. The clip is darker than the page, so this world has a stronger cream wash, a cream band behind the ruler on a desktop, a higher shade in its band, and a pale blur at "Build".

**Checked** in headless Chrome at 1414 × 876 on a 2× screen (the hero, chapters 1 and 3, the ruler readable), at 390 × 844 on a 3× screen (the portrait cut), with reduced motion (the still), and the clinic page's band into Shelfstack.

## 2026-11-29: One frame for the work, the work bar, a finer ruler

**Decided** with the owner from design round 7 (ADR 0022, https://claude.ai/artifact/VSUhK7pHxe3RiqQ9z7JDxE): one dark frame for every work box, and a work bar at the foot of home. The owner also asked for a finer ruler: hairlines, a needle with no glow, and on a phone the ticks hanging down with the numbers under them. The stack's logos stay as they are until their new look is decided.

**Built** on `feat/work-bar`, cut from `feat/shelfstack-world`, uncommitted: the frame and three boxes in a row (`work-boxes.css`, `work-boxes.tsx`); Shelfstack's box on a phone; one stream per box; the label at the row's ends; the work bar (`work-bar.tsx`, `work-bar.css`) on home; the pause tray removed; the ruler. `hero-stills.tsx` and the `stills` copy are deleted. Note: commit `aa04be2` already holds this change's `content/home.ts` (the third project and the bar's copy), so it does not type-check on its own; this change completes it.

**Checked**: format, lint, typecheck, 16 tests and the build pass. In headless Chrome at 1414 × 876 on a 2× screen (the film, the open bar, the end, the pop-up), at 768 × 1024, at 390 × 844 on a 3× screen, at 360 × 740 (the open bar), and with reduced motion. Home's initial JavaScript: 192 kB gzipped; its HTML: 61.6 kB gzipped.

**Then, the same day:** the owner asked for the bar to come back below the film, for its capsule to grow into the boxes and shrink back, and for the work to take the full width. Built in `work-morph.tsx` (one glass shape per box, flown with the Web Animations API), with the ruler ending above the work on a desktop. Checked frame by frame at a tenth of the speed (the DevTools protocol's animation rate) at 1414 × 876 and 390 × 844, the shrink when scrolling on below the film, and the checks above again. Home's initial JavaScript: 192.6 kB gzipped.

**Then, polish:** the ruler shortens with the stack (from 31 s, over 1 s), sparser and without labels; each box's screen flies inside its glass shape and shows from halfway; on the way back, copies of the boxes shrink into the capsule; each box carries its project's one line. Checked frame by frame at a tenth of the speed, and at 1414 × 876 and 390 × 844. Home's initial JavaScript: 192.9 kB gzipped.

**Then, the way back** (decided with the owner: split by intent): Back returns to the place you left and the shape shrinks into what you clicked (a film box, the capsule, the dock's Work button); "← All work" lands at the boxes and shrinks into the project's box; the capsule, then the middle, if the target is off screen. A box target waits under the cover until the page holds still. The film no longer writes `#work` into the address, because on Back the router smooth-scrolled to the anchor, 224 px past the place left. Checked the four ways in and out (a bar card mid-film, a film box, "← All work", the dock's pop-up), each frame by frame at a quarter of the speed; Back lands at the same scroll position.

**Next:** the stack logos' new look and a "power-on" start; the bar on every page once the worlds are ready for it.

## 2026-11-29: The stack's power-on, and one terminal through the film

**Decided** with the owner from design round 8, a playable prototype (ADR 0023, https://claude.ai/artifact/CBLrzmcv4wPqDybYQa8seD): the neon look with less glow; no current running along the rows; a flicker, then the tools light in four random groups within about 2 s; and one terminal that types the whole project's journey, from `mkdir` to the production log.

**Built** on `feat/stack-power-on`, cut from `main`, uncommitted: the tiles, the floating logos and their reaching lines are gone (`home-film.tsx`, `film.css`). Each logo drops into place as an unlit outline; each pipeline step blinks its tools; at Run the stack flickers and strikes on like neon. The terminal's 40 lines and their seconds are in `content/home.ts`; it replaces the API box and the pipeline box. On a desktop it opens large on the empty stage and glides on a diagonal into place under the words while the headline shrinks away; on a phone or tablet it is a three-line strip under the words. On a desktop the Run chapter keeps its words on the left. The sheet comes in at 4.6 s, after `open orders.xlsx`.

**Checked**: format, lint, typecheck, 16 tests and the build pass. In headless Chrome at 1414 × 876 (17 moments, and the terminal's move and the glow at 2×), at 390 × 844 on a 3× screen, at 360 × 740, at 768 × 1024, and with reduced motion at 1414 and 390 (the stack in colour, no tiles, no terminal). Home's initial JavaScript is unchanged at 193.1 kB gzipped, a project page's at 185.4 kB; home's HTML is 60.8 kB.

**Next:** the owner watches the power-on on a real phone; the bar on every page once the worlds are ready for it.

## 2026-11-30: A diagonal glide, a glass header, one contact container, a résumé in colour

**Decided** with the owner (ADR 0023 updated, ADR 0024): the terminal glides on a diagonal while the headline shrinks; the header shows the field; the links are centred on the screen; the browser's own scrollbar, styled; contact in one container that fits one screen; the résumé's layout kept, with colour. A texture for the field: three mockups in design round 9 (https://claude.ai/artifact/Y8dM4g5a59Xvx86U4AZjA9), waiting for the owner's pick.

**Built** on `feat/stack-power-on`, uncommitted (the permission check blocked `git add`, so the run's per-task commits were not made): the glide (`home-film.tsx`, `film.css`); the header (`site-header.tsx`); the scrollbar (`globals.css`); contact (`contact.tsx`, `enquiry-form.tsx`); the résumé (`resume-sheet.tsx`, `resume.ts`).

**Checked** in headless Chrome: the glide at 1414 × 876, frame by frame from 2.9 to 4.3 s; the header's links centred at 1414 and 768 px, and the glass on home and the clinic page; the scrollbar on home and the clinic page; contact at the page's end at 1414 × 876 and 1280 × 720, and on a 390 × 844 phone; the résumé on home, the crusher page and the clinic page, its eight links, the case-study link into the crusher page, and the PDF download (the same bytes as `resume.pdf`).

**Then, the texture:** the owner picked A, the dot grid. Built as one fixed CSS layer over the field (`field.tsx`, `globals.css`), white on the dark worlds and dark on the light ones. Checked on home (the opening and Run, at 2×), on a 3× phone, and over the clinic's and Shelfstack's fields.

**Next:** the owner commits the run (two commits, commands in the session); the bar on every page once the worlds are ready for it.

**Then, after the owner's review:** the dots are smaller, sharper and 34 px apart, and only on home. The opening's hand-off is reordered: the headline shrinks and fades out first (3–3.6 s), the terminal glides across the empty stage (3.3–4.2 s), and the Read words come in above it as it lands. Recorded during real autoplay, frame by frame: no overlap, and frame times stay smooth.

## 2026-11-30: The owner's photo, and what stands before the launch

**Built**: the owner's photo in the contact section (`public/shivam.jpg`): a 512 px square crop of the original, on the face, so a stranger at the photo's edge is left out, and without its metadata, because an iPhone photo carries the place it was taken. The original (`docs/IMG_2921.jpg`) is not committed.

**Found before the deploy:**

- buildwithshivam.in answers 522 on every path: Cloudflare cannot reach the origin behind it, so the domain's DNS does not reach Vercel yet.
- `origin/main` is 9 commits behind the local `main`; the last change on GitHub is PR #22.
- The footage is not in git (ADR 0019) and the media store does not exist yet, so a deploy from git serves the three worlds without their footage or stills.
- `.claude/settings.json` denies Claude `git push`, `git merge` and `vercel`.

**Next:** the owner decides how the footage reaches production and points the domain at Vercel; then the merge, the push and the deploy.

**Then, the footage (ADR 0025):** the owner chose Vercel Blob. A public store holds the 11 files (33 MB) under their same paths; `lib/media.ts` points production at it, and `scripts/upload-media.mjs` uploads. Checked: range requests, content types, the same bytes, and a production build playing the crusher's loop from the store. The domain: bought at Hostinger, DNS on Cloudflare; the apex reaches Vercel through Cloudflare's proxy, but Vercel redirects it to `www`, which has no DNS record yet. The domain has no email records, so `hello@` cannot receive mail and Resend cannot send for it yet.

## 2026-11-30: Live, then six fixes from the owner's first look

**Launched**: PR #23 merged (`b683763`) and deployed on Vercel. buildwithshivam.in is the primary domain; `www` redirects to it. Cloudflare's proxy stays in front. The footage comes from the Blob store (ADR 0025).

**Built** (ADR 0026), from the owner's review of the live site:

- **Our own tab icon:** "SS" in the site's yellow on its near-black (`app/favicon.ico`, `app/apple-icon.png`), in place of Vercel's triangle.
- **The home film on a phone:** the tools are icons only (the names stay for screen readers), and the opening sits in the middle of the free space, not down on the terminal.
- **The photo:** a wider crop, so the whole face fits the circle.
- **The work boxes come up only on a stop:** a jump to Contact no longer grows the capsule into the boxes on the way.
- **The phone cuts:** the clinic's follows the couple from the hallway to the desk; Shelfstack's holds the jar, the hand and the pill box. New file names in the store (`clinic-portrait-2.mp4`, `pillbox-portrait-2.mp4`).
- **Touch scroll:** the film's autoplay no longer moves the page under a resting finger or cuts a flick short, on home and on the worlds.

**Checked**: the phone film at 390 × 844, 390 × 664 and 360 × 740, and with reduced motion; the photo at 1414 × 876 on a 2× screen; both worlds on a phone play the new cuts. A jump to Contact: on the live site the boxes came up at 0.5 s; on the branch they stay in the capsule, and they come up 200 ms after a stop at the film's end. With emulated touch: a finger resting for 3.5 s holds the film, and it plays again 1.6 s after the finger lifts; a flick glides to its end. Format, lint, typecheck, build and 16 tests pass. Initial JavaScript does not change (home 198 kB, a project page 190 kB, measured as on the live site).

**Next:** the owner tests on a real iPhone, then commits, merges and deploys. After the deploy, delete the old phone cuts from the store. Still open: email for the domain (Cloudflare Email Routing for `hello@`, Resend domain verification, `RESEND_API_KEY` in Vercel), so the contact form works.

**Then, after the owner's check on a phone:** the terminal on a phone shows four lines in a larger type, and the words and the bench above it move up to make room. In the clinic's hallway the crop now holds the nurse in the centre (all three people span more than a phone shows), then turns to the couple as she walks out (`clinic-portrait-3.mp4`, 1.5 MB). Checked at 390 × 844, 390 × 664 and 360 × 740.

**Then, after a second check on the phone:** the terminal shows exactly four whole lines, the newest and the cursor at the bottom; before, half an older line faded out above them, so it looked like the middle of a scroll. The ruler moves 12 px down, clear of the header. The bench starts under the ruler, so the counts over Orders, Stock, Invoices, Payments and Reports no longer touch the ruler's numbers (they did at 390 × 664, Safari with its bars); its logos shrink with it on a short phone. Checked in Chrome at 390 × 844, 390 × 664 and 360 × 740 (no logos touch, the counts 11 px or more under the ruler, the last line flush with the terminal's bottom), and in WebKit 26 at 390 × 844 and 390 × 664. The ruler hiding under the header did not show in either engine; it now has 20 px of room.

**Then, after the deploy (PR #24, `62eb13e`):**

- **Email works.** Cloudflare Email Routing forwards `hello@buildwithshivam.in` to the owner's inbox. Resend has the domain verified, and `RESEND_API_KEY` is set for Production in Vercel. `ENQUIRY_TO` and `ENQUIRY_FROM` are not set, so the code's defaults apply (`hello@`, `enquiries@`). Checked: one test enquiry to the live site answered `202` and reached the inbox.
- **The old phone cuts are deleted** from the store and from `public/media`: `clinic-portrait.mp4`, `clinic-portrait-2.mp4`, `pillbox-portrait.mp4`. They answer `404`; the live worlds play `clinic-portrait-3.mp4` and `pillbox-portrait-2.mp4`.

**Still to confirm:** the WAF rate-limit rule on `POST /api/v1/enquiries` (ARCHITECTURE §5, ADR 0006). Without it, the honeypot is the only guard, and a bot can use up Resend's free 100 emails a day.

## 2026-11-30: A terminal people can type in, and the GitHub profile README

**Built** (ADR 0027):

- **`/terminal`:** one terminal window over the colour field. It opens by typing `whoami`; visitors type `help`, `show work`, `show lines`, `contact`, `open <project>`, `neofetch`, and look around with `ls`, `cd` and `cat`. Tab completes, ↑ and ↓ walk the history, Ctrl+L clears, typos get a "did you mean". Buttons under the screen run the common commands on a phone. `?run=<command>` runs one on arrival.
- **"Play in terminal" on the home film's terminal:** a small box at the right end of its bar, on a desktop only. It goes when the terminal fades at the end of the film.
- **The GitHub profile README** (repo `duxop/duxop`, branch `feat/one-terminal`): one animated terminal with the whole story, a "Play with it" button to `/terminal`, and a click on the terminal to the home page. The first version, commands typed as GitHub issues, is replaced.

**Checked**: the engine's 9 tests; in Chrome at 1280, 768 and 390 px, the opening, typed commands, Tab, ↑, Ctrl+L and reduced motion (the opening runs at once). The README through GitHub's own renderer at desktop and phone widths: no line runs past the phone version's edge.

**Next:** the owner merges and deploys the site first, then pushes the README branch, so "Play with it" never lands on a 404. Open: which line counts the world pages show (ADR 0027).

**Then, the fetch card** (ADR 0027): the README becomes a fastfetch card in the Dracula colours (art, who I am, building software since 2022, BITS Pilani, the work, 1,331 commits on GitHub and 1,123 in the last 12 months, the lines), then the projects, the lines by language in a titled panel with gradient meters, the stack as logos and the socials as one row of logos (duxop repo, branch `feat/fetch-card`). `/terminal` now opens with the same card, which stacks on a phone. Checked: 2 new engine tests; Chrome at 1280 and 390 px; the README through GitHub's renderer at desktop and phone widths.

**Then, a new tab icon** (ADR 0026): "s." in white with a coral full stop, on the colour field's indigo-to-amber, centred by its ink. It replaces the yellow "SS" on near-black. Checked: equal space above and below at 512 px; read at 16 px on a light and a dark Chrome tab bar.

## 2026-12-01: The site's link on the résumé

**Built:** the résumé header links buildwithshivam.in, in `resume.tex` (build-in-public) and in `content/resume.ts`, in the same order: phone, email and site, then LinkedIn and GitHub. The PDF is rebuilt with tectonic (still one page) and copied to `public/shivam-sangwan-resume.pdf`. The résumé dialog marks a plain web link with a drawn globe; before, every link that was not a phone, LinkedIn or GitHub got the envelope.

**Checked:** format, lint, typecheck, 27 tests and the build pass. The dialog at 1414 px and 360 px.

**Found, not fixed:** on the live home film, the WORK dock covers the end of the headline between about 430 and 540 px wide. At 430 px (iPhone Pro Max and Plus) it touches "deploy."; at 540 px it covers "from". At 390 px and 500 px the headline is clear.

## 2026-12-02: The terminal page stops growing, and the film ends on a work index

**Fixed:** on `/terminal`, the page grew with the log, so the page scrolled as well as the terminal. The input's screen-reader label is positioned absolutely, and nothing above it was positioned, so it sat under the last line in the page itself. `.tm-screen` is now `position: relative`. In Chrome, 5 commands (88 lines) took the page from 1393 px to 2112 px tall before the fix; after it, the page stays 1393 px tall, and 844 px on a 390 px phone.

**Built** (ADR 0031, design round 8):

- **The film's end:** the stack spreads over the middle of the stage, an AI row (Claude Code, ChatGPT) lands above Frontend and strikes on, and the tools fall away. The film is 34.8 s long.
- **The work index:** the three names on the left and the picked project's screen on the right. The names take turns, one 8 s screen loop each. A hover or keyboard focus picks a name and holds the turn.
- **The lift from the index:** the screen grows until it fills the window, then the project's colour. Back and "← All work" land on the index with that project picked.
- **The capsule stays** at the foot of the screen; `work-morph.tsx` is deleted.
- **The résumé** lists "AI Tools: Claude Code, ChatGPT", in `resume.tex` (build-in-public) and `content/resume.ts`. It still fits one page.

**Checked:** format, lint, typecheck, tests and the build. In Chrome at 360, 768, 1024, 1280, 1414 and 2560 px wide, and with reduced motion (the static index). The turn from Crusher ERP to ClinicXpert after 8 s; a lift in from the screen and from a name, and Back to the index with the same project picked.

**Then, from the owner's first look on the laptop:**

- **Scroll steps:** autoplay rests on Crusher ERP; each screen of scrolling moves to the next project, and after Shelfstack the page goes on to the proof strip. The film is 49 s and 864svh.
- **The worlds' stills** behind the index, changing with the project; they load once the film has ended.
- **No ruler** and no "Skip to the work" while the index is on.
- **The phone's lift:** the phone grows until it fits the window, then the colour opens out from it. A plain zoom had cut its screen into a blurred slice.

**Checked:** at 1414 px, one screen of scrolling at a time: Crusher ERP, ClinicXpert, Shelfstack, then the proof strip, and back up to ClinicXpert. A fresh visit's autoplay rests at 34.1 s on Crusher ERP. The phone's lift into Shelfstack, frame by frame. The index at 360 and 2560 px.

**Then, from the owner's second look:**

- **The tools' exit:** they streak into the middle of the first project's screen, each with a trail in its own colour. Their glow gathers there and the screen comes in out of it; the names follow.
- **A line over the stack,** "The tools I build with", once AI has lit.
- **The heading** "selected work" at the size of the chapter headings, with "Step into any one" under it in readable type.
- **The phone** in the index stands as tall as the screen's column. Its shadow had been cut into a hard edge by its box; now it shows.
- The film is 51.4 s and 906svh; autoplay rests at 36.4 s.

**Checked:** at 1414 px, the end frame by frame (the line, the streaks, the glow, the screen, the names), the phone's lift and Back onto Shelfstack. The end at 360, 768 and 2560 px, and the static page with reduced motion. The streaks' target matches the screen's middle within 2 px at 2560.

**Then, from the owner's third look (ADR 0032):**

- **Checkpoints.** The film rests only between moves. If a scroll rests inside one, the film goes on to its end in the direction of the scroll, or back to its start, in 0.9 s at most. A pause or a hold also finishes its move. Build's Frontend row lands at 0.22 s steps, so Build's tools finish before Ship.
- **More scroll, same autoplay.** 1178svh (was 906svh); autoplay keeps its seconds.
- **The picture eases to the scroll** over about 0.3 s, so a flick plays its moves.
- **The ruler's chapter buttons** land just before the chapter's start.
- **The work index picks only on scroll or click.** No hover pick and no 8 s turns. A click on a name picks it and scrolls to its step. The picked project shows "The making of {name} →".

**Checked:** at 1414 px, a scroll rested at 35 s going up settles at 34 s, at 34.6 s going down at 36.2 s, at 17.5 s going up at 15 s, at 18.5 s going down at 20.05 s (before the row change), and at 23 s (a gap) it stays. A pause at 16.2 s rests at 19.87 s, in Build. The chapter buttons land in Ship, Build and Run. On the index, a hover picks nothing, a click on Shelfstack picks only Shelfstack (no ClinicXpert on the way) and scrolls to 46.4 s, and the next scroll goes on from there. The link lifts into ClinicXpert. At 360 px the link fits; with reduced motion a click picks without scrolling.

**Résumé PDF:** the owner copied the rebuilt PDF (with "AI Tools: Claude Code, ChatGPT", still one page) into `public/shivam-sangwan-resume.pdf` and `build-in-public/jobs/resume.pdf`.

**Dropped (2026-12-02):** the terminal in the index. The owner decided against it.

**Then, from the owner's fourth look (ADR 0033):**

- **The heading** is a small label, "Selected work", with "Step into any one" on its right and a thin rule under them. The names hang from the rule, 15% larger.
- **The lift** from a laptop or a monitor grows the screen to 70% of the window's width, then opens the project's colour out of it, as the phone's lift does.
- **The move from the stack to the index** is still open: the four calm options of Round 9 were "very basic". Round 10 of the design history has five new concepts, waiting for the owner's pick.

**Large screens (ADR 0034),** from the owner's look at a 27-inch screen:

- **The header** spans the whole width; its ends line up with the ruler and the dock.
- **Type** grows on large screens: 16 px up to 1920 px, 19 px at about 2560 px. Text, spacing and section widths grow with it.
- **A project's chapters** put the picture in the middle of its column, larger from 1920 px, so the right side is no longer empty.
- **The footer's line** sits above the work bar, which had covered the email.

**Checked:** at 2560 × 1440, home's opening, Read, the index and the contact; the Crusher ERP chapters Observe and Build. At 1414 px the index (label and names), the lift into ClinicXpert frame by frame (the monitor grows to about 70%, then the colour opens out of its screen), and the footer. On a 390 px phone, the footer. Format, lint, typecheck, 27 tests and the build pass.

**The stack becomes the app (ADR 0035),** the owner's pick from Round 10:

- At the film's end each tool gets a card. The cards fly into Crusher ERP's laptop, grow into the parts of its screen and turn white. Each part of the real screen shows as its card lands, and the screen's light fills in last. The streak and the glow are gone.
- Autoplay rests on the index at 37.1 s (was 36.4 s). The film is 52.1 s and 1194svh, so the scroll per second is the same.
- `home/stack-build.tsx` measures the 18 parts and gives each its time.

**Checked:** frame by frame at 1414 × 876, 2560 × 1440, 768 px, a 390 px and a 360 px phone; with reduced motion the index stands as before.

**A slower stack move and a quiet end (ADR 0036),** from the owner's look at ADR 0035:

- The stack-to-app move has twice the scroll (142svh); autoplay still plays it in 3.1 s. The film's scroll is 1265svh.
- A scroll that stops in the move finishes it at autoplay's pace, not in 0.9 s.
- The "Click to play" mark waits until the film stands still. A click in the last move lets the film rest on the index; a click on the index at rest does nothing.

**Checked** in Chrome at 1414 × 876: autoplay crosses the move in 3.1 s; a scroll left at 35 s finishes at autoplay's pace (2 s to 37 s); a click at 34.6 s shows no mark and rests on the index with Replay; a click on the index changes nothing; a click at 15.4 s shows the mark only when the picture stops at 19.87 s.

**Round corners and an instant Back (ADR 0037):**

- The lift's colour keeps round corners as it opens, from the index, the work bar and the pop-up, and the way back starts from the same shape.
- Back from a project no longer scrolls smoothly from the top of the film under the colour. That scroll had passed Crusher ERP's step, so the index showed ClinicXpert, then Crusher ERP, then ClinicXpert.

**Checked** in Chrome at 1414 × 876: the lift into ClinicXpert, slowed to 35%, frame by frame; Back from ClinicXpert lands at once on its step with ClinicXpert picked throughout; "← All work" picks ClinicXpert before the colour shrinks.

- Then smaller (ADR 0037): the owner found a quarter of the window too round. The corners are now about 48 px on a laptop and 24 px on a phone, from the moment the colour shows until it fills the window. Checked slowed down into ClinicXpert at 1414 × 876.
