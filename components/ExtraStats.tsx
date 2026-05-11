"use client";
import { useWeather } from "@/context/WeatherContext";

function aqiColor(aqi: number) {
  const colors = ["", "text-emerald-400", "text-yellow-400", "text-orange-400", "text-red-400", "text-purple-400"];
  return colors[aqi] ?? "text-zinc-400";
}

function aqiDescription(aqi: number) {
  const desc = [
    "",
    "Air quality is satisfactory.",
    "Acceptable; minor concern for sensitive groups.",
    "Sensitive groups may experience health effects.",
    "Health effects possible for everyone.",
    "Serious effects; stay indoors if possible.",
  ];
  return desc[aqi] ?? "";
}

function uvLabel(uv: number) {
  if (uv <= 2) return { label: "Low", color: "text-emerald-400" };
  if (uv <= 5) return { label: "Moderate", color: "text-yellow-400" };
  if (uv <= 7) return { label: "High", color: "text-orange-400" };
  if (uv <= 10) return { label: "Very High", color: "text-red-400" };
  return { label: "Extreme", color: "text-purple-400" };
}

function uvRecommendation(uv: number) {
  if (uv <= 2) return "No protection needed.";
  if (uv <= 5) return "Wear SPF 15+ sunscreen.";
  if (uv <= 7) return "SPF 30+, seek shade midday.";
  if (uv <= 10) return "SPF 50+, limit outdoor time.";
  return "Avoid going outside.";
}

function windDisplay(ms: number, unit: "C" | "F") {
  return unit === "C" ? `${ms.toFixed(1)} m/s` : `${(ms * 2.237).toFixed(0)} mph`;
}

function visDisplay(meters: number, unit: "C" | "F") {
  return unit === "C"
    ? `${(meters / 1000).toFixed(1)} km`
    : `${(meters / 1609).toFixed(1)} mi`;
}

export default function ExtraStats() {
  const { current, aqi, uvi, unit } = useWeather();

  if (!current) return null;

  const uvInfo = uvi ? uvLabel(uvi.value) : null;

  return (
    <div className="rounded-2xl p-5 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md text-zinc-900 dark:text-white">
      <h2 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
        Air & Atmosphere
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {aqi && (
          <StatCard label="Air Quality">
            <span className={`text-xl font-bold ${aqiColor(aqi.aqi)}`}>{aqi.label}</span>
            <span className="text-xs text-zinc-500">AQI {aqi.aqi}/5</span>
            <span className="text-xs text-zinc-400 leading-tight">{aqiDescription(aqi.aqi)}</span>
          </StatCard>
        )}
        {uvi && uvInfo && (
          <StatCard label="UV Index">
            <span className={`text-xl font-bold ${uvInfo.color}`}>{uvi.value.toFixed(1)}</span>
            <span className="text-xs text-zinc-500">{uvInfo.label}</span>
            <span className="text-xs text-zinc-400 leading-tight">{uvRecommendation(uvi.value)}</span>
          </StatCard>
        )}
        <StatCard label="Pressure">
          <span className="text-xl font-bold text-zinc-800 dark:text-zinc-100">{current.pressure}</span>
          <span className="text-xs text-zinc-500">hPa</span>
        </StatCard>
        <StatCard label="Humidity">
          <span className="text-xl font-bold text-zinc-800 dark:text-zinc-100">{current.humidity}%</span>
          <div className="h-1 rounded-full bg-zinc-200 dark:bg-white/8 mt-1.5 w-full">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{ width: `${current.humidity}%` }}
            />
          </div>
        </StatCard>
        <StatCard label="Wind Speed">
          <span className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
            {unit === "C" ? current.windSpeed.toFixed(1) : (current.windSpeed * 2.237).toFixed(0)}
          </span>
          <span className="text-xs text-zinc-500">{unit === "C" ? "m/s" : "mph"}</span>
        </StatCard>
        <StatCard label="Visibility">
          <span className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
            {unit === "C" ? (current.visibility / 1000).toFixed(1) : (current.visibility / 1609).toFixed(1)}
          </span>
          <span className="text-xs text-zinc-500">{unit === "C" ? "km" : "mi"}</span>
        </StatCard>
      </div>
    </div>
  );
}

function StatCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl p-3 flex flex-col gap-1 bg-zinc-100 dark:bg-white/3 border border-zinc-200 dark:border-white/5">
      <div className="text-xs text-zinc-500">{label}</div>
      {children}
    </div>
  );
}
