# Growth with Pushti

Portfolio site for Pushti V., a senior AI full stack developer on Upwork. Every call to action points to the Upwork profile, and the page carries no email, phone or contact form.

Built with Next.js (App Router), TypeScript and plain CSS. Light and dark themes use the Upwork green palette and switch with the sun/moon button in the top bar.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit content

All text lives in `src/lib/site.ts` (projects, reviews, jobs, traits, Upwork link). Larger copy blocks sit in the matching component under `src/components/`. Colours are the CSS variables at the top of `src/app/globals.css`.

## Sections

Hero with draggable tiles, verified trust strip, scroll-driven cards, pillars, outcomes, statement, selected work, client reviews, track record, how I work, why it is safe to hire me, proof stats, FAQ, final call to action.

Animations respect `prefers-reduced-motion`.
