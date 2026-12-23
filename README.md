# When Is It Coming?

Fast food & brand expansion tracker.

## Features
- Country & city-based tracking
- Personalized nearby suggestions
- Free deployment on Vercel
- Managed by Expansion Tracker Bot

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
