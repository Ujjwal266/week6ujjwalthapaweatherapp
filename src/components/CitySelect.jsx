import { CITIES } from "../constants/cities";

export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city-select" className="field__label">City</label>
      <select
        id="city-select"
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}, {c.country}
          </option>
        ))}
      </select>
    </div>
  );
}
