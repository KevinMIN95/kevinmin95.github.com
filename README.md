# Dongchan Min

Personal homepage built with Astro and TypeScript, deployed as a static site at
https://kevinmin95.github.io/.

## Local development

Use Node.js 22.23.4 or newer (`nvm use` with the supplied `.nvmrc`).

```sh
npm ci
npm run dev
```

`npm run build` checks Astro/TypeScript and generates `dist/`.
`npm run preview` serves the production build locally.

## Updating content

- `src/data/profile.ts`: contact information and external links.
- `src/data/publications.ts`: publications, author order, venues and resource links.
  Keep one entry per work, in descending year order. Link the preprint from its
  conference entry rather than duplicating the work. Only mark equal contribution
  when verified against the paper.
- `src/pages/index.astro`: biography, VMONSTER introduction and background.
- `src/styles/global.css`: responsive layout, typography and colors.
- `public/assets/`: the profile photo and favicon served by Astro.
- `public/assets/publications/`: locally stored WebP publication thumbnails.
  Figure sources are recorded in `assets/publications/README.md`.

The nine initial publication entries were checked against arXiv, PMLR, ECVA,
the KAIST MLAI publication list and coauthor pages. Google Scholar could not be
read directly, so this is not a claim of a complete Scholar export. StyleTalker
uses the author list from its revised 2024 version. The M.S. in Artificial
Intelligence (2021) and current Ph.D. candidacy at KAIST were confirmed by the owner.
Unknown employment and graduate education dates have been omitted. No CV is
linked or copied to the deployed site.

## Deployment

In GitHub repository settings, set **Pages → Source → GitHub Actions**.
`.github/workflows/deploy.yml` checks, builds and deploys pushes to `master` or
`main`; it can also be started manually. No server or API credentials are needed.
This repository includes deployment configuration; changing the remote settings
and publishing are separate actions.

## Search discovery

The visible profile includes the Korean name `민동찬`; the page description also
includes the alternate spelling `dongchanmin`. `Base.astro` includes ProfilePage/Person JSON-LD
with the same aliases and links to the existing GitHub and Scholar profiles.
The sitemap and robots endpoints derive their URLs from `astro.config.mjs`.

After publishing, verify the site in Google Search Console, submit
`https://kevinmin95.github.io/sitemap.xml`, and request indexing of the homepage
through URL Inspection. This repository does not include Search Console account
access or ownership verification. Crawl discovery and search ranking are not
guaranteed by these changes.

The previous Jekyll theme's original assets remain in `assets/` for reference.
Only files under `public/` are copied to the production build.

## Verification notes

The production build and Astro type checks pass. Desktop and 320px/390px mobile
layouts were inspected, including section navigation, image loading and horizontal
overflow. The initial dependency audit reports four moderate package warnings in
the upstream `astro → svgo → css-select → css-what` chain; no high or critical
warnings remain. This site is prerendered and does not accept user-supplied SVGs.
No incompatible transitive dependency overrides have been applied.

## Design

Inspired by the academic profile layout at https://nardien.github.io/.
The former site used Mauricio Urraco's MIT-licensed Jekyll minimal resume theme;
its license notice is preserved in `LICENSE`.

