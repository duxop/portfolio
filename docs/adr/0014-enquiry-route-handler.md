---
id: 0014
title: The enquiry endpoint as a Next.js route handler
status: accepted
date: 2026-11-28
needed-by: M2
reversibility: easy
decided-by: shivam
---

## Context

ADR 0002 chose a separate Express app in `apps/api`, though it said Option 1 (a route handler) was simpler for the product. The reason was a learning goal: to practise crusher's API structure by hand. On 2026-11-28 the owner handed the build to Claude, so that reason is gone.

## Options

### Option 1: keep the separate Express API (ADR 0002)

- **Cons:** a second Vercel project, a rewrite proxy, Related Projects, and risks R3 and R4, all for one route.

### Option 2: a route handler in `apps/web` (chosen)

`POST /api/v1/enquiries` lives at `apps/web/src/app/api/v1/enquiries/route.ts`.

- **Pros:** one deployable. The browser is same-origin without a proxy. The web project's WAF rule covers the route directly, so risk R3 goes away.
- **Cons:** no Express practice. That no longer matters.
- **Cost to reverse:** easy.

## Recommendation

Option 2.

## Decision

Option 2, chosen by the owner on 2026-11-28.

## Consequences

- **The contract is unchanged** (ARCHITECTURE §4): the same fields, the `202`, `400`, `422` and `502` answers, and the error envelope `{ error: { code, message, details } }`.
- **The schema** is `apps/web/src/lib/enquiry-schema.ts`. The browser loads it, with zod, only on the first submit. The browser and the API run the same rules, and it costs nothing up front. `packages/contracts` is not needed.
- **Email** goes through Resend's HTTP API with `fetch`, so there is no SDK (`lib/enquiry.ts`). Without `RESEND_API_KEY`, development logs and skips, and production answers `502`.
- **The honeypot** is checked before validation, and a filled one gets a normal `202`.
- **Logs** are one JSON line per request (id, outcome, ms), with no personal data.
- **Tests:** `route.test.ts` (Vitest) covers 202, 422, 400, honeypot, 502, and that no personal data is logged.
- **Superseded:** ADR 0002. Tickets #10 (contracts and health route), #11 (API on Vercel) and #12 (`pnpm dev` runs both) are obsolete. Express, helmet and supertest are not installed.
- **Still to do at deploy:** the WAF rate-limit rule from ARCHITECTURE §5 on the web project, and `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` in its environment.

## Revisit when

The site needs a second backend job that a route handler can't do: a long-running worker, a queue, or a database.
