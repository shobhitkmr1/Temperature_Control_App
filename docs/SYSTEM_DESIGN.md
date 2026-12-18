# System Design & Architecture — Temperature Control App

This document describes the state architecture, pure thermal domain model, UI/accessibility guarantees, and CI pipeline of **Temperature Control App**.

---

## 1. Goals & Requirements

### Functional Requirements
1. **Deterministic Thermal Zones**: Map any temperature in `[-20°C, 50°C]` unambiguously to `Cold` (`<= 10°C`), `Moderate` (`11–19°C`), or `Hot` (`>= 20°C`) with zero boundary gaps.
2. **Multi-Modal Input & Unit Display**: Support stepper buttons (`+`/`−`), range slider, preset triggers (`Freezing`, `Cool`, `Comfort`, `Warm`), `Reset` (`10°C`), and instant `°C` / `°F` primary display toggling.
3. **Hard Range Clamping**: Clamp temperature updates inside `[-20°C, 50°C]` and disable stepper buttons when at bounds.

### Non-Functional Requirements
1. **Single Source of Truth**: Keep temperature stored exclusively in Celsius (`temperatureC`) and derive thermal zone and Fahrenheit formatting on render so visual color, label, and readout can never drift out of sync.
2. **Accessibility**: Expose `aria-label`, `aria-pressed`, `role="status"` live announcements, native `<input type="range">` keyboard stepping, and clear `:focus-visible` rings.
3. **Pure Testable Domain**: Isolate clamping, conversion, and zone classification inside `src/temperature.js` for fast unit verification.

---

## 2. Component & Domain Architecture

```mermaid
flowchart TB
    subgraph Domain["Pure Thermal Domain (src/temperature.js)"]
        Bounds["MIN_TEMP_C (-20), MAX_TEMP_C (50), DEFAULT_TEMP_C (10)"]
        Clamp["clampTemperature(value)"]
        Zone["getThermalZone(tempC)"]
        Format["celsiusToFahrenheit & formatTemperature"]
    end

    subgraph State["Component State (src/App.js)"]
        TempC["temperatureC (Single Source of Truth)"]
        Unit["unit ('C' | 'F')"]
    end

    subgraph View["UI Controls & Dial"]
        Toggle["Unit Toggle (°C / °F)"]
        Dial["Thermal Dial (cold | neutral | hot)"]
        Slider["Range Slider (-20..50)"]
        Steppers["− / Reset / + Controls"]
        Presets["Preset Buttons"]
    end

    Steppers --> Clamp
    Slider --> Clamp
    Presets --> Clamp
    Clamp --> TempC
    Toggle --> Unit
    TempC --> Zone
    TempC --> Format
    Unit --> Format
    Zone --> Dial
    Format --> Dial
```

---

## 3. Thermal Zone State Machine

```mermaid
stateDiagram-v2
    [*] --> Cold: Initial (10°C)
    Cold --> Moderate: tempC >= 11
    Moderate --> Cold: tempC <= 10
    Moderate --> Hot: tempC >= 20
    Hot --> Moderate: tempC <= 19
```

### Thermal Zone Mapping

| Celsius Range | Zone Key | Display Label | Accent Palette |
| --- | --- | --- | --- |
| `-20°C` to `10°C` | `cold` | `Cold` | Deep Blue (`#035aa6` -> `#0284c7`) |
| `11°C` to `19°C` | `neutral` | `Moderate` | Slate (`#475569` -> `#64748b`) |
| `20°C` to `50°C` | `hot` | `Hot` | Amber/Red (`#ea580c` -> `#ef4444`) |

### Key Design Decisions
- **Eliminating Dual State**: Storing a separate `temperatureColor` string caused asymmetric transitions around `10°C`. Computing `getThermalZone(temperatureC)` during render guarantees state invariants by construction.
- **Canonical Celsius Storage**: Storing `temperatureC` rather than converting back and forth on every step prevents cumulative rounding drift when switching between `°C` and `°F`.

---

## 4. Build, Testing & CI Pipeline

```mermaid
flowchart LR
    Push["Push / PR to main"] --> Checkout["actions/checkout@v4"]
    Checkout --> Matrix["Node.js Matrix (20, 22)"]
    Matrix --> Install["npm ci"]
    Install --> Test["CI=true npm test (Jest + RTL)"]
    Test --> Build["npm run build (Webpack 5 Bundle)"]
```

- **Unit Tests (`src/temperature.test.js`)**: Verifies bounds clamping, `NaN` fallback, all thermal thresholds (`-20`, `10`, `11`, `19`, `20`, `50`), and `°C`/`°F` formatting.
- **Component & Regression Tests (`src/App.test.js`)**: Verifies initial `10°C` Cold state, `10 -> 11 -> 10` Cold regression fix, `20°C` Hot transition, unit toggling, presets, slider bounds disabling, and `Reset`.
