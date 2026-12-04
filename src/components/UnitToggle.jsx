import { UNITS } from "../utils/temperature";

export default function UnitToggle({ unit, onChange }) {
  const options = [
    { value: UNITS.CELSIUS, label: "°C" },
    { value: UNITS.FAHRENHEIT, label: "°F" },
  ];

  return (
    <div className="field">
      <span className="field__label" id="unit-label">Temperature unit</span>
      <div className="segmented" role="radiogroup" aria-labelledby="unit-label">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={unit === o.value}
            className={"segmented__btn" + (unit === o.value ? " is-selected" : "")}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
