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

export interface City {
  slug: string;
  name: string;
  country: string;
  code: string;
}

export const cities: City[] = [
  { slug: 'new-york', name: 'New York', country: 'United States', code: 'US' },
  { slug: 'los-angeles', name: 'Los Angeles', country: 'United States', code: 'US' },
  { slug: 'chicago', name: 'Chicago', country: 'United States', code: 'US' },
  { slug: 'toronto', name: 'Toronto', country: 'Canada', code: 'CA' },
  { slug: 'london', name: 'London', country: 'United Kingdom', code: 'GB' },
  { slug: 'cologne', name: 'Cologne', country: 'Germany', code: 'DE' },
  { slug: 'berlin', name: 'Berlin', country: 'Germany', code: 'DE' },
  { slug: 'paris', name: 'Paris', country: 'France', code: 'FR' },
  { slug: 'madrid', name: 'Madrid', country: 'Spain', code: 'ES' },
  { slug: 'mumbai', name: 'Mumbai', country: 'India', code: 'IN' },
  { slug: 'bengaluru', name: 'Bengaluru', country: 'India', code: 'IN' },
  { slug: 'tokyo', name: 'Tokyo', country: 'Japan', code: 'JP' },
  { slug: 'sydney', name: 'Sydney', country: 'Australia', code: 'AU' },
  { slug: 'dubai', name: 'Dubai', country: 'United Arab Emirates', code: 'AE' },
  { slug: 'mexico-city', name: 'Mexico City', country: 'Mexico', code: 'MX' },
  { slug: 'sao-paulo', name: 'São Paulo', country: 'Brazil', code: 'BR' },
];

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
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1986', locations: 140, firstLocation: 'London' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2008', locations: 140, firstLocation: 'Madrid' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1979', locations: 160 },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '1981', locations: 40 },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2015', locations: 20, firstLocation: 'Tokyo' },
      {
        country: 'Germany',
        code: 'DE',
        status: 'open',
        firstOpened: '2026-10-03',
        firstLocation: 'Hohenzollernring 50, Cologne',
        notes: 'First Germany location opened Oct 3, 2026',
      },
      { country: 'France', code: 'FR', status: 'coming_soon', notes: 'Return to France discussed for 2027' },
    ],
  },
  {
    slug: 'mcdonalds',
    name: "McDonald's",
    category: 'Burgers',
    founded: 1940,
    headquarters: 'Chicago, Illinois',
    globalLocations: 43000,
    countriesCount: 100,
    color: '#DA291C',
    description: 'The largest burger chain in the world, with restaurants in more than 100 countries.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1940', locations: 13500, firstLocation: 'San Bernardino, CA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1967', locations: 1400 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1974', locations: 1450, firstLocation: 'Woolwich, London' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '1971', locations: 1400, firstLocation: 'Munich' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '1979', locations: 1500 },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '1981', locations: 500 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '1996', locations: 400, firstLocation: 'New Delhi' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1971', locations: 2900, firstLocation: 'Tokyo' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '1971', locations: 1000 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '1994', locations: 200 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '1985', locations: 350 },
      { country: 'Brazil', code: 'BR', status: 'open', firstOpened: '1979', locations: 1100 },
    ],
  },
  {
    slug: 'starbucks',
    name: 'Starbucks',
    category: 'Coffee',
    founded: 1971,
    headquarters: 'Seattle, Washington',
    globalLocations: 40000,
    countriesCount: 80,
    color: '#00704A',
    description: 'The Seattle coffee chain with a dense global cafe network and a large licensed-store footprint.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1971', locations: 16000, firstLocation: 'Pike Place, Seattle' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1987', locations: 1400, firstLocation: 'Vancouver' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1998', locations: 1000 },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2002', locations: 160, firstLocation: 'Berlin' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2004', locations: 80, firstLocation: 'Paris' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2002', locations: 140 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2012', locations: 400, firstLocation: 'Mumbai' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1996', locations: 1900, firstLocation: 'Tokyo' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2000', locations: 70 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '1999', locations: 200 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2002', locations: 800 },
      { country: 'Brazil', code: 'BR', status: 'open', firstOpened: '2006', locations: 150, firstLocation: 'São Paulo' },
    ],
  },
  {
    slug: 'kfc',
    name: 'KFC',
    category: 'Fried chicken',
    founded: 1952,
    headquarters: 'Louisville, Kentucky',
    globalLocations: 30000,
    countriesCount: 145,
    color: '#E4002B',
    description: 'The fried-chicken chain that became one of the first American fast-food brands to scale worldwide.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1952', locations: 3700, firstLocation: 'Salt Lake City, UT' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1953', locations: 650 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1965', locations: 1000, firstLocation: 'Preston' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '1968', locations: 200 },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '1991', locations: 350 },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '1970', locations: 150 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '1995', locations: 900, firstLocation: 'Bengaluru' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1970', locations: 1100 },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '1968', locations: 800 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '1975', locations: 150 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '1963', locations: 400 },
      { country: 'Brazil', code: 'BR', status: 'open', firstOpened: '1973', locations: 50 },
    ],
  },
  {
    slug: 'chipotle',
    name: 'Chipotle',
    category: 'Mexican grill',
    founded: 1993,
    headquarters: 'Newport Beach, California',
    globalLocations: 3700,
    countriesCount: 6,
    color: '#A81612',
    description: 'A fast-casual Mexican grill that is still early in its international expansion.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1993', locations: 3500, firstLocation: 'Denver, CO' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2008', locations: 50, firstLocation: 'Toronto' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2010', locations: 20, firstLocation: 'London' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2012', locations: 8, firstLocation: 'Paris' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2023', locations: 5, firstLocation: 'Frankfurt' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2022', locations: 6, firstLocation: 'Dubai' },
      { country: 'India', code: 'IN', status: 'rumored', notes: 'No confirmed India entry yet' },
      { country: 'Japan', code: 'JP', status: 'coming_soon', notes: 'Asia expansion under evaluation' },
    ],
  },
  {
    slug: 'five-guys',
    name: 'Five Guys',
    category: 'Burgers',
    founded: 1986,
    headquarters: 'Alexandria, Virginia',
    globalLocations: 1800,
    countriesCount: 25,
    color: '#ED174F',
    description: 'A made-to-order burger chain that has grown steadily across Europe, the Middle East, and Asia.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1986', locations: 1500, firstLocation: 'Arlington, VA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2011', locations: 30 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2013', locations: 160, firstLocation: 'London' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2017', locations: 20, firstLocation: 'Frankfurt' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2016', locations: 25, firstLocation: 'Paris' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2014', locations: 20, firstLocation: 'Madrid' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2014', locations: 15, firstLocation: 'Dubai' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2021', locations: 8, firstLocation: 'Sydney' },
      { country: 'India', code: 'IN', status: 'announced', notes: 'Franchise talks reported for major metros' },
      { country: 'Japan', code: 'JP', status: 'coming_soon', notes: 'Tokyo opening targeted' },
    ],
  },
  {
    slug: 'shake-shack',
    name: 'Shake Shack',
    category: 'Burgers',
    founded: 2004,
    headquarters: 'New York, New York',
    globalLocations: 550,
    countriesCount: 20,
    color: '#3E7C17',
    description: 'The New York burger chain that started in Madison Square Park and now operates licensed shops worldwide.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2004', locations: 300, firstLocation: 'Madison Square Park, New York' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2013', locations: 20, firstLocation: 'London' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2015', locations: 15, firstLocation: 'Tokyo' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2011', locations: 12, firstLocation: 'Dubai' },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2019', locations: 10, firstLocation: 'Mexico City' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2023', locations: 4, firstLocation: 'Toronto' },
      { country: 'Germany', code: 'DE', status: 'announced', notes: 'Germany market entry announced' },
      { country: 'India', code: 'IN', status: 'rumored', notes: 'No confirmed India restaurants yet' },
      { country: 'Australia', code: 'AU', status: 'coming_soon', notes: 'Australia license in discussion' },
    ],
  },
  {
    slug: 'in-n-out',
    name: 'In-N-Out Burger',
    category: 'Burgers',
    founded: 1948,
    headquarters: 'Irvine, California',
    globalLocations: 420,
    countriesCount: 1,
    color: '#E31837',
    description: 'The California burger chain that has stayed almost entirely domestic while fans keep asking when it will travel.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1948', locations: 420, firstLocation: 'Baldwin Park, CA' },
      { country: 'Canada', code: 'CA', status: 'rumored', notes: 'No confirmed Canadian restaurants' },
      { country: 'United Kingdom', code: 'GB', status: 'rumored', notes: 'Frequent fan requests, no announced sites' },
      { country: 'Japan', code: 'JP', status: 'rumored', notes: 'Pop-up demand, no permanent plan' },
      { country: 'Australia', code: 'AU', status: 'rumored', notes: 'No announced Australia entry' },
      { country: 'Germany', code: 'DE', status: 'rumored', notes: 'No announced Germany entry' },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}

