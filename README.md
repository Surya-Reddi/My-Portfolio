# Surya Prasad: Portfolio

Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript. Fully static, deploys to Vercel with zero configuration.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Update content

All copy and links live in [`src/lib/content.ts`](src/lib/content.ts): experience, projects, skills, education, contact details.
Components contain no copy. To add a project, add an object to `projects`; to show a resume button, drop a PDF in `public/`
and set `links.resume` (for example `"/resume.pdf"`).

## Design system

Tokens (colours, fonts) are defined in [`src/app/globals.css`](src/app/globals.css). Fonts (Bricolage Grotesque, Geist, Geist Mono)
are self-hosted from `src/fonts` via `next/font/local`, so there are no runtime requests to Google Fonts.

## Deploy to Vercel

The repo is already connected to Vercel, so pushing to `main` triggers a deployment:

```bash
git add -A
git commit -m "Redesign portfolio"
git push origin main
```

Or from the CLI: `npx vercel --prod`.
