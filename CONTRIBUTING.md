# Contributing

How changes to vagdevifoods.com are made. The README explains how the site works; this is the
workflow.

## The rule that matters most

**Every push to `main` deploys the live site.** Work on a branch, open a pull request, and merge
only when the change is finished and the owner has approved it.

## Setup

```bash
nvm use            # Node version from .nvmrc
npm ci
npm run dev        # http://localhost:5173
```

## Making a change

1. Branch from `main`: `git switch -c dev/<short-topic>`.
2. Make the change. Keep each commit to one logical piece.
3. Run the full check locally. It is exactly what CI runs:

   ```bash
   npm run check
   ```

   typecheck → ESLint → style rules → unit tests → build (pre-render, sitemap, feed, llms.txt)
   → SEO checks on the built pages.
4. Look at it: `npm run preview` serves the production build at http://localhost:4173.
5. Push and open a pull request. The Check workflow runs on it; fill in the template.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/), saying what changed and why:

```
feat(blog): add a post on storing rice at home
fix(contact): state the mill's hours as open 24 hours, every day
perf(images): add 1200px photo copies
```

Common types: `feat`, `fix`, `perf`, `content`, `docs`, `refactor`, `test`, `build`, `ci`.

## Code conventions

- **Images** go through `<Img>`, with `alt` (required) and `sizes` describing the drawn width.
  See "Working with images" in the README.
- **Layout** uses logical properties (`ms-`, `pe-`, `start-`), never `ml-`/`right-`, so the Urdu
  (right-to-left) site mirrors correctly. `npm run lint:styles` enforces it.
- **Page metadata** lives in `content/seo.ts`; never hard-code a title or description in a page.
- **Facts** (phone, licence numbers, prices) live in `constants.ts` and are imported, so the
  page, the structured data and `llms.txt` never disagree.
- **Blog posts** are Markdown in `content/blog/posts/`; see "The blog" in the README.
- **Tests** sit in `tests/`. Add one when you change logic in `content/` or a shared component.

## Never commit

`.env` files, API keys or tokens, business data exports, or the `dist/` build output.
`git status` before every commit.
