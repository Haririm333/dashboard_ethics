import { useRef, useState, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { toPng } from 'html-to-image';
import {
  Activity,
  Compass,
  Download,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Printer,
  Search,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/nav';
import { useEthicsStore } from '../store/useEthicsStore';
import { toCsvString, triggerFileDownload } from '../utils/calculations';
import styles from './AppShell.module.css';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const regionFilter = useEthicsStore((s) => s.regionFilter);
  const yearFilter = useEthicsStore((s) => s.yearFilter);
  const setRegionFilter = useEthicsStore((s) => s.setRegionFilter);
  const setYearFilter = useEthicsStore((s) => s.setYearFilter);
  const setCommandPaletteOpen = useEthicsStore((s) => s.setCommandPaletteOpen);
  const pushToast = useEthicsStore((s) => s.pushToast);

  const evidence = useEthicsStore((s) => s.evidence);
  const cases = useEthicsStore((s) => s.cases);
  const milestones = useEthicsStore((s) => s.milestones);
  const reviews = useEthicsStore((s) => s.reviews);
  const savedScenarios = useEthicsStore((s) => s.savedScenarios);
  const slides = useEthicsStore((s) => s.slides);
  const feedbackChecklist = useEthicsStore((s) => s.feedbackChecklist);
  const settings = useEthicsStore((s) => s.settings);

  const regions = ['All', ...Array.from(new Set(evidence.map((e) => e.region)))];
  const years = ['All', ...Array.from(new Set(evidence.map((e) => String(e.year)))).sort()];

  const handleExportPng = async () => {
    setExportOpen(false);
    if (!contentRef.current) return;
    try {
      const dataUrl = await toPng(contentRef.current, { backgroundColor: '#F4F6FA' });
      const a = document.createElement('a');
      a.download = 'ethicslens-view.png';
      a.href = dataUrl;
      a.click();
      pushToast({ message: 'Exported current view as PNG', tone: 'success' });
    } catch {
      pushToast({ message: 'PNG export failed in this browser', tone: 'warning' });
    }
  };

  const handleExportCsv = () => {
    setExportOpen(false);
    const csv = toCsvString(
      ['ID', 'Metric', 'Value', 'Unit', 'Year', 'Region', 'Domain', 'Type', 'Formula', 'Verified', 'Source', 'URL', 'Notes'],
      evidence.map((e) => [
        e.id,
        e.metric,
        e.value,
        e.unit,
        e.year,
        e.region,
        e.domain,
        e.type,
        e.formula ?? '',
        e.verified,
        e.source,
        e.url,
        e.notes,
      ])
    );
    triggerFileDownload('ethicslens-evidence-register.csv', csv, 'text/csv;charset=utf-8;');
    pushToast({ message: 'Exported Evidence Register as CSV', tone: 'success' });
  };

  const handleExportJson = () => {
    setExportOpen(false);
    const payload = {
      evidence,
      cases,
      milestones,
      reviews,
      savedScenarios,
      slides,
      feedbackChecklist,
      settings,
    };
    triggerFileDownload(
      'ethicslens-workspace.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast({ message: 'Exported workspace JSON', tone: 'success' });
  };

  const handlePrintPdf = () => {
    setExportOpen(false);
    window.print();
  };

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} no-print`} aria-label="Primary navigation">
        <div className={styles.brand}>
          <div className={styles.brandTitle}>
            <Compass size={18} />
            <span>EthicsLens</span>
          </div>
          <div className={styles.brandSub}>Chemicals, Waste &amp; Pollution Monitor</div>
        </div>

        <nav>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid var(--border)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
            <Activity size={14} color="#1F5FBF" />
            <span>2025 ISP-CWP Framework</span>
          </div>
        </div>
      </aside>

      <div className={`${styles.mainWrap} print-full-width`}>
        <header className={`${styles.topBar} no-print`}>
          <button
            type="button"
            className={styles.searchTrigger}
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open global search"
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Search size={14} />
              <span>Search metrics, cases, slides...</span>
            </span>
            <span className={styles.kbd}>Ctrl+K</span>
          </button>

          <div className={styles.topActions}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem' }}>
              <span className="muted">Region</span>
              <select
                aria-label="Filter by region"
                className="select"
                style={{ width: 'auto', padding: '5px 8px' }}
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8125rem' }}>
              <span className="muted">Year</span>
              <select
                aria-label="Filter by year"
                className="select"
                style={{ width: 'auto', padding: '5px 8px' }}
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </label>

            <div className={styles.exportWrap}>
              <button
                type="button"
                className="btn"
                aria-expanded={exportOpen}
                onClick={() => setExportOpen((p) => !p)}
              >
                <Download size={15} />
                <span>Export</span>
              </button>
              {exportOpen ? (
                <div className={styles.exportMenu} role="menu">
                  <button type="button" className={styles.exportItem} onClick={handleExportPng}>
                    <ImageIcon size={14} />
                    <span>Current view as PNG</span>
                  </button>
                  <button type="button" className={styles.exportItem} onClick={handleExportCsv}>
                    <FileSpreadsheet size={14} />
                    <span>Evidence table as CSV</span>
                  </button>
                  <button type="button" className={styles.exportItem} onClick={handlePrintPdf}>
                    <Printer size={14} />
                    <span>Whole report as PDF</span>
                  </button>
                  <button type="button" className={styles.exportItem} onClick={handleExportJson}>
                    <FileText size={14} />
                    <span>Workspace as JSON</span>
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <main ref={contentRef} className={styles.content}>
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className={`${styles.mobileNav} no-print`} aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${styles.mobileTab} ${isActive ? styles.mobileTabActive : ''}`
              }
            >
              <Icon size={16} />
              <span>{item.short}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
