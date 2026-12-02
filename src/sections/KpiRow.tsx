import { KPI_ITEMS } from '../data/data';
import { Box } from '../components/Box';

export function KpiRow() {
  return (
    <section aria-label="Key performance indicators">
      <div className="kpi-grid">
        {KPI_ITEMS.map((item) => (
          <Box key={item.id}>
            <div className="kpi-value">{item.value}</div>
            <div className="kpi-label">{item.label}</div>
            <div className="kpi-meta">{item.yearNote}</div>
            <div className="kpi-meta">Source: {item.source}</div>
          </Box>
        ))}
      </div>
    </section>
  );
}
