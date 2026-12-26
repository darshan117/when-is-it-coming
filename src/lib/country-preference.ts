export const COUNTRY_STORAGE_KEY = 'when-is-it-coming:country';
export const COUNTRY_EVENT = 'when-is-it-coming:country';
export const CITY_STORAGE_KEY = 'when-is-it-coming:city';
export const CITY_EVENT = 'when-is-it-coming:city';

export const POPULAR_COUNTRY_CODES = ['IN', 'US', 'GB', 'JP', 'AU', 'AE', 'DE', 'MX', 'SG', 'CA', 'KR', 'TH', 'PY'];

export function normalizeCountryCode(value?: string | null) {
  const code = value?.trim().toUpperCase();
  return code && /^[A-Z]{2}$/.test(code) ? code : undefined;
}

export function readStoredCountry() {
  if (typeof window === 'undefined') return undefined;
  return normalizeCountryCode(window.localStorage.getItem(COUNTRY_STORAGE_KEY));
}

export function persistCountry(code: string) {
  const normalized = normalizeCountryCode(code);
  if (!normalized || typeof window === 'undefined') return;
  window.localStorage.setItem(COUNTRY_STORAGE_KEY, normalized);
  window.dispatchEvent(new Event(COUNTRY_EVENT));
}

export function persistCity(slug: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CITY_STORAGE_KEY, slug);
  window.dispatchEvent(new Event(CITY_EVENT));
}
