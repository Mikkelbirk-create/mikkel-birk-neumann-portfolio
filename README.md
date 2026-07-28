# Mikkel Birk Neumann — Portfolio

A single-page React portfolio centred on Mikkel’s evidence-led design approach: understand the system, model real conditions, translate findings into requirements, prototype with intent, and validate with people.

## Run locally

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Production commands

```bash
pnpm build
pnpm preview
pnpm lint
```

The production output is written to `dist/`.

## Content updates

All portfolio copy and structured content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `site`: name, title, email, phone and CV path
- `thesisProject`: the featured thesis case study
- `projects`: selected project case studies
- `timeline`: education and experience entries
- `skillGroups`: skills and tools grouped by purpose

Project presentation logic is kept in reusable components under `src/components/`.

## Images and documents

- Project images: `public/projects/`
- Confidentiality-cleared thesis visual: `public/thesis/page-75-1.png`
- Downloadable CV: `public/documents/Mikkel-Birk-Neumann-CV.pdf`
- Favicon and social preview: `public/favicon.svg` and `public/social-card.svg`

Replace an image while keeping its filename to update it without touching code, or update the matching path in `src/data/portfolio.ts`.

To replace the CV, overwrite `public/documents/Mikkel-Birk-Neumann-CV.pdf`. The download button and print-friendly `/cv` page will remain wired correctly.

## Interactive hero assets

The desktop hero uses a lazy-loaded React Three Fiber lanyard with Rapier physics. Its model, band texture and custom card faces live in `src/assets/lanyard/`; the GLB inclusion is configured in `vite.config.ts`.

`src/components/IdCard.tsx` remains the lightweight fallback for touch devices, small screens, reduced-motion preferences and browsers without WebGL. The 3D scene also pauses when it is off-screen or the tab is hidden.

To disable the hero interactions entirely, remove `DotField` and replace `IdCard` in `Hero.tsx` with a static image. The content and layout do not depend on either interaction.

## SEO placeholders

Before publishing, replace `https://example.com/` in:

- `index.html` canonical metadata
- `public/robots.txt`
- `public/sitemap.xml`

Add social profile URLs to `src/data/portfolio.ts` once confirmed; none were invented from the supplied source files.

## Architecture

- React + strict TypeScript with Vite
- Tailwind CSS 4 in the build pipeline, with a custom editorial design system in `src/styles.css`
- Anime.js for hero choreography, section reveals and modal entrance
- Lucide React for interface icons
- Canvas dot field with deterministic layout, keyboard input, DPR limiting and visibility cleanup
- Native semantic HTML and `<dialog>` case studies for keyboard and screen-reader support
- CSS and logic fallbacks for touch devices and `prefers-reduced-motion`

No environment variables are required.

## Installed packages

Runtime: `react`, `react-dom`, `animejs`, `lucide-react`, `three`, `meshline`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`.

Build and quality: `vite`, `typescript`, `tailwindcss`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `eslint`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `@types/react`, `@types/react-dom`, `globals`, `@eslint/js`.
