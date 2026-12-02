export function MonochromePatterns() {
  return (
    <defs>
      {/* Diagonal hatch for derived values */}
      <pattern
        id="pattern-hatch"
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <rect width="8" height="8" fill="#FFFFFF" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#000000" strokeWidth="2.5" />
      </pattern>

      {/* Dot matrix pattern for multi-series distinction */}
      <pattern id="pattern-dots" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#FFFFFF" />
        <circle cx="3" cy="3" r="1.4" fill="#000000" />
      </pattern>

      {/* Solid 50% grey */}
      <pattern id="pattern-grey-mid" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="#808080" />
      </pattern>

      {/* Solid light grey */}
      <pattern id="pattern-grey-light" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="#D9D9D9" />
      </pattern>

      {/* Solid black */}
      <pattern id="pattern-black" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="#000000" />
      </pattern>
    </defs>
  );
}

interface PatternSwatchProps {
  fill: string;
}

export function PatternSwatch({ fill }: PatternSwatchProps) {
  return (
    <svg width="14" height="14" aria-hidden="true" style={{ display: 'inline-block', flexShrink: 0 }}>
      <MonochromePatterns />
      <rect
        x="0.75"
        y="0.75"
        width="12.5"
        height="12.5"
        fill={fill}
        stroke="#000000"
        strokeWidth="1.25"
      />
    </svg>
  );
}
