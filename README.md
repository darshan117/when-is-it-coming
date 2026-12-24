# When Is It Coming?

Fast food and restaurant expansion tracker.

## Features
- Status-first cards with logos, countdowns, and milestone progress
- City selector with local high-hype arrivals
- Nearby map: enter a location or use your position to find restaurants such as the closest Taco Bell
- Menu comparison across countries, with exclusive items, local twists, missing items, and verified photos where they exist
- Shareable links for a specific menu comparison or upcoming opening
- Filters for status, origin region, and category
- Verified news links on rumored, announced, and coming-soon stories
- Brand and country pages for the full catalog

## Google Maps
The nearby map reads `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`.

1. Create a Google Maps key
2. Enable Maps JavaScript API, Places API, and Geocoding API
3. Restrict the key by HTTP referrer
4. Set `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in Vercel and rebuild

If the key is missing, the map page stays usable with an OpenStreetMap fallback and Google Maps search links. The page labels that fallback clearly.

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
2. Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` if you want the Google map
3. Deploy

Data is currently in `src/lib/data.ts` for zero-cost. Bot can update it via PRs.
