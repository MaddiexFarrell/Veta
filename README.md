# Veta

Marketing website / landing page for **Veta** (working name).

Built with [Vite](https://vite.dev/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS v4](https://tailwindcss.com/).

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build locally
```

## Project structure

```
index.html                # HTML entry, meta tags, fonts
src/
  main.tsx                # React entry
  index.css              # Tailwind import + theme tokens
  App.tsx                # Page composition
  components/
    Navbar.tsx           # Sticky nav + mobile menu
    Hero.tsx             # Hero section + product mock
    Logos.tsx            # Social proof logo strip
    Features.tsx         # Feature grid
    HowItWorks.tsx       # 3-step how-it-works
    Testimonials.tsx     # Customer quotes
    Pricing.tsx          # Pricing tiers
    FAQ.tsx              # Accordion FAQ
    CTA.tsx              # Email capture call-to-action
    Footer.tsx           # Footer + social links
    Logo.tsx             # Brand mark (SVG)
```

## Customizing the brand

- Brand colors and fonts live as theme tokens in `src/index.css` (`@theme`).
- Copy/content is inline within each component in `src/components/`.
- Replace the placeholder `Logo` and `public/favicon.svg` with final brand assets.

> Note: "Veta" is a working name — update the name in `Navbar.tsx`, `Footer.tsx`, `index.html`, and this README once finalized.
