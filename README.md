# SauceDemo E2E

E2E test (Playwright + TypeScript, Page Object Model) za https://www.saucedemo.com/

Flow: login -> dodavanje 2 proizvoda -> korpa -> checkout -> provera cene -> potvrda -> logout.

## Pokretanje
npm install
npx playwright install chromium
npm test
npm run report