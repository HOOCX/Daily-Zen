import { getWeather } from "@/lib/weather";
import { Cloud, Sun, CloudRain, Wind } from "lucide-react";

export default async function WeatherWidget() {
    const weather = await getWeather();
    const temp = Math.round(weather.temperature);
    const condition = weather.description.toLowerCase();

    // Determine icon based on weather condition
    const getWeatherIcon = (condition: string) => {
        switch (condition) {
            case "clear sky":
                return <Sun className="w-8 h-8 text-yellow-500" />;
            case "few clouds":
                return <Cloud className="w-8 h-8 text-gray-400" />;
            case "scattered clouds":
                return <Cloud className="w-8 h-8 text-gray-400" />;
            case "broken clouds":
                return <Cloud className="w-8 h-8 text-gray-400" />;
            case "shower rain":
                return <CloudRain className="w-8 h-8 text-blue-500" />;
            case "rain":
                return <CloudRain className="w-8 h-8 text-blue-500" />;
            default:
                return <Wind className="w-8 h-8 text-gray-400" />;
        }
    };

    return (
        <div className="flex flex-col items-start gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Current Weather
            </h2>

            <div className="flex items-center gap-4">
                {/* Weather Icon */}
                <div className="opacity-80">
                    {getWeatherIcon(condition)}
                </div>
                {/* Temperature - Big and Clean */}
                <span className="text-5xl font-light text-neutral-900 tracking-tighter">
                    {temp}°F
                </span>
            </div>
            <p className="text-sm text-neutral-500 font-medium">
                New York- {condition}
            </p>
        </div>
    );
}