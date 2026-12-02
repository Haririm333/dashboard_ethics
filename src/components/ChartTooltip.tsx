interface TooltipEntry {
  name?: string;
  value?: number | string;
  payload?: {
    unit?: string;
    formula?: string;
    formulaText?: string;
    type?: string;
    displayLabel?: string;
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  unitFallback?: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  unitFallback = '',
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rechartsTooltipBox">
      {label !== undefined && label !== '' ? (
        <div className="rechartsTooltipTitle">{label}</div>
      ) : null}
      {payload.map((entry, idx) => {
        const unit = entry.payload?.unit ?? unitFallback;
        const val = entry.payload?.displayLabel ?? entry.value;
        const formula = entry.payload?.formulaText ?? entry.payload?.formula;
        return (
          <div key={idx} className="tabular">
            {entry.name ? <strong>{entry.name}: </strong> : null}
            <span>
              {val} {unit}
            </span>
            {entry.payload?.type === 'Derived' ? (
              <span style={{ color: '#1F5FBF', fontWeight: 600 }}> *Derived</span>
            ) : null}
            {formula ? (
              <div style={{ fontSize: '0.75rem', color: '#5B6475', marginTop: 2 }}>
                {formula}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
