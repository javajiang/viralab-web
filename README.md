# Viralab Frontend

English frontend prototype for discovering, analyzing, and recreating viral videos with AI.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run build
npm audit --omit=dev
```

## Vercel deployment

After authenticating the Vercel CLI:

```bash
vercel login
vercel
```

Use `vercel --prod` only when the preview deployment has been approved.

## Current scope

- CreatoK-inspired dark English homepage
- Prompt or TikTok URL composer
- Staggered single-row viral video showcase
- Filterable trend cards
- Viral video analysis preview
- Product video workspace placeholder
- AI model and blog conversion sections
- Responsive desktop and mobile layouts
- Metadata, Open Graph, robots, and sitemap foundations

Backend integrations, authentication, real trend data, and AI generation are intentionally represented as frontend placeholders.
