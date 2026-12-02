import { useState, type ReactNode } from 'react';
import { Box } from './Box';

export interface TableColumn {
  key: string;
  header: string;
}

export interface TableRowData {
  [key: string]: string | number;
}

interface ChartBoxProps {
  id: string;
  title: string;
  takeaway: string;
  source: string;
  ariaLabel: string;
  highlighted?: boolean;
  note?: string;
  tableColumns: TableColumn[];
  tableRows: TableRowData[];
  children: ReactNode;
}

export function ChartBox({
  id,
  title,
  takeaway,
  source,
  ariaLabel,
  highlighted = false,
  note,
  tableColumns,
  tableRows,
  children,
}: ChartBoxProps) {
  const [showData, setShowData] = useState(false);

  return (
    <Box id={id} className="chart-box" highlighted={highlighted}>
      <div>
        <h3>{title}</h3>
        <p className="chart-takeaway">{takeaway}</p>

        <div className="chart-canvas-wrap" role="img" aria-label={ariaLabel}>
          {children}
        </div>

        {note ? <p className="chart-note">{note}</p> : null}
      </div>

      <div>
        {showData ? (
          <div className="data-table-wrap">
            <table>
              <thead>
                <tr>
                  {tableColumns.map((col) => (
                    <th key={col.key}>{col.header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, idx) => (
                  <tr key={idx}>
                    {tableColumns.map((col) => (
                      <td key={col.key}>{row[col.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="chart-footer-bar">
          <span className="chart-source">Source: {source}</span>
          <button
            type="button"
            className={`btn-outline no-print ${showData ? 'btn-outline--active' : ''}`}
            aria-expanded={showData}
            onClick={() => setShowData((prev) => !prev)}
          >
            {showData ? 'Hide data' : 'View data'}
          </button>
        </div>
      </div>
    </Box>
  );
}
