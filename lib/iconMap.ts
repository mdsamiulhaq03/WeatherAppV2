import {
  SunIcon,
  MoonIcon,
  CloudIcon,
  PartlyCloudyIcon,
  RainIcon,
  HeavyRainIcon,
  SnowIcon,
  ThunderIcon,
  WindIcon,
  FogIcon,
} from "@/components/ui/animated-weather-icons";

export function getWeatherIcon(code: number, isNight = false) {
  if (code === 800) return isNight ? MoonIcon : SunIcon;
  if (code >= 801 && code <= 802) return PartlyCloudyIcon;
  if (code >= 803 && code <= 804) return CloudIcon;
  if (code >= 200 && code <= 232) return ThunderIcon;
  if (code >= 300 && code <= 321) return RainIcon;          // drizzle
  if (code >= 500 && code <= 501) return RainIcon;          // light rain
  if (code >= 502 && code <= 531) return HeavyRainIcon;     // heavy rain + showers (511 freezing rain included)
  if (code >= 600 && code <= 622) return SnowIcon;
  if (code >= 701 && code <= 741) return FogIcon;
  if (code === 771 || code === 781) return WindIcon;
  return isNight ? MoonIcon : SunIcon;
}
