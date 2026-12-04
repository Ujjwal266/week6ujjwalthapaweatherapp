import { describeWeatherCode } from "../constants/weatherCodes";
import { convertTemperature, unitSymbol } from "../utils/temperature";

export default function WeatherCard({ city, weather, unit }) {
  const { label, icon } = describeWeatherCode(weather.weatherCode);
  const symbol = unitSymbol(unit);
  const temp = convertTemperature(weather.temperatureC, unit);

  return (
    <article className="weather" aria-labelledby="weather-city">
      <div className="weather__head">
        <h2 id="weather-city" className="weather__city">
          {city.name} <span className="weather__country">{city.country}</span>
        </h2>
        <p className="weather__conditions">
          <span aria-hidden="true" className="weather__icon">{icon}</span> {label}
        </p>
      </div>

      <p className="weather__temp" aria-label={`Temperature ${temp} degrees`}>
        {temp}
        <span className="weather__unit">{symbol}</span>
      </p>

      <dl className="weather__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>{convertTemperature(weather.feelsLikeC, unit)}{symbol}</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.windKmh)} km/h</dd>
        </div>
      </dl>

      <p className="weather__meta">
        Local observation time: {weather.observedAt.replace("T", " ")} ({weather.timezone})
      </p>
    </article>
  );
}
