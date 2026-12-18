import React, { useState } from "react";
import {
  DEFAULT_TEMP_C,
  MAX_TEMP_C,
  MIN_TEMP_C,
  TEMPERATURE_PRESETS,
  clampTemperature,
  formatTemperature,
  getThermalZone,
} from "./temperature";

const App = () => {
  const [temperatureC, setTemperatureC] = useState(DEFAULT_TEMP_C);
  const [unit, setUnit] = useState("C");

  const zone = getThermalZone(temperatureC);
  const primaryReadout = formatTemperature(temperatureC, unit);
  const secondaryReadout = formatTemperature(
    temperatureC,
    unit === "C" ? "F" : "C"
  );

  const updateTemperature = (nextValue) => {
    setTemperatureC(clampTemperature(nextValue));
  };

  return (
    <main className="page-shell">
      <section className="app-container" aria-labelledby="thermostat-heading">
        <header className="thermostat-header">
          <div>
            <span className="eyebrow">Thermostat Control</span>
            <h1 id="thermostat-heading">Temperature</h1>
          </div>

          <div className="unit-toggle" role="group" aria-label="Temperature unit">
            <button
              type="button"
              className={`unit-btn${unit === "C" ? " active" : ""}`}
              aria-pressed={unit === "C"}
              onClick={() => setUnit("C")}
            >
              °C
            </button>
            <button
              type="button"
              className={`unit-btn${unit === "F" ? " active" : ""}`}
              aria-pressed={unit === "F"}
              onClick={() => setUnit("F")}
            >
              °F
            </button>
          </div>
        </header>

        <div className="temperature-display-container">
          <div
            className={`temperature-display ${zone.key}`}
            role="status"
            aria-live="polite"
            aria-label={`Current temperature ${primaryReadout}, ${zone.label}`}
          >
            <span className="zone-badge">{zone.label}</span>
            <span className="primary-temp">{primaryReadout}</span>
            <span className="secondary-temp">{secondaryReadout}</span>
          </div>
        </div>

        <div className="slider-section">
          <input
            type="range"
            className="temp-slider"
            min={MIN_TEMP_C}
            max={MAX_TEMP_C}
            step={1}
            value={temperatureC}
            aria-label="Temperature slider"
            onChange={(e) => updateTemperature(Number(e.target.value))}
          />
          <div className="slider-bounds">
            <span>{formatTemperature(MIN_TEMP_C, unit)}</span>
            <span>{formatTemperature(MAX_TEMP_C, unit)}</span>
          </div>
        </div>

        <div className="button-container">
          <button
            type="button"
            className="step-btn"
            aria-label="Decrease temperature"
            disabled={temperatureC <= MIN_TEMP_C}
            onClick={() => updateTemperature(temperatureC - 1)}
          >
            &minus;
          </button>

          <button
            type="button"
            className="reset-btn"
            disabled={temperatureC === DEFAULT_TEMP_C}
            onClick={() => updateTemperature(DEFAULT_TEMP_C)}
          >
            Reset
          </button>

          <button
            type="button"
            className="step-btn"
            aria-label="Increase temperature"
            disabled={temperatureC >= MAX_TEMP_C}
            onClick={() => updateTemperature(temperatureC + 1)}
          >
            +
          </button>
        </div>

        <div className="presets-row" role="group" aria-label="Temperature presets">
          {TEMPERATURE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`preset-btn${
                temperatureC === preset.valueC ? " active" : ""
              }`}
              aria-pressed={temperatureC === preset.valueC}
              onClick={() => updateTemperature(preset.valueC)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};

export default App;
