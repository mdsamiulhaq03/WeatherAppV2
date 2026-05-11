"use client";
import { useWeather } from "@/context/WeatherContext";
import { getWeatherIcon } from "@/lib/iconMap";
import { SunriseIcon, SunsetIcon } from "@/components/ui/animated-weather-icons";

function toDisplay(tempC: number, unit: "C" | "F") {
  return unit === "C" ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
}

function windDisplay(ms: number, unit: "C" | "F") {
  return unit === "C" ? `${ms.toFixed(1)} m/s` : `${(ms * 2.237).toFixed(0)} mph`;
}

function visDisplay(meters: number, unit: "C" | "F") {
  return unit === "C"
    ? `${(meters / 1000).toFixed(1)} km`
    : `${(meters / 1609).toFixed(1)} mi`;
}

function formatTime(unix: number) {
  return new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function WeatherCard() {
  const { current, unit } = useWeather();

  if (!current) return null;

  const isNight = Date.now() / 1000 > current.sunset || Date.now() / 1000 < current.sunrise;
  const Icon = getWeatherIcon(current.conditionCode, isNight);

  return (
    <div className="rounded-2xl p-6 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md text-zinc-900 dark:text-white">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {toDisplay(current.temp, unit)}°{unit}
          </div>
          <div className="text-lg font-semibold mt-1 capitalize text-zinc-700 dark:text-zinc-200">{current.conditionText}</div>
          <div className="text-sm mt-0.5 text-zinc-500">
            {current.city}, {current.country}
          </div>
        </div>
        <Icon size={80} />
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        <Stat label="Feels Like" value={`${toDisplay(current.feelsLike, unit)}°${unit}`} />
        <Stat label="Humidity" value={`${current.humidity}%`} />
        <Stat label="Wind" value={windDisplay(current.windSpeed, unit)} />
        <Stat label="Visibility" value={visDisplay(current.visibility, unit)} />
      </div>

      <div className="mt-4 flex gap-5 text-sm text-zinc-500">
        <span className="flex items-center gap-1.5">
          <SunriseIcon size={16} />
          {formatTime(current.sunrise)} rise
        </span>
        <span className="flex items-center gap-1.5">
          <SunsetIcon size={16} />
          {formatTime(current.sunset)} set
        </span>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl px-3 py-2.5 bg-zinc-100 dark:bg-white/4 border border-zinc-200 dark:border-white/6">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="font-semibold mt-0.5 text-zinc-800 dark:text-zinc-100">{value}</div>
    </div>
  );
}
