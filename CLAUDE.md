# CLAUDE.md

Personal portfolio site of a full-stack software engineer who understands how businesses run. Home says "I build the whole system, from the database to the deploy." The two production projects, Crusher ERP and ClinicXpert, and the product in build, Shelfstack, are worlds of their own (ADR 0015, ADR 0021). Quality bar: https://www.safeworld.ai/ (ADR 0013). Design history: https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH.

- Kickoff brief and lifecycle: `docs/PROJECT_BRIEF.md`
- Requirements and design: `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/UI_DESIGN.md`, `docs/adr/`. (`docs/3D_DESIGN.md` is history: the 3D scenes were removed by ADR 0019.) Where they disagree with the brief, they win; where a newer ADR disagrees with them, the ADR wins.
- Progress log: `docs/PROGRESS.md`
- The facts the site may claim come from my resume, `../build-in-public/jobs/resume.tex`, and brief §4. Shelfstack's facts come from its repo, `../personalReminder` (ROADMAP.md, FEATURES.md and the app's code).

## Roles (changed 2026-11-28)

Until 2026-11-28 I wrote the code by hand and Claude was the course. I handed the build to Claude. Now:

- **Claude builds:** code, config, tests and docs. Plan the change, build it, run the checks, look at it in the browser, then report.
- **I decide, review, test and commit.** Ask me before a product or design decision that the docs don't settle, with options and a recommendation.
- **Never commit** (global rule). Leave the work uncommitted on a branch, `<type>/<slug>`, and report the files changed. I review in VS Code and commit.
- **Push, merge, deploy and GitHub writes are mine.** `.claude/settings.json` blocks them. Give me the exact command and what it does.
- Record a new or changed decision as an ADR and update the doc it touches.

## Commands

From the repo root:

