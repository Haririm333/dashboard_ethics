import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../components/Card';
import { ChartCard } from '../components/ChartCard';
import { ChartTooltip } from '../components/ChartTooltip';
import { TOPIC_COLORS } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import { getEvidenceRecord, getEvidenceValue } from '../utils/calculations';

export function HealthImpactView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const [mode, setMode] = useState<'cause' | 'trend'>('cause');

  const totalDeaths = getEvidenceRecord(evidence, 'health-total-2019');
  const air = getEvidenceValue(evidence, 'health-air-2019');
  const water = getEvidenceValue(evidence, 'health-water-2019');
  const lead = getEvidenceValue(evidence, 'health-lead-2019');
  const occ = getEvidenceValue(evidence, 'health-occ-2019');

  const chem2000 = getEvidenceValue(evidence, 'health-chem-2000');
  const chem2015 = getEvidenceValue(evidence, 'health-chem-2015');
  const chem2019 = getEvidenceValue(evidence, 'health-chem-2019');

  const indiaAir = getEvidenceValue(evidence, 'health-india-air');
  const econLoss = getEvidenceValue(evidence, 'health-econ-loss');
  const econPct = getEvidenceValue(evidence, 'health-econ-pct');

  const causeData = [
    { name: 'Air pollution', value: air, unit: 'M deaths' },
    { name: 'Water pollution', value: water, unit: 'M deaths' },
    { name: 'Lead exposure', value: lead, unit: 'M deaths' },
    { name: 'Toxic occupational', value: occ, unit: 'M deaths' },
  ];

  const trendData = [
    { year: '2000', value: chem2000, unit: 'M deaths' },
    { year: '2015', value: chem2015, unit: 'M deaths' },
    { year: '2019', value: chem2019, unit: 'M deaths' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Health Impact</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            Global pollution mortality and modern chemical-pollution burden.
          </p>
        </div>

        <div style={{ display: 'inline-flex', gap: 6 }} role="group" aria-label="Health chart view toggle">
          <button
            type="button"
            className={`btn ${mode === 'cause' ? 'btnPrimary' : ''}`}
            onClick={() => setMode('cause')}
          >
            By cause (2019)
          </button>
          <button
            type="button"
            className={`btn ${mode === 'trend' ? 'btnPrimary' : ''}`}
            onClick={() => setMode('trend')}
          >
            Chemical deaths trend
          </button>
        </div>
      </div>

      <div className="grid3">
        <Card title="Share of global mortality" subtitle="2019 · Lancet Planetary Health">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['Pollution/health'] }}>
            1 in 6 deaths ({totalDeaths?.value ?? 0} M)
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Premature deaths attributable to all forms of pollution in 2019.
          </p>
        </Card>

        <Card title="Annual economic loss" subtitle="Lancet Commission estimate">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['Pollution/health'] }}>
            US${econLoss} trillion ({econPct}% of output)
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Welfare and productivity losses per year worldwide.
          </p>
        </Card>

        <Card title="India air-pollution deaths" subtitle="2019 · Highest country total">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['Pollution/health'] }}>
            {indiaAir} M deaths
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Highest national air-pollution mortality burden globally.
          </p>
        </Card>
      </div>

      {mode === 'cause' ? (
        <ChartCard
          id="health-by-cause-chart"
          domain="Pollution/health"
          title="Premature deaths by pollution category, 2019 (millions)"
          takeaway="Air pollution accounts for 6.67 M of the 9.0 M global pollution deaths; categories overlap and must not be summed."
          source={totalDeaths?.source ?? 'Fuller et al. (2022)'}
          ariaLabel="Horizontal bar chart of 2019 deaths by pollution cause"
          note="Important: Cause categories overlap; do not sum them to compute the 9.0 M total."
          tableColumns={[
            { key: 'name', header: 'Pollution category' },
            { key: 'value', header: 'Deaths (millions)' },
          ]}
          tableRows={causeData.map((d) => ({ name: d.name, value: d.value }))}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={causeData}
              layout="vertical"
              margin={{ top: 10, right: 44, left: 30, bottom: 10 }}
            >
              <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[0, 7.5]} tick={{ fill: '#5B6475', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={130}
                tick={{ fill: '#1B2433', fontSize: 12 }}
              />
              <Tooltip content={<ChartTooltip unitFallback="M deaths" />} />
              <Bar
                dataKey="value"
                fill={TOPIC_COLORS['Pollution/health']}
                radius={[0, 4, 4, 0]}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="value"
                  position="right"
                  fill="#1B2433"
                  fontSize={12}
                  fontWeight={600}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      ) : (
        <ChartCard
          id="health-chem-trend-chart"
          domain="Pollution/health"
          title="Deaths from toxic chemical pollution (2000–2019, millions)"
          takeaway="Deaths from modern toxic chemical pollution doubled from 0.9 M in 2000 to 1.8 M in 2019."
          source={totalDeaths?.source ?? 'Fuller et al. (2022)'}
          ariaLabel="Column chart of chemical pollution deaths in 2000, 2015, and 2019"
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'value', header: 'Deaths (millions)' },
          ]}
          tableRows={trendData.map((d) => ({ year: d.year, value: d.value }))}
        >
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trendData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" tick={{ fill: '#1B2433', fontSize: 12 }} />
              <YAxis domain={[0, 2.2]} tick={{ fill: '#5B6475', fontSize: 12 }} />
              <Tooltip content={<ChartTooltip unitFallback="M deaths" />} />
              <Bar
                dataKey="value"
                fill={TOPIC_COLORS['Pollution/health']}
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="value"
                  position="top"
                  fill="#1B2433"
                  fontSize={12}
                  fontWeight={600}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
}
