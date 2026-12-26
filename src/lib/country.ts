import {
  brands,
  cities,
  getFeedItems,
  getNearbyForCountry,
  type Brand,
  type FeedItem,
  type OriginRegion,
} from '@/lib/data';

export interface CountryFraming {
  eyebrow: string;
  title: string;
  body: string;
  highlightRegions: OriginRegion[];
}

export interface CountryBrief {
  code: string;
  country: string;
  open: FeedItem[];
  openingNext: FeedItem[];
  missing: Brand[];
  framing: CountryFraming;
}

const FRAMING: Record<string, Omit<CountryFraming, 'eyebrow'> & { eyebrow?: string }> = {
  IN: {
    title: 'India is watching the big US and European chains that still have not landed.',
    body: 'Start with what is already open, then the dated or announced arrivals, then the tracked global names with no open India listing.',
    highlightRegions: ['US', 'Europe'],
  },
  US: {
    title: 'The home brands are already here. The curiosity is international and Asian chains still arriving.',
    body: 'US visitors usually care about Japanese, Korean, Filipino, and other standout international names, plus any remaining first US restaurants.',
    highlightRegions: ['Japan', 'Global', 'Europe'],
  },
  GB: {
    title: 'London and the rest of the UK are waiting on US cult chicken and Japanese conveyor-belt names.',
    body: 'See what already opened, what has a confirmed UK site, and which tracked chains still have no open UK listing.',
    highlightRegions: ['US', 'Japan'],
  },
  JP: {
    title: 'Tokyo already has the home brands. The scan is US burgers, chicken, and any remaining debuts.',
    body: 'Japan visitors can check what is already local, then the announced entries such as Five Guys.',
    highlightRegions: ['US', 'Europe'],
  },
  AU: {
    title: 'Australia just got CoCo Ichibanya in Melbourne. Jollibee is the next announced arrival.',
    body: 'See the fresh Melbourne landing, then the remaining announced names and any tracked chains with no open Australia listing.',
    highlightRegions: ['Japan', 'Global', 'US'],
  },
  PY: {
    title: 'Asunción is counting down to Taco Bell at Paseo La Galería.',
    body: 'Paraguay’s next dated opening is the first Taco Bell, planned for 6 January 2027.',
    highlightRegions: ['US'],
  },
  TH: {
    title: 'Bangkok is waiting on Kura Sushi at Central Ladprao, then a Marugame Udon return.',
    body: 'The dated Thailand opening is Kura Sushi on 14 January 2027.',
    highlightRegions: ['Japan'],
  },
  DE: {
    title: 'Germany just got Taco Bell back. The next wave is US chicken and Japanese ramen.',
    body: 'See the recent German landings, then Ippudo and any other tracked names still marked as arriving.',
    highlightRegions: ['US', 'Japan'],
  },
  AE: {
    title: 'Dubai is watching Taco Bell’s announced return, plus Japanese and US names that still travel fast.',
    body: 'See what is already open in the UAE, then the announced Taco Bell return.',
    highlightRegions: ['Japan', 'US', 'Europe'],
  },
};

export function countryFraming(code: string, country: string): CountryFraming {
  const preset = FRAMING[code];
  if (preset) {
    return {
      eyebrow: preset.eyebrow ?? `For ${country}`,
      title: preset.title,
      body: preset.body,
      highlightRegions: preset.highlightRegions,
    };
  }

  const city = cities.find((item) => item.code === code);
  return {
    eyebrow: `For ${country}`,
    title: `What is already open in ${country}, what is opening next, and which tracked chains still have no open listing.`,
    body: city?.vibe ?? `This view uses the tracker’s country records for ${country}. A missing open listing is a prompt to check the brand page.`,
    highlightRegions: city?.highlightRegions ?? ['US', 'Europe', 'Japan', 'Global'],
  };
}

export function getCountryBrief(code: string): CountryBrief | undefined {
  const nearby = getNearbyForCountry(code);
  if (nearby.length === 0) return undefined;

  const country = nearby[0].expansion.country;
  const items = nearby.map(({ brand, expansion }) => ({
    ...expansion,
    brand: brand.name,
    brandSlug: brand.slug,
    color: brand.color,
    logo: brand.logo,
    category: brand.category,
    originRegion: brand.originRegion,
  })) satisfies FeedItem[];

  const open = items.filter((item) => item.status === 'open');
  const openingNext = items
    .filter((item) => item.status !== 'open' && item.status !== 'closed')
    .sort((a, b) => {
      const aDate = a.targetDate && /^\d{4}-\d{2}-\d{2}$/.test(a.targetDate) ? a.targetDate : '9999';
      const bDate = b.targetDate && /^\d{4}-\d{2}-\d{2}$/.test(b.targetDate) ? b.targetDate : '9999';
      if (aDate !== bDate) return aDate.localeCompare(bDate);
      return a.brand.localeCompare(b.brand);
    });

  const openSlugs = new Set(open.map((item) => item.brandSlug));
  const missing = brands
    .filter((brand) => !openSlugs.has(brand.slug))
    .filter((brand) => isMissingCandidate(brand, code))
    .sort((a, b) => b.globalLocations - a.globalLocations)
    .slice(0, 8);

  return {
    code: code.toUpperCase(),
    country,
    open,
    openingNext,
    missing,
    framing: countryFraming(code.toUpperCase(), country),
  };
}

export function trackedCountryOptions() {
  const map = new Map<string, string>();
  for (const item of getFeedItems()) {
    map.set(item.code, item.country);
  }
  return [...map.entries()]
    .map(([code, country]) => ({ code, country }))
    .sort((a, b) => a.country.localeCompare(b.country));
}

function isMissingCandidate(brand: Brand, code: string) {
  const expansion = brand.expansions.find((item) => item.code === code);
  if (expansion) return expansion.status !== 'open';
  return footprintLooksComplete(brand);
}

function footprintLooksComplete(brand: Brand) {
  const listedOpen = brand.expansions.filter((item) => item.status === 'open').length;
  return brand.countriesCount <= listedOpen + 2 || brand.expansions.length >= Math.min(brand.countriesCount, 10);
}
