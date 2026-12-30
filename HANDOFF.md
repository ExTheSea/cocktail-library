# Handoff: cocktail library - fix bugs, commit source, publish to GitHub Pages

Repo: `~/Development/cocktail-recipes/cocktail-library` (remote `ExTheSea/cocktail-library`, branch `main`).
Usage and publish commands are in the repo's `README.md`; not repeated here.

## State

- The original source was lost with a VM; only builds were ever committed. The source has been
  reconstructed from `docs/main-BYGDWYFT.js` (commit `57173cc`) as Angular 21.2 + Tailwind 4.3, zoneless.
- **Everything is uncommitted and unpushed.** The working tree is the only copy of the source: do not
  `git clean`, `git stash -u` or `git checkout .` before committing.
- `docs/` has already been regenerated. The old bundles show as deleted; they remain in git history.
- Checked: 94 steps, old vs new, identical DOM and pixels (Chromium, 390px and 1280px); clean `npm ci` +
  `npm run build:pages` reproduces the same `docs/`; `ng serve` responds. There are no automated tests in the repo.
- The user was asked whether to fix the bugs, untrack `dist/` and commit. They answered by requesting this
  handoff focused on bugs, improvements and deployment. They have **not** explicitly approved a commit or
  push: get a go-ahead before pushing, since a push publishes the live site.

## Bugs (all in the original too, deliberately preserved)

1. **Shopping list empty message inverted.** `src/app/views/shopping/shopping-view.html:104` -
   "No items selected." shows when there *are* items. Use `=== 0` there; keep `> 0` at lines 109 and 122.
2. **Add button never resets.** `src/app/views/cocktail-detail/cocktail-detail.ts:24` - `added` is a plain
   field set in a `setTimeout`; without zone.js that triggers no re-render, so the green check stays.
   Make it a `signal(false)` and update the template. Also clear the previous timer on repeated clicks.
3. **Wrong tab highlighted.** `src/app/app.ts:13` - `activeTab` changes only on navbar clicks, so direct
   links, reload and browser back/forward show the wrong tab. Derive it from the router URL; decide that
   `/cocktail/:id` counts as "Menu".
4. **`className` typo.** `shopping-view.html:4` - should be `class`; the subtitle is unstyled.
5. **Bar tab reorders the Order tab.** `src/app/views/bartender/bartender-view.ts:20` - `.sort()` mutates the
   array inside the orders signal. Filter first or copy before sorting. The comparator also never returns 0,
   and compares ids as strings ("10" < "3"); return 0 for equal ids so order within a drink stays stable.

Found by reading the code, not reproduced:

6. **Shop page may not scroll.** `app.html` wraps the outlet in `overflow-hidden`, and the root of
   `shopping-view.html` has no `h-full overflow-auto`, unlike the other views. On phones the lower part of a
   long list and the Copy button are likely cut off. Check this early; it may be the most serious one.
7. **Unknown cocktail id** (`/cocktail/999`) gives a blank page with no message or back button.
8. **Back on a direct link.** `goBack()` uses `location.back()`, which can leave the site or do nothing when a
   recipe is opened directly. Fall back to `/`.
9. **Undefined classes:** `scrollbar-hide`, `animate-bounce-slow`, `text-1xl`, `text-md` generate no CSS, so
   the intended hidden scrollbar and bounce never happened. Define or remove them.

## Improvements (optional; ask before the larger ones)

- Orders and the shopping cart are in memory only and vanish on reload; `localStorage` would keep them.
  Orders are also per device: a waiter's phone and a bar tablet do not share them. That needs a backend,
  which Pages cannot provide.
- `tastingNotes`, `difficulty` and `tags` exist in the data but are never shown or searchable.
- Icon-only buttons (back, add, remove, finish) lack `aria-label`; clickable cards are `div`s, so not
  keyboard accessible.
