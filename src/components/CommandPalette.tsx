import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useEthicsStore } from '../store/useEthicsStore';
import styles from './CommandPalette.module.css';

interface SearchEntry {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  route: string;
}

export function CommandPalette() {
  const open = useEthicsStore((s) => s.commandPaletteOpen);
  const setOpen = useEthicsStore((s) => s.setCommandPaletteOpen);
  const evidence = useEthicsStore((s) => s.evidence);
  const cases = useEthicsStore((s) => s.cases);
  const milestones = useEthicsStore((s) => s.milestones);
  const reviews = useEthicsStore((s) => s.reviews);
  const slides = useEthicsStore((s) => s.slides);

  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];
    for (const ev of evidence) {
      list.push({
        id: `ev-${ev.id}`,
        kind: 'Metric',
        title: ev.metric,
        subtitle: `${ev.value} ${ev.unit} (${ev.year}) · ${ev.source}`,
        route: '/register',
      });
    }
    for (const c of cases) {
      list.push({
        id: `case-${c.id}`,
        kind: 'Case',
        title: c.title,
        subtitle: `${c.year} · ${c.location} · ${c.lesson}`,
        route: '/cases',
      });
    }
    for (const m of milestones) {
      list.push({
        id: `ms-${m.id}`,
        kind: 'Milestone',
        title: m.title,
        subtitle: `${m.date} · ${m.location} · ${m.status}`,
        route: '/governance',
      });
    }
    for (const r of reviews) {
      list.push({
        id: `rev-${r.id}`,
        kind: 'Review',
        title: r.projectName,
        subtitle: `${r.stream} · Updated ${r.updatedAt}`,
        route: '/ethics',
      });
    }
    for (const sl of slides) {
      list.push({
        id: `sl-${sl.id}`,
        kind: 'Slide',
        title: `${sl.order}. ${sl.title}`,
        subtitle: `${sl.column} · ${sl.speakerNotes.slice(0, 80)}`,
        route: '/presentation',
      });
    }
    return list;
  }, [evidence, cases, milestones, reviews, slides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 12);
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.kind.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      className={`${styles.backdrop} no-print`}
      role="dialog"
      aria-modal="true"
      aria-label="Global search command palette"
      onClick={() => setOpen(false)}
    >
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <div className={styles.inputRow}>
          <Search size={16} color="#5B6475" />
          <input
            type="text"
            autoFocus
            className={styles.searchInput}
            placeholder="Search metrics, cases, milestones, reviews, slides..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search workspace"
          />
          <button
            type="button"
            className="btn btnSmall"
            aria-label="Close search"
            onClick={() => setOpen(false)}
          >
            <X size={14} />
          </button>
        </div>

        <div className={styles.results}>
          {filtered.length === 0 ? (
            <div className={styles.empty}>No matching items found.</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.itemBtn}
                onClick={() => {
                  navigate(item.route);
                  setOpen(false);
                  setQuery('');
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.title}</div>
                  <div className={styles.itemMeta}>{item.subtitle}</div>
                </div>
                <span className="badge">{item.kind}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
