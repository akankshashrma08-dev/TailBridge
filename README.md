# TailBridge

TailBridge is a React + Vite pet adoption and care website.

## Requirements

- Node.js 20.19+ (Node.js 22 or 24 recommended)
- npm

## Run the project

1. Open this project folder in VS Code.
2. Open Terminal > New Terminal.
3. Run `npm install` (first run only; this also refreshes package-lock.json for the added test tools).
4. Run `npm run dev`.
5. Open the local URL printed by Vite, usually http://localhost:5173.

## Run tests

- `npm run test` runs the automated tests once.
- `npm run test:watch` runs tests in watch mode.

The initial test suite covers the navigation bar, pet card, and Adopt page search/filter/empty-state behaviour using Vitest and React Testing Library.

## Other commands

- `npm run build` creates the production build in `dist`.
- `npm run preview` previews the production build locally.
- `npm run lint` runs ESLint.

## Notes

- `node_modules` is intentionally not included in the project archive. Run `npm install` after extracting it.
- Existing TailBridge pages, styling, assets, and project features are retained in this testing-focused update.