- `@for` over orders uses `track $index`; prefer `track order.id`.
- Replace `document.execCommand('copy')` + `alert` with `navigator.clipboard` and inline feedback.
- Add a few tests for the order service, shopping totals and the five known bugs.

## GitHub Pages: what is needed for the site to work

Verified against the live site and public GitHub API on 2026-12-30:

- URL: <https://exthesea.github.io/cocktail-library/>. It is up, still serving the old build.
- `docs/` contents are served at the site root, and pushes to `main` have triggered `github-pages`
  deployments. So Pages publishes from `main` + `/docs`; no workflow or settings change is needed.

Requirements, all currently met by `npm run build:pages`:

- `<base href="/cocktail-library/">` in `docs/index.html`. A plain `npm run build` uses `/` and would give a
  blank page if copied to `docs/`. If the repo is renamed, change `baseHref` in `angular.json`.
- `index.html` directly in `docs/`, not `docs/browser/` (`outputPath.browser: ""` in `angular.json`).
- `docs/404.html` identical to `index.html`, for direct links. These return HTTP 404 while still rendering
  the app; that is normal on Pages.
- `docs/` must stay out of `.gitignore`, and the hashed JS/CSS must be committed with the HTML.

Steps: fix bugs -> `npm run build:pages` -> review `git status` -> commit source and `docs/` together ->
push (with approval) -> wait for the deployment, then verify:

1. `curl -s <URL> | grep -o 'main-[A-Z0-9]*\.js'` matches `docs/index.html`, and that file returns 200.
2. In a browser: home, a recipe, all four tabs, and reload on `/shop` and `/cocktail/13`; no console errors.
3. If the old version appears, hard-refresh; cached HTML can briefly reference removed bundles.

Rollback: `git revert` the commit and push.

### The user's concern: "the old version was a problem"

The user recalls that an old version was a problem, which is why they committed only the build and no source.
**The exact cause is unknown**: it may mean an old Angular/Node version on the VM or on a build server, or an
earlier Pages attempt. Ask if it matters. What the evidence shows:

- History (`git log`) has a relative-URL/base-href fix, then a move to `docs/`, then a `404.html`. These are
  the usual Pages failures, and the requirements above cover them.
- Committing source is safe for the site: Pages publishes only `docs/`, and GitHub does not run the Angular
  build, so its Node version is irrelevant.
- The local build needs Node `^20.19`, `^22.12` or `>=24` (built here with 24.21). Adding `engines` to
  `package.json` and an `.nvmrc` would prevent a repeat of version trouble.
- **Do commit the source this time**; its absence is why the reconstruction was needed.

Optional: a GitHub Actions deployment would remove built files from git, but needs the Pages source setting
changed to "GitHub Actions" by the user, with Node pinned. The current setup works, so it is not required.

### Housekeeping

- `dist/` is an obsolete tracked build, now also in `.gitignore`. `npm run build` writes into it. Suggest
  `git rm -r --cached dist`, with the user's approval.
- Optionally have `scripts/pages-404.mjs` also write `docs/.nojekyll`; the site has worked without it.

## Comparison harness (temporary, may disappear)

`/tmp/claude-1000/s/346379380878/scratchpad/e2e/cmp.js`, run from its folder as
`node cmp.js <oldDir> <newDir>` (about 30 s). The original build is in
`/tmp/claude-1000/s/346379380878/scratchpad/olddocs`, or `git show 57173cc:docs/...`.
After bug fixes, differences are expected only where a bug was fixed.

## Suggested skills

- `mattpocock-skills:tdd` - fix the bugs test-first (test tooling must be added; the scaffold skipped it).
- `run` - see the fixes in the real app, especially Shop scrolling on a phone-sized screen.
- `mattpocock-skills:diagnosing-bugs` - only if the deployed site misbehaves.
- `code-review` - review the bug-fix changes before committing.
- `frontend-design:frontend-design` - only if the user wants visual changes.
