import type { Metadata } from 'next';
import { NearbyMap } from '@/components/NearbyMap';
import { isGoogleMapsConfigured } from '@/lib/maps-config';

export const metadata: Metadata = {
  title: 'Nearby map',
  description: 'Enter a location or use your current position to find nearby restaurants such as the closest Taco Bell.',
};

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Nearby restaurants</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Find the closest location</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Filter by brand, jump to a city preset, or search an address. Results sort by distance, and every restaurant has one-click directions in Google Maps and Apple Maps.
        </p>
      </div>
      <NearbyMap googleMapsConfigured={isGoogleMapsConfigured()} />
    </div>
  );
}
