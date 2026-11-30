---
id: 0025
title: The footage from a Vercel Blob store
status: accepted
date: 2026-11-30
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

ADR 0019 kept the licensed footage out of git, because the repo is public and the stock licences do not allow handing out the raw files, and planned a media store before launch. On 2026-11-30, before the first deploy of the worlds, the store did not exist: the site asked for `/media/...` on its own host, and a deploy from git has no such files, so the three worlds would have gone live with no footage and no stills.

## Options

### Option 1: Vercel Blob (chosen)

A public Blob store in the Vercel project; the site keeps the same paths and only swaps the base URL in production.

- **Pros:** the plan in ADR 0019; same vendor as the hosting; range requests, the right content types and a CDN, with no code to serve the files.
- **Cons:** a second place to keep in step with `public/media`; Blob transfer counts against the plan's allowance.
- **Cost to reverse:** change one constant.

### Option 2: launch without footage

- **Pros:** nothing to set up.
- **Cons:** the worlds lose their main picture.

### Option 3: commit the footage to the repo

- **Pros:** the fastest.
- **Cons:** the licence concern of ADR 0019; 33 MB in git history for good.

## Decision

The owner chose option 1 ("go with A, Vercel Blob").

- **The store is public** (`1yrzpweqi4wslgpx.public.blob.vercel-storage.com`). A first store was made private by mistake; a private store needs a signed request for every read, which a `<video>` or `<img>` tag cannot make.
- **One switch.** `lib/media.ts` builds every footage URL from its path under `media/`: the local `public/media` in development, the store in production (`process.env.NODE_ENV`). The twelve paths in `content/site.ts` go through it. The store's address is not secret, so it is a constant, not an environment variable.
- **The upload.** `apps/web/scripts/upload-media.mjs` puts every file in `public/media` in the store under the same path, with no random suffix and overwriting, and prints the store's base URL. It reads the token from `apps/web/.env.local`, which git ignores: `node --env-file=.env.local scripts/upload-media.mjs`. It uses `@vercel/blob` 2.9.0, a dev dependency of the web app only, so the site's bundle does not change.
- **Checked:** the store answers range requests (206), sends `video/mp4` and `image/webp`, caches for 30 days, and returns the same bytes as the local files. A production build asks only the store for footage, and the crusher's loop plays from it.

## Consequences

- A new or re-cut clip has to be uploaded again; the script overwrites. The store caches for 30 days, so a re-cut file under the same name can stay stale in browsers for up to a month: give it a new name instead.
- Every visit to a world streams 5 to 16 MB from the store, which counts against the plan's Blob transfer.
- A local production build (`pnpm build`, `pnpm start`) also reads the footage from the store.

## Revisit when

Blob transfer nears the plan's allowance, or the footage changes often enough that the upload step gets in the way.
