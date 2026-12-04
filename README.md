# Skycast: Multi-Page Weather App

A responsive, client-side weather app built with **React 18**, **React Router 6**, **Axios** and **Vite**.

## Features

- **Three routes** with no full-page reloads: `/` (weather dashboard), `/about` (build stack), `/contact` (accessible form with paired `<label>`s and a `<textarea>`).
- **Shared `<Navbar>`** on every route, using `NavLink` for active-page highlighting.
- **Live weather**: fetched on mount via `useEffect`, and re-fetched automatically whenever a new city is chosen from the controlled `<select>` (7 cities worldwide). Shows temperature, humidity and conditions, plus feels-like and wind.
- **Persistent preferences** in `localStorage`: temperature unit (°C/°F), theme (light/dark) and last selected city all survive refreshes and browser restarts.

## API choice: Open-Meteo

This project uses the [Open-Meteo Forecast API](https://open-meteo.com/en/docs) (`https://api.open-meteo.com/v1/forecast`).

- **No API key and no environment variables are required.** The app works right after `npm install`.
- Free for non-commercial use, CORS-enabled for browser calls, and returns temperature, relative humidity and a WMO weather code that the app maps to a text label and icon.
- City coordinates are stored in `src/constants/cities.js`, so no geocoding request is needed.

**Want OpenWeatherMap instead?** Replace `src/services/weatherApi.js` and keep the same return shape. Put the key in a `.env` file as `VITE_OWM_API_KEY=your_key` and read it with `import.meta.env.VITE_OWM_API_KEY`. Remember that any key used in client-side code is visible to users.

## Local setup

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # starts http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

## Project structure

```
src/
├── components/     Navbar, CitySelect, UnitToggle, WeatherCard
├── pages/          Home, About, Contact, NotFound
├── hooks/          useLocalStorage, useWeather
├── services/       weatherApi.js (Axios + Open-Meteo)
├── constants/      cities.js, weatherCodes.js
├── utils/          temperature.js (°C/°F conversion)
├── App.jsx         Routes + global preferences
├── main.jsx        BrowserRouter entry point
└── index.css       Design tokens, light/dark themes, responsive layout
```

## How infinite render loops are avoided

- `useLocalStorage` reads storage once with a lazy `useState` initialiser. Its write effect depends only on `[key, value]`.
- `useWeather` has the dependencies `[city, reloadToken]`. The `city` object is memoised with `useMemo` from the stored id and comes from a constant list, so its identity only changes when the user picks another city.
- Each fetch uses an `AbortController`, and the effect cleanup cancels in-flight requests, so a slow response can never overwrite a newer one.
- Temperatures are fetched once in °C and converted in the browser, so toggling units does not trigger a request.

## Notes

- The Contact form validates input client-side but has no backend. Submitting only shows a confirmation message.
- Deploying to a static host? Configure a fallback to `index.html` so that deep links like `/about` work on refresh.

## Data attribution

Weather data by [Open-Meteo.com](https://open-meteo.com/).
