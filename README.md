# Batas Weather

A real-time weather app built with Next.js 16, Tailwind CSS v4, and the OpenWeatherMap API. Displays current conditions, hourly and 5-day forecasts, air quality, UV index, and an interactive map — with full light/dark theme support and °C/°F switching.

---

## Features

- **Current weather** — temperature, feels like, humidity, wind speed, pressure, visibility, sunrise/sunset
- **Hourly forecast** — scrollable 24-hour strip with precipitation probability
- **5-day forecast** — daily high/low, condition icon, rain chance
- **Air & atmosphere** — AQI (1–5 scale), UV index with severity label, humidity bar, wind speed
- **Interactive map** — click anywhere on the map to load weather for that location; switches between dark/light tile styles with the theme
- **Search** — city name search with a location button for GPS-based detection
- **Theme toggle** — animated day/night switch (persisted via `next-themes`)
- **Unit toggle** — smooth sliding °C/°F switch, converts all displayed temperatures globally
- **Animated weather icons** — custom Framer Motion icons (sun rays, rain drops, snow drift, lightning, fog, etc.)

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS v4 + styled-components |
| Animation | Framer Motion |
| Map | MapLibre GL + Carto tile layers |
| Weather data | OpenWeatherMap API v2.5 |
| Theme | next-themes (class strategy) |
| Language | TypeScript |

---

## Project Structure

```
app/
  layout.tsx          # Root layout — providers, fonts
  page.tsx            # Main page — data fetching, composition
  globals.css         # Tailwind import, CSS variables, dark/light tokens

components/
  WeatherCard.tsx     # Current conditions card
  HourlyStrip.tsx     # Scrollable hourly forecast
  Forecast.tsx        # 5-day daily forecast list
  ExtraStats.tsx      # AQI, UV, visibility, pressure, humidity, wind
  SearchBar.tsx       # City search input + GPS location button
  MapPicker.tsx       # Interactive map wrapper
  ThemeToggle.tsx     # Animated day/night toggle switch
  UnitToggle.tsx      # °C / °F sliding pill toggle
  Skeleton.tsx        # Loading skeleton for initial fetch
  ui/
    map.tsx                    # MapLibre GL React abstraction
    animated-weather-icons.tsx # Custom animated SVG icons

context/
  WeatherContext.tsx  # Global weather state (current, forecast, AQI, unit)
  ThemeContext.tsx    # Wraps next-themes, exposes dark bool + toggle

lib/
  weather.ts          # OpenWeatherMap API calls + response types
  iconMap.ts          # Maps OWM condition codes to icon components
  storage.ts          # localStorage helpers (last searched city)
  utils.ts            # cn() class merge utility
  StyledComponentsRegistry.tsx  # SSR fix for styled-components
```

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/mdsamiulhaq03/WeatherApp.git
cd WeatherApp
npm install
```

### 2. Add your API key

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free key at [openweathermap.org/api](https://openweathermap.org/api). The free tier covers all endpoints used.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_OPENWEATHER_API_KEY` | Yes | OpenWeatherMap API key |

---

## API Endpoints Used

| Endpoint | Purpose |
|---|---|
| `/data/2.5/weather` | Current conditions by coordinates or city name |
| `/data/2.5/forecast` | 3-hour interval forecast (parsed into hourly + daily) |
| `/data/2.5/air_pollution` | Air Quality Index |
| `/data/2.5/uvi` | UV Index |

All responses use metric units. Temperature conversion to °F is done client-side.

---

## Dark / Light Mode

Theming uses `next-themes` with `attribute="class"`. Tailwind's `dark:` variant is configured as class-based via `tailwind.config.js` (`darkMode: 'class'`), so all `dark:` utilities respond to the `.dark` class on `<html>`. The map switches between Carto's dark-matter and positron tile styles automatically on theme change.

---

## Build for Production

```bash
npm run build
npm start
```
