export function getGoogleMapsApiKey() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  return key ? key : undefined;
}

export function isGoogleMapsConfigured() {
  return Boolean(getGoogleMapsApiKey());
}
