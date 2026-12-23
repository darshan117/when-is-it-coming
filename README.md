# When Is It Coming?

Fast food and restaurant expansion tracker.

## Features
- Status-first cards with logos, countdowns, and milestone progress
- City selector with local high-hype arrivals
- Filters for status, origin region, and category
- Verified news links on rumored, announced, and coming-soon stories
- Brand and country pages for the full catalog

## Local development
```bash
npm install
npm run dev
```

## Checks
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy
1. Connect this repo to Vercel
2. Deploy (free tier works perfectly)
3. No extra servers needed

Data is currently in `src/lib/data.ts` for zero-cost. Bot can update it via PRs.
