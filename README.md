# Trkhoaa

Personal website introducing Trkhoaa's projects and digital creations.

## Tech stack

- React
- Vite
- React Router
- Lucide React
- Mobile-first CSS with a separate desktop responsive layer
- Automatic Light/Dark theme based on the visitor's device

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

Reusable interface elements are grouped in `src/components/shared/`:

- `MenuIcon.jsx`: animated menu trigger and shared navigation drawer
- `LetterCascade.jsx`: cascading letter entrance animation for the Trkhoaa wordmark
- `ScrollReveal.jsx`: one-way, word-by-word reveal; revealed words remain visible when scrolling upward
- `Navbar.jsx` and `Footer.jsx`: shared site header and footer used by every route

All routes use `src/layouts/MainLayout.jsx`. Page components are grouped in their own folders under `src/pages/`, including `about/`, `privacy/`, and `terms/`.

Responsive styles are deliberately split:

- `src/styles/responsive/mobile.css`: mobile-first layout
- `src/styles/responsive/desktop.css`: desktop overrides, ready to expand later

The Light/Dark theme follows the visitor's device preference. Motion effects respect the reduced-motion accessibility setting.

## Routes

- `/`
- `/bots`
- `/about`
- `/privacy-policy`
- `/terms-of-service`

The project is configured for Vercel SPA routing through `vercel.json`.
