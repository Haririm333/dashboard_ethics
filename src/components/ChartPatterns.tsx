import { TOPIC_COLORS } from '../data/seed';

export function ChartPatterns() {
  const entries = [
    { id: 'hatch-chemicals', color: TOPIC_COLORS.Chemicals },
    { id: 'hatch-health', color: TOPIC_COLORS['Pollution/health'] },
    { id: 'hatch-waste', color: TOPIC_COLORS.Waste },
    { id: 'hatch-ewaste', color: TOPIC_COLORS['E-waste'] },
    { id: 'hatch-governance', color: TOPIC_COLORS.Governance },
    { id: 'hatch-ethics', color: TOPIC_COLORS.Ethics },
  ];

  return (
    <defs>
      {entries.map((entry) => (
        <pattern
          key={entry.id}
          id={entry.id}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill="#FFFFFF" />
          <line x1="0" y1="0" x2="0" y2="8" stroke={entry.color} strokeWidth="3.5" />
        </pattern>
      ))}
    </defs>
  );
}
