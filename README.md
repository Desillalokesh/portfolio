# Lokesh Desilla – Portfolio

Personal portfolio of Lokesh Desilla, Full Stack Software Engineer. Live at
**https://desillalokesh.github.io/portfolio/**.

A single-page React site with a space theme: experience timeline, engineering capabilities, a categorized
technology stack, project case studies and a contact form. Desktops get lazy-loaded 3D scenes (starfield,
holographic profile card, technology balls, globe); phones and low-power devices get lightweight 2D versions.

## Stack

- React 18, Vite 6, Tailwind CSS 3
- three.js with React Three Fiber v8 for the 3D scenes, Framer Motion for animation
- TypeScript for the content files and their types (`npm run typecheck`)
- Formspree for the contact form; no backend and no secrets
- GitHub Pages hosting, deployed with `gh-pages`

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173/portfolio/
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build at `/portfolio/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check of `src/data`, `src/types` and `src/utils` |
| `npm run resume` | Rebuild `public/Lokesh-Desilla-Resume.pdf` from `resume/resume.html` (needs Google Chrome) |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

After changing `tailwind.config.js`, restart `npm run dev` so the new config is loaded.

## Editing content

All text lives in typed data files, not in the components:

| File | Content |
| --- | --- |
| `src/data/profile.ts` | Name, titles, intro, stats, status badge, resume file, social links, About text |
| `src/data/experience.ts` | Roles and responsibilities; durations and the experience stat are calculated from the dates |
| `src/data/projects.ts` | Project cards and case studies, in display order |
| `src/data/skills.ts` | Technology categories and the 3D featured technologies |
| `src/data/capabilities.ts` | Engineering capability cards |
| `src/data/learning.ts` | Currently-learning items |
| `src/constants/index.js` | Contact details shown on the site |

Shapes are defined in `src/types/portfolio.ts`. Shared styles (`section-title`, `btn-primary`, `form-input`, `chip`
and others) are in `src/index.css`.

To add a project screenshot, put the image in `src/assets/projects/` and set the project's `image` in
`src/data/projects.ts`. To show the resume buttons, keep the PDF in `public/` and its name in `RESUME_FILE` in
`src/data/profile.ts`.

## 3D and fallbacks

`src/utils/device.ts` decides once per visit whether to render 3D. Phones, touch-only tablets, reduced-motion
users, data-saver mode, low-memory or low-core devices and browsers without WebGL get the 2D versions, and
three.js is never downloaded for them. Add `?3d=on` or `?3d=off` to the URL to force either mode.

Each scene in `src/Components/three/` is lazy-loaded by `Lazy3D`, which shows the 2D fallback until the scene is
ready. All scenes are built in code; no 3D model files are used.

## Deployment

The site is served by GitHub Pages from the `gh-pages` branch, with `base: '/portfolio/'` in `vite.config.js`.

- **Automatic:** `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
- **Manual:** `npm run deploy` from a clone of `Desillalokesh/portfolio`.

## Credits

Design inspired by the JavaScript Mastery 3D portfolio. That repository has no licence, so no code or assets were
copied; everything here is original.
