# Arghyadip Pakhira · Portfolio

Portfolio for Arghyadip Pakhira, a full-stack developer working across applied AI, web applications, and data systems.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` for production output and `npm run preview` to serve that build locally. The site runs without environment variables.

Update project descriptions, categories, technologies, and links in `src/projects.ts`. The project cards and keyboard explorer share that catalog. Open the explorer with Ctrl+K or ⌘K.

The existing article routes are served by React Router. `vercel.json` maps direct visits to those routes to the Vite entry point.
