export interface PlaceResult {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address?: string;
  distanceKm: number;
}

export const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'new-york': { lat: 40.7128, lng: -74.006 },
  'los-angeles': { lat: 34.0522, lng: -118.2437 },
  chicago: { lat: 41.8781, lng: -87.6298 },
  toronto: { lat: 43.6532, lng: -79.3832 },
  london: { lat: 51.5074, lng: -0.1278 },
  cologne: { lat: 50.9375, lng: 6.9603 },
  berlin: { lat: 52.52, lng: 13.405 },
  paris: { lat: 48.8566, lng: 2.3522 },
  madrid: { lat: 40.4168, lng: -3.7038 },
  mumbai: { lat: 19.076, lng: 72.8777 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  tokyo: { lat: 35.6762, lng: 139.6503 },
  sydney: { lat: -33.8688, lng: 151.2093 },
  melbourne: { lat: -37.8136, lng: 144.9631 },
  dubai: { lat: 25.2048, lng: 55.2708 },
  'mexico-city': { lat: 19.4326, lng: -99.1332 },
  'sao-paulo': { lat: -23.5558, lng: -46.6396 },
  seoul: { lat: 37.5665, lng: 126.978 },
  singapore: { lat: 1.3521, lng: 103.8198 },
  warsaw: { lat: 52.2297, lng: 21.0122 },
  rome: { lat: 41.9028, lng: 12.4964 },
  asuncion: { lat: -25.2637, lng: -57.5759 },
  bangkok: { lat: 13.7563, lng: 100.5018 },
};

export function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const lat1 = toRad(aLat);
  const lat2 = toRad(bLat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function googleMapsSearchUrl(query: string, lat?: number, lng?: number) {
  const params = new URLSearchParams({ api: '1', query });
  if (lat != null && lng != null) {
    params.set('query', `${query} near ${lat},${lng}`);
  }
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

export function googleMapsDirectionsUrl(lat: number, lng: number, label?: string) {
  const params = new URLSearchParams({
    api: '1',
    destination: label ? `${label} @${lat},${lng}` : `${lat},${lng}`,
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function appleMapsDirectionsUrl(lat: number, lng: number, label?: string) {
  const params = new URLSearchParams({
    daddr: `${lat},${lng}`,
    dirflg: 'd',
  });
  if (label) params.set('q', label);
  return `https://maps.apple.com/?${params.toString()}`;
}

export function osmEmbedUrl(lat: number, lng: number) {
  const delta = 0.02;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat}%2C${lng}`;
}

export function brandSearchName(brand: string) {
  if (brand === "McDonald's") return 'McDonald';
  if (brand === 'JOE & THE JUICE') return 'Joe & The Juice';
  return brand;
}
