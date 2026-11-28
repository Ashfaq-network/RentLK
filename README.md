# LankaRent

Rental directory marketplace for Sri Lanka. Customers browse gear, compare providers, and contact providers directly (call/WhatsApp). No payments/bookings on-platform.

## Stack
- React 18 + Vite 5
- Tailwind v4 (`@tailwindcss/vite`)
- Framer Motion + GSAP + Lenis
- React Router 6

## Dev
```bash
npm install
npm run dev -- --port 5180 --strictPort --host 0.0.0.0
```

## Build
```bash
npm run build
npm run preview
```

## Environment
Copy `.env.example` to `.env` and set values as needed:

- `VITE_GA_ID` - optional GA4 measurement ID (`G-...`)
- `VITE_PLAUSIBLE_DOMAIN` - optional Plausible domain

Contact and List Gear forms use `mailto:` (no backend/Formspree).

## Deploy (Vercel)
`vercel.json` includes SPA rewrite to `index.html`.
- Build command: `npm run build`
- Output: `dist`
- Add env vars in Vercel project settings

## SEO / Launch checklist
- Update canonical/domain in `index.html`, `src/components/Seo.jsx`, `public/robots.txt`, `public/sitemap.xml`, `public/og-cover.svg` if not using `https://lankarent.vercel.app`.
- Verify provider phone/WhatsApp/hours before launch (public-sourced data).
- Add real social/contact details in Footer/Contact.
- Configure Formspree IDs and analytics ID.
