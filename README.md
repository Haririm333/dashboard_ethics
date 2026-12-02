# EthicsLens: Chemicals, Waste and Pollution Monitor

Capstone dashboard application for **Engineering Ethics in Global Chemicals, Waste and Pollution Prevention Under the 2025 ISP-CWP Framework**.

## Stack
- **Frontend:** Vite, React, TypeScript, React Router (`HashRouter`)
- **State & Persistence:** Zustand (`useEthicsStore`) persisted in `localStorage` under `ethicslens_workspace_v1` with seed reset and JSON import/export
- **Charts & Icons:** Recharts (with SVG hatch patterns for derived metrics) and `lucide-react`
- **Testing:** Vitest (unit tests) and Playwright (end-to-end acceptance tests)

## Feature Tour (11 Views)
1. **Overview (`#/`)**: 6 live KPI cards with sparklines, 5-domain computed Risk Radar (0–100 index), 3 auto-generated findings, quick links, and Data Completeness ring.
2. **Chemicals (`#/chemicals`)**: Production capacity bars (2000 / 2017 / 2030*), chemical identity doughnut (`350,000` centre), industry & Asia-Pacific stat cards, and inline-editable backing dataset table.
3. **Health Impact (`#/health`)**: Toggle between 2019 pollution deaths by cause (with overlap warning) and 2000–2019 toxic chemical death trend, plus mortality share, US$4.6 trillion economic loss, and India air-pollution cards.
4. **Waste and E-waste (`#/waste`)**: Tabs for Municipal waste (2023 vs 2050, cost progression, 38% uncontrolled gauge) and E-waste (clustered generated vs recycled 2010/2022/2030*, regional recycling rates, cross-border flows).
5. **Scenario Lab (`#/scenario`)**: Interactive e-waste recycling slider (10–60%), 2050 waste pathway selector (BAU / Prevention / Circular `-108.5` net gain), chemical multiplier slider (1.0x–2.5x), Gap-to-60% chart, and save/compare up to 3 scenarios.
6. **Case Library (`#/cases`)**: Full CRUD with 5-second Undo, tag filtering, and search, seeded with Bhopal (1984) and Minamata (1932–1968).
7. **Governance Tracker (`#/governance`)**: Vertical ISP-CWP milestone timeline with CRUD, last-checked dates, 30-day stale check reminder banner, and Framework at a Glance card.
8. **Ethics Toolkit (`#/ethics`)**: Interactive 4-step decision wizard (Identify, Assess, Consult, Act and disclose), duties checklist, printable one-page summary, multi-review CRUD, and 4 evidence-linked Principle cards.
9. **Evidence Register (`#/register`)**: Single-source-of-truth CRUD table for all metrics with inline edits, sorting, filtering, bulk verify, CSV/JSON import-export, derived formulas, and data-quality alerts.
10. **Presentation Planner (`#/presentation`)**: 3-column drag-and-drop Kanban for 16 capstone slides, speaker-note editor with 130 wpm talk-time calculator, target progress bar, faculty feedback checklist, and `.md` notes export.
11. **Settings (`#/settings`)**: Unit notation, talk-time target, workspace JSON import/export, and Reset to seed data.

## Global Features
- `Ctrl/Cmd+K` Command Palette searching across metrics, cases, milestones, ethical reviews, and slide notes.
- Top-bar `Region` and `Year` filters and Export menu (PNG, CSV, PDF/Print, JSON).
- Responsive layout with a fixed 240px desktop sidebar and a mobile bottom tab bar at 390px.

## Run, Build & Test
```bash
npm install
npm run dev
npm run build
npm run lint
npm test
npm run test:e2e
```
