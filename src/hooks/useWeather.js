import { useEffect, useState, useCallback } from "react";
import { fetchCurrentWeather } from "../services/weatherApi";

/**
 * Loads weather for `city` on mount and whenever the city changes.
 * Stale requests are aborted so a slow response can never overwrite a newer one.
 */
export function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [reloadToken, setReloadToken] = useState(0);

  const retry = useCallback(() => setReloadToken((n) => n + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (controller.signal.aborted || err?.code === "ERR_CANCELED") return;
        setState({
          data: null,
          loading: false,
          error: "Couldn't load the weather. Check your connection and try again.",
        });
      });

    return () => controller.abort();
    // `city` is an object from a constant list, memoised by the caller, so it is stable.
  }, [city, reloadToken]);

  return { ...state, retry };
}
