const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY!;
const BASE = "https://api.openweathermap.org/data/2.5";

export interface CurrentWeather {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  conditionCode: number;
  conditionText: string;
  icon: string;
  sunrise: number;
  sunset: number;
  visibility: number;
  pressure: number;
  lat: number;
  lon: number;
}

export interface ForecastDay {
  date: number;
  high: number;
  low: number;
  conditionCode: number;
  conditionText: string;
  pop: number;
}

export interface HourlyItem {
  time: number;
  temp: number;
  conditionCode: number;
  conditionText: string;
  pop: number;
}

export interface AQIData {
  aqi: number;
  label: string;
}

export interface UVData {
  value: number;
}

async function fetchJSON(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.json();
}

export async function fetchCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
  const data = await fetchJSON(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
  return {
    city: data.name,
    country: data.sys.country,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    conditionCode: data.weather[0].id,
    conditionText: data.weather[0].description,
    icon: data.weather[0].icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    visibility: data.visibility,
    pressure: data.main.pressure,
    lat: data.coord.lat,
    lon: data.coord.lon,
  };
}

export async function fetchByCity(city: string): Promise<CurrentWeather> {
  const data = await fetchJSON(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
  return {
    city: data.name,
    country: data.sys.country,
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    conditionCode: data.weather[0].id,
    conditionText: data.weather[0].description,
    icon: data.weather[0].icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    visibility: data.visibility,
    pressure: data.main.pressure,
    lat: data.coord.lat,
    lon: data.coord.lon,
  };
}

export async function fetchForecast(lat: number, lon: number): Promise<{ daily: ForecastDay[]; hourly: HourlyItem[] }> {
  const data = await fetchJSON(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

  const hourly: HourlyItem[] = data.list.slice(0, 24).map((item: any) => ({
    time: item.dt,
    temp: item.main.temp,
    conditionCode: item.weather[0].id,
    conditionText: item.weather[0].description,
    pop: (item.pop ?? 0) * 100,
  }));

  const dayMap = new Map<string, { temps: number[]; codes: number[]; texts: string[]; pops: number[] }>();
  for (const item of data.list) {
    const day = new Date(item.dt * 1000).toDateString();
    if (!dayMap.has(day)) dayMap.set(day, { temps: [], codes: [], texts: [], pops: [] });
    const d = dayMap.get(day)!;
    d.temps.push(item.main.temp);
    d.codes.push(item.weather[0].id);
    d.texts.push(item.weather[0].description);
    d.pops.push((item.pop ?? 0) * 100);
  }

  const daily: ForecastDay[] = Array.from(dayMap.entries())
    .slice(0, 5)
    .map(([day, d]) => ({
      date: new Date(day).getTime() / 1000,
      high: Math.max(...d.temps),
      low: Math.min(...d.temps),
      conditionCode: d.codes[Math.floor(d.codes.length / 2)],
      conditionText: d.texts[Math.floor(d.texts.length / 2)],
      pop: Math.max(...d.pops),
    }));

  return { daily, hourly };
}

export async function fetchAQI(lat: number, lon: number): Promise<AQIData> {
  const data = await fetchJSON(`${BASE}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
  const aqiIndex = data.list[0].main.aqi;
  const labels = ["", "Good", "Fair", "Moderate", "Poor", "Very Poor"];
  return { aqi: aqiIndex, label: labels[aqiIndex] ?? "Unknown" };
}

export async function fetchUVI(lat: number, lon: number): Promise<UVData> {
  try {
    const data = await fetchJSON(`${BASE}/uvi?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
    return { value: data.value };
  } catch {
    return { value: 0 };
  }
}
