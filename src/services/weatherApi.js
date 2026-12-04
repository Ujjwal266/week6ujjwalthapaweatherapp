import axios from "axios";

// Open-Meteo: free, CORS-enabled, and requires no API key.
const client = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
  timeout: 10000,
});

/**
 * Fetch current conditions for a city. Temperatures always come back in °C;
 * the UI converts to °F so toggling units never needs a new request.
 * @param {{latitude:number, longitude:number}} city
 * @param {AbortSignal} [signal]
 */
export async function fetchCurrentWeather(city, signal) {
  const { data } = await client.get("/forecast", {
    signal,
    params: {
      latitude: city.latitude,
      longitude: city.longitude,
      current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m",
      timezone: "auto",
    },
  });

  const c = data?.current;
  if (!c) throw new Error("The weather service returned an unexpected response.");

  return {
    temperatureC: c.temperature_2m,
    feelsLikeC: c.apparent_temperature,
    humidity: c.relative_humidity_2m,
    windKmh: c.wind_speed_10m,
    weatherCode: c.weather_code,
    observedAt: c.time,
    timezone: data.timezone,
  };
}
