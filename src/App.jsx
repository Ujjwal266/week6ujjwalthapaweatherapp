import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { UNITS } from "./utils/temperature";

export default function App() {
  // Both preferences persist to localStorage via the same hook.
  const [theme, setTheme] = useLocalStorage("skycast:theme", "light");
  const [unit, setUnit] = useLocalStorage("skycast:unit", UNITS.CELSIUS);

  useEffect(() => {
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  }, [theme]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <main id="main" className="container">
        <Routes>
          <Route path="/" element={<Home unit={unit} onUnitChange={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>
      </footer>
    </>
  );
}
