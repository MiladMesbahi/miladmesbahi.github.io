# miladmesbahi.github.io

My personal website, built with [Astro](https://astro.build). Every research and project entry is one Markdown file; the pages are generated from them.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/research/<slug>/index.md` | One research entry (ongoing work or a paper). Its images go in the same folder. |
| `src/content/projects/<slug>/index.md` | One project entry, same layout. |
| `src/content.config.ts` | The fields every entry must have. A missing or misspelled field fails the build and names the file. |
| `src/site.ts` | Name, email, profile links, CV path. |
| `src/pages/index.astro` | The homepage: introduction, background timeline, "Why robotics". |
| `src/assets/logos/` | The small logos beside each background entry, as SVG files. To add one, save the SVG here, import it at the top of `index.astro`, and set it as that entry's `logo`. |
| `src/pages/research/`, `src/pages/projects/` | The two list pages, and the route that renders each entry's page. |
| `src/lib/entries.ts` | Which entries appear, in what order, and where they link. |
| `src/layouts/`, `src/components/` | The page shell (header, footer), the entry page, cards, list rows. |
| `src/styles/global.css` | All styling: palette, type, spacing, light and dark mode. |
| `public/files/` | PDFs served as-is at `/files/...`: the CV and project reports. |
| `astro.config.mjs` | Fonts, and redirects that keep the old site's URLs working. |

## Common edits

**Add a project:** create `src/content/projects/my-project/index.md`. The folder name becomes the URL, `/projects/my-project/`.

```md
---
title: My project
summary: One sentence, shown on cards and in lists.
date: 2026-12-01        # when it ended; for ongoing work, when it started
group: robotics         # robotics | industry (Selected projects or Industry, on the Projects page)
tags: [Control, Reinforcement learning]
cover: ./photo.jpg      # the card's picture (optional), a file in this folder
links:
  - { label: GitHub, href: "https://github.com/MiladMesbahi/my-project" }
---

The write-up, in Markdown.
```

An entry with no write-up below the front matter gets no page of its own; its card links to its first link instead. Research entries take the same fields without `group`, plus `paper: { title, authors, venue }` once the work is published.

- **Feature an entry on the homepage:** add `featured: 1`. The numbers set the order.
- **Hide an entry:** add `draft: true`. Its files stay; delete the line to bring it back.
- **Update the CV:** replace `public/files/Milad_Mesbahi_CV.pdf`.
- **Change the homepage photo:** replace `src/assets/portrait.jpg`, keeping the name.

### Pictures and videos

Put the file in the entry's folder, next to its `index.md`. Pictures are compressed at build time.

- **Card picture:** add `cover: ./photo.jpg` to the front matter. Projects-page cards crop it to 3:2 and homepage cards to a square, so square pictures suit the homepage best.
- **Picture in the write-up:** write `![What it shows](./photo.jpg)` on its own line. It keeps its pixel size, so shrink photos wider than about 2000px first (Preview → Tools → Adjust Size). Pictures on consecutive lines, with no blank line between them, show as a grid.
- **Video:** on YouTube, choose Share → Embed and paste the `<iframe …></iframe>` code on its own line. It scales to the page width.

A line like `<div class="slot" data-kind="figure" data-was="lab1.png"></div>` is a blank box waiting for one of these, and `data-was` names what used to be in that spot. Replace the whole line.

## Run it locally

Needs Node.js 22.23 or newer (`brew install node`).

```sh
npm install
npm run dev     # http://localhost:4321, reloads as you edit
npm run build   # writes the finished site to dist/
```

## Publish

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. This needs a one-time setting: **Settings → Pages → Source: GitHub Actions**.
