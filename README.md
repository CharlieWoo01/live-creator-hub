# LIVE Creator Hub

An independent educational website for TikTok LIVE creators: guides, battle explainers and small
calculators. Not affiliated with, endorsed by or sponsored by TikTok.

It has 19 beginner guides, a battle multiplier calculator, a coin cost calculator, built-in search,
light and dark themes, and optional privacy-conscious analytics.

## Stack

[Astro](https://astro.build) with [Starlight](https://starlight.astro.build), strict TypeScript,
Tailwind CSS v4, MDX, Lucide icons, ESLint and Prettier. PostHog is optional. The output is fully
static.

## Project structure

```text
src/
  components/        Header, footer, breadcrumbs and other overrides of Starlight's defaults
    home/            Homepage sections
    tools/           Calculators
  config/            Brand, categories and navigation
  content/docs/      Articles and information pages
  pages/             Homepage and robots.txt
  scripts/           Calculator arithmetic and analytics
  styles/global.css  Colours and theme
```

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
sidebar:
  order: 5
related:
  - battles/how-battles-work
---
```

`related` lists other pages by path. The build fails if one does not exist.

TikTok's rules change, so give a source and date for any claim about them. The claims to recheck are
listed in [docs/content-review.md](docs/content-review.md).

Sections are defined in `src/config/categories.ts`. New articles appear in the sidebar and on their
section page automatically. Add `featured: true` to list one under "Popular guides" on the homepage;
pages in `tools/` are listed under "Creator tools".

## Branding and colours

- Name, description and disclaimer: `src/config/site.ts`
- Colours, for both themes: the `--hub-*` tokens at the top of `src/styles/global.css`
- Header and footer links: `src/config/navigation.ts`
- Logo: `src/assets/logo.svg`, and `public/favicon.svg` for the browser tab
- Social sharing image: `public/og.png` (1200 × 630). It contains the name, so replace it if you rebrand.

## Environment variables

All are optional. Copy `.env.example` to `.env` to set them locally.

| Variable              | Purpose                                                         |
| --------------------- | --------------------------------------------------------------- |
| `PUBLIC_SITE_URL`     | Origin of the deployed site, for canonical URLs and the sitemap |
| `BASE_PATH`           | Subpath the site is served from, if any                         |
| `PUBLIC_POSTHOG_KEY`  | PostHog project key. Leave empty to turn analytics off          |
| `PUBLIC_POSTHOG_HOST` | PostHog address. Defaults to `https://eu.i.posthog.com`         |

These are read when the site is built, so rebuild after changing one.

## Analytics

Analytics is off until `PUBLIC_POSTHOG_KEY` is set. For GitHub Pages, add it under **Settings →
Secrets and variables → Actions → Variables**. The key is designed to be public.

Once it is set, visitors are asked for consent. PostHog is only downloaded if they agree, and Do Not
Track and Global Privacy Control count as a no. It uses no cookies, so PostHog cannot link one page
load to the next: treat its visitor counts as page loads.

| Event              | Sent when                                                 |
| ------------------ | --------------------------------------------------------- |
| `$pageview`        | A page loads                                              |
| `category_clicked` | A homepage category is opened                             |
| `calculator_used`  | A calculator is first used on a page. Inputs are not sent |
| `guide_read`       | The end of a guide is on screen after at least 15 seconds |

The Privacy Policy changes to match automatically.

## Deploying to GitHub Pages

`.github/workflows/ci.yml` lints, checks and builds every pull request. Pushes to `main` are also
deployed to GitHub Pages.

One-time setup: in the repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. The workflow reads the URL and subpath from that configuration, so neither needs
setting by hand.

The site is served from a subpath (`/live-creator-hub/`) on GitHub Pages. Links written by hand must
therefore be relative or go through `withBase()` from `src/utils/url.ts`; a bare `/guides/` link will break.

## Deploying to Cloudflare Pages

1. In Cloudflare, create a Pages project and connect this repository.
2. Set the build command to `pnpm build` and the output directory to `dist`.
3. Add `PUBLIC_SITE_URL` with the final address, and the PostHog variables if you use them. Leave
   `BASE_PATH` unset.
4. Add `PNPM_VERSION` with the version from `packageManager` in `package.json`. The Node.js version
   comes from `.node-version`.
5. Deploy, then remove the Pages steps and the `deploy` job from `.github/workflows/ci.yml`, and turn
   off GitHub Pages so there is only one copy of the site.
6. Update the Hosting section of `src/content/docs/privacy.mdx`.

## Custom domain

- **Cloudflare Pages:** add it under **Custom domains** in the project, then set `PUBLIC_SITE_URL` to
  it and redeploy.
- **GitHub Pages:** add it under **Settings → Pages**, follow the DNS instructions and rerun the
  workflow. The URL and subpath update themselves.
