'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { brands } from '@/lib/data';
import { loadGoogleMaps } from '@/lib/load-google-maps';
import {
  CITY_COORDS,
  googleMapsSearchUrl,
  haversineKm,
  osmEmbedUrl,
  type PlaceResult,
} from '@/lib/places';

const DEFAULT_BRAND = 'Taco Bell';
const DEFAULT_CITY = 'cologne';

export function NearbyMap({ googleMapsConfigured }: { googleMapsConfigured: boolean }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  const mapsLive = Boolean(googleMapsConfigured && apiKey);

  const [brand, setBrand] = useState(DEFAULT_BRAND);
  const [query, setQuery] = useState('Cologne, Germany');
  const [lat, setLat] = useState(CITY_COORDS[DEFAULT_CITY].lat);
  const [lng, setLng] = useState(CITY_COORDS[DEFAULT_CITY].lng);
  const [label, setLabel] = useState('Cologne, Germany');
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mapsError, setMapsError] = useState<string | null>(null);
  const mapNode = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  const closest = results[0];
  const downeyEasterEgg = /downey/i.test(query) || /downey/i.test(label);

  async function searchNearby(nextLat: number, nextLng: number, nextBrand: string, nextLabel: string) {
    setLoading(true);
    setError(null);
    setLat(nextLat);
    setLng(nextLng);
    setLabel(nextLabel);

    try {
      if (mapsLive && apiKey) {
        const maps = await loadGoogleMaps(apiKey);
        const found = await googleNearby(maps, nextLat, nextLng, nextBrand);
        if (found.length > 0) {
          setResults(found);
          return;
        }
      }

      const response = await fetch(`/api/nearby?lat=${nextLat}&lng=${nextLng}&brand=${encodeURIComponent(nextBrand)}`);
      if (!response.ok) throw new Error('Nearby lookup failed');
      const payload = (await response.json()) as { results: PlaceResult[] };
      setResults(payload.results);
    } catch (err) {
      setResults([]);
      setError(err instanceof Error ? err.message : 'Nearby lookup failed');
    } finally {
      setLoading(false);
    }
  }

  async function geocodeAndSearch(address: string) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(address)}`);
      if (!response.ok) throw new Error('Could not find that location');
      const payload = (await response.json()) as { results: Array<{ label: string; lat: number; lng: number }> };
      const hit = payload.results[0];
      if (!hit) throw new Error('No matching location');
      await searchNearby(hit.lat, hit.lng, brand, hit.label);
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Could not find that location');
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError('This browser cannot share a location.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        void searchNearby(position.coords.latitude, position.coords.longitude, brand, 'Your current location');
      },
      () => {
        setLoading(false);
        setError('Location permission was denied. Enter a city or address instead.');
      },
    );
  }

  useEffect(() => {
    let cancelled = false;

    async function loadDefault() {
      try {
        const response = await fetch(
          `/api/nearby?lat=${CITY_COORDS[DEFAULT_CITY].lat}&lng=${CITY_COORDS[DEFAULT_CITY].lng}&brand=${encodeURIComponent(DEFAULT_BRAND)}`,
        );
        if (!response.ok) throw new Error('Nearby lookup failed');
        const payload = (await response.json()) as { results: PlaceResult[] };
        if (!cancelled) setResults(payload.results);
      } catch (err) {
        if (!cancelled) {
          setResults([]);
          setError(err instanceof Error ? err.message : 'Nearby lookup failed');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadDefault();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!mapsLive || !apiKey || !mapNode.current) return;
    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then((maps) => {
        if (cancelled || !mapNode.current) return;
        if (!mapRef.current) {
          mapRef.current = new maps.Map(mapNode.current, {
            center: { lat, lng },
            zoom: 13,
            disableDefaultUI: true,
            zoomControl: true,
            styles: LIGHT_MAP_STYLE,
          });
        }
        markersRef.current.forEach((marker) => marker.setMap(null));
        markersRef.current = [];
        const bounds = new maps.LatLngBounds();
        const origin = { lat, lng };
        bounds.extend(origin);
        const originMarker = new maps.Marker({
          map: mapRef.current,
          position: origin,
          title: label,
        });
        markersRef.current.push(originMarker);
        results.forEach((place) => {
          const marker = new maps.Marker({
            map: mapRef.current,
            position: { lat: place.lat, lng: place.lng },
            title: place.name,
          });
          markersRef.current.push(marker);
          bounds.extend({ lat: place.lat, lng: place.lng });
        });
        mapRef.current.fitBounds(bounds);
      })
      .catch(() => {
        if (!cancelled) setMapsError('Google Maps could not load with the configured key.');
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, label, lat, lng, mapsLive, results]);

  const brandOptions = useMemo(() => brands.map((item) => item.name), []);

  return (
    <div className="space-y-4">
      <div className={`panel p-4 text-sm ${mapsLive && !mapsError ? 'border-accent/50' : ''}`}>
        {mapsLive && !mapsError ? (
          <p>
            Google Maps is live for this session. Nearby results use Google Places when the key can search, then fall back to OpenStreetMap if Places returns nothing.
          </p>
        ) : (
          <p>
            Google Maps is not live. Set <code className="font-mono text-accent">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> and rebuild to enable the Google map.
            Nearby search still works with a free OpenStreetMap fallback, and every result can open in Google Maps.
          </p>
        )}
        {mapsError ? <p className="mt-2 text-accent">{mapsError}</p> : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div className="panel space-y-3 p-4">
          <label className="block text-sm font-medium" htmlFor="nearby-brand">
            Brand
          </label>
          <select
            id="nearby-brand"
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="w-full border border-line bg-background px-3 py-2 text-sm outline-none ring-accent/40 focus:ring-2"
          >
            {brandOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>

          <label className="block text-sm font-medium" htmlFor="nearby-location">
            City or address
          </label>
          <input
            id="nearby-location"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full border border-line bg-background px-3 py-2 text-sm outline-none ring-accent/40 focus:ring-2"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void geocodeAndSearch(query)}
              className="bg-accent px-3 py-2 text-sm font-semibold text-[var(--accent-ink)]"
            >
              Search nearby
            </button>
            <button
              type="button"
              onClick={useMyLocation}
              className="border border-line px-3 py-2 text-sm font-semibold hover:border-accent"
            >
              Use my location
            </button>
          </div>

          <p className="text-sm text-muted">{label}</p>
          {downeyEasterEgg ? (
            <p className="text-sm text-accent">Downey is where Taco Bell started in 1962. The first restaurant is still the origin story.</p>
          ) : null}
          {error ? <p className="text-sm text-accent">{error}</p> : null}

          {loading ? (
            <div className="space-y-2" aria-busy="true">
              <div className="skeleton h-16" />
              <div className="skeleton h-16" />
              <div className="skeleton h-16" />
            </div>
          ) : error ? null : results.length === 0 ? (
            <p className="text-sm text-muted">No nearby {brand} locations turned up in this radius.</p>
          ) : (
            <ul className="space-y-2">
              {results.map((place, index) => (
                <li key={place.id} className="border border-line p-3">
                  <p className="font-medium">
                    {index === 0 ? 'Closest · ' : ''}
                    {place.name}
                  </p>
                  <p className="text-sm text-muted">
                    {place.distanceKm.toFixed(1)} km
                    {place.address ? ` · ${place.address}` : ''}
                  </p>
                  <a
                    href={googleMapsSearchUrl(place.name, place.lat, place.lng)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex text-sm text-accent hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel min-h-80 overflow-hidden">
          {loading && results.length === 0 ? (
            <div className="skeleton h-[28rem] w-full" />
          ) : mapsLive && !mapsError ? (
            <div ref={mapNode} className="h-[28rem] w-full" />
          ) : (
            <iframe
              title="OpenStreetMap fallback"
              src={osmEmbedUrl(closest?.lat ?? lat, closest?.lng ?? lng)}
              className="block h-[28rem] w-full border-0"
            />
          )}
        </div>
      </div>
    </div>
  );
}

async function googleNearby(
  maps: typeof google.maps,
  lat: number,
  lng: number,
  brand: string,
): Promise<PlaceResult[]> {
  const host = document.createElement('div');
  const map = new maps.Map(host, { center: { lat, lng }, zoom: 13 });
  const service = new maps.places.PlacesService(map);

  return new Promise((resolve) => {
    service.nearbySearch(
      {
        location: { lat, lng },
        radius: 12000,
        keyword: brand,
      },
      (places, status) => {
        if (status !== 'OK' || !places) {
          resolve([]);
          return;
        }
        const mapped: PlaceResult[] = [];
        places.forEach((place, index) => {
          const point = place.geometry?.location;
          if (!point) return;
          const placeLat = point.lat();
          const placeLng = point.lng();
          mapped.push({
            id: place.place_id ?? String(index),
            name: place.name ?? brand,
            lat: placeLat,
            lng: placeLng,
            address: place.vicinity,
            distanceKm: haversineKm(lat, lng, placeLat, placeLng),
          });
        });
        mapped.sort((a, b) => a.distanceKm - b.distanceKm);
        resolve(mapped);
      },
    );
  });
}

const LIGHT_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#f6f0e6' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#5c5348' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#fffdf8' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#efe4d4' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#d7e4ea' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#efe6d8' }] },
];
