export const UNITS = { CELSIUS: "celsius", FAHRENHEIT: "fahrenheit" };

export function convertTemperature(celsius, unit) {
  if (celsius == null || Number.isNaN(celsius)) return null;
  const value = unit === UNITS.FAHRENHEIT ? (celsius * 9) / 5 + 32 : celsius;
  return Math.round(value);
}

export function unitSymbol(unit) {
  return unit === UNITS.FAHRENHEIT ? "°F" : "°C";
}
