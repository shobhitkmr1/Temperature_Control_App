# Temperature Control App

[![CI](https://github.com/shobhitkmr1/Temperature_Control_App/actions/workflows/ci.yml/badge.svg)](https://github.com/shobhitkmr1/Temperature_Control_App/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=000)
![Testing](https://img.shields.io/badge/Testing-Jest%20%2B%20RTL-C21325?logo=jest&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

An interactive React 18 thermostat control application featuring pure derived thermal zones (`Cold`, `Moderate`, `Hot`), `°C` / `°F` dual-unit display, bounded step & range-slider controls (`-20°C` to `50°C`), quick temperature presets, keyboard accessibility, and automated Jest + React Testing Library tests.

**Live Demo:** https://radiant-narwhal-03216f.netlify.app/

---

## Key Features & Fixes

- **Derived Thermal State (`src/temperature.js`)**: Eliminates the `10°C` boundary hysteresis bug by computing the active zone (`Cold <= 10°C`, `Moderate 11–19°C`, `Hot >= 20°C`) directly from `temperatureC`.
- **Dual Unit Display & Toggle**: Switch primary display between Celsius (`°C`) and Fahrenheit (`°F`) while viewing the converted value inline.
- **Bounded Controls & Presets**: Adjust temperature via `+`/`−` steppers, continuous range slider (`-20°C` to `50°C`), quick presets (`Freezing`, `Cool`, `Comfort`, `Warm`), or `Reset` (`10°C`), with disabled bounds protection.
- **Accessibility & Clean Styling**: Proper `aria-label`, `aria-pressed`, `role="status"` live announcements, and `:focus-visible` keyboard rings without conflicting hover animations.
- **Automated Test Suite**: Unit tests (`src/temperature.test.js`) and component/regression tests (`src/App.test.js`).

---

## Architecture Overview

See **[docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md)** for the state model, thermal-zone transition diagram, component architecture, and CI pipeline design.

```mermaid
flowchart TB
    Index["src/index.js (React 18 StrictMode)"] --> App["src/App.js (temperatureC, unit)"]
    App --> Domain["src/temperature.js (clampTemperature, getThermalZone, formatTemperature)"]
    Domain -->|"zone, primaryReadout, secondaryReadout"| Dial["Circular Thermal Dial (role=status)"]
    App --> Controls["Unit Toggle + Slider + Steppers + Presets"]
    Styles["src/index.css"] --> App
    Tests["src/temperature.test.js & src/App.test.js"] --> Domain
    Tests --> App
```

---

## Project Structure

```text
Temperature_Control_App/
├── .github/
│   ├── workflows/
│   │   └── ci.yml                # Automated Jest tests & Webpack production build
│   ├── ISSUE_TEMPLATE/           # Bug report & feature request templates
│   └── pull_request_template.md
├── docs/
│   └── SYSTEM_DESIGN.md          # State model, thermal zone rules & CI design
├── public/
│   └── index.html
├── src/
│   ├── App.js                    # Accessible thermostat UI & controls
│   ├── App.test.js               # Component & boundary regression tests
│   ├── index.css                 # Thermostat dial & dark-mode styling
│   ├── index.js                  # React 18 root entry point
│   ├── setupTests.js             # jest-dom matcher registration
│   ├── temperature.js            # Pure thermal clamping, conversion & zones
│   └── temperature.test.js       # Pure domain unit tests
├── .gitattributes
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### Local Development

```bash
git clone https://github.com/shobhitkmr1/Temperature_Control_App.git
cd Temperature_Control_App
npm ci
npm start
```

Open `http://localhost:3000` in your browser.

### Testing & Production Build

```bash
# Run unit and component tests
CI=true npm test

# Create optimized production bundle
npm run build
```

---

## Contributing & License

Contributions are welcome—see [CONTRIBUTING.md](CONTRIBUTING.md).  
Licensed under the [MIT License](LICENSE).
