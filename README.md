# Trkhoaa

Personal website introducing Trkhoaa's projects and digital creations.

## Tech stack

- React
- Vite
- React Router
- Lucide React
- CSS design system with automatic device Light/Dark theme

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Architecture

Reusable interface components are grouped in `src/components/shared/`:

- `MenuIcon.jsx`: shared menu icon button
- `TypewriterText.jsx`: reusable typing animation
- `HomeHeader.jsx`: home header composed from shared components
- `ScrollReveal.jsx`: reusable word-by-word scroll reveal
- `Navbar.jsx` and `Footer.jsx`: shared layout elements for inner pages

The home page has its own layout and intentionally does not render the inner-page navigation or footer. Other routes use `src/layouts/MainLayout.jsx`.

The Light/Dark theme follows the visitor's device preference. The scroll effects respect the reduced-motion accessibility setting.

The project is configured for Vercel SPA routing through `vercel.json`.
