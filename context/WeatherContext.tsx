"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import type { CurrentWeather, ForecastDay, HourlyItem, AQIData, UVData } from "@/lib/weather";

interface WeatherState {
  current: CurrentWeather | null;
  daily: ForecastDay[];
  hourly: HourlyItem[];
  aqi: AQIData | null;
  uvi: UVData | null;
  loading: boolean;
  error: string | null;
  unit: "C" | "F";
  lastUpdated: Date | null;
}

interface WeatherContextType extends WeatherState {
  setCurrent: (w: CurrentWeather | null) => void;
  setDaily: (d: ForecastDay[]) => void;
  setHourly: (h: HourlyItem[]) => void;
  setAqi: (a: AQIData | null) => void;
  setUvi: (u: UVData | null) => void;
  setLoading: (l: boolean) => void;
  setError: (e: string | null) => void;
  setUnit: (u: "C" | "F") => void;
  setLastUpdated: (d: Date | null) => void;
}

const WeatherContext = createContext<WeatherContextType>({} as WeatherContextType);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [daily, setDaily] = useState<ForecastDay[]>([]);
  const [hourly, setHourly] = useState<HourlyItem[]>([]);
  const [aqi, setAqi] = useState<AQIData | null>(null);
  const [uvi, setUvi] = useState<UVData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  return (
    <WeatherContext.Provider
      value={{
        current, setCurrent,
        daily, setDaily,
        hourly, setHourly,
        aqi, setAqi,
        uvi, setUvi,
        loading, setLoading,
        error, setError,
        unit, setUnit,
        lastUpdated, setLastUpdated,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export const useWeather = () => useContext(WeatherContext);
