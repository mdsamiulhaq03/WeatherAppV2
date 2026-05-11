# Hawa Somachar 🌤️

A beautifully animated real-time weather app built with Next.js 16, featuring live forecasts, interactive maps, air quality tracking, and smooth scroll animations.

---

## Features

- **Live Weather Data** — Current temperature, feels like, humidity, wind speed, visibility, and pressure
- **Hourly Forecast** — 24-hour scrollable strip with animated weather icons and precipitation probability
- **5-Day Forecast** — Daily high/low temps, condition icons, and rain chance
- **Air & Atmosphere** — AQI with health descriptions, UV index with recommendations, and atmosphere stats
- **Interactive Map** — Click anywhere on the map to load weather for that location
- **Unit Toggle** — Switch between °C / °F (wind and visibility convert automatically)
- **Dark / Light Mode** — Theme-aware map tiles, icons, and logo swap
- **Animated Weather Icons** — Custom Framer Motion icons (sun rays, drifting clouds, falling rain, etc.)
- **Blur-up Scroll Animations** — Sections reveal with a smooth blur-in effect as you scroll
- **GPS Location** — One-tap locate button to load weather at your current position
- **Last Updated Timestamp** — Always know how fresh the data is

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion 12 |
| Map | MapLibre GL |
| Theme | next-themes |
| Icons | Lucide React |
| Fonts | Geist (body), Angkor (heading) |
| Weather API | OpenWeatherMap v2.5 |

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/mdsamiulhaq03/WeatherApp.git
cd WeatherApp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

Get a free API key at [openweathermap.org](https://openweathermap.org/api). The free tier covers all endpoints used.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
├── app/
│   ├── page.tsx          # Main page — data fetching, layout, scroll animations
│   ├── layout.tsx        # Root layout — providers, fonts, metadata
│   ├── globals.css       # Global styles and dark/light theme tokens
│   └── error.tsx         # Error boundary
├── components/
│   ├── WeatherCard.tsx   # Current conditions card
│   ├── HourlyStrip.tsx   # Horizontal 24-hour forecast strip
│   ├── Forecast.tsx      # 5-day daily forecast list
│   ├── ExtraStats.tsx    # AQI, UV index, wind, visibility, pressure, humidity
│   ├── MapPicker.tsx     # Interactive map with click-to-load weather
│   ├── SearchBar.tsx     # City search + GPS locate button
│   ├── Skeleton.tsx      # Full-page loading skeleton
│   ├── UnitToggle.tsx    # °C / °F sliding pill toggle
│   ├── ThemeToggle.tsx   # Animated dark / light mode toggle
│   └── ui/
│       ├── animated-weather-icons.tsx  # Custom Framer Motion SVG icons
│       └── map.tsx                     # MapLibre GL React abstraction
├── context/
│   ├── WeatherContext.tsx  # Global weather state (current, forecast, AQI, unit)
│   └── ThemeContext.tsx    # Wraps next-themes, exposes dark bool + toggle fn
├── lib/
│   ├── weather.ts          # OpenWeatherMap API calls + TypeScript types
│   ├── iconMap.ts          # Maps OWM condition codes → animated icon components
│   ├── storage.ts          # localStorage helper (persists last searched city)
│   └── utils.ts            # cn() class merge utility
└── public/
    ├── HawaIcon.png        # Logo used in dark mode
    └── HawaIconwhite.png   # Logo used in light mode
```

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
| `/data/2.5/air_pollution` | Air Quality Index (1–5 scale) |
| `/data/2.5/uvi` | UV Index |

All API responses use metric units. °F conversion is handled client-side.

---

The app builds as fully static and is served from Vercel's global edge CDN.

---

## Dark / Light Mode

Theming uses `next-themes` with `attribute="class"`. All `dark:` Tailwind utilities respond to the `.dark` class on `<html>`. The map automatically switches between Carto's **dark-matter** and **positron** tile styles on theme change. The logo also swaps between `HawaIcon.png` (dark) and `HawaIconwhite.png` (light).

---

## License

MIT — feel free to use, modify, and build upon this project.

---

Built with ♥ by **Samiul**