export function getRecentExpansions() {
  return brands
    .flatMap((b) =>
      b.expansions.map((e) => ({ ...e, brand: b.name, brandSlug: b.slug, color: b.color })),
    )
    .sort((a, b) => {
      const aDate = isoDate(a.firstOpened);
      const bDate = isoDate(b.firstOpened);
      if (aDate || bDate) return (bDate ?? '').localeCompare(aDate ?? '');
      return statusRank(a.status) - statusRank(b.status);
    })
    .slice(0, 12);
}

export function getCountries() {
  const map = new Map<string, { code: string; country: string; openCount: number; trackedCount: number }>();

  for (const brand of brands) {
    for (const expansion of brand.expansions) {
      const current = map.get(expansion.code) ?? {
        code: expansion.code,
        country: expansion.country,
        openCount: 0,
        trackedCount: 0,
      };
      current.trackedCount += 1;
      if (expansion.status === 'open') current.openCount += 1;
      map.set(expansion.code, current);
    }
  }

  return [...map.values()].sort((a, b) => a.country.localeCompare(b.country));
}

export function getCountry(code: string) {
  const normalized = code.toUpperCase();
  const expansions = brands.flatMap((brand) =>
    brand.expansions
      .filter((expansion) => expansion.code === normalized)
      .map((expansion) => ({
        ...expansion,
        brand: brand.name,
        brandSlug: brand.slug,
        color: brand.color,
        category: brand.category,
      })),
  );

  if (expansions.length === 0) return undefined;

  return {
    code: normalized,
    country: expansions[0].country,
    expansions,
  };
}

export function getNearbyForCountry(code: string) {
  const normalized = code.toUpperCase();
  return brands
    .map((brand) => {
      const expansion = brand.expansions.find((item) => item.code === normalized);
      return expansion
        ? {
            brand,
            expansion,
          }
        : null;
    })
    .filter((item): item is { brand: Brand; expansion: CountryExpansion } => item !== null)
    .sort((a, b) => statusRank(a.expansion.status) - statusRank(b.expansion.status));
}

function isoDate(value?: string) {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

function statusRank(status: ExpansionStatus) {
  switch (status) {
    case 'coming_soon':
      return 0;
    case 'announced':
      return 1;
    case 'rumored':
      return 2;
    case 'open':
      return 3;
    case 'closed':
      return 4;
  }
}
