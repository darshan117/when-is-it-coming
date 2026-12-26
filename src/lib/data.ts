export type ExpansionStatus = 'open' | 'announced' | 'rumored' | 'closed' | 'coming_soon';
export type OriginRegion = 'US' | 'Europe' | 'Japan' | 'Global';
export type ExpansionMilestone = 'rumored' | 'announced' | 'confirmed' | 'open';

export interface ExpansionSource {
  title: string;
  url: string;
  publisher: string;
  date?: string;
}

export interface CountryExpansion {
  country: string;
  code: string;
  status: ExpansionStatus;
  firstOpened?: string;
  targetDate?: string;
  locations?: number;
  firstLocation?: string;
  menuQuirks?: string;
  notes?: string;
  sources?: ExpansionSource[];
}

export interface Brand {
  slug: string;
  name: string;
  category: string;
  originRegion: OriginRegion;
  founded: number;
  headquarters: string;
  globalLocations: number;
  countriesCount: number;
  color: string;
  logo: string;
  description: string;
  expansions: CountryExpansion[];
}

export interface City {
  slug: string;
  name: string;
  country: string;
  code: string;
  vibe: string;
  highlightRegions: OriginRegion[];
}

export interface FeedItem extends CountryExpansion {
  brand: string;
  brandSlug: string;
  color: string;
  logo: string;
  category: string;
  originRegion: OriginRegion;
}

export const ORIGIN_LABELS: Record<OriginRegion, string> = {
  US: 'United States',
  Europe: 'Europe',
  Japan: 'Japan',
  Global: 'Asia / Global',
};

export const cities: City[] = [
  { slug: 'new-york', name: 'New York', country: 'United States', code: 'US', vibe: 'Japanese cult hits and European cafe names still feel like events here.', highlightRegions: ['Japan', 'Europe', 'Global'] },
  { slug: 'los-angeles', name: 'Los Angeles', country: 'United States', code: 'US', vibe: 'Watch for Japanese sushi, curry, and cream-puff names landing on the coasts.', highlightRegions: ['Japan', 'Global'] },
  { slug: 'chicago', name: 'Chicago', country: 'United States', code: 'US', vibe: 'The Midwest still treats a first Japanese or European opening as a destination.', highlightRegions: ['Japan', 'Europe'] },
  { slug: 'toronto', name: 'Toronto', country: 'Canada', code: 'CA', vibe: 'Toronto tracks US chicken, Mexican grill, and Japanese comfort-food arrivals.', highlightRegions: ['US', 'Japan'] },
  { slug: 'london', name: 'London', country: 'United Kingdom', code: 'GB', vibe: 'London is waiting on US cult chicken and Japanese conveyor-belt names.', highlightRegions: ['US', 'Japan'] },
  { slug: 'cologne', name: 'Cologne', country: 'Germany', code: 'DE', vibe: 'Germany just got Taco Bell back. The next wave is US chicken and Japanese ramen.', highlightRegions: ['US', 'Japan'] },
  { slug: 'berlin', name: 'Berlin', country: 'Germany', code: 'DE', vibe: 'Berlin is watching US fast-casual returns and Japanese debuts.', highlightRegions: ['US', 'Japan'] },
  { slug: 'paris', name: 'Paris', country: 'France', code: 'FR', vibe: 'Paris still has a Taco Bell-shaped hole, plus room for Japanese chains.', highlightRegions: ['US', 'Japan'] },
  { slug: 'madrid', name: 'Madrid', country: 'Spain', code: 'ES', vibe: 'Madrid just added JOE & THE JUICE. US chicken names are the next scan.', highlightRegions: ['US', 'Japan', 'Europe'] },
  { slug: 'mumbai', name: 'Mumbai', country: 'India', code: 'IN', vibe: 'Mumbai is primed for high-hype US and European arrivals.', highlightRegions: ['US', 'Europe'] },
  { slug: 'bengaluru', name: 'Bengaluru', country: 'India', code: 'IN', vibe: 'Bengaluru is tracking US wing chains and European cafe debuts.', highlightRegions: ['US', 'Europe'] },
  { slug: 'tokyo', name: 'Tokyo', country: 'Japan', code: 'JP', vibe: 'Tokyo already has the home brands. The curiosity is US burgers and chicken.', highlightRegions: ['US', 'Europe'] },
  { slug: 'sydney', name: 'Sydney', country: 'Australia', code: 'AU', vibe: 'Melbourne just got CoCo Ichibanya. Jollibee is the next announced Australia arrival.', highlightRegions: ['Japan', 'Global', 'US'] },
  { slug: 'melbourne', name: 'Melbourne', country: 'Australia', code: 'AU', vibe: 'Melbourne opened CoCo Ichibanya at 4 Blender Lane on 25 December 2026. Jollibee is still announced.', highlightRegions: ['Japan', 'Global'] },
  { slug: 'dubai', name: 'Dubai', country: 'United Arab Emirates', code: 'AE', vibe: 'Dubai is watching Taco Bell’s announced return, plus Japanese and US names that still travel fast.', highlightRegions: ['Japan', 'US', 'Europe'] },
  { slug: 'mexico-city', name: 'Mexico City', country: 'Mexico', code: 'MX', vibe: 'Mexico City just landed Chipotle, Crumbl, and Mixue. Raising Cane’s is next.', highlightRegions: ['US', 'Global'] },
  { slug: 'sao-paulo', name: 'São Paulo', country: 'Brazil', code: 'BR', vibe: 'São Paulo has Mixue. Shake Shack is the next licensed debut.', highlightRegions: ['US', 'Global'] },
  { slug: 'seoul', name: 'Seoul', country: 'South Korea', code: 'KR', vibe: 'Seoul just got Chipotle. Five Guys is already local, and Japan rights sit with the Korean operator.', highlightRegions: ['US', 'Japan'] },
  { slug: 'singapore', name: 'Singapore', country: 'Singapore', code: 'SG', vibe: 'Singapore is next for Chipotle, after Chick-fil-A and Bonchon already landed.', highlightRegions: ['US', 'Japan'] },
  { slug: 'warsaw', name: 'Warsaw', country: 'Poland', code: 'PL', vibe: 'Warsaw just got Taco Bell back after 33 years.', highlightRegions: ['US', 'Japan'] },
  { slug: 'rome', name: 'Rome', country: 'Italy', code: 'IT', vibe: 'Rome opened Wendy’s and Pret in the same November week.', highlightRegions: ['US', 'Europe'] },
  { slug: 'asuncion', name: 'Asunción', country: 'Paraguay', code: 'PY', vibe: 'Asunción is counting down to Taco Bell at Paseo La Galería.', highlightRegions: ['US'] },
  { slug: 'bangkok', name: 'Bangkok', country: 'Thailand', code: 'TH', vibe: 'Bangkok is waiting on Kura Sushi and a Marugame Udon return.', highlightRegions: ['Japan'] },
];

function source(title: string, url: string, publisher: string, date?: string): ExpansionSource {
  return date ? { title, url, publisher, date } : { title, url, publisher };
}

