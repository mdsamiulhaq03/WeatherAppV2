const CITY_KEY = "weather_last_city";

export function saveLastCity(city: string) {
  try {
    localStorage.setItem(CITY_KEY, city);
  } catch {}
}

export function loadLastCity(): string | null {
  try {
    return localStorage.getItem(CITY_KEY);
  } catch {
    return null;
  }
}