- Dev server: `pnpm dev` (web on http://localhost:3000)
- Lint: `pnpm lint`
- Type-check: `pnpm typecheck`
- Tests: `pnpm test` (Vitest)
- Build: `pnpm build`
- Format: `pnpm format`; CI runs `pnpm format:check`

CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck, build and test on every PR.

## Stack

- pnpm 10.34.6 workspaces + Turborepo (ADR 0001, 0008); TypeScript 6.0.x (ADR 0005); ESLint 9.39.5 (ADR 0009)
- `apps/web`: Next.js 16 (App Router), React 19, Tailwind CSS 4, zod, Vercel Web Analytics
- The enquiry endpoint is a route handler in `apps/web` (ADR 0014). There is no `apps/api` and no `packages/contracts`.
- `packages/config`: shared tsconfig, ESLint and Prettier config
- Email: Resend's HTTP API with `fetch` (ADR 0004)
- Hosting: Vercel Hobby (ADR 0003), one project, production on buildwithshivam.in

## Project structure

```
apps/web/src/
  app/
    layout.tsx            fonts (Albert Sans, JetBrains Mono), metadata, the `.js` class before paint
    page.tsx              home: header, home film, proof strip, how I work, contact, work bar, footer
    work/[slug]/page.tsx  a project world: its theme around components/work/world.tsx
    globals.css           tokens, the four themes' roles, reveal-on-scroll, the scrollbar, the field's dots
    film.css              the scroll films: static layout first, film layout under .js
    work-boxes.css        the work boxes: one dark frame, devices, the three rebuilt product screens, their loops; the lift's shape
    work-bar.css          the work bar: the pill, the tray, the cards (ADR 0022)
    world.css             a project world: footage plate, name, statement, dissolve, chapters, product, numbers, band
    terminal/page.tsx     the terminal people type in (ADR 0027); terminal.css styles it
    not-found.tsx  robots.ts  sitemap.ts  opengraph-image.tsx
    api/v1/enquiries/     route.ts (+ route.test.ts)
  content/
    site.ts               contact, proof, project chapters, case studies, process
    home.ts               the home film's copy and its terminal's script, the stack, the project list, the product screens' demo data
    links.ts              the little the browser needs: résumé link, dock copy, social profiles
    resume.ts             the résumé, word for word from resume.tex; change both together
    social-icons.ts       the profiles' logos from Simple Icons (CC0)
    tech-icons.ts         logo paths from Simple Icons (CC0); regenerate, don't hand-edit
    terminal.ts           the terminal page's copy, its facts built from the rest of content/; the line counts come from duxop's lines.json at build (ADR 0028)
  components/
    film/scroll-film.tsx  the film engine: scroll clock, autoplay, click hold, checkpoints, ruler rail, data-at, data-tl
    home/home-film.tsx    the home film (server-rendered); its timeline is in seconds
    home/work-boxes.tsx   the work boxes, one per project, and the three products' main screens with demo data
    home/work-index.tsx   the film's last screen: the projects' names and the picked one's screen (ADR 0031)
    home/work-pick.tsx    the index's pick: a click on a name, or the scroll's steps (ADR 0032)
    home/stack-build.tsx  lands the tools' cards on the index's first screen: its parts and their times (ADR 0035)
    work-bar.tsx          the work bar at the foot of home (ADR 0022): a pill that opens into a card per project
    terminal/terminal.tsx the terminal window: the opening, typing, history, Tab, quick commands (ADR 0027)
    resume-link.tsx       the résumé link and the page's one résumé dialog
    resume-sheet.tsx      the designed résumé (loads when the dialog first opens)
    dock.tsx              Work and the social profiles on the right; Work opens the work pop-up
    work/world.tsx        a project's world (ADR 0019): hero, statement, dissolve, chapters film, product, numbers, case study, next band
    lift.tsx              the lift into a world; the move-out back home, into what was clicked (also on the Back button)
    work/background-video.tsx  the muted loop behind a world's story; plays only on screen, never with reduced motion
    field.tsx             the colour field behind every page and its dot grid, in the root layout (ADR 0019, 0024)
    site-header.tsx  site-footer.tsx  case-visual.tsx
    sections/             proof-strip, how-i-work, contact, enquiry-form
    ui/                   stat
  lib/
    film.ts (+ test)      chapterAt, clamp01
    field.ts (+ test)     each world's field palette, the world of a path; the test checks text contrast
    keyframes.ts (+ test) smoothstep, seeded random
    terminal.ts (+ test)  the terminal's engine: commands, the small file tree, completion, typo guesses
    enquiry-schema.ts     the zod rules, shared by the form and the route
    enquiry.ts            sends the email
    client-state.ts       useReducedMotion
    media.ts              a footage file's URL: public/media in development, the Blob store in production
  public/shivam-sangwan-resume.pdf   the résumé (copy of build-in-public/jobs/resume.pdf)
  public/media/             licensed footage and frames; git ignores it (ADR 0019); the Vercel Blob store serves it in production (ADR 0025)
  scripts/upload-media.mjs  puts public/media in the Blob store (token in apps/web/.env.local)
packages/config/          tsconfig, eslint, prettier
docs/                     brief, PRD, architecture, UI design, ADRs, progress (3D design kept as history)
```

`apps/web/AGENTS.md` and `apps/web/CLAUDE.md` are written by `next dev`. Leave them.

## Conventions

- Workspace packages are named `@portfolio/<name>` and use `workspace:*`.
- File names are kebab-case; components are PascalCase named exports. One main component per file; small private helpers may share it.
- Server components by default. Add `"use client"` only where a component needs the browser.
- All copy lives in `apps/web/src/content/`, never inside components.
- Prettier: semicolons, single quotes, trailing commas, print width 100. ESLint flat config; type-only imports use `import type`.
- Pin exact dependency versions. Say what a new dependency is for and what it costs in bundle size.
- Comments explain why, not what. Exported functions get a short doc comment.
- No `any`. No commented-out code.
- Commit messages and PR titles: `type(scope): what changed`, e.g. `feat(web): hero film`.
- The repo is public. No secret, client data, or real customer or patient data in any commit, screenshot or fixture. Product pictures use dummy data and say so.

## Design tokens and themes

Defined once in `globals.css` (`@theme`). Four themes, one per world (ADR 0015, ADR 0021). A page sets `data-theme` on its wrapper (`home` is the default on `:root`); the role variables follow.

| Token                                                                               | Value                                   | Used in                                      |
| ----------------------------------------------------------------------------------- | --------------------------------------- | -------------------------------------------- |
| `ink-950`                                                                           | `#0A0C11`                               | home: page background                        |
| `ink-900`                                                                           | `#11141B`                               | home: raised surfaces                        |
| `ink-850/800/700/600`                                                               | `#141824` `#1B2232` `#2B3349` `#3A4157` | home: tiles, chips, dividers, quiet borders  |
| `mist-400`                                                                          | `#A9B0C2`                               | home: secondary text, field borders (8.8:1)  |
| `mist-100`                                                                          | `#EEF0F6`                               | home: primary text, button fills             |
| `pulse-400`                                                                         | `#FFD166`                               | home: links, focus, the moving data (13.8:1) |
| `coral-400`                                                                         | `#FF7B72`                               | home: errors (7.3:1)                         |
| `basalt-950` `basalt-900` `stone-600` `stone-400` `stone-100` `signal` `signal-700` | as before                               | the crusher world (dark)                     |
| `chalk-50` `chalk-200` `clinic` `clinic-700`                                        | as before                               | the clinic world (light)                     |
| `paper-25` `paper-50` `paper-200` `moss-600` `moss-900` `shelf` `shelf-amber`       | the app's Theme.swift (ADR 0021)        | the Shelfstack world (light)                 |

The crusher, clinic and Shelfstack pairings and contrast ratios are in UI_DESIGN §3.1. Never `signal` or `clinic` as text on a light background.

Components use the role utilities (`bg-background`, `bg-surface`, `text-foreground`, `text-muted`, `border-field`, `border-divider`, `bg-accent`, `text-on-accent`, `text-link`, `text-pulse`, `text-error`, `text-ink-crusher`, `text-ink-clinic`), never a palette token. Only the field, the case pictures, the world pictures, the home film's tiles, the work boxes and the work bar use the palette directly. **Coloured text uses `text-link` or `text-pulse`, never `text-accent`.**

Fonts (ADR 0020): Albert Sans for everything (`font-sans` and `font-display`), loaded with `next/font`, upright and italic. Big words use `type-display` (300, lower case), mid headings `type-title` (400, lower case), labels `type-label` (small capitals). Project names are light italic, lower case. JetBrains Mono (`font-mono`) only for code-like content: the home film's schema and logs, the product screens' data.

## Before handing work back

- `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass.
- Looked at in the browser at 360, 768 and 1280 px, on home and both project pages, and with reduced motion. Headless Chrome won't go below 500 px; emulate the viewport through the DevTools protocol.
- Semantic HTML, keyboard reachable, visible focus, alt text or `aria-label` on pictures.
- Every animation has a reduced-motion path. Text is real HTML, never only in the canvas.
- Canvas (the field): nothing allocated in the frame loop, no React state set per frame, GL objects deleted on unmount, resolution capped.
- API: the body is validated with the shared schema; no personal data in logs; no secret in code or the browser.

## Budget

- Main content visible within about 2.5 s on a mid-range Android phone on 4G; the headline is the LCP element.
- Initial JavaScript today, gzipped: home 196 kB, a project page 194 kB. No 3D anywhere; the colour field is a small WebGL shader. Flag any change that grows either.
- The field is a CSS gradient when WebGL is missing, and a still frame with reduced motion.
- Footage (ADR 0019): a still first; the video after it, only while on screen, never with reduced motion. The crusher's loop: 156 kB still, then 15.8 MB (landscape) or 3.7 MB (portrait). The clinic's: 72 kB still, then 4.7 MB or 1.5 MB. Shelfstack's: 72 kB still, then 6.7 MB or 2.0 MB. The band into each world shows a full-size still (crusher 338 kB at 2560 px, clinic 72 kB at 1920 px, Shelfstack 114 kB at 2560 px), loaded lazily. Stills are cut from the source clip, never from the compressed loop.