export const brands: Brand[] = [
  {
    slug: 'taco-bell',
    name: 'Taco Bell',
    category: 'Mexican-inspired',
    originRegion: 'US',
    founded: 1962,
    headquarters: 'Irvine, California',
    globalLocations: 9030,
    countriesCount: 38,
    color: '#6B2D91',
    logo: '/logos/taco-bell.svg',
    description: 'The Mexican-inspired chain is back in Germany and Poland, with Paraguay dated and a UAE return announced.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1962', locations: 7700, firstLocation: 'Downey, CA' },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2010', locations: 100, notes: 'Operated with Burman Hospitality' },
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
        notes: 'First Germany restaurant in the current return.',
        sources: [source('Deutschlandstart: erste Taco Bell Filiale in Köln eröffnet', 'https://www.meininger.de/gastronomie/konzepte/deutschlandstart-erste-taco-bell-filiale-koeln-eroeffnet', 'Meininger', '2026-10')],
      },
      {
        country: 'Poland',
        code: 'PL',
        status: 'open',
        firstOpened: '2026-11-24',
        firstLocation: 'Galeria Młociny, Warsaw',
        notes: 'Returned after a 33-year absence.',
        sources: [source('AmRest otworzył pierwszą restaurację Taco Bell w Polsce po 33 latach przerwy', 'https://www.horecabc.pl/amrest-otworzyl-pierwsza-restauracje-taco-bell-w-polsce-po-33-latach-przerwy/', 'HorecaBC', '2026-11-24')],
      },
      {
        country: 'Paraguay',
        code: 'PY',
        status: 'coming_soon',
        targetDate: '2027-01-06',
        firstLocation: 'Paseo La Galería, Asunción',
        notes: 'First Paraguay restaurant dated for 6 January 2027.',
        sources: [source('Taco Bell llega a Paraguay y abrirá su primer local el 6 de enero', 'https://www.venus.com.py/taco-bell-llega-a-paraguay-y-abrira-su-primer-local-el-6-de-enero-en-paseo-la-galeria', 'Venus Media', '2026')],
      },
      {
        country: 'France',
        code: 'FR',
        status: 'announced',
        notes: 'Named as one of nine new countries in the RING The Bell plan through 2030. No opening date yet.',
        sources: [source('Taco Bell unveils bold business strategy for a relentlessly innovative future', 'https://www.tacobell.com/newsroom/taco-bell-unveils-bold-business-strategy-for-relentlessly-innovative-future', 'Taco Bell Newsroom', '2025-03-04')],
      },
      {
        country: 'United Arab Emirates',
        code: 'AE',
        status: 'announced',
        firstLocation: 'Dubai, first market in the GCC return',
        notes: 'Americana Restaurants signed an exclusive deal to bring Taco Bell back after the 2012 exit. Opening date and exact site are still unannounced.',
        sources: [
          source('Taco Bell to return to UAE after 14 years as Americana Restaurants plans Gulf expansion', 'https://www.thenationalnews.com/business/markets/2026/08/30/taco-bell-to-return-to-uae-after-14-years-as-americana-restaurants-plans-gulf-expansion/', 'The National', '2026-08-30'),
          source('Taco Bell to return to UAE after 14 years; plans to expand to other GCC countries', 'https://www.khaleejtimes.com/uae/taco-bell-return-to-uae-gcc-expansion', 'Khaleej Times', '2026-08-30'),
        ],
      },
    ],
  },
  {
    slug: 'mcdonalds',
    name: "McDonald's",
    category: 'Burgers',
    originRegion: 'US',
    founded: 1940,
    headquarters: 'Chicago, Illinois',
    globalLocations: 43000,
    countriesCount: 100,
    color: '#DA291C',
    logo: '/logos/mcdonalds.svg',
    description: 'The largest burger chain in the world, already open across every city in this tracker.',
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
    originRegion: 'US',
    founded: 1971,
    headquarters: 'Seattle, Washington',
    globalLocations: 40000,
    countriesCount: 80,
    color: '#00704A',
    logo: '/logos/starbucks.svg',
    description: 'The Seattle coffee chain with a dense cafe network in every tracked metro.',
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
    originRegion: 'US',
    founded: 1952,
    headquarters: 'Louisville, Kentucky',
    globalLocations: 30000,
    countriesCount: 145,
    color: '#E4002B',
    logo: '/logos/kfc.svg',
    description: 'The fried-chicken giant that keeps adding small European markets, most recently Andorra.',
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
      {
        country: 'Andorra',
        code: 'AD',
        status: 'open',
        firstOpened: '2026-12-15',
        firstLocation: 'Carrer Comtes de Foix 10, Pas de la Casa',
        notes: 'Opened 15 December 2026 as KFC’s first Andorra restaurant.',
        sources: [source('KFC impulsa su expansión internacional con su desembarco en Andorra', 'https://forbes.es/ultima-hora/1089104/kfc-impulsa-su-expansion-internacional-con-su-desembarco-en-andorra/', 'Forbes España', '2026-12-15')],
      },
    ],
  },
  {
    slug: 'popeyes',
    name: 'Popeyes',
    category: 'Fried chicken',
    originRegion: 'US',
    founded: 1972,
    headquarters: 'Miami, Florida',
    globalLocations: 5400,
    countriesCount: 50,
    color: '#F15A22',
    logo: '/logos/popeyes.svg',
    description: 'Louisiana chicken that spent 2026 opening Ireland, Azerbaijan, and a first public Germany store.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1972', locations: 3000, firstLocation: 'New Orleans, LA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1984', locations: 400 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2021', locations: 70, firstLocation: 'London' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2019', locations: 80 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2022', locations: 20, firstLocation: 'New Delhi' },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2021', locations: 40 },
      {
        country: 'Ireland',
        code: 'IE',
        status: 'open',
        firstOpened: '2026-06-06',
        firstLocation: 'Blanchardstown, Dublin',
        locations: 6,
        notes: 'First Ireland restaurant opened 6 June 2026.',
        sources: [source('US fast food giant Popeyes latest global franchise to launch in Ireland', 'https://www.irishexaminer.com/business/companies/arid-41843583.html', 'Irish Examiner', '2026-05-12')],
      },
      {
        country: 'Azerbaijan',
        code: 'AZ',
        status: 'open',
        firstOpened: '2026-02-27',
        firstLocation: 'Crescent Mall, Baku',
        notes: 'First Azerbaijan restaurant, with a 20-store plan.',
        sources: [source('Popeyes enters Azerbaijan with Crescent Mall restaurant', 'https://retailemea.com/news/popeyes-opens-first-azerbaijan-restaurant-at-crescent-mall/', 'Retail EMEA', '2026-02-27')],
      },
      {
        country: 'Germany',
        code: 'DE',
        status: 'open',
        firstOpened: '2026-05-04',
        firstLocation: 'Düsseldorf Airport',
        notes: 'First public Germany restaurant; earlier sites were on US bases.',
        sources: [source('Flughafen Düsseldorf: Popeyes-Filiale hat eröffnet', 'https://www.nrz.de/lokales/duesseldorf/article412000913/flughafen-duesseldorf-popeyes-filiale-hat-eroeffnet-das-kosten-die-speisen.html', 'NRZ', '2026-05-15')],
      },
    ],
  },
  {
    slug: 'five-guys',
    name: 'Five Guys',
    category: 'Burgers',
    originRegion: 'US',
    founded: 1986,
    headquarters: 'Alexandria, Virginia',
    globalLocations: 1800,
    countriesCount: 29,
    color: '#ED174F',
    logo: '/logos/five-guys.svg',
    description: 'Made-to-order burgers already across Europe and Korea, with Japan rights sitting in Seoul.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1986', locations: 1500, firstLocation: 'Arlington, VA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2011', locations: 30 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2013', locations: 160, firstLocation: 'London' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2017', locations: 20, firstLocation: 'Frankfurt' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2016', locations: 25, firstLocation: 'Paris' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2014', locations: 20, firstLocation: 'Madrid' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2014', locations: 15, firstLocation: 'Dubai' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2021', locations: 8, firstLocation: 'Sydney' },
      { country: 'South Korea', code: 'KR', status: 'open', firstOpened: '2023', locations: 10, firstLocation: 'Gangnam, Seoul' },
      {
        country: 'Japan',
        code: 'JP',
        status: 'announced',
        notes: 'FG Korea holds Japan rights. H&Q Korea’s December 2026 deal earmarks capital for the Japan entry.',
        sources: [source('H&Q Korea to acquire Five Guys Korea, with Japan entry in view', 'https://biz.chosun.com/en/en-finance/2026/12/10/PVLYNGNQ7BG3JJLEYYFSQUUZAA/', 'Chosun Biz', '2026-12-10')],
      },
      {
        country: 'Portugal',
        code: 'PT',
        status: 'announced',
        notes: 'Five Guys Spain’s managing director said the chain expects to land in Portugal before the end of 2027, with a historic-center flagship in view.',
        sources: [source('Diez años de Five Guys en España: prepara el salto a Portugal', 'https://www.elmundo.es/economia/empresas/2026/11/11/6aedb58021efa08c348b4578.html', 'El Mundo', '2026-11-11')],
      },
    ],
  },
  {
    slug: 'chipotle',
    name: 'Chipotle',
    category: 'Mexican grill',
    originRegion: 'US',
    founded: 1993,
    headquarters: 'Newport Beach, California',
    globalLocations: 3700,
    countriesCount: 10,
    color: '#A81612',
    logo: '/logos/chipotle.svg',
    description: 'Fast-casual Mexican grill that opened Mexico, Saudi Arabia, and Korea in 2026, with Singapore next.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1993', locations: 3500, firstLocation: 'Denver, CO' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2008', locations: 50, firstLocation: 'Toronto' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2010', locations: 20, firstLocation: 'London' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2012', locations: 8, firstLocation: 'Paris' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2023', locations: 5, firstLocation: 'Frankfurt' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2022', locations: 6, firstLocation: 'Dubai' },
      {
        country: 'Mexico',
        code: 'MX',
        status: 'open',
        firstOpened: '2026-07-16',
        firstLocation: 'San Pedro Garza García, Nuevo León',
        sources: [source('Chipotle enters Mexico with first restaurant in Nuevo León', 'https://newsroom.chipotle.com/2026-07-13-CHIPOTLE-ENTERS-MEXICO-WITH-FIRST-RESTAURANT-IN-NUEVO-LEON', 'Chipotle Newsroom', '2026-07-13')],
      },
      {
        country: 'Saudi Arabia',
        code: 'SA',
        status: 'open',
        firstOpened: '2026-08-27',
        firstLocation: 'Sidra, Riyadh',
        sources: [source('Alshaya expands Chipotle with first Saudi Arabia opening', 'https://www.alshaya.com/sa/en/media-centre/alshaya-news/alshaya-group-expands-chipotle-s-middle-east-presence-with-first-saudi-arabia-opening', 'Alshaya Group', '2026-08-27')],
      },
      {
        country: 'South Korea',
        code: 'KR',
        status: 'open',
        firstOpened: '2026-09-02',
        firstLocation: '423 Gangnam-daero, Seoul',
        sources: [source('Chipotle lands in Seoul, begins Asian expansion', 'https://www.koreatimes.co.kr/business/companies/20260901/chipotle-lands-in-seoul-begins-asian-expansion', 'The Korea Times', '2026-09-01')],
      },
      {
        country: 'Singapore',
        code: 'SG',
        status: 'coming_soon',
        firstLocation: 'Jewel Changi Airport',
        notes: 'Southeast Asia debut targeted for Q1 2027.',
        sources: [source('Chipotle to make Southeast Asian debut in Singapore next year', 'https://insideretail.asia/2026/11/05/chipotle-to-make-southeast-asian-debut-in-singapore-next-year/', 'Inside Retail Asia', '2026-11-05')],
      },
      {
        country: 'Bahrain',
        code: 'BH',
        status: 'announced',
        notes: 'Alshaya said Chipotle plans to launch in Bahrain in 2027, alongside a second Saudi restaurant in Jeddah.',
        sources: [source('Chipotle Saudi Arabia opens first restaurant in Riyadh', 'https://tbreak.com/chipotle-saudi-arabia-riyadh-alshaya/', 'tbreak', '2026-08-28')],
      },
    ],
  },
  {
    slug: 'shake-shack',
    name: 'Shake Shack',
    category: 'Burgers',
    originRegion: 'US',
    founded: 2004,
    headquarters: 'New York, New York',
    globalLocations: 700,
    countriesCount: 20,
    color: '#3E7C17',
    logo: '/logos/shake-shack.svg',
    description: 'The Madison Square Park burger shop that opened Panama and Vietnam in December 2026.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2004', locations: 300, firstLocation: 'Madison Square Park, New York' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2013', locations: 20, firstLocation: 'London' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2015', locations: 15, firstLocation: 'Tokyo' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2011', locations: 12, firstLocation: 'Dubai' },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2019', locations: 10, firstLocation: 'Mexico City' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2023', locations: 4, firstLocation: 'Toronto' },
      { country: 'South Korea', code: 'KR', status: 'open', firstOpened: '2016', locations: 20, firstLocation: 'Seoul' },
      {
        country: 'Panama',
        code: 'PA',
        status: 'open',
        firstOpened: '2026-12-11',
        firstLocation: 'Town Center Costa del Este',
        sources: [source('Shake Shack abrió sus puertas en Panamá', 'https://www.prensa.com/notas-de-prensa/shake-shack-abrio-sus-puertas-en-panama-y-presento-sus-productos-exclusivos-del-menu/', 'La Prensa', '2026-12')],
      },
      {
        country: 'Vietnam',
        code: 'VN',
        status: 'open',
        firstOpened: '2026-12-06',
        firstLocation: '24 Thảo Điền, Ho Chi Minh City',
        sources: [source('Shake Shack khai trương cửa hàng đầu tiên tại Việt Nam', 'https://vietnamnet.vn/shake-shack-khai-truong-cua-hang-dau-tien-tai-viet-nam-2583892.html', 'VietNamNet', '2026-12-06')],
      },
      {
        country: 'Brazil',
        code: 'BR',
        status: 'announced',
        firstLocation: 'São Paulo',
        notes: 'First Brazil Shack planned for 2027 with Bold Hospitality.',
        sources: [source('Shake Shack Deepens Latin America Presence with Planned Entry Into Brazil', 'https://investor.shakeshack.com/press-releases/press-release-details/2026/Shake-Shack-Deepens-Latin-America-Presence-with-Planned-Entry-Into-Brazil/default.aspx', 'Shake Shack Investor Relations', '2026-10-07')],
      },
    ],
  },
  {
    slug: 'chick-fil-a',
    name: 'Chick-fil-A',
    category: 'Chicken sandwiches',
    originRegion: 'US',
    founded: 1946,
    headquarters: 'Atlanta, Georgia',
    globalLocations: 3000,
    countriesCount: 5,
    color: '#DD0031',
    logo: '/logos/chick-fil-a.svg',
    description: 'The Atlanta chicken chain is building the UK and Singapore after years of staying close to home.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1967', locations: 3000, firstLocation: 'Atlanta, GA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2019', locations: 20, firstLocation: 'Toronto' },
      {
        country: 'United Kingdom',
        code: 'GB',
        status: 'open',
        firstOpened: '2025-01-30',
        locations: 6,
        firstLocation: 'Lisburn, Northern Ireland',
        notes: 'Scotland’s first drive-thru opened at Hamilton Palace Grounds on 29 October 2026.',
        sources: [source('Chick-fil-A brings first UK drive-thru to Scotland', 'https://www.chick-fil-a.co.uk/press-room/announcing-chick-fil-a-hamilton-palace-grounds/', 'Chick-fil-A UK', '2026-10-13')],
      },
      {
        country: 'Singapore',
        code: 'SG',
        status: 'open',
        firstOpened: '2025-12',
        locations: 3,
        firstLocation: 'Bugis+, Singapore',
        notes: 'Third restaurant, Velocity at Novena, opened 3 December 2026.',
        sources: [source('Chick-fil-A Velocity to serve Singapore from 3 December', 'https://www.chick-fil-a.com.sg/press-room/chick-fil-a-velocity-to-serve-singapore-from-3-december/', 'Chick-fil-A Singapore', '2026-11-30')],
      },
    ],
  },
  {
    slug: 'wendys',
    name: "Wendy's",
    category: 'Burgers',
    originRegion: 'US',
    founded: 1969,
    headquarters: 'Dublin, Ohio',
    globalLocations: 7000,
    countriesCount: 30,
    color: '#E2203D',
    logo: '/logos/wendys.svg',
    description: 'Square burgers that returned to Italy and opened Sri Lanka on the same November day.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1969', locations: 6000, firstLocation: 'Columbus, OH' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1975', locations: 400 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2021', locations: 30, firstLocation: 'Reading' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2011', locations: 40 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2018', locations: 20 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2021', locations: 10 },
      {
        country: 'Italy',
        code: 'IT',
        status: 'open',
        firstOpened: '2026-11-19',
        firstLocation: 'Euroma2, Viale dell’Oceano Pacifico 83, Rome',
        notes: 'Return to Italy after a long absence.',
        sources: [source('Wendy’s sbarca in Italia: a Roma apre il primo ristorante', 'https://www.foodserviceweb.it/2026/11/20/wendys-sbarca-in-italia-a-roma-apre-il-primo-ristorante-del-brand-fondato-nel-1969-in-ohio/', 'Food Service Web', '2026-11-20')],
      },
      {
        country: 'Sri Lanka',
        code: 'LK',
        status: 'open',
        firstOpened: '2026-11-19',
        firstLocation: 'One Galle Face, Colombo',
        sources: [source('Wendy’s opens in Sri Lanka with first outlet at One Galle Face', 'https://www.ft.lk/food__beverage/Wendy-s-opens-in-Sri-Lanka-with-first-outlet-at-One-Galle-Face-Colombo/39-800410', 'Daily FT', '2026-11')],
      },
    ],
  },
  {
    slug: 'raising-canes',
    name: "Raising Cane's",
    category: 'Chicken fingers',
    originRegion: 'US',
    founded: 1996,
    headquarters: 'Plano, Texas',
    globalLocations: 800,
    countriesCount: 6,
    color: '#E31837',
    logo: '/logos/raising-canes.svg',
    description: 'Chicken-finger cult favorite preparing first restaurants in London and Monterrey in 2027.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1996', locations: 800, firstLocation: 'Baton Rouge, LA' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2022', locations: 5, firstLocation: 'Dubai' },
      {
        country: 'United Kingdom',
        code: 'GB',
        status: 'coming_soon',
        firstLocation: '21-22 Coventry Street, Piccadilly Circus, London',
        notes: 'UK flagship delayed to early spring 2027.',
        sources: [source('Raising Cane’s confirms change to London opening and announces 7 new UK locations', 'https://metro.co.uk/2026/11/18/raising-canes-confirms-change-london-opening-announces-7-new-uk-locations-29800368/', 'Metro', '2026-11-18')],
      },
      {
        country: 'Mexico',
        code: 'MX',
        status: 'announced',
        firstLocation: 'Avenida Gómez Morín, San Pedro Garza García',
        notes: 'First Mexico restaurant targeted for February 2027.',
        sources: [source('Raising Cane’s llegará a Monterrey; San Pedro tendrá el primer restaurante en 2027', 'https://www.posta.com.mx/share/raising-canes-llegara-a-monterrey-san-pedro-tendra-el-primer-restaurante-en-2027/vl2283919', 'POSTA México', '2026-11-27')],
      },
    ],
  },
  {
    slug: 'wingstop',
    name: 'Wingstop',
    category: 'Chicken wings',
    originRegion: 'US',
    founded: 1994,
    headquarters: 'Dallas, Texas',
    globalLocations: 3300,
    countriesCount: 15,
    color: '#006938',
    logo: '/logos/wingstop.png',
    description: 'Flavor-first wings that opened Milan in October and named India as the next market.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1994', locations: 2200, firstLocation: 'Garland, TX' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2018', locations: 100, firstLocation: 'London' },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2012', locations: 50 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2018', locations: 15 },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2023', locations: 10, firstLocation: 'Paris' },
      {
        country: 'Italy',
        code: 'IT',
        status: 'open',
        firstOpened: '2026-10-08',
        firstLocation: 'Via Dante, Milan',
        notes: 'First Italy restaurant, with a 50-site plan.',
        sources: [source('Wingstop opens first Italy restaurant in Milan and plans 50 sites', 'https://www.theglobaleuropean.com/agp-article/948208810-wingstop-opens-first-italy-restaurant-in-milan-and-plans-50-sites', 'The Global European', '2026-10')],
      },
      {
        country: 'India',
        code: 'IN',
        status: 'announced',
        notes: 'CEO said India is the next market and is anticipated to open by early 2027.',
        sources: [source('Wingstop plans India entry by early 2027, sees potential for 1,000 restaurants', 'https://www.cnbctv18.com/business/wingstop-plans-india-entry-by-early-2027-sees-potential-for-1000-restaurants-20021817.htm', 'CNBC TV18', '2026-10-28')],
      },
    ],
  },
  {
    slug: 'in-n-out',
    name: 'In-N-Out Burger',
    category: 'Burgers',
    originRegion: 'US',
    founded: 1948,
    headquarters: 'Irvine, California',
    globalLocations: 420,
    countriesCount: 1,
    color: '#E31837',
    logo: '/logos/in-n-out.svg',
    description: 'Still US-only as a permanent chain. 2026 pop-ups tested Mexico City, Dublin, Lima, and Taipei.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1948', locations: 420, firstLocation: 'Baldwin Park, CA' },
    ],
  },
  {
    slug: 'krispy-kreme',
    name: 'Krispy Kreme',
    category: 'Doughnuts',
    originRegion: 'US',
    founded: 1937,
    headquarters: 'Charlotte, North Carolina',
    globalLocations: 1800,
    countriesCount: 40,
    color: '#006B3F',
    logo: '/logos/krispy-kreme.svg',
    description: 'Hot Light doughnuts that opened Estonia in December and lined up the Netherlands and Pakistan.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1937', locations: 400, firstLocation: 'Winston-Salem, NC' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2003', locations: 100 },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2003', locations: 50 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2005', locations: 40 },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2006', locations: 20 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2013', locations: 20 },
      {
        country: 'Estonia',
        code: 'EE',
        status: 'open',
        firstOpened: '2026-12-19',
        firstLocation: 'Apollo Plaza, Tallinn',
        sources: [source('Tallinnas avatakse täna Krispy Kreme', 'https://arileht.delfi.ee/artikkel/120632847/tallinnas-avatakse-tana-krispy-kreme-jarjekord-aina-pikeneb-esimesed-tulid-kohale-juba-eile-ohtul', 'Ärileht / Delfi', '2026-12-19')],
      },
      {
        country: 'Netherlands',
        code: 'NL',
        status: 'announced',
        firstLocation: 'Westfield Mall of the Netherlands, Leidschendam',
        notes: 'First Dutch shop targeted for early 2027.',
        sources: [source('Krispy Kreme to open in Leidschendam in early 2027', 'https://franchise-association.org/netherlands/en/franchise-news/krispy-kreme-to-open-in-leidschendam-in-early-2027', 'QFA / Franchise Association', '2026-12-19')],
      },
      {
        country: 'Pakistan',
        code: 'PK',
        status: 'announced',
        notes: 'Development deal for 120 shops with Gray Mackenzie Restaurants.',
        sources: [source('Krispy Kreme reports third quarter 2026 financial results', 'https://investors.krispykreme.com/news-releases/news-release-details/krispy-kreme-reports-third-quarter-2026-financial-results', 'Krispy Kreme Investor Relations', '2026-11-05')],
      },
    ],
  },
  {
    slug: 'crumbl',
    name: 'Crumbl',
    category: 'Cookies',
    originRegion: 'US',
    founded: 2017,
    headquarters: 'Lindon, Utah',
    globalLocations: 1100,
    countriesCount: 4,
    color: '#F4C2C2',
    logo: '/logos/crumbl.png',
    description: 'Pink-box cookies that opened Mexico City in July 2026 and drew overnight lines.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2017', locations: 1000, firstLocation: 'Logan, UT' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2022', locations: 40 },
      {
        country: 'Mexico',
        code: 'MX',
        status: 'open',
        firstOpened: '2026-07-28',
        firstLocation: 'Durango 255, Roma Norte, Mexico City',
        sources: [source('Crumbl abre su primera tienda en México y desata largas filas en Roma Norte', 'https://www.sdpnoticias.com/estados/cdmx/crumbl-abre-su-primera-tienda-en-mexico-y-desata-largas-filas-en-roma-norte/', 'SDP Noticias', '2026-07-28')],
      },
    ],
  },
  {
    slug: 'nandos',
    name: "Nando's",
    category: 'PERi-PERi chicken',
    originRegion: 'Europe',
    founded: 1987,
    headquarters: 'Johannesburg / London',
    globalLocations: 1250,
    countriesCount: 25,
    color: '#C8102E',
    logo: '/logos/nandos.png',
    description: 'Afro-Portuguese PERi-PERi chicken with a deep UK, Australia, and India footprint.',
    expansions: [
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1992', locations: 450, firstLocation: 'Ealing, London' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '1990', locations: 180 },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2010', locations: 30, firstLocation: 'New Delhi', notes: 'Visakhapatnam Casa opened December 2026.', sources: [source('Nando’s opens first Vizag outlet at Inorbit Mall', 'https://businessfortnight.com/nandos-opens-first-vizag-outlet-at-inorbit-mall-unveils-major-menu-refresh/', 'Business Fortnight', '2026-12-20')] },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2008', locations: 47, firstLocation: 'Washington, DC' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1994', locations: 20 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2003', locations: 24 },
      { country: 'Ireland', code: 'IE', status: 'open', firstOpened: '2008', locations: 14 },
    ],
  },
  {
    slug: 'pret-a-manger',
    name: 'Pret A Manger',
    category: 'Sandwiches & coffee',
    originRegion: 'Europe',
    founded: 1986,
    headquarters: 'London, United Kingdom',
    globalLocations: 750,
    countriesCount: 20,
    color: '#9B2335',
    logo: '/logos/pret-a-manger.png',
    description: 'British grab-and-go sandwiches, now in Rome Termini and still expanding travel sites.',
    expansions: [
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1986', locations: 450, firstLocation: 'London' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2000', locations: 70, firstLocation: 'New York' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2012', locations: 40, firstLocation: 'Paris' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2017', locations: 15, firstLocation: 'Dubai' },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2018', locations: 10, firstLocation: 'Mumbai' },
      {
        country: 'Italy',
        code: 'IT',
        status: 'open',
        firstOpened: '2023-05',
        locations: 13,
        firstLocation: 'Milano Malpensa Airport',
        notes: 'First Rome shop opened at Termini Station on 19 November 2026.',
        sources: [source('Pret A Manger makes its debut in Rome', 'https://www.efanews.eu/item/64199-pret-a-manger-makes-its-debut-in-rome.html', 'EFA News', '2026-11-19')],
      },
    ],
  },
  {
    slug: 'greggs',
    name: 'Greggs',
    category: 'Bakery',
    originRegion: 'Europe',
    founded: 1939,
    headquarters: 'Newcastle upon Tyne, United Kingdom',
    globalLocations: 2770,
    countriesCount: 2,
    color: '#005EB8',
    logo: '/logos/greggs.svg',
    description: 'The UK bakery chain that opened its first overseas shop in 18 years at Tenerife South.',
    expansions: [
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '1939', locations: 2770, firstLocation: 'Newcastle' },
      {
        country: 'Spain',
        code: 'ES',
        status: 'open',
        firstOpened: '2026-06-01',
        firstLocation: 'Tenerife South Airport, airside Terminal A',
        notes: 'First overseas shop since leaving Belgium in 2008. Departures passengers only.',
        sources: [
          source('Lagardère Travel Retail opens first airport Greggs outside UK at Tenerife South', 'https://moodiedavittreport.com/lagardere-travel-retail-opens-first-airport-greggs-outside-uk-at-tenerife-south/', 'Moodie Davitt Report', '2026-06-01'),
          source('Lagardère Travel Retail to open first Greggs store in an airport outside the UK at Tenerife South', 'https://www.lagardere-tr.com/en/lagardere-travel-retail-to-open-first-greggs-store-in-an-airport-outside-the-uk-at-tenerife-south', 'Lagardère Travel Retail', '2026-06-01'),
        ],
      },
    ],
  },
  {
    slug: 'joe-and-the-juice',
    name: 'JOE & THE JUICE',
    category: 'Juice & coffee',
    originRegion: 'Europe',
    founded: 2002,
    headquarters: 'Copenhagen, Denmark',
    globalLocations: 530,
    countriesCount: 29,
    color: '#E85A8C',
    logo: '/logos/joe-and-the-juice.png',
    description: 'Danish juice bars that opened Spain, Egypt, Oman, and Jordan in late 2026, with India next.',
    expansions: [
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2012', locations: 80, firstLocation: 'London' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2014', locations: 70, firstLocation: 'New York' },
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2016', locations: 20 },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2018', locations: 15, firstLocation: 'Paris' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2019', locations: 10, firstLocation: 'Dubai' },
      {
        country: 'Spain',
        code: 'ES',
        status: 'open',
        firstOpened: '2026-09-23',
        firstLocation: 'Velázquez 128, Salamanca, Madrid',
        sources: [source('JOE & THE JUICE opens first store in Spain', 'https://www.joejuice.com/news/joe-the-juice-opens-first-store-in-spain', 'JOE & THE JUICE', '2026-09-23')],
      },
      {
        country: 'India',
        code: 'IN',
        status: 'announced',
        firstLocation: 'Mumbai flagship planned',
        notes: 'Aditya Birla partnership announced February 2026. First Mumbai store was targeted for late 2026 and is still unconfirmed as open.',
        sources: [source('Aditya Birla Group brings JOE & THE JUICE to India', 'https://www.joejuice.com/news/aditya-birla-group-brings-the-international-cafe-brand-joe-the-juice-to-india', 'JOE & THE JUICE', '2026-02-11')],
      },
    ],
  },
  {
    slug: 'paul',
    name: 'PAUL',
    category: 'Bakery & cafe',
    originRegion: 'Europe',
    founded: 1889,
    headquarters: 'Lille / Paris, France',
    globalLocations: 870,
    countriesCount: 58,
    color: '#1C1915',
    logo: '/logos/paul.png',
    description: 'French bakery-cafe already in India, with a first Bengaluru shop opened in January 2026.',
    expansions: [
      { country: 'France', code: 'FR', status: 'open', firstOpened: '1889', locations: 400, firstLocation: 'Croix' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2007', locations: 30, firstLocation: 'London' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2008', locations: 20, firstLocation: 'Dubai' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2011', locations: 20, firstLocation: 'Tokyo' },
      {
        country: 'India',
        code: 'IN',
        status: 'open',
        firstOpened: '2013',
        locations: 8,
        firstLocation: 'New Delhi',
        notes: 'First Bengaluru shop opened at Orion Gateway Mall on 5 January 2026.',
        sources: [source('French bakery and cafe brand PAUL debuts in Bengaluru', 'https://hospitality.economictimes.indiatimes.com/news/restaurants/french-bakery-and-cafe-brand-paul-debuts-in-bengaluru/126364898', 'ET HospitalityWorld', '2026-01-06')],
      },
      {
        country: 'Cambodia',
        code: 'KH',
        status: 'announced',
        firstLocation: 'Royal Train Square, Phnom Penh',
        notes: 'Legendary Group signed the franchise for the first Cambodia flagship.',
        sources: [source('The arrival of PAUL Bakery in Cambodia', 'https://www.legendary-asia.com/newsroom/the-arrival-of-paul-bakery-in-cambodia', 'Legendary Group', '2026-06-01')],
      },
    ],
  },
  {
    slug: 'leon',
    name: 'LEON',
    category: 'Healthy fast food',
    originRegion: 'Europe',
    founded: 2004,
    headquarters: 'London, United Kingdom',
    globalLocations: 50,
    countriesCount: 4,
    color: '#F4C430',
    logo: '/logos/leon.svg',
    description: 'London healthy fast food focused on a UK rebuild, with overseas cities still a later chapter.',
    expansions: [
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2004', locations: 43, firstLocation: 'London' },
      { country: 'Netherlands', code: 'NL', status: 'open', firstOpened: '2018', locations: 3 },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2021', locations: 2 },
    ],
  },
  {
    slug: 'vapiano',
    name: 'Vapiano',
    category: 'Italian',
    originRegion: 'Europe',
    founded: 2002,
    headquarters: 'Hamburg, Germany',
    globalLocations: 150,
    countriesCount: 30,
    color: '#C62C5F',
    logo: '/logos/vapiano.svg',
    description: 'German-born Italian pasta bars with a wide European and Middle East footprint.',
    expansions: [
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '2002', locations: 50, firstLocation: 'Hamburg' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2013', locations: 5, firstLocation: 'London' },
      { country: 'France', code: 'FR', status: 'open', firstOpened: '2011', locations: 8 },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2012', locations: 6 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2010', locations: 8, firstLocation: 'Dubai' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2008', locations: 10 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2014', locations: 4 },
    ],
  },
  {
    slug: 'nordsee',
    name: 'Nordsee',
    category: 'Seafood',
    originRegion: 'Europe',
    founded: 1896,
    headquarters: 'Bremerhaven, Germany',
    globalLocations: 253,
    countriesCount: 6,
    color: '#003DA5',
    logo: '/logos/nordsee.png',
    description: 'German seafood counters that opened a first Kosovo restaurant in Pristina this month.',
    expansions: [
      { country: 'Germany', code: 'DE', status: 'open', firstOpened: '1896', locations: 220, firstLocation: 'Bremerhaven' },
      {
        country: 'Kosovo',
        code: 'XK',
        status: 'open',
        firstOpened: '2026-12-07',
        firstLocation: 'Albi Mall, Pristina',
        sources: [source('Emona otvorila prvi restoran Nordsee na Kosovu', 'https://indikator.ba/KOMPANIJE-I-TR%C5%BDI%C5%A0TA/ArtMID/418/ArticleID/34689/Emona-otvorila-prvi-restoran-Nordsee-na-Kosovu', 'Indikator', '2026-12-10')],
      },
    ],
  },
  {
    slug: 'ichiran',
    name: 'Ichiran',
    category: 'Tonkotsu ramen',
    originRegion: 'Japan',
    founded: 1960,
    headquarters: 'Fukuoka, Japan',
    globalLocations: 94,
    countriesCount: 4,
    color: '#C41E3A',
    logo: '/logos/ichiran.png',
    description: 'Solo-booth tonkotsu ramen, still concentrated in Japan, New York, Hong Kong, and Taiwan.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1960', locations: 86, firstLocation: 'Fukuoka' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2016', locations: 3, firstLocation: 'Brooklyn, New York' },
    ],
  },
  {
    slug: 'coco-ichibanya',
    name: 'CoCo Ichibanya',
    category: 'Japanese curry',
    originRegion: 'Japan',
    founded: 1978,
    headquarters: 'Ichinomiya, Japan',
    globalLocations: 1400,
    countriesCount: 13,
    color: '#F5C518',
    logo: '/logos/coco-ichibanya-logo.png',
    description: 'The world’s largest Japanese curry chain, which opened its first Australian restaurant in Melbourne on 25 December 2026.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1978', locations: 1200, firstLocation: 'Ichinomiya' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2013', locations: 10, firstLocation: 'Los Angeles' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2017', locations: 4, firstLocation: 'London' },
      {
        country: 'Australia',
        code: 'AU',
        status: 'open',
        firstOpened: '2026-12-25',
        firstLocation: '4 Blender Ln, Melbourne',
        notes: 'First Australia restaurant opened 25 December 2026. Ichibanya posted the Australia No. 1 store opening that day.',
        sources: [
          source('「カレーハウスCoCo壱番屋」オーストラリア１号店オープンのお知らせ', 'https://www.ichibanya.co.jp/whatsnew/2026/', 'Ichibanya', '2026-12-25'),
          source('Japanese Curry Giant CoCo Ichibanya Opens Its First Australian Restaurant in Melbourne', 'https://www.frugalfeeds.com.au/2026/japanese-curry-giant-coco-ichibanya-opens-its-first-australian-restaurant-in-melbourne/', 'Frugal Feeds', '2026-12-25'),
          source('CoCo ICHIBANYA AU', 'https://cocoichibanya.com.au/', 'CoCo Ichibanya Australia', '2026-12'),
        ],
      },
    ],
  },
  {
    slug: 'marugame-udon',
    name: 'Marugame Udon',
    category: 'Udon',
    originRegion: 'Japan',
    founded: 2000,
    headquarters: 'Tokyo, Japan',
    globalLocations: 1230,
    countriesCount: 13,
    color: '#C8102E',
    logo: '/logos/marugame-logo.png',
    description: 'Handmade udon already across Asia and the US, with a planned return to Thailand.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2000', locations: 887 },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2011', locations: 21, firstLocation: 'Waikiki, Hawaii' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2014', locations: 9, firstLocation: 'London' },
      {
        country: 'Canada',
        code: 'CA',
        status: 'open',
        firstOpened: '2024-02',
        locations: 3,
        firstLocation: '589 Beatty Street, Vancouver',
        notes: 'Toronto’s first restaurant opened at 494 Yonge Street on 21 March 2026.',
        sources: [source('Marugame Udon Opens First Toronto Location', 'https://retail-insider.com/retail-insider/2026/03/marugame-udon-opens-first-toronto-location/', 'Retail Insider', '2026-03-17')],
      },
      {
        country: 'South Korea',
        code: 'KR',
        status: 'open',
        firstOpened: '2025-09',
        locations: 4,
        firstLocation: 'Seoul',
        notes: 'Fourth re-entry restaurant opened in Namyangju on 13 August 2026.',
        sources: [source('MARUGAME UDON opens fourth Korea restaurant in Namyangju', 'https://prtimes.jp/main/html/rd/p/000000270.000028440.html', 'PR TIMES', '2026-08-13')],
      },
      {
        country: 'Thailand',
        code: 'TH',
        status: 'announced',
        firstLocation: 'Bangkok',
        notes: 'Toridoll plans a directly operated return in the fiscal year ending March 2027.',
        sources: [source('Marugame Udon to retry Thailand under Toridoll', 'https://www.nna.jp/news/2927345', 'NNA Asia', '2026-06-03')],
      },
    ],
  },
  {
    slug: 'yoshinoya',
    name: 'Yoshinoya',
    category: 'Beef bowls',
    originRegion: 'Japan',
    founded: 1899,
    headquarters: 'Tokyo, Japan',
    globalLocations: 2400,
    countriesCount: 15,
    color: '#E85D04',
    logo: '/logos/yoshinoya.svg',
    description: 'Gyudon specialist with a large Asia network and a long-running US presence.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1899', locations: 1290, firstLocation: 'Tokyo' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1975', locations: 100, firstLocation: 'Denver, CO' },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '1997', locations: 16 },
      { country: 'Australia', code: 'AU', status: 'closed', notes: 'Previous Australia restaurants have closed.' },
    ],
  },
  {
    slug: 'mos-burger',
    name: 'MOS Burger',
    category: 'Burgers',
    originRegion: 'Japan',
    founded: 1972,
    headquarters: 'Tokyo, Japan',
    globalLocations: 1700,
    countriesCount: 7,
    color: '#007A3D',
    logo: '/logos/mos-burger.png',
    description: 'Japanese burger chain focused on six overseas markets, with new countries deferred past FY2027.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1972', locations: 1300, firstLocation: 'Tokyo' },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '1993', locations: 30 },
      { country: 'South Korea', code: 'KR', status: 'open', firstOpened: '2012', locations: 13 },
      { country: 'Australia', code: 'AU', status: 'closed', notes: 'Exited Australia in 2024.' },
    ],
  },
  {
    slug: 'kura-sushi',
    name: 'Kura Sushi',
    category: 'Conveyor sushi',
    originRegion: 'Japan',
    founded: 1977,
    headquarters: 'Osaka, Japan',
    globalLocations: 720,
    countriesCount: 4,
    color: '#E60012',
    logo: '/logos/kura-sushi.svg',
    description: 'Conveyor-belt sushi with a large US network and a first Southeast Asia restaurant dated for Bangkok.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1977', locations: 559 },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2009', locations: 99, firstLocation: 'Irvine, CA' },
      {
        country: 'Thailand',
        code: 'TH',
        status: 'coming_soon',
        targetDate: '2027-01-14',
        firstLocation: 'Central Ladprao, 4th floor, Bangkok',
        notes: 'First Southeast Asia restaurant.',
        sources: [source('Kura Sushi to open first Thailand restaurant at Central Ladprao on 14 January 2027', 'https://www.kurasushi.co.jp/author/009244.html', 'Kura Sushi', '2026-12-09')],
      },
    ],
  },
  {
    slug: 'sushiro',
    name: 'Sushiro',
    category: 'Conveyor sushi',
    originRegion: 'Japan',
    founded: 1984,
    headquarters: 'Osaka, Japan',
    globalLocations: 700,
    countriesCount: 8,
    color: '#A9151A',
    logo: '/logos/sushiro-logo.svg',
    description: 'Japan’s largest conveyor-sushi chain, which opened its first US restaurant in Times Square.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1984', locations: 600 },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '2021', locations: 8 },
      { country: 'South Korea', code: 'KR', status: 'open', firstOpened: '2022', locations: 10, firstLocation: 'Seoul' },
      {
        country: 'United States',
        code: 'US',
        status: 'open',
        firstOpened: '2026-11-19',
        firstLocation: '667 8th Avenue, Times Square, New York',
        sources: [source('SUSHIRO Times Square to open on Thursday, November 19', 'https://food-and-life.co.jp/en/corporate-news/31887/', 'Food & Life Companies', '2026-11-09')],
      },
    ],
  },
  {
    slug: 'ippudo',
    name: 'Ippudo',
    category: 'Hakata ramen',
    originRegion: 'Japan',
    founded: 1985,
    headquarters: 'Fukuoka, Japan',
    globalLocations: 320,
    countriesCount: 16,
    color: '#D32F2F',
    logo: '/logos/ippudo.png',
    description: 'Hakata ramen that opened Spain in 2025 and has a German subsidiary preparing a first restaurant.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1985', locations: 170, firstLocation: 'Fukuoka' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2008', locations: 20, firstLocation: 'New York' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2017', locations: 5, firstLocation: 'London' },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '2008', locations: 8 },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2025-09', firstLocation: 'Diputació 164, Barcelona' },
      {
        country: 'Germany',
        code: 'DE',
        status: 'announced',
        firstLocation: 'Berlin subsidiary registered',
        notes: 'Parent company plans a first Germany restaurant in the fiscal year ending March 2027.',
        sources: [
          source('Chikaranomoto Holdings plans a Germany Ippudo opening in FY2027', 'https://envalith.com/en/companies/3561/overview', 'Envalith', '2026-07-19'),
          source('Notice regarding completion of overseas subsidiary establishment procedures', 'https://www2.jpx.co.jp/disc/35610/140120241128531428.pdf', 'Chikaranomoto Holdings / JPX', '2024-11-29'),
        ],
      },
    ],
  },
  {
    slug: 'gyu-kaku',
    name: 'Gyu-Kaku',
    category: 'Japanese BBQ',
    originRegion: 'Japan',
    founded: 1996,
    headquarters: 'Tokyo, Japan',
    globalLocations: 700,
    countriesCount: 12,
    color: '#8B1E3F',
    logo: '/logos/gyu-kaku-logo.png',
    description: 'Japanese barbecue that opened a first full Dubai restaurant in March 2026.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1996', locations: 500 },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2001', locations: 50, firstLocation: 'Los Angeles' },
      {
        country: 'United Arab Emirates',
        code: 'AE',
        status: 'open',
        firstOpened: '2026-03',
        firstLocation: 'Palm Jumeirah Mall, Dubai',
        sources: [source('Gyukaku expands in Dubai after its UAE debut', 'https://www.gates-dubai.com/en/article/11164', 'Gates Dubai', '2026-06-04')],
      },
    ],
  },
  {
    slug: 'beard-papas',
    name: "Beard Papa's",
    category: 'Cream puffs',
    originRegion: 'Japan',
    founded: 1999,
    headquarters: 'Osaka, Japan',
    globalLocations: 500,
    countriesCount: 15,
    color: '#F5C518',
    logo: '/logos/beard-papas.webp',
    description: 'Osaka cream puffs that opened a first European shop in Leipzig in March 2026.',
    expansions: [
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '1999', locations: 200, firstLocation: 'Osaka' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2004', locations: 40, firstLocation: 'New York' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2014', locations: 10 },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '2013', locations: 8 },
      {
        country: 'Germany',
        code: 'DE',
        status: 'open',
        firstOpened: '2026-03-03',
        firstLocation: 'Höfe am Brühl, Leipzig',
        notes: 'First Europe restaurant; a second German shop followed in Düsseldorf.',
        sources: [source('Beard Papa’s Bäckerei eröffnet in Leipzig', 'https://www.neueroeffnung.info/leipzig/beard-papas-baeckerei', 'Neueroeffnung.info', '2026-03-03')],
      },
    ],
  },
  {
    slug: 'jollibee',
    name: 'Jollibee',
    category: 'Fried chicken & burgers',
    originRegion: 'Global',
    founded: 1978,
    headquarters: 'Pasig, Philippines',
    globalLocations: 1700,
    countriesCount: 17,
    color: '#E31837',
    logo: '/logos/jollibee.svg',
    description: 'The Philippine fried-chicken icon, announced for Australia with 35 restaurants planned.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1998', locations: 70, firstLocation: 'Daly City, CA' },
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '2016', locations: 20, firstLocation: 'Winnipeg' },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2018', locations: 10, firstLocation: 'London' },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2015', locations: 15, firstLocation: 'Dubai' },
      {
        country: 'Australia',
        code: 'AU',
        status: 'announced',
        notes: 'Franchise deals for NSW and Victoria; 35 stores planned over five years.',
        sources: [source('Jollibee coming to Australia', 'https://www.pm.gov.au/media/jollibee-coming-australia', 'Prime Minister of Australia', '2026-11-15')],
      },
    ],
  },
  {
    slug: 'din-tai-fung',
    name: 'Din Tai Fung',
    category: 'Xiaolongbao',
    originRegion: 'Global',
    founded: 1958,
    headquarters: 'Taipei, Taiwan',
    globalLocations: 180,
    countriesCount: 14,
    color: '#C8102E',
    logo: '/logos/din-tai-fung.png',
    description: 'Taiwanese xiaolongbao specialist with a fifth London restaurant opened at King’s Cross.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2000', locations: 18, firstLocation: 'Arcadia, CA' },
      { country: 'Japan', code: 'JP', status: 'open', firstOpened: '2011', locations: 10, firstLocation: 'Tokyo' },
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2013', locations: 12, firstLocation: 'Sydney' },
      { country: 'Singapore', code: 'SG', status: 'open', firstOpened: '2003', locations: 6 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2015', locations: 5, firstLocation: 'Dubai' },
      {
        country: 'United Kingdom',
        code: 'GB',
        status: 'open',
        firstOpened: '2018',
        locations: 5,
        firstLocation: 'Covent Garden, London',
        notes: 'Fifth London restaurant opened at King’s Cross on 1 December 2026.',
        sources: [source('Latest opening: Din Tai Fung King’s Cross', 'https://www.restaurantonline.co.uk/Article/2026/12/18/latest-opening-din-tai-fung-kings-cross/', 'Restaurant Online', '2026-12-18')],
      },
    ],
  },
  {
    slug: 'mixue',
    name: 'Mixue',
    category: 'Ice cream & tea',
    originRegion: 'Global',
    founded: 1997,
    headquarters: 'Zhengzhou, China',
    globalLocations: 47000,
    countriesCount: 15,
    color: '#E60012',
    logo: '/logos/mixue.svg',
    description: 'The Snow King ice-cream chain that opened Mexico and Brazil in 2026.',
    expansions: [
      { country: 'Australia', code: 'AU', status: 'open', firstOpened: '2022', locations: 20, firstLocation: 'Sydney' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2025-12-20', firstLocation: 'Los Angeles' },
      {
        country: 'Mexico',
        code: 'MX',
        status: 'open',
        firstOpened: '2026-02-12',
        firstLocation: '15 Monte de Piedad, Zócalo, Mexico City',
        sources: [source('Mixue debuts in Mexico with first store in historic center', 'https://www.mexcham.org/mixue-debuts-in-mexico-with-first-store-in-historic-center/', 'MexCham', '2026-02-13')],
      },
      {
        country: 'Brazil',
        code: 'BR',
        status: 'open',
        firstOpened: '2026-04-11',
        firstLocation: 'Shopping Cidade São Paulo',
        sources: [source('Mixue inaugura primeira loja brasileira com sorvete a partir de R$ 3', 'https://guia.folha.uol.com.br/guloseimas/2026/04/mixue-inaugura-primeira-loja-brasileira-com-sorvete-a-partir-de-r-3.shtml', 'Guia Folha', '2026-04-10')],
      },
    ],
  },
  {
    slug: 'tim-hortons',
    name: 'Tim Hortons',
    category: 'Coffee & doughnuts',
    originRegion: 'Global',
    founded: 1964,
    headquarters: 'Toronto, Canada',
    globalLocations: 5800,
    countriesCount: 19,
    color: '#C8102E',
    logo: '/logos/tim-hortons.svg',
    description: 'Canadian coffee chain with a large Mexico build-out and a long-running Qatar presence.',
    expansions: [
      { country: 'Canada', code: 'CA', status: 'open', firstOpened: '1964', locations: 3500, firstLocation: 'Hamilton, ON' },
      { country: 'United States', code: 'US', status: 'open', firstOpened: '1984', locations: 600 },
      { country: 'United Kingdom', code: 'GB', status: 'open', firstOpened: '2017', locations: 70 },
      { country: 'Mexico', code: 'MX', status: 'open', firstOpened: '2017', locations: 195, notes: 'First Cancún restaurant opened August 2026.' },
      { country: 'India', code: 'IN', status: 'open', firstOpened: '2022', locations: 20 },
      { country: 'United Arab Emirates', code: 'AE', status: 'open', firstOpened: '2011', locations: 50, firstLocation: 'Dubai' },
      { country: 'Spain', code: 'ES', status: 'open', firstOpened: '2022', locations: 10 },
      {
        country: 'Qatar',
        code: 'QA',
        status: 'open',
        firstOpened: '2014-06',
        firstLocation: 'Ezdan Mall, Gharrafa',
        notes: 'Qatar’s first Tim Hortons opened in 2014. A Doha Port cafe later reopened as a scenic location, not a first-country debut.',
        sources: [source('Canadian coffeehouse comes to Qatar', 'https://www.gulf-times.com/story/397427/canadian-coffeehouse-comes-to-qatar', 'Gulf Times', '2014-06-22')],
      },
    ],
  },
  {
    slug: 'bonchon',
    name: 'Bonchon',
    category: 'Korean fried chicken',
    originRegion: 'Global',
    founded: 2002,
    headquarters: 'Dallas, Texas',
    globalLocations: 500,
    countriesCount: 9,
    color: '#E10600',
    logo: '/logos/bonchon.png',
    description: 'Korean fried chicken that entered Malaysia in June 2026 and reopened its Singapore flagship.',
    expansions: [
      { country: 'United States', code: 'US', status: 'open', firstOpened: '2006', locations: 140, firstLocation: 'New York' },
      {
        country: 'Singapore',
        code: 'SG',
        status: 'open',
        firstOpened: '2026',
        firstLocation: 'ION Orchard',
        notes: 'Flagship reopened 16 December 2026.',
        sources: [source('Bonchon Ion Orchard flagship reopens', 'https://hungrygowhere.com/food-news/bonchon-ion-orchard/', 'HungryGoWhere', '2026-12')],
      },
      {
        country: 'Malaysia',
        code: 'MY',
        status: 'open',
        firstOpened: '2026-06-21',
        firstLocation: 'Sunway Square Mall, Petaling Jaya',
        sources: [source('Bonchon earns industry recognition, approaches 500 locations globally', 'https://www.globenewswire.com/news-release/2026/06/17/3313764/0/en/bonchon-earns-industry-recognition-approaches-500-locations-globally.html', 'GlobeNewswire', '2026-06-17')],
      },
      {
        country: 'United Kingdom',
        code: 'GB',
        status: 'rumored',
        notes: 'Trade coverage says Bonchon is targeting a UK debut in 2027 after Minor Food took the international business. No UK site or official opening date has been confirmed.',
        sources: [
          source('On trend: Chicken, or salad, or chicken salad?', 'https://www.savills.com/research_articles/255800/397231-0', 'Savills', '2026-12-01'),
          source('Chicken brands account for one in three UK QSR openings since 2020', 'https://qsrmedia.co.uk/research/in-focus/chicken-brands-account-one-in-three-uk-qsr-openings-2020', 'QSR Media UK', '2026-12-08'),
        ],
      },
      {
        country: 'Puerto Rico',
        code: 'PR',
        status: 'announced',
        notes: 'Bonchon said it will open its first Puerto Rico restaurant by early 2027.',
        sources: [source('Bonchon earns industry recognition, approaches 500 locations globally', 'https://www.globenewswire.com/news-release/2026/06/17/3313764/0/en/bonchon-earns-industry-recognition-approaches-500-locations-globally.html', 'GlobeNewswire', '2026-06-17')],
      },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function getFeedItems(): FeedItem[] {
  return brands.flatMap((brand) =>
    brand.expansions.map((expansion) => ({
      ...expansion,
      brand: brand.name,
      brandSlug: brand.slug,
      color: brand.color,
      logo: brand.logo,
      category: brand.category,
      originRegion: brand.originRegion,
    })),
  );
}

export function getFeedItem(brandSlug: string, code: string) {
  const normalized = code.toUpperCase();
  return getFeedItems().find((item) => item.brandSlug === brandSlug && item.code === normalized);
}

export function comingPath(brandSlug: string, code: string) {
  return `/coming/${brandSlug}/${code.toLowerCase()}`;
}

export function getTrackerStats() {
  const items = getFeedItems();
  const countries = new Set(items.map((item) => item.code));
  const upcoming = items.filter((item) => item.status === 'coming_soon' || item.status === 'announced' || item.status === 'rumored');
  return {
    brandCount: brands.length,
    countryCount: countries.size,
    upcomingCount: upcoming.length,
    openCount: items.filter((item) => item.status === 'open').length,
  };
}

export function getOpeningSoon() {
  return getFeedItems()
    .filter((item) => item.status === 'coming_soon')
    .sort((a, b) => (a.targetDate ?? '9999').localeCompare(b.targetDate ?? '9999'));
}

export function getJustLanded() {
  return getFeedItems()
    .filter((item) => item.status === 'open' && isoDate(item.firstOpened) && item.firstOpened! >= '2026-01-01')
    .sort((a, b) => (b.firstOpened ?? '').localeCompare(a.firstOpened ?? ''));
}

export function getHotRumors() {
  return getFeedItems()
    .filter((item) => item.status === 'announced' || item.status === 'rumored')
    .sort((a, b) => statusRank(a.status) - statusRank(b.status));
}

export function getRecentExpansions() {
  return getFeedItems()
    .sort((a, b) => {
      const aDate = isoDate(a.firstOpened) ?? isoDate(a.targetDate);
      const bDate = isoDate(b.firstOpened) ?? isoDate(b.targetDate);
      if (aDate || bDate) return (bDate ?? '').localeCompare(aDate ?? '');
      return statusRank(a.status) - statusRank(b.status);
    })
    .slice(0, 12);
}

export function getCountries() {
  const map = new Map<string, { code: string; country: string; openCount: number; trackedCount: number; upcomingCount: number }>();

  for (const brand of brands) {
    for (const expansion of brand.expansions) {
      const current = map.get(expansion.code) ?? {
        code: expansion.code,
        country: expansion.country,
        openCount: 0,
        trackedCount: 0,
        upcomingCount: 0,
      };
      current.trackedCount += 1;
      if (expansion.status === 'open') current.openCount += 1;
      if (expansion.status === 'coming_soon' || expansion.status === 'announced' || expansion.status === 'rumored') {
        current.upcomingCount += 1;
      }
      map.set(expansion.code, current);
    }
  }

  return [...map.values()].sort((a, b) => a.country.localeCompare(b.country));
}

export function getCountry(code: string) {
  const normalized = code.toUpperCase();
  const expansions = getFeedItems().filter((expansion) => expansion.code === normalized);

  if (expansions.length === 0) return undefined;

  return {
    code: normalized,
    country: expansions[0].country,
    expansions: expansions.sort((a, b) => statusRank(a.status) - statusRank(b.status) || a.brand.localeCompare(b.brand)),
  };
}

export function getNearbyForCountry(code: string) {
  const normalized = code.toUpperCase();
  return brands
    .map((brand) => {
      const expansion = brand.expansions.find((item) => item.code === normalized);
      return expansion ? { brand, expansion } : null;
    })
    .filter((item): item is { brand: Brand; expansion: CountryExpansion } => item !== null)
    .sort((a, b) => statusRank(a.expansion.status) - statusRank(b.expansion.status));
}

export function milestoneFor(expansion: CountryExpansion): ExpansionMilestone {
  if (expansion.status === 'open' || expansion.status === 'closed') return 'open';
  if (expansion.status === 'coming_soon' || hasConfirmedSite(expansion.firstLocation)) return 'confirmed';
  if (expansion.status === 'announced') return 'announced';
  return 'rumored';
}

function hasConfirmedSite(firstLocation?: string) {
  if (!firstLocation) return false;
  if (/(planned|registered|unannounced|first market|subsidiary)/i.test(firstLocation)) return false;
  return /(\d|street|st\.|road|avenue|ave|mall|airport|station|floor|plaza|circus|square|centre|center|galer)/i.test(firstLocation);
}

export function categories() {
  return [...new Set(brands.map((brand) => brand.category))].sort();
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
