"use client";
import { useWeather } from "@/context/WeatherContext";
import { getWeatherIcon } from "@/lib/iconMap";

function toDisplay(tempC: number, unit: "C" | "F") {
  return unit === "C" ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
}

function Droplet() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d="M12 2C6.5 9 4 13.5 4 16a8 8 0 0 0 16 0c0-2.5-2.5-7-8-14z"/>
    </svg>
  );
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Forecast() {
  const { daily, unit } = useWeather();

  if (!daily.length) return null;

  return (
    <div className="rounded-2xl p-5 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md text-zinc-900 dark:text-white">
      <h2 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
        5-Day Forecast
      </h2>
      <div className="flex flex-col gap-2">
        {daily.map((day, i) => {
          const Icon = getWeatherIcon(day.conditionCode);
          const date = new Date(day.date * 1000);
          return (
            <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-zinc-100 dark:bg-white/3 hover:bg-zinc-200 dark:hover:bg-white/6 transition-colors border border-zinc-200 dark:border-white/4">
              <span className="text-sm font-semibold w-10 text-zinc-500 dark:text-zinc-400 shrink-0">
                {i === 0 ? "Today" : DAYS[date.getDay()]}
              </span>
              <Icon size={32} />
              <span className="flex-1 text-xs capitalize text-zinc-500">
                {day.conditionText}
              </span>
              {day.pop > 0 && (
                <span className="flex items-center gap-0.5 text-xs text-blue-400/80">
                  <Droplet />
                  {Math.round(day.pop)}%
                </span>
              )}
              <div className="flex gap-2 text-sm font-semibold">
                <span className="text-zinc-800 dark:text-zinc-100">{toDisplay(day.high, unit)}°</span>
                <span className="text-zinc-400 dark:text-zinc-600">{toDisplay(day.low, unit)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
