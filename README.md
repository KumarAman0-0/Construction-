# APEX Constructions

Interactive 3D construction company website built with **React**, **TypeScript**, **Vite**, **Three.js / React Three Fiber**, and **Lenis** smooth scrolling.

## Live Demo

- **Production URL:** [https://apex-constructions-tan.vercel.app](https://apex-constructions-tan.vercel.app)

## Sample Screenshots

### Interactive 3D Hero (5-Stage Build Sequence)
![APEX Constructions 3D Hero](docs/screenshots/hero-3d.png)

### Completed Projects Portfolio
![Completed Projects Portfolio](docs/screenshots/projects.png)

### Cost & Timeline Estimator
![Cost and Timeline Estimator](docs/screenshots/estimator.png)

## Features

- **5-Stage 3D Construction Model:** Scroll-linked or phase-tab interactive assembly (`Foundation`, `Steel Frame`, `Floor Slabs`, `Curtain Wall`, `Crown & Spire`) with OrbitControls, daylight/studio reflections, and WebGL error/context-lost fallback.
- **Filterable Portfolio:** Completed commercial, residential, industrial, and turnkey fit-out projects with detail views.
- **Cost & Timeline Estimator:** Preliminary INR budget range, unit rate, and schedule calculator based on project type, built-up area, and specification tier.
- **Quote & Contact Flows:** Quote modal with prefilled scope, tender contact form, policy modals, and newsletter signup (currently operating in client-side preview mode).
- **Smooth Experience:** Lenis smooth scrolling, animated page loader respecting `prefers-reduced-motion`, and responsive mobile navigation drawer.

## Tech Stack

- **UI & Build:** React 19, TypeScript 6, Vite 8
- **3D Rendering:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Icons & Scroll:** `lucide-react`, Lenis
- **Hosting:** Vercel

## Local Development

```bash
npm ci
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Notes

- Contact, Quote Modal, and Footer newsletter forms run in client-side preview mode (no live email backend connected yet).
- Sample project photography is loaded from Unsplash; typography uses Google Fonts (`Inter` and `Plus Jakarta Sans`).
