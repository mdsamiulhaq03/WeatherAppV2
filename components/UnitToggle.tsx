"use client";
import { useWeather } from "@/context/WeatherContext";

export default function UnitToggle() {
  const { unit, setUnit } = useWeather();
  const isFahrenheit = unit === "F";

  const toggle = () => setUnit(isFahrenheit ? "C" : "F");

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{
        fontSize: 15, fontWeight: 500,
        color: isFahrenheit ? "#888" : "var(--foreground)",
        transition: "color 0.25s ease",
        width: 24, textAlign: "center",
      }}>
        °C
      </span>

      <div
        role="switch"
        aria-checked={isFahrenheit}
        aria-label="Toggle Celsius / Fahrenheit"
        tabIndex={0}
        onClick={toggle}
        onKeyDown={e => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            toggle();
          }
        }}
        style={{
          position: "relative", width: 72, height: 36,
          borderRadius: 100, cursor: "pointer",
          background: isFahrenheit ? "#185FA5" : "#e5e7eb",
          border: `1px solid ${isFahrenheit ? "#0C447C" : "#d1d5db"}`,
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div style={{
          position: "absolute", top: 4, left: 4,
          width: 28, height: 28, borderRadius: "50%",
          background: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: isFahrenheit ? "translateX(36px)" : "translateX(0)",
          transition: "transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
        }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#185FA5" }}>
            {isFahrenheit ? "F" : "C"}
          </span>
        </div>
      </div>

      <span style={{
        fontSize: 15, fontWeight: 500,
        color: isFahrenheit ? "var(--foreground)" : "#888",
        transition: "color 0.25s ease",
        width: 24, textAlign: "center",
      }}>
        °F
      </span>
    </div>
  );
}
