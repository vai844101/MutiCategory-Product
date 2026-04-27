# Dynamic Multi-Category Catalog

Responsive catalog assignment built with Next.js App Router and custom CSS. The home screen groups products by category, while each detail page renders every property dynamically from the shared `data.json` structure.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Project Structure

- `data.json`: source dataset provided for the assignment
- `src/app/page.js`: category overview home screen
- `src/app/item/[slug]/page.js`: dynamic item detail route
- `src/lib/catalog.js`: data shaping, grouping, and slug helpers
- `PRD.md`: concise product requirements document

## Vercel Deployment

```bash
npm run build
npx vercel
```

For a production deployment:

```bash
npx vercel --prod
```
