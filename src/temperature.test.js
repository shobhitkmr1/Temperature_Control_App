import {
  DEFAULT_TEMP_C,
  MAX_TEMP_C,
  MIN_TEMP_C,
  celsiusToFahrenheit,
  clampTemperature,
  formatTemperature,
  getThermalZone,
} from "./temperature";

describe("clampTemperature", () => {
  test("clamps values to [MIN_TEMP_C, MAX_TEMP_C] and falls back on non-finite", () => {
    expect(clampTemperature(-100)).toBe(MIN_TEMP_C);
    expect(clampTemperature(200)).toBe(MAX_TEMP_C);
    expect(clampTemperature(21.4)).toBe(21);
    expect(clampTemperature(Number.NaN)).toBe(DEFAULT_TEMP_C);
  });
});

describe("getThermalZone", () => {
  test("maps thermal thresholds deterministically without 10°C boundary gap", () => {
    expect(getThermalZone(-20)).toEqual({ key: "cold", label: "Cold" });
    expect(getThermalZone(10)).toEqual({ key: "cold", label: "Cold" });
    expect(getThermalZone(11)).toEqual({ key: "neutral", label: "Moderate" });
    expect(getThermalZone(19)).toEqual({ key: "neutral", label: "Moderate" });
    expect(getThermalZone(20)).toEqual({ key: "hot", label: "Hot" });
    expect(getThermalZone(50)).toEqual({ key: "hot", label: "Hot" });
  });
});

describe("celsiusToFahrenheit & formatTemperature", () => {
  test("converts and formats °C and °F strings", () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(10)).toBe(50);
    expect(celsiusToFahrenheit(20)).toBe(68);
    expect(formatTemperature(10, "C")).toBe("10°C");
    expect(formatTemperature(10, "F")).toBe("50°F");
  });
});
