export {};

declare global {
  namespace google.maps {
    class Map {
      constructor(el: HTMLElement, opts: Record<string, unknown>);
      setCenter(latLng: { lat: number; lng: number }): void;
      setZoom(zoom: number): void;
      fitBounds(bounds: LatLngBounds): void;
    }
    class Marker {
      constructor(opts: Record<string, unknown>);
      setMap(map: Map | null): void;
      addListener(event: string, handler: () => void): void;
    }
    class LatLngBounds {
      extend(latLng: { lat: number; lng: number }): void;
    }
    class InfoWindow {
      constructor(opts?: Record<string, unknown>);
      setContent(content: string): void;
      open(opts: { map: Map; anchor?: Marker }): void;
    }
    namespace places {
      class PlacesService {
        constructor(map: Map);
        nearbySearch(
          request: Record<string, unknown>,
          callback: (results: PlaceResult[] | null, status: string) => void,
        ): void;
      }
      interface PlaceResult {
        place_id?: string;
        name?: string;
        vicinity?: string;
        geometry?: { location?: { lat: () => number; lng: () => number } };
      }
    }
  }

  interface Window {
    google?: { maps: typeof google.maps };
    __whenIsItComingMaps?: Promise<typeof google.maps>;
  }
}
