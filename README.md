# Elite Memo Pro — Website

The static marketing site for **Elite Memo Pro**, a local-first Android notes app that brings text notes, checklists and
freehand drawing together in one private, offline package.

Built as a small, dependency-free multi-file static site — plain HTML, CSS and a sprinkle of vanilla JavaScript — ready to
deploy on **Cloudflare Pages**.

> Looking for the app itself? It lives at **[deepanjanxyz/notepad](https://github.com/deepanjanxyz/notepad)**.

---

## Table of contents

- [Pages](#pages)
- [Project structure](#project-structure)
- [Local development](#local-development)
- [Deployment](#deployment)
- [Customising](#customising)
- [Design system](#design-system)
- [Accessibility & performance](#accessibility--performance)
- [License](#license)

---

## Pages

| File | Purpose |
| :--- | :--- |
| `index.html` | Landing page: hero, feature grid, screenshot gallery, privacy summary, documentation, FAQ and download call-to-action. |
| `privacy.html` | The full privacy policy, rendered from the app's `PRIVACY.md`. |
| `conduct.html` | Code of Conduct (Contributor Covenant 2.1) plus the contribution guidelines. |
| `assets/css/style.css` | The whole design system: tokens, components, layout and responsive rules. |
| `assets/js/main.js` | Mobile menu, smooth scrolling, sticky-header state, scroll reveals and active-link highlighting. |

All download buttons point at the app's "latest release" URL, so they always serve the newest signed APK:

```
https://github.com/deepanjanxyz/notepad/releases/latest
```

---

## Project structure

```
.
├── index.html            # landing page
├── privacy.html          # privacy policy
├── conduct.html          # code of conduct + contributing
├── README.md             # this file
└── assets/
    ├── css/
    │   └── style.css     # design system + all page styles
    └── js/
        └── main.js       # progressive-enhancement JavaScript
```

There is no build step, no framework and no package manager. What you see is what ships.

### About the images

The app icon and the feature graphic live in `assets/img/`. The app screenshots are kept local too, in
`assets/img/screenshots/`, resized to 540&times;1200 from the app repository's
`fastlane/metadata/android/en-US/images/phoneScreenshots/` folder.

They used to be hot-linked from `raw.githubusercontent.com`. That broke whenever the filenames in the app repository
changed (the gallery showed a wall of empty black frames), so the files are now committed here. To refresh them, copy the
current PNGs from the app repository into `assets/img/screenshots/` and resize them to 540&times;1200, keeping the file
names in `index.html`.

---

## Local development

Because everything is static, any simple file server works. From the project root:

```bash
# Python 3 (built in on most systems)
python3 -m http.server 8080

# …or Node, if you prefer
npx serve .
```

Then open <http://localhost:8080>.

Opening `index.html` directly from the filesystem mostly works too, but a local server is recommended so that relative
paths and the `fetch`-free assets resolve exactly as they will in production.

---

## Deployment

### 1. Create the repository

```bash
git init
git add .
git commit -m "feat: initial Elite Memo Pro landing site"
git branch -M main
git remote add origin https://github.com/deepanjanxyz/elitememopro.git
git push -u origin main
```

### 2. Create the Cloudflare Pages project

The site is served by Cloudflare Pages, connected to this repository.

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Pages** → **Import an existing Git repository**.
2. Select `deepanjanxyz/elitememopro`, production branch **`main`**.
3. Framework preset **None**, **build command empty**, build output directory **`/`**.
4. **Save and deploy**. Every other branch gets its own preview deployment, linked on its pull request.

### 3. Custom domain

Project → **Custom domains** → add `memo.deepanjan.xyz`. The existing record pointing at `deepanjanxyz.github.io` is
replaced in place and the certificate is issued automatically; do not delete the record first, or the hostname is
unbound while the new one is being set up.

### 4. Legacy URL

`deepanjanxyz.github.io/elitememopro/…` still resolves, because the `redirect` branch publishes a stub that forwards
each path to the same path on `memo.deepanjan.xyz`. That branch has to stay published from GitHub Pages, with no custom
domain, for the forward to work.

- Do not merge `redirect` into `main`.
- Do not add a `CNAME` file back to `main` — with a custom domain set, GitHub Pages would claim
  `memo.deepanjan.xyz` again and break the Cloudflare setup.

### Before you publish

- Replace the canonical/Open Graph URLs in the `<head>` of each page if your repository name or domain differs.
- Confirm the download link matches your releases (`…/notepad/releases/latest`).

---

## Customising

Everything visual is driven by CSS custom properties at the top of `assets/css/style.css`. Change them once and the whole
site follows:

```css
:root {
  --bg: #070a0f;            /* page background            */
  --surface: rgba(255, 255, 255, 0.045);  /* glass card   */
  --border: rgba(255, 255, 255, 0.09);    /* hairline     */
  --text: #e9eff7;         /* primary text               */
  --text-dim: #a2b1c4;     /* secondary text             */
  --accent: #2dd4bf;       /* teal accent                */
  --gold: #f4c453;         /* premium highlight          */
  --font-display: "Space Grotesk", sans-serif;
  --font-body: "Plus Jakarta Sans", sans-serif;
}
```

Common tasks:

| I want to… | Do this |
| :--- | :--- |
| Change the accent colour | Edit `--accent` (and `--accent-soft` / `--accent-line`). |
| Add a feature card | Copy an `<article class="card feature">` block inside `#features`. |
| Add a screenshot | Duplicate a `<figure class="shot">` block inside `.shots__track`. |
| Add a FAQ entry | Copy a `<details class="faq__item">` block inside `.faq`. |
| Change the typefaces | Swap the Google Fonts `<link>` in each page's `<head>` and the `--font-*` tokens. |
| Point downloads elsewhere | Update the `releases/latest` links (and the `Binaries` URL note in the docs). |

---

## Design system

- **Aesthetic** — dark glassmorphism: a near-black base, frosted translucent cards, hairline borders and a restrained
  teal + gold accent palette. No neon gradients, no glowing shadows.
- **Layout** — CSS Grid and Flexbox throughout, with a 1180px content column and fluid `clamp()` spacing.
- **Typography** — *Space Grotesk* for display headings, *Plus Jakarta Sans* for body text, *JetBrains Mono* for labels and
  code. Loaded from Google Fonts with a full system-font fallback stack.
- **Components** — `.card` (glass surface), `.btn` (`--primary` / `--ghost`), `.eyebrow`, `.feature`, `.shot`, `.doc`,
  `.faq__item`, `.prose` (long-form pages) and a `.table-wrap` for responsive tables.
- **Motion** — a single `.reveal` class fades elements up as they enter the viewport; optional `data-reveal-delay="120"`
  staggers siblings.

---

## Accessibility & performance

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a visible **skip link**.
- The mobile menu manages `aria-expanded` / `aria-label`, closes on **Escape**, on outside click, and when a link is used.
- Keyboard-focus rings are always visible; the FAQ uses native `<details>` / `<summary>`.
- All motion respects `prefers-reduced-motion: reduce`.
- Images are lazy-loaded below the fold, with `width`/`height` set to avoid layout shift.
- No JavaScript is required for content to be readable — it only adds polish.

---

## License

The **app** — [deepanjanxyz/notepad](https://github.com/deepanjanxyz/notepad) — is released under the MIT License.

The **website source in this repository is not MIT**: it is covered by [LICENSE](LICENSE), which is All Rights Reserved.
The files may be read and viewed; reuse, modification or redistribution needs written permission from the copyright
holder.

Copyright © 2026 Deepanjan Biswas.

