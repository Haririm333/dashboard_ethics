interface TooltipEntry {
  name?: string;
  value?: number | string;
  payload?: {
    unit?: string;
    displayLabel?: string;
    reportedNote?: string;
    derived?: boolean;
  };
}

interface MonoTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  unitFallback?: string;
}

export function MonoTooltip({ active, payload, label, unitFallback = '' }: MonoTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="mono-tooltip">
      {label !== undefined && label !== '' ? (
        <div className="mono-tooltip-title">{label}</div>
      ) : null}
      {payload.map((entry, idx) => {
        const unit = entry.payload?.unit ?? unitFallback;
        const valDisplay = entry.payload?.displayLabel ?? entry.value;
        const suffix = entry.payload?.derived ? ' (derived*)' : '';
        return (
          <div key={idx} className="tabular">
            {entry.name ? <strong>{entry.name}: </strong> : null}
            <span>
              {valDisplay} {unit}
              {suffix}
            </span>
          </div>
        );
      })}
    </div>
  );
}
