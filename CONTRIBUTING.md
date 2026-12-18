# Contributing to Temperature Control App

Thank you for contributing!

## Development Workflow

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Keep temperature conversion, clamping, and zone rules pure inside `src/temperature.js`.
3. Ensure keyboard focus states and ARIA attributes remain intact across controls.
4. Add or update unit/component tests in `src/temperature.test.js` and `src/App.test.js`.

## Verification Before Opening a PR

```bash
CI=true npm test
npm run build
```
