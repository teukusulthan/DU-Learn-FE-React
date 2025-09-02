import { useEffect, useState } from "react";
import { fetchWeather } from "../api/weather";

function useDebounce<T>(value: T, delay: number) {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounceValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounceValue;
}

export function WeatherApp() {
  const [cityInput, setCityInput] = useState("");
  const [weatherData, setWeatherData] = useState<{
    city: string;
    temperature: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const debounceCity = useDebounce(cityInput, 500);

  useEffect(() => {
    if (debounceCity) {
      setLoading(true);
      fetchWeather(debounceCity)
        .then((data) => setWeatherData(data))
        .finally(() => setLoading(false));
    }
  }, [debounceCity]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCityInput(e.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Weather App</h1>

        <input
          type="text"
          placeholder="Enter City"
          value={cityInput}
          onChange={handleOnChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />

        {loading && (
          <p className="mt-4 text-blue-600 font-medium">Loading...</p>
        )}

        {weatherData && !loading && (
          <div className="mt-6 space-y-2">
            <img
              className="w-14 h-14 mx-auto"
              src="/public/weather.png"
              alt=""
            />
            <h2 className="text-xl font-semibold text-gray-700">
              {weatherData.city}
            </h2>
            <h2 className="text-3xl font-bold text-blue-600">
              {weatherData.temperature}°C
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}
