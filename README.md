# Chemicals, Waste and Pollution: Evidence Dashboard

Single-page analytical dashboard for a university capstone on **Engineering Ethics in Global Chemicals, Waste and Pollution Prevention Under the 2025 ISP-CWP Framework**.

## Stack
- Vite + React + TypeScript
- Recharts for monochrome charts (black, `#808080`, `#D9D9D9`, and SVG hatch/dot patterns)
- Plain CSS (`src/styles/dashboard.css`) with print-to-PDF rules (`@media print`)
- Typed dataset centralized in `src/data/data.ts`

## Run Locally
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run build
npm run lint
```
