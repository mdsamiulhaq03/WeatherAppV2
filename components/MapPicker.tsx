"use client";

import { useEffect } from "react";
import { Map, MapMarker, MarkerContent, MapControls, useMap } from "@/components/ui/map";

interface MapPickerProps {
  lat: number;
  lon: number;
  onPick: (lat: number, lon: number) => void;
}

function MapClickHandler({ onPick }: { onPick: (lat: number, lon: number) => void }) {
  const { map, isLoaded } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;
    const handler = (e: { lngLat: { lat: number; lng: number } }) => {
      onPick(e.lngLat.lat, e.lngLat.lng);
    };
    map.on("click", handler);
    return () => { map.off("click", handler); };
  }, [map, isLoaded, onPick]);

  return null;
}

function MapFlyTo({ lat, lon }: { lat: number; lon: number }) {
  const { map, isLoaded } = useMap();

  useEffect(() => {
    if (!isLoaded || !map) return;
    map.flyTo({ center: [lon, lat], duration: 800 });
  }, [lat, lon, map, isLoaded]);

  return null;
}

export default function MapPicker({ lat, lon, onPick }: MapPickerProps) {
  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/8 h-72 relative">
      <Map center={[lon, lat]} zoom={5}>
        <MapClickHandler onPick={onPick} />
        <MapFlyTo lat={lat} lon={lon} />
        <MapControls showZoom showLocate position="bottom-right" />
        <MapMarker longitude={lon} latitude={lat}>
          <MarkerContent>
            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-lg shadow-blue-500/50" />
          </MarkerContent>
        </MapMarker>
      </Map>
      <div className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs bg-black/55 text-white backdrop-blur-sm pointer-events-none whitespace-nowrap select-none">
        Click anywhere to load weather for that location
      </div>
    </div>
  );
}
