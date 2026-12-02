import { useState, type ReactNode } from 'react';
import { Table2 } from 'lucide-react';
import { DOMAIN_TEXT_COLORS, TOPIC_COLORS, type DomainKey } from '../data/seed';
import { toCsvString, triggerFileDownload } from '../utils/calculations';
import { Card } from './Card';
import { DerivedBadge } from './DerivedBadge';
import styles from './ChartCard.module.css';

export interface ChartTableColumn {
  key: string;
  header: string;
}

interface ChartCardProps {
  id?: string;
  domain: DomainKey;
  title: string;
  takeaway: string;
  source: string;
  ariaLabel: string;
  derivedFormula?: string;
  note?: string;
  highlighted?: boolean;
  tableColumns: ChartTableColumn[];
  tableRows: Record<string, string | number>[];
  csvFilename?: string;
  children: ReactNode;
}

export function ChartCard({
  id,
  domain,
  title,
  takeaway,
  source,
  ariaLabel,
  derivedFormula,
  note,
  highlighted = false,
  tableColumns,
  tableRows,
  csvFilename,
  children,
}: ChartCardProps) {
  const [viewTable, setViewTable] = useState(false);

  const handleExportCsv = () => {
    const csv = toCsvString(
      tableColumns.map((c) => c.header),
      tableRows.map((row) => tableColumns.map((c) => row[c.key] ?? ''))
    );
    triggerFileDownload(csvFilename ?? `${id ?? 'chart-data'}.csv`, csv, 'text/csv;charset=utf-8;');
  };

  return (
    <Card id={id} highlighted={highlighted}>
      <div className={styles.chartHeader}>
        <div>
          <span
            className={styles.domainBadge}
            style={{ color: DOMAIN_TEXT_COLORS[domain], borderColor: TOPIC_COLORS[domain] }}
          >
            {domain}
          </span>
          <h3 style={{ marginTop: 6 }}>{title}</h3>
        </div>
        {derivedFormula ? <DerivedBadge formula={derivedFormula} /> : null}
      </div>

      <p className={styles.takeaway}>{takeaway}</p>

      <div className={styles.chartBody} role="img" aria-label={ariaLabel}>
        {children}
      </div>

      {note ? <div className={styles.noteBox}>{note}</div> : null}

      {viewTable ? (
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                {tableColumns.map((col) => (
                  <th key={col.key}>{col.header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i}>
                  {tableColumns.map((col) => (
                    <td key={col.key}>{row[col.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className={styles.footerRow}>
        <span className={styles.sourceText}>Source: {source}</span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} className="no-print">
          {viewTable ? (
            <button type="button" className="btn btnSmall" onClick={handleExportCsv}>
              CSV
            </button>
          ) : null}
          <button
            type="button"
            className="btn btnSmall"
            aria-expanded={viewTable}
            onClick={() => setViewTable((prev) => !prev)}
          >
            <Table2 size={14} />
            {viewTable ? 'Hide table' : 'View as table'}
          </button>
        </div>
      </div>
    </Card>
  );
}
