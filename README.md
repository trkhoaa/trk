# Trkhoaa

Official website introducing Trkhoaa's Discord bots.

## Tech stack

- React
- Vite
- React Router
- Lucide React
- CSS design system with Light/Dark themes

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

Shared interface elements live in `src/components` and are assembled once in `src/layouts/MainLayout.jsx`.

- `Navbar.jsx`: shared top navigation
- `Footer.jsx`: shared footer
- `ThemeContext.jsx`: global Light/Dark theme
- `pages/`: route-level pages
- `data/`: product data

The project is configured for Vercel SPA routing through `vercel.json`.
