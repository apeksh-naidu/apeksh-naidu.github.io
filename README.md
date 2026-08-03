# Apeksh Naidu Portfolio

Personal portfolio website built with React + Vite.

## Tech stack

- React 19
- Vite 8
- ESLint 10 (flat config)

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
  App.jsx       # Main app shell and section rendering
  App.css       # Component and layout styles
  main.jsx      # React entrypoint
  index.css     # Global styles and font imports
public/
  assets/
    projects/   # Project gallery images
```

## Routing notes

This project currently uses lightweight path-based UI switching in `App.jsx` (no React Router yet):

- `/` -> landing page
- `/portfolio` -> portfolio page

Internal navigation is handled client-side for smooth transitions, while preserving normal browser back/forward behavior.

## Deployment notes

- Vite `base` is set to `/` for root-domain hosting.
- Ensure your hosting platform serves `index.html` for app routes (for example, `/portfolio`) so deep links work after refresh.
