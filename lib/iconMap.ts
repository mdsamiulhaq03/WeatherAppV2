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
  if (code >= 500 && code <= 501) return RainIcon;
  if ((code >= 502 && code <= 504) || code === 511) return HeavyRainIcon;
  if (code >= 600 && code <= 622) return SnowIcon;
  if (code >= 200 && code <= 232) return ThunderIcon;
  if (code >= 701 && code <= 741) return FogIcon;
  if (code === 771 || code === 781) return WindIcon;
  return isNight ? MoonIcon : SunIcon;
}

export function getBackgroundClass(code: number): string {
  if (code >= 200 && code <= 232) return "bg-storm";
  if (code >= 300 && code <= 321) return "bg-drizzle";
  if (code >= 500 && code <= 531) return "bg-rain";
  if (code >= 600 && code <= 622) return "bg-snow";
  if (code >= 701 && code <= 781) return "bg-fog";
  if (code === 800) return "bg-clear";
  if (code >= 801 && code <= 804) return "bg-cloudy";
  return "bg-clear";
}
