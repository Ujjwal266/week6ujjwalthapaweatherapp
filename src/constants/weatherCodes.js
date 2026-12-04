// WMO weather interpretation codes used by Open-Meteo.
const GROUPS = [
  { codes: [0], label: "Clear sky", icon: "☀️" },
  { codes: [1], label: "Mostly clear", icon: "🌤️" },
  { codes: [2], label: "Partly cloudy", icon: "⛅" },
  { codes: [3], label: "Overcast", icon: "☁️" },
  { codes: [45, 48], label: "Fog", icon: "🌫️" },
  { codes: [51, 53, 55, 56, 57], label: "Drizzle", icon: "🌦️" },
  { codes: [61, 63, 65, 66, 67], label: "Rain", icon: "🌧️" },
  { codes: [71, 73, 75, 77], label: "Snow", icon: "❄️" },
  { codes: [80, 81, 82], label: "Rain showers", icon: "🌧️" },
  { codes: [85, 86], label: "Snow showers", icon: "🌨️" },
  { codes: [95, 96, 99], label: "Thunderstorm", icon: "⛈️" },
];

export function describeWeatherCode(code) {
  const match = GROUPS.find((g) => g.codes.includes(code));
  return match ?? { label: "Unknown conditions", icon: "🌡️" };
}
