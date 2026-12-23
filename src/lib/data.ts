export type ExpansionStatus = 'open' | 'announced' | 'rumored' | 'closed' | 'coming_soon';

export interface CountryExpansion {
  country: string;
  code: string;
  status: ExpansionStatus;
  firstOpened?: string;
  locations?: number;
  firstLocation?: string;
  menuQuirks?: string;
  notes?: string;
}

export interface Brand {
  slug: string;
  name: string;
  category: string;
  founded: number;
  headquarters: string;
  globalLocations: number;
  countriesCount: number;
  color: string;
  description: string;
  expansions: CountryExpansion[];
}

export const brands: Brand[] = [
  {
    slug: 'taco-bell',
    name: 'Taco Bell',
    category: 'Mexican-inspired',
    founded: 1962,
    headquarters: 'Irvine, California',
    globalLocations: 9030,
    countriesCount: 38,
    color: '#6B2D91',
    description: 'The Mexican-inspired fast food chain expanding aggressively internationally.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1962', locations: 7700, firstLocation: 'Downey, CA' },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2010', locations: 100, notes: 'Strong presence with Burman Group' },
      { country: 'Germany', code: 'DE', status: 'coming_soon', notes: 'First locations planned 2026' },
    ],
  },
  // Full data in local project — expand as needed
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export function getRecentExpansions() {
  return brands.flatMap((b) =>
    b.expansions.map((e) => ({ ...e, brand: b.name, brandSlug: b.slug, color: b.color }))
  ).slice(0, 12);
}
