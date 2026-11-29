---
id: 0015
title: A home identity of its own, with the two projects as worlds
status: accepted
date: 2026-11-28
needed-by: M2
reversibility: costly
decided-by: shivam
---

## Context

The site had two themes, and both belonged to the projects: dark was the crusher and light was the clinic (ADR 0012), with a toggle between them. On 2026-11-28 the owner said the result read as "a website for a crusher" or "a clinic thing", not as a software engineer's portfolio. Four rounds of concepts followed on a shared page (https://claude.ai/artifact/QC3ffEixWSABHvfqYYtbFH). The owner decided the following.

1. **Home has its own identity.** It is dark and techy: ink, mist and a yellow "pulse", Geist and JetBrains Mono.
2. **The projects are worlds.** Crusher ERP and ClinicXpert keep their palettes, fonts, 3D films and case studies on their own pages.
3. **Software leads the copy.** The label is "Full-stack software engineer", and the headline is "I build the whole system, from the database to the deploy." The business sense is the second line, as an advantage.
4. **One story for both visitors.** Companies hiring and business owners both want the same thing: someone to build their software. So there is no gate and no separate link.
5. **The home film is a journey, not 3D.** Read → Model → Build → Ship → Run. Real business problems arrive as messages, become a flow and a schema, and the owner's technologies snap into layers under it. The last screen is the stack, readable for a hiring manager, with data moving through it. At the end, the data flows into two boxes, one per project, and each box is already animating.
6. **The résumé is a PDF anyone can download** from the header and the opening. An on-page viewer is designed and comes next.

## Options

### Option 1: keep the two project themes and the toggle (ADR 0012)

- **Cons:** the home page speaks for one project at a time, never for the engineer.

### Option 2: a home identity, with the projects as their own pages (chosen)

`/` is home. `/work/crusher-erp` and `/work/clinicxpert` are the worlds. A page sets `data-theme` (`home`, `crusher` or `clinic`) on its wrapper, and the role variables follow, so every component stays right in every world without change.

- **Pros:** home says "software engineer". Each project can be linked on its own. The role layer from ADR 0012 carries over unchanged.
- **Cons:** three palettes to keep in contrast, and a third set of tokens.
- **Cost to reverse:** costly once the copy and the films exist.

### Option 3: one neutral theme everywhere

- **Cons:** the projects lose the identity the owner liked in them.

## Decision

Option 2, with the six points above.

## Consequences

- **Themes are per page, not per visitor.** The toggle, `useTheme` and the before-paint theme script are gone. The inline script now only adds `.js` to `<html>`. `film.css` uses it to choose between the static layout and the film layout before the first paint, so the two never swap after load. ADR 0012's semantic role layer stays; its toggle and storage parts are superseded.
- **One film engine.** `components/film/scroll-film.tsx` runs both the home film and the project films: the scroll clock, autoplay, the rail, pause, and progress-timed reveals (`data-at`). Links to `#work` land on the film's last screen.
- **Static first, in CSS.** With reduced motion or without JavaScript, the home is the headline, the full stack and the two work boxes, and nothing moves. This needs no client state, so there is no hydration flash.
- **The home film is HTML.** The logos are Simple Icons paths (CC0) in `content/tech-icons.ts`, rendered on the server. Home's initial JavaScript fell from 199 kB to 189 kB gzipped, because no 3D loads on home.
- **The home tokens** (`ink-*`, `mist-*`, `pulse-400`, `coral-400`) are in `globals.css`. Contrast on ink-950: mist-100 about 17:1, mist-400 8.8:1, pulse-400 13.8:1, coral-400 7.3:1.
- **Built later (ADR 0016):** the living film, the real product screens in the work boxes, the wave into a project, and the résumé viewer.
- **The résumé PDF names Deloitte.** The owner chose to publish it. `build-in-public/context/confidentiality.md` keeps Deloitte off public posts until its outside-work policy is read.

## Revisit when

The phone test at M6 shows the home film below 50 fps, or visitors don't find the work boxes.
