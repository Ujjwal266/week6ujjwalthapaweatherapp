const STACK = [
  { name: "React 18", role: "Component model and hooks for state and effects." },
  { name: "React Router 6", role: "Client-side routing between Weather, About and Contact without page reloads." },
  { name: "Axios", role: "HTTP client with request cancellation through AbortController." },
  { name: "Open-Meteo API", role: "Free REST weather data. No account or API key needed." },
  { name: "localStorage", role: "Keeps your theme, temperature unit and last city between visits." },
  { name: "Vite", role: "Dev server and production bundler." },
];

export default function About() {
  return (
    <section className="page page--narrow">
      <h1 className="page__title">About Skycast</h1>
      <p className="lede">
        Skycast is a small weather dashboard built to show how routing, asynchronous data
        fetching and persisted preferences fit together in a React app.
      </p>

      <h2 className="page__subtitle">Built with</h2>
      <dl className="stack">
        {STACK.map((item) => (
          <div key={item.name} className="stack__row">
            <dt>{item.name}</dt>
            <dd>{item.role}</dd>
          </div>
        ))}
      </dl>

      <h2 className="page__subtitle">How it works</h2>
      <p>
        When the page opens, a custom hook requests the current conditions for the selected
        city. Changing the city cancels any request still in flight and starts a new one.
        Temperatures are fetched once in °C and converted in the browser, so switching units
        is instant.
      </p>
    </section>
  );
}
