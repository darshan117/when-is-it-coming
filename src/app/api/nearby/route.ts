import { NextResponse } from 'next/server';
import { brandSearchName, haversineKm, type PlaceResult } from '@/lib/places';

const OVERPASS_ENDPOINT = 'https://overpass-api.de/api/interpreter';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = Number(searchParams.get('lat'));
  const lng = Number(searchParams.get('lng'));
  const brand = searchParams.get('brand')?.trim() || 'Taco Bell';

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ error: 'Missing coordinates' }, { status: 400 });
  }

  try {
    const winner = await firstNonEmpty([
      searchOverpass(lat, lng, brand).then((results) => ({ results, source: 'openstreetmap-overpass' })),
      searchNominatim(lat, lng, brand).then((results) => ({ results, source: 'nominatim' })),
    ]);
    return NextResponse.json(winner);
  } catch {
    return NextResponse.json({ error: 'Nearby lookup failed' }, { status: 502 });
  }
}

async function firstNonEmpty(
  tasks: Array<Promise<{ results: PlaceResult[]; source: string }>>,
) {
  return await new Promise<{ results: PlaceResult[]; source: string }>((resolve, reject) => {
    let pending = tasks.length;
    let empty: { results: PlaceResult[]; source: string } | null = null;
    let lastError: unknown;

    for (const task of tasks) {
      task
        .then((value) => {
          if (value.results.length > 0) {
            resolve(value);
            return;
          }
          empty = value;
          pending -= 1;
          if (pending === 0) {
            if (empty) resolve(empty);
            else reject(lastError ?? new Error('Nearby lookup failed'));
          }
        })
        .catch((error) => {
          lastError = error;
          pending -= 1;
          if (pending === 0) {
            if (empty) resolve(empty);
            else reject(lastError);
          }
        });
    }
  });
}

async function searchOverpass(lat: number, lng: number, brand: string) {
  const name = brandSearchName(brand).replace(/"/g, '');
  const query = `
    [out:json][timeout:20];
    (
      node["amenity"~"fast_food|restaurant|cafe"]["name"~"${name}",i](around:12000,${lat},${lng});
      way["amenity"~"fast_food|restaurant|cafe"]["name"~"${name}",i](around:12000,${lat},${lng});
    );
    out center 20;
  `;

  const response = await fetch(OVERPASS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      'User-Agent': 'WhenIsItComing/1.0 (expansion tracker; educational)',
    },
    body: `data=${encodeURIComponent(query)}`,
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error('Overpass lookup failed');
  const payload = (await response.json()) as {
    elements?: Array<{
      id: number;
      lat?: number;
      lon?: number;
      center?: { lat: number; lon: number };
      tags?: { name?: string; 'addr:street'?: string; 'addr:housenumber'?: string; 'addr:city'?: string };
    }>;
  };
  const results: PlaceResult[] = [];
  for (const element of payload.elements ?? []) {
    const pointLat = element.lat ?? element.center?.lat;
    const pointLng = element.lon ?? element.center?.lon;
    if (pointLat == null || pointLng == null) continue;
    const placeName = element.tags?.name ?? brand;
    if (!isLikelyRestaurant(placeName)) continue;
    const street = [element.tags?.['addr:housenumber'], element.tags?.['addr:street']].filter(Boolean).join(' ');
    const address = [street, element.tags?.['addr:city']].filter(Boolean).join(', ');
    results.push({
      id: String(element.id),
      name: placeName,
      lat: pointLat,
      lng: pointLng,
      address: address || undefined,
      distanceKm: haversineKm(lat, lng, pointLat, pointLng),
    });
  }
  results.sort((a, b) => a.distanceKm - b.distanceKm);
  return results.slice(0, 12);
}

async function searchNominatim(lat: number, lng: number, brand: string) {
  const delta = 0.15;
  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('q', brandSearchName(brand));
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '20');
  url.searchParams.set('viewbox', `${lng - delta},${lat + delta},${lng + delta},${lat - delta}`);
  url.searchParams.set('bounded', '1');

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'WhenIsItComing/1.0 (expansion tracker; educational)',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('Nominatim lookup failed');

  const payload = (await response.json()) as Array<{
    place_id: number;
    display_name: string;
    lat: string;
    lon: string;
    name?: string;
    category?: string;
    type?: string;
  }>;

  return payload
    .filter((item) => isLikelyRestaurant(item.name || item.display_name, item.category, item.type))
    .map((item) => {
      const pointLat = Number(item.lat);
      const pointLng = Number(item.lon);
      return {
        id: String(item.place_id),
        name: item.name || brand,
        lat: pointLat,
        lng: pointLng,
        address: shortenAddress(item.display_name),
        distanceKm: haversineKm(lat, lng, pointLat, pointLng),
      };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 12);
}

function isLikelyRestaurant(name: string, category?: string, type?: string) {
  const haystack = `${name} ${category ?? ''} ${type ?? ''}`.toLowerCase();
  if (/(ronald mcdonald house|mcdonald house charities|house charities|\bcharity\b|\bfoundation\b|headquarters|corporate office)/.test(haystack)) {
    return false;
  }
  if (category && !['amenity', 'shop', 'building'].includes(category) && type && !['fast_food', 'restaurant', 'cafe'].includes(type)) {
    return false;
  }
  return true;
}

function shortenAddress(value: string) {
  return value.split(',').slice(0, 3).map((part) => part.trim()).join(', ');
}
