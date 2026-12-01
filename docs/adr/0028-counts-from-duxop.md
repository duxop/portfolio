---
id: 0028
title: The line and commit counts come from one Action in the duxop repo
status: accepted
date: 2026-12-01
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

The profile README (`duxop/duxop`) and the terminal page (`/terminal`) show the same counts: the owner's lines, the lines by language and the commits. Until now, `count-lines.mjs` ran on the owner's Mac, and the site kept a copy of the numbers in `content/terminal.ts`. Each recount needed two changes, and the two copies could disagree.

On 2026-12-01 the owner also changed what the count measures:

- **Lines:** every line on `main` that `git blame` gives to the owner, in all of the owner's repos. This includes code, comments, docs and blank lines. A line changed many times counts once, and deleted lines do not count. Before, the count was non-blank code lines by every author in 3 repos.
- **Lines in the last 12 months:** every line added in the owner's commits, so a line changed twice counts twice. It shows under the commits.
- **Commits:** the owner's commits on `main` in the same repos, merges included. Before, it was GitHub's count for all of the owner's repos ("1,331 on GitHub").

## Options

1. **One Action in `duxop`, started by hand, and the site reads `lines.json` at build time** (chosen).
2. The Action commits the counts to both repos. Turned down: its token then needs write access to the portfolio repo, and a fine-grained token gives the same access to every repo it lists.
3. The site reads `lines.json` on each request, with a cache. Turned down: the page stops being static, and it shows new counts only when the cache ends.

For the commits, the Action first read GitHub's count through its API. The first run showed 297 commits instead of 1,331: a fine-grained token sees only public commits. A classic token with `repo` scope sees all of them, but it can also write to every repo. The owner chose to count the commits in the cloned repos instead.

## Decision

`.github/workflows/count.yml` in `duxop` runs when the owner starts it:

1. It clones each repo in the `COUNT_REPOS` secret with a read-only token. `count-lines.mjs` counts the lines and the commits in them.
2. It draws the README's SVGs again, and commits them with `lines.json` to `duxop` `main`.
3. It waits until `raw.githubusercontent.com` serves the new `lines.json`, then calls the Vercel deploy hook.
4. The site's build reads `lines.json` (`loadCounts` in `content/terminal.ts`) and checks its shape with zod.

A rebuild from the deploy hook has the same source as the build before it, so two caches can give it the old counts. The build prevents both:

- **Next's fetch cache:** Next keeps a build's `fetch` and gives it to the next build, on Vercel too. `loadCounts` adds `?build=<time>` to the URL, so no stored fetch matches. GitHub's CDN ignores the query; step 3 handles that cache.
- **Turborepo's cache:** `turbo.json` adds `VERCEL_URL` to the build task's key. Each Vercel deployment has a new URL, so it never replays an old build. On the owner's Mac and in CI the variable is empty, and the cache works as before.

`duxop` is public, so its workflow file and logs are public. The repo list and the owner's email are secrets, and the workflow masks each repo name in the log.

## Consequences

- A recount is one click, and the README and the site always show the same numbers.
- The site's build needs GitHub. If the read fails, the build fails and the live site stays as it was. A pull request's CI build needs GitHub too.
- The counts include only what is pushed to GitHub. Commits on the owner's Mac that are not pushed do not count.
- The token expires. When it does, the Action fails at the clone step, and the owner makes a new token.
