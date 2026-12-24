import { NextResponse } from 'next/server';
import { getGoogleMapsApiKey } from '@/lib/maps-config';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.trim();
  if (!query) {
    return NextResponse.json({ error: 'Missing q' }, { status: 400 });
  }

  const googleKey = getGoogleMapsApiKey();
  if (googleKey) {
    const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
    url.searchParams.set('address', query);
    url.searchParams.set('key', googleKey);
    const response = await fetch(url);
    if (response.ok) {
      const payload = (await response.json()) as {
        status: string;
        results?: Array<{ formatted_address: string; geometry: { location: { lat: number; lng: number } } }>;
      };
      if (payload.status === 'OK' && payload.results?.length) {
        return NextResponse.json({
          source: 'google-geocoding',
          results: payload.results.slice(0, 5).map((item) => ({
            label: item.formatted_address,
            lat: item.geometry.location.lat,
            lng: item.geometry.location.lng,
          })),
        });
      }
    }
  }

  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('q', query);
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('limit', '5');

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'WhenIsItComing/1.0 (expansion tracker; educational)',
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    return NextResponse.json({ error: 'Geocoding failed' }, { status: 502 });
  }

  const results = (await response.json()) as Array<{
    display_name: string;
    lat: string;
    lon: string;
  }>;

  return NextResponse.json({
    source: 'nominatim',
    results: results.map((item) => ({
      label: item.display_name,
      lat: Number(item.lat),
      lng: Number(item.lon),
    })),
  });
}
