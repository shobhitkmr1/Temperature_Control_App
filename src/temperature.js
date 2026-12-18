export const MIN_TEMP_C = -20;
export const MAX_TEMP_C = 50;
export const DEFAULT_TEMP_C = 10;

export const TEMPERATURE_PRESETS = [
  { id: "freezing", label: "Freezing", valueC: 0 },
  { id: "cool", label: "Cool", valueC: 10 },
  { id: "comfort", label: "Comfort", valueC: 21 },
  { id: "warm", label: "Warm", valueC: 28 },
];

/**
 * Clamps a numeric Celsius value within [MIN_TEMP_C, MAX_TEMP_C].
 *
 * @param {number} valueC
 * @returns {number}
 */
export function clampTemperature(valueC) {
  const num = Number(valueC);
  if (!Number.isFinite(num)) {
    return DEFAULT_TEMP_C;
  }
  return Math.min(MAX_TEMP_C, Math.max(MIN_TEMP_C, Math.round(num)));
}

/**
 * Derives the active thermal zone purely from the Celsius temperature.
 *
 * @param {number} tempC
 * @returns {{key: "cold" | "neutral" | "hot", label: string}}
 */
export function getThermalZone(tempC) {
  if (tempC <= 10) {
    return { key: "cold", label: "Cold" };
  }
  if (tempC < 20) {
    return { key: "neutral", label: "Moderate" };
  }
  return { key: "hot", label: "Hot" };
}

/**
 * Converts Celsius to rounded Fahrenheit.
 *
 * @param {number} tempC
 * @returns {number}
 */
export function celsiusToFahrenheit(tempC) {
  return Math.round((tempC * 9) / 5 + 32);
}

/**
 * Formats a Celsius value for the selected display unit ("C" or "F").
 *
 * @param {number} tempC
 * @param {"C" | "F"} [unit="C"]
 * @returns {string}
 */
export function formatTemperature(tempC, unit = "C") {
  if (unit === "F") {
    return `${celsiusToFahrenheit(tempC)}°F`;
  }
  return `${tempC}°C`;
}
