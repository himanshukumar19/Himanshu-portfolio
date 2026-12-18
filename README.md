# Himanshu Kumar — Developer Portfolio

Full-stack software engineering portfolio showcasing verified projects, backend architecture case studies, skills, education, and contact flows.

**Live site:** [https://www.iamhimanshu.me](https://www.iamhimanshu.me)

## Features

- **Case-Study Architecture:** Dedicated detail routes (`/projects/glowguide`, `/projects/raahigo`, `/projects/pixel-ui`, `/projects/droply`) with system architecture diagrams, technical decisions, challenges, and live verified screenshots.
- **Responsive Design System:** Custom light and dark themes powered by CSS design tokens, `Plus Jakarta Sans` + `JetBrains Mono`, sticky active-section navigation, and accessible focus states.
- **Verified Contact Flow:** EmailJS integration with client validation, honeypot spam protection, rate limiting, and accessible status feedback.
- **SEO & Metadata:** Canonical URL, Open Graph, Twitter cards, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml` all aligned to `https://www.iamhimanshu.me`.
- **Performance:** Zero heavy particle canvases, optimized WebP assets, lazy-loaded case-study/404 routes, and `prefers-reduced-motion` support.

## Tech Stack

- **Core:** React 19, TypeScript 5.8 (strict), Vite 7
- **Styling:** Tailwind CSS v4 + CSS custom property tokens
- **Routing & State:** React Router 7, Zustand 5
- **Motion:** Framer Motion 12 (respects `prefers-reduced-motion`)
- **Contact & SEO:** `@emailjs/browser`, `@dr.pogodin/react-helmet`

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run lint` — Run ESLint
- `npm run build` — Type-check (`tsc -b`) and build production bundle
- `npm run preview` — Preview production build locally

## Resume Setup

The resume PDF is served from `public/Himanshu_Kumar.pdf` with `RESUME_AVAILABLE = true` in `src/utils/constants.ts`. Replace that file whenever you want to publish an updated copy.
