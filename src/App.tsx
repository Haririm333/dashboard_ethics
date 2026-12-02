import { useState } from 'react';
import { Box } from './components/Box';
import { PatternSwatch } from './components/MonochromePatterns';
import {
  DASHBOARD_META,
  DATA_SOURCES,
  DERIVED_VALUES_LIST,
} from './data/data';
import { KpiRow } from './sections/KpiRow';
import { SectionA } from './sections/SectionA';
import { SectionB } from './sections/SectionB';
import { SectionC } from './sections/SectionC';
import { SectionD } from './sections/SectionD';
import { SectionE } from './sections/SectionE';
import { SectionF } from './sections/SectionF';
import { SectionG } from './sections/SectionG';

export function App() {
  const [showDerived, setShowDerived] = useState(true);
  const [highlightedChartId, setHighlightedChartId] = useState<string | null>(null);

  const handleSelectPrincipleTarget = (chartId: string) => {
    setHighlightedChartId(chartId);
    const el = document.getElementById(chartId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="dashboard-root">
      {/* Global sticky controls */}
      <div className="sticky-controls no-print">
        <Box>
          <div className="controls-bar">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={showDerived}
                onChange={(e) => setShowDerived(e.target.checked)}
              />
              <span>{DASHBOARD_META.derivedToggleLabel}</span>
            </label>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              {highlightedChartId ? (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setHighlightedChartId(null)}
                >
                  Clear chart highlight
                </button>
              ) : null}
              <button
                type="button"
                className="btn-outline"
                onClick={() => window.print()}
              >
                Print to PDF
              </button>
            </div>
          </div>
        </Box>
      </div>

      {/* Header */}
      <header className="dashboard-header">
        <Box>
          <h1>{DASHBOARD_META.title}</h1>
          <p className="dashboard-subtitle" style={{ marginBottom: 0 }}>
            {DASHBOARD_META.subtitle}
          </p>
        </Box>
      </header>

      <main>
        {/* Derived values note box */}
        <Box className="derived-note-box" id="derived-values-note">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <PatternSwatch fill="url(#pattern-hatch)" />
            <strong>
              Derived values ({showDerived ? 'shown with hatched fill and *' : 'currently hidden'})
            </strong>
          </div>
          {showDerived ? (
            <ul className="derived-note-list">
              {DERIVED_VALUES_LIST.map((item) => (
                <li key={item.id}>
                  <strong>{item.label}:</strong> {item.value} — {item.formula} ({item.section};{' '}
                  {item.source})
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ marginTop: 6, marginBottom: 0, fontSize: '0.875rem' }}>
              Toggle “{DASHBOARD_META.derivedToggleLabel}” above to display derived bars, slices,
              and illustrative arithmetic.
            </p>
          )}
        </Box>

        {/* 1. KPI row */}
        <KpiRow />

        {/* 2. Section A */}
        <SectionA showDerived={showDerived} highlightedChartId={highlightedChartId} />

        {/* 3. Section B */}
        <SectionB highlightedChartId={highlightedChartId} />

        {/* 4. Section C */}
        <SectionC showDerived={showDerived} highlightedChartId={highlightedChartId} />

        {/* 5. Section D */}
        <SectionD highlightedChartId={highlightedChartId} />

        {/* 6. Section E */}
        <SectionE />

        {/* 7. Section F */}
        <SectionF />

        {/* 8. Section G */}
        <SectionG onSelectPrincipleTarget={handleSelectPrincipleTarget} />
      </main>

      {/* Footer: data sources */}
      <footer className="section-block">
        <Box>
          <h2>Data sources</h2>
          <ol className="footer-sources-list">
            {DATA_SOURCES.map((src) => (
              <li key={src.id}>
                <strong>{src.shortName}:</strong> {src.citation}
              </li>
            ))}
          </ol>
        </Box>
      </footer>
    </div>
  );
}

export default App;
