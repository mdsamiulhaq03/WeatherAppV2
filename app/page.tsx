"use client";
import { useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { useWeather } from "@/context/WeatherContext";
import {
  fetchCurrentWeather,
  fetchByCity,
  fetchForecast,
  fetchAQI,
  fetchUVI,
} from "@/lib/weather";
import { saveLastCity, loadLastCity } from "@/lib/storage";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import Forecast from "@/components/Forecast";
import HourlyStrip from "@/components/HourlyStrip";
import ExtraStats from "@/components/ExtraStats";
import UnitToggle from "@/components/UnitToggle";
import ThemeToggle from "@/components/ThemeToggle";
import Skeleton from "@/components/Skeleton";

const MapPicker = dynamic(() => import("@/components/MapPicker"), { ssr: false });


export default function Home() {
  const weather = useWeather();
  const initialized = useRef(false);

  const loadAllData = useCallback(async (lat: number, lon: number) => {
    weather.setLoading(true);
    weather.setError(null);
    try {
      const [current, forecast, aqi, uvi] = await Promise.all([
        fetchCurrentWeather(lat, lon),
        fetchForecast(lat, lon),
        fetchAQI(lat, lon),
        fetchUVI(lat, lon),
      ]);
      weather.setCurrent(current);
      weather.setDaily(forecast.daily);
      weather.setHourly(forecast.hourly);
      weather.setAqi(aqi);
      weather.setUvi(uvi);
      weather.setLastUpdated(new Date());
      saveLastCity(current.city);
    } catch (e: unknown) {
      weather.setError((e as Error)?.message ?? "Failed to fetch weather data.");
    } finally {
      weather.setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = useCallback(async (city: string) => {
    weather.setLoading(true);
    weather.setError(null);
    try {
      const current = await fetchByCity(city);
      weather.setCurrent(current);
      saveLastCity(city);
      const [forecast, aqi, uvi] = await Promise.all([
        fetchForecast(current.lat, current.lon),
        fetchAQI(current.lat, current.lon),
        fetchUVI(current.lat, current.lon),
      ]);
      weather.setDaily(forecast.daily);
      weather.setHourly(forecast.hourly);
      weather.setAqi(aqi);
      weather.setUvi(uvi);
      weather.setLastUpdated(new Date());
    } catch (e: unknown) {
      weather.setError((e as Error)?.message ?? "City not found.");
    } finally {
      weather.setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const lastCity = loadLastCity();
    if (lastCity) {
      handleSearch(lastCity);
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadAllData(pos.coords.latitude, pos.coords.longitude),
        () => handleSearch("London"),
      );
    } else {
      handleSearch("London");
    }
  }, [handleSearch, loadAllData]);

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-xl font-bold text-green-900 dark:text-white tracking-tight">
              Batas Weather
            </h1>
            {weather.current && (
              <p className="text-sm text-zinc-500">
                {new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
              </p>
            )}
            {weather.lastUpdated && (
              <p className="text-xs text-zinc-400 mt-0.5">
                Updated {weather.lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <UnitToggle />
            <ThemeToggle />
          </div>
        </div>

        <SearchBar
          onSearch={handleSearch}
          loading={weather.loading}
          onLocate={() => {
            if (!navigator.geolocation) return;
            weather.setLoading(true);
            navigator.geolocation.getCurrentPosition(
              (pos) => loadAllData(pos.coords.latitude, pos.coords.longitude),
              () => weather.setLoading(false),
            );
          }}
        />

        {weather.error && (
          <div className="rounded-2xl p-4 bg-red-500/20 border border-red-400/30 text-red-500 dark:text-red-300 text-sm">
            {weather.error}
          </div>
        )}

        {weather.loading && !weather.current && <Skeleton />}

        {weather.current && (
          <>
            <WeatherCard />
            <HourlyStrip />
            <Forecast />
            <ExtraStats />
            <MapPicker
              lat={weather.current.lat}
              lon={weather.current.lon}
              onPick={(lat, lon) => loadAllData(lat, lon)}
            />
          </>
        )}
      </div>
    </main>
  );
}
