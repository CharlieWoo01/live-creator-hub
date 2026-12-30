# LIVE Creator Hub

An independent educational website for TikTok LIVE creators: guides, battle explainers and small
calculators. Not affiliated with, endorsed by or sponsored by TikTok.

The homepage and section pages are in place. The articles and calculators are next.

## Stack

[Astro](https://astro.build) with [Starlight](https://starlight.astro.build), strict TypeScript,
Tailwind CSS v4, MDX, ESLint and Prettier. The output is fully static.

## Local setup

Requires Node.js 22.23.4 or newer and pnpm 10.

```sh
pnpm install
pnpm dev
```

| Command        | What it does                             |
| -------------- | ---------------------------------------- |
| `pnpm dev`     | Start the dev server on `localhost:4321` |
| `pnpm build`   | Build the site to `dist/`                |
| `pnpm preview` | Serve the built site locally             |
| `pnpm check`   | Run Astro and TypeScript checks          |
| `pnpm lint`    | Run ESLint and check formatting          |
| `pnpm format`  | Fix lint and formatting issues           |

Search only works on a built site, so use `pnpm build` and `pnpm preview` to try it.

## Adding and editing articles

Articles are `.md` or `.mdx` files in `src/content/docs/`. The file path becomes the URL, so
`src/content/docs/battles/etiquette.mdx` is served at `/battles/etiquette/`. Each one needs a
`title` and should have a `description`:

```mdx
---
title: Battle etiquette
description: How to be a good opponent and a good host during LIVE battles.
---
```

Sections are defined in `src/config/categories.ts`. New articles appear in the sidebar and on their
section page automatically. Add `featured: true` to list one under "Popular guides" on the homepage;
pages in `tools/` are listed under "Creator tools".

## Branding and colours

- Name, description and disclaimer: `src/config/site.ts`
- Colours, for both themes: the `--hub-*` tokens at the top of `src/styles/global.css`
- Header and footer links: `src/config/navigation.ts`
- Logo: `src/assets/logo.svg`, and `public/favicon.svg` for the browser tab

## Environment variables

All are optional. Copy `.env.example` to `.env` to set them locally.

| Variable          | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `PUBLIC_SITE_URL` | Origin of the deployed site, for canonical URLs and sitemap |
| `BASE_PATH`       | Subpath the site is served from, if any                     |

## Deployment

`.github/workflows/ci.yml` lints, checks and builds every pull request. Pushes to `main` are also
deployed to GitHub Pages.

One-time setup: in the repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. The workflow reads the URL and subpath from that configuration, so neither needs
setting by hand.

The site is served from a subpath (`/live-creator-hub/`) on GitHub Pages. Links written by hand must
therefore be relative or go through `withBase()` from `src/utils/url.ts`; a bare `/guides/` link will break.
