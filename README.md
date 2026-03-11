# Lead Generation Website (React) — Static Multi-Page Site

A **static** multi-page lead-capture site built with React, React Router, Vite, TypeScript, and Tailwind CSS. No server required: build outputs plain HTML, CSS, and JS you can host on GitHub Pages, Netlify, S3, or any static host. See **LEAD_GEN_ARCHITECTURE.md** for the full architecture and CRO guide.

**Pages:** Home, About, Services, Contact (lead form).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & deploy (static)

```bash
npm run build
```

Output goes to **`dist/`**. Serve that folder as a static site (no Node or API required). Examples:

- **Netlify / Vercel:** Connect the repo; build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** Build, then push the contents of `dist/` to your `gh-pages` branch or use a GitHub Action. Configure your host to serve `index.html` for all routes (SPA fallback) so `/about`, `/services`, `/contact` work on refresh.
- **S3 / CloudFront:** Upload the contents of `dist/` to a bucket and set error document to `index.html` for client-side routing.

No backend is required. Without `VITE_API_BASE_URL`, the form still works: it shows the thank-you state so the site is fully static.

## Optional: form backend

To persist leads, either set **`VITE_API_BASE_URL`** in `.env` to your API (app will POST to `/api/leads`), or use a form service (e.g. [Formspree](https://formspree.io)) and point the form to their endpoint in `src/services/leads.ts`.

## Customize

1. **Replace** all `[Your Business]`, `[Headline]`, `[Primary CTA]`, and testimonial placeholders in:
   - `index.html`
   - `src/components/hero/Hero.tsx`, `src/components/form/LeadCaptureForm.tsx`, `src/components/cta/CTA.tsx`
   - `src/components/testimonials/Testimonials.tsx`, `src/components/layout/Nav.tsx`, `Footer.tsx`

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build

## Stack

- React 18, React Router 6, Vite, TypeScript
- React Hook Form + Zod + @hookform/resolvers
- Zustand (lead state)
- Tailwind CSS
