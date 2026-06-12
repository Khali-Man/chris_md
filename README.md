# Chris's Mobile Car Detailing Services — Website

A premium, fully responsive marketing site for a mobile car detailing
business, built with **React + Vite + Tailwind CSS + Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # preview the production build locally
```

The production-ready static site will be in the `dist/` folder — this
can be deployed to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or
any static host.

## Project structure

```
src/
  components/        Reusable UI components, one per section/feature
  data/               Content & configuration (edit these to update the site)
  index.css           Tailwind layers + shared utility classes
  App.jsx             Page composition (order of sections)
  main.jsx            React entry point
public/
  images/             Vehicle photography used across the site
  favicon.svg         CMD badge favicon
```

## Things to update before going live

All editable content lives in `src/data/`:

1. **`src/data/siteConfig.js`** — the most important file.
   - `phone.display` / `phone.href` — replace with the real business
     phone number (the `href` should be `tel:+61XXXXXXXXX`).
   - `email` — replace with the real business email.
   - `address`, `serviceArea`, `hours`, `social` — adjust as needed.
   - `mapEmbedSrc` — already points at the business address found from
     the supplied Google Maps link (12 Cameray St, East Devonport TAS
     7310). You can swap this for a Google Maps "Embed a map" iframe
     `src` URL for more control (zoom level, marker style, etc.).

2. **`src/data/reviews.js`** — Google reviews used in the testimonial
   slider. Two reviews were truncated in the supplied screenshots and
   have been lightly completed for readability — replace with the
   exact full text from Google whenever convenient.

3. **`src/data/services.js`** — service names, descriptions and
   feature bullet points.

4. **`src/data/gallery.js`** — gallery images, titles, categories and
   captions. Add more entries here as new before/after photos become
   available — the grid and lightbox both read from this file.

5. **`src/data/process.js`** — the 4-step "How It Works" process.

6. **`src/components/Contact.jsx`** — the contact form currently shows
   a success state on submit but does **not** send data anywhere yet.
   Wire up the `handleSubmit` function to a form backend such as
   [Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/forms/setup/),
   or a custom API endpoint.

## Before & after slider

`src/components/BeforeAfterSlider.jsx` is a draggable comparison
widget. It currently demonstrates the effect using one photo with a
CSS filter standing in for the "before" state. When real before/after
photo pairs of the same vehicle are available, pass them as
`beforeSrc` / `afterSrc` and remove the `beforeFilter` prop.

## Design system

- **Colors**: deep charcoal / matte black (`ink-*`), metallic silver
  (`silver-*`), and a subtle steel-blue undertone (`steel-*`) used in
  ambient glows and gradients — defined in `tailwind.config.js`.
- **Type**: "Space Grotesk" for headings, "Inter" for body text, and
  "IBM Plex Mono" for small labels/eyebrows — loaded via Google Fonts
  in `index.html`.
- **Logo**: `src/components/Logo.jsx` is a custom "CMD" badge mark
  (chrome-gradient monogram) used as the site's logo since the
  business doesn't yet have a formal logo. Swap this component out if
  a real logo is designed later.

## Accessibility & performance notes

- All interactive elements have visible focus states.
- `prefers-reduced-motion` is respected — animations are disabled for
  users who request reduced motion.
- Images use `loading="lazy"` where appropriate and are pre-compressed
  for the web.
