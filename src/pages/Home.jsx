import { useMemo } from "react";
import CitySelect from "../components/CitySelect";
import UnitToggle from "../components/UnitToggle";
import WeatherCard from "../components/WeatherCard";
import { CITIES, DEFAULT_CITY_ID } from "../constants/cities";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useWeather } from "../hooks/useWeather";

export default function Home({ unit, onUnitChange }) {
  // The last viewed city is remembered too, falling back to the default.
  const [cityId, setCityId] = useLocalStorage("skycast:city", DEFAULT_CITY_ID);

  const city = useMemo(
    () => CITIES.find((c) => c.id === cityId) ?? CITIES.find((c) => c.id === DEFAULT_CITY_ID),
    [cityId]
  );

  const { data, loading, error, retry } = useWeather(city);

  return (
    <section className="page">
      <h1 className="page__title">Current weather</h1>

      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <UnitToggle unit={unit} onChange={onUnitChange} />
      </div>

      <div className="status" aria-live="polite" aria-busy={loading}>
        {loading && <p className="loading">Loading weather for {city.name}…</p>}

        {!loading && error && (
          <div className="error" role="alert">
            <p>{error}</p>
            <button type="button" className="button" onClick={retry}>Try again</button>
          </div>
        )}
      </div>

      {!loading && !error && data && <WeatherCard city={city} weather={data} unit={unit} />}
    </section>
  );
}
