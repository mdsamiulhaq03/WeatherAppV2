"use client";
import { useWeather } from "@/context/WeatherContext";
import { getWeatherIcon } from "@/lib/iconMap";

function toDisplay(tempC: number, unit: "C" | "F") {
  return unit === "C" ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
}

export default function HourlyStrip() {
  const { hourly, unit } = useWeather();

  if (!hourly.length) return null;

  return (
    <div className="rounded-2xl p-5 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md text-zinc-900 dark:text-white">
      <h2 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
        Hourly Forecast
      </h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {hourly.map((h, i) => {
          const Icon = getWeatherIcon(h.conditionCode);
          const time = new Date(h.time * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          return (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[64px] rounded-xl px-2 py-3 bg-zinc-100 dark:bg-white/3 border border-zinc-200 dark:border-white/4 shrink-0">
              <span className="text-xs text-zinc-500">{time}</span>
              <Icon size={36} />
              <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{toDisplay(h.temp, unit)}°</span>
              {h.pop > 0 && (
                <span className="text-xs text-blue-400/80">
                  {Math.round(h.pop)}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
