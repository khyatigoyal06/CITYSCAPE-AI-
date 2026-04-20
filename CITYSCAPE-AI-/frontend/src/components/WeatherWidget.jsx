import { CloudRain } from "lucide-react";
import { useEffect, useState } from "react";

const OPEN_WEATHER_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function WeatherWidget() {
  const [weather, setWeather] = useState({ city: "Bengaluru", temp: 28, summary: "Rain likely" });

  useEffect(() => {
    if (!OPEN_WEATHER_KEY) {
      return;
    }

    async function loadWeather() {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=Bengaluru,IN&units=metric&appid=${OPEN_WEATHER_KEY}`,
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        setWeather({
          city: data?.name || "Bengaluru",
          temp: Math.round(data?.main?.temp ?? 28),
          summary: data?.weather?.[0]?.main || "Rain likely",
        });
      } catch {
        // Keep fallback weather for hackathon reliability.
      }
    }

    void loadWeather();
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-200 sm:text-sm">
      <CloudRain className="h-4 w-4 text-amber-300" />
      <span>
        {weather.city} - {weather.temp}C - {weather.summary}
      </span>
    </div>
  );
}

export default WeatherWidget;
