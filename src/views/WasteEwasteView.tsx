import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../components/Card';
import { ChartCard } from '../components/ChartCard';
import { ChartPatterns } from '../components/ChartPatterns';
import { ChartTooltip } from '../components/ChartTooltip';
import { DOMAIN_TEXT_COLORS, TOPIC_COLORS } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import {
  getEvidenceRecord,
  getEvidenceValue,
  getHatchFillForDomain,
} from '../utils/calculations';

export function WasteEwasteView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const [tab, setTab] = useState<'municipal' | 'ewaste'>('municipal');

  const msw2023 = getEvidenceRecord(evidence, 'waste-msw-2023');
  const msw2050 = getEvidenceRecord(evidence, 'waste-msw-2050');
  const costDirect = getEvidenceValue(evidence, 'waste-cost-direct');
  const costHidden = getEvidenceValue(evidence, 'waste-cost-hidden');
  const costBau = getEvidenceValue(evidence, 'waste-cost-bau');
  const unctrlPct = getEvidenceValue(evidence, 'waste-unctrl-pct');
  const unctrl2020 = getEvidenceValue(evidence, 'waste-unctrl-2020');
  const unctrl2050 = getEvidenceValue(evidence, 'waste-unctrl-2050');

  const ewGen2010 = getEvidenceValue(evidence, 'ewaste-gen-2010');
  const ewGen2022 = getEvidenceValue(evidence, 'ewaste-gen-2022');
  const ewGen2030 = getEvidenceValue(evidence, 'ewaste-gen-2030');
  const ewRec2010 = getEvidenceValue(evidence, 'ewaste-rec-2010');
  const ewRec2022 = getEvidenceValue(evidence, 'ewaste-rec-2022');
  const ewRec2030 = getEvidenceRecord(evidence, 'ewaste-rec-2030');

  const rateEu = getEvidenceValue(evidence, 'ewaste-rate-europe');
  const rateWorld = getEvidenceValue(evidence, 'ewaste-rate-world');
  const rateAfrica = getEvidenceValue(evidence, 'ewaste-rate-africa');
  const xborderMt = getEvidenceValue(evidence, 'ewaste-xborder-mt');
  const xborderPct = getEvidenceValue(evidence, 'ewaste-xborder-pct');

  const mswData = [
    { year: '2023', value: msw2023?.value ?? 0, unit: 'bn t' },
    { year: '2050 (projected)', value: msw2050?.value ?? 0, unit: 'bn t' },
  ];

  const wasteCostData = [
    { label: '2020 direct', value: costDirect, unit: 'US$ bn' },
    { label: '2020 w/ hidden costs', value: costHidden, unit: 'US$ bn' },
    { label: '2050 BAU', value: costBau, unit: 'US$ bn' },
  ];

  const ewasteClusterData = [
    { year: '2010', generated: ewGen2010, recycled: ewRec2010, recycledLabel: String(ewRec2010), derived: false, unit: 'Mt' },
    { year: '2022', generated: ewGen2022, recycled: ewRec2022, recycledLabel: String(ewRec2022), derived: false, unit: 'Mt' },
    {
      year: '2030*',
      generated: ewGen2030,
      recycled: ewRec2030?.value ?? 0,
      recycledLabel: `${ewRec2030?.value ?? 0}*`,
      derived: true,
      formula: ewRec2030?.formula,
      unit: 'Mt',
    },
  ];

  const regionRateData = [
    { region: 'Europe', value: rateEu, label: `${rateEu}%`, unit: '%' },
    { region: 'World', value: rateWorld, label: `${rateWorld}%`, unit: '%' },
    { region: 'Africa', value: rateAfrica, label: '<1%', unit: '%' },
  ];

  // Uncontrolled waste gauge arc
  const gaugeRadius = 58;
  const halfCircumference = Math.PI * gaugeRadius;
  const gaugeOffset = halfCircumference - (Math.min(100, unctrlPct) / 100) * halfCircumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1>Waste and E-waste</h1>
          <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
            Municipal waste growth, hidden externalities, and global e-waste collection gaps.
          </p>
        </div>

        <div style={{ display: 'inline-flex', gap: 6 }} role="tablist" aria-label="Waste sub-views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'municipal'}
            className={`btn ${tab === 'municipal' ? 'btnPrimary' : ''}`}
            onClick={() => setTab('municipal')}
          >
            Municipal waste
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ewaste'}
            className={`btn ${tab === 'ewaste' ? 'btnPrimary' : ''}`}
            onClick={() => setTab('ewaste')}
          >
            E-waste
          </button>
        </div>
      </div>

      {tab === 'municipal' ? (
        <>
          <div className="grid2">
            <ChartCard
              id="waste-msw-chart"
              domain="Waste"
              title="Municipal solid waste generation (bn t)"
              takeaway="Municipal waste is projected to increase from 2.1 bn t (2023) to 3.8 bn t by 2050."
              source={msw2023?.source ?? 'UNEP/ISWA GWMO (2024)'}
              ariaLabel="Bar chart of municipal solid waste in 2023 and 2050"
              note="Note: some outlets report 2.3 bn t for 2023; this dashboard uses UNEP's 2.1 bn t figure."
              tableColumns={[
                { key: 'year', header: 'Year' },
                { key: 'value', header: 'Volume (bn t)' },
              ]}
              tableRows={mswData.map((d) => ({ year: d.year, value: d.value }))}
            >
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={mswData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#1B2433', fontSize: 12 }} />
                  <YAxis domain={[0, 4.5]} tick={{ fill: '#5B6475', fontSize: 12 }} />
                  <Tooltip content={<ChartTooltip unitFallback="bn t" />} />
                  <Bar
                    dataKey="value"
                    fill={TOPIC_COLORS.Waste}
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

            <ChartCard
              id="waste-cost-chart"
              domain="Waste"
              title="Annual global cost of waste (US$ bn, 2020 prices)"
              takeaway="Hidden environmental and health costs lift the 2020 waste bill from US$252 bn to US$361 bn."
              source={msw2023?.source ?? 'UNEP/ISWA GWMO (2024)'}
              ariaLabel="Bar chart of global annual cost of waste in 2020 direct, 2020 hidden, and 2050 BAU"
              tableColumns={[
                { key: 'label', header: 'Cost measure' },
                { key: 'value', header: 'Cost (US$ bn)' },
              ]}
              tableRows={wasteCostData.map((d) => ({ label: d.label, value: d.value }))}
            >
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={wasteCostData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: '#1B2433', fontSize: 11 }} />
                  <YAxis domain={[0, 720]} tick={{ fill: '#5B6475', fontSize: 12 }} />
                  <Tooltip content={<ChartTooltip unitFallback="US$ bn" />} />
                  <Bar
                    dataKey="value"
                    fill={TOPIC_COLORS.Waste}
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
          </div>

          <Card
            title="Uncontrolled municipal waste gauge"
            subtitle="2020 dumped or burned uncontrolled · UNEP/ISWA GWMO (2024)"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <svg width="160" height="96" viewBox="0 0 160 96" aria-label={`Uncontrolled waste ${unctrlPct}%`}>
                <path
                  d="M 22 82 A 58 58 0 0 1 138 82"
                  fill="none"
                  stroke="#E2E6EE"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M 22 82 A 58 58 0 0 1 138 82"
                  fill="none"
                  stroke={TOPIC_COLORS.Waste}
                  strokeWidth="12"
                  strokeDasharray={halfCircumference}
                  strokeDashoffset={gaugeOffset}
                  strokeLinecap="round"
                />
                <text
                  x="80"
                  y="74"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill="#1B2433"
                >
                  {unctrlPct}%
                </text>
              </svg>

              <div>
                <div className="tabular" style={{ fontWeight: 700, fontSize: '1.05rem', color: DOMAIN_TEXT_COLORS.Waste }}>
                  {unctrlPct}% uncontrolled ({unctrl2020} Mt in 2020)
                </div>
                <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
                  Projected to reach about {unctrl2050} bn t per year by 2050 if nothing changes.
                </p>
              </div>
            </div>
          </Card>
        </>
      ) : (
        <>
          <div className="grid2">
            <ChartCard
              id="ewaste-cluster-chart"
              domain="E-waste"
              title="E-waste generated vs formally recycled (Mt)"
              takeaway="Formal recycling lags generation growth, reaching only 16.4 Mt* of 82 Mt in 2030 under BAU."
              source={ewRec2030?.source ?? 'Global E-waste Monitor 2024'}
              ariaLabel="Clustered column chart comparing e-waste generated and formally recycled in 2010, 2022, and 2030"
              derivedFormula={ewRec2030?.formula}
              tableColumns={[
                { key: 'year', header: 'Year' },
                { key: 'generated', header: 'Generated (Mt)' },
                { key: 'recycled', header: 'Formally recycled (Mt)' },
              ]}
              tableRows={ewasteClusterData.map((d) => ({
                year: d.year,
                generated: d.generated,
                recycled: d.recycledLabel,
              }))}
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={ewasteClusterData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
                  <ChartPatterns />
                  <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: '#1B2433', fontSize: 12 }} />
                  <YAxis domain={[0, 95]} tick={{ fill: '#5B6475', fontSize: 12 }} />
                  <Tooltip content={<ChartTooltip unitFallback="Mt" />} />
                  <Legend />
                  <Bar
                    dataKey="generated"
                    name="Generated"
                    fill="#1B2433"
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={false}
                  >
                    <LabelList dataKey="generated" position="top" fill="#1B2433" fontSize={11} fontWeight={600} />
                  </Bar>
                  <Bar
                    dataKey="recycled"
                    name="Formally recycled"
                    fill={TOPIC_COLORS['E-waste']}
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={false}
                  >
                    {ewasteClusterData.map((entry) => (
                      <Cell
                        key={entry.year}
                        fill={
                          entry.derived
                            ? getHatchFillForDomain('E-waste')
                            : TOPIC_COLORS['E-waste']
                        }
                        stroke={TOPIC_COLORS['E-waste']}
                        strokeWidth={1.5}
                      />
                    ))}
                    <LabelList
                      dataKey="recycledLabel"
                      position="top"
                      fill="#1B2433"
                      fontSize={11}
                      fontWeight={600}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              id="ewaste-rate-chart"
              domain="E-waste"
              title="Formal e-waste recycling rate by region, 2022 (%)"
              takeaway="Formal collection is 42.8% in Europe versus 22.3% globally and under 1% in Africa."
              source={ewRec2030?.source ?? 'Global E-waste Monitor 2024'}
              ariaLabel="Horizontal bar chart of regional e-waste recycling rates in 2022"
              tableColumns={[
                { key: 'region', header: 'Region' },
                { key: 'label', header: 'Formal recycling rate' },
              ]}
              tableRows={regionRateData.map((d) => ({ region: d.region, label: d.label }))}
            >
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={regionRateData}
                  layout="vertical"
                  margin={{ top: 14, right: 54, left: 10, bottom: 10 }}
                >
                  <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" domain={[0, 50]} tick={{ fill: '#5B6475', fontSize: 12 }} />
                  <YAxis type="category" dataKey="region" width={72} tick={{ fill: '#1B2433', fontSize: 12 }} />
                  <Tooltip content={<ChartTooltip unitFallback="%" />} />
                  <Bar
                    dataKey="value"
                    fill={TOPIC_COLORS['E-waste']}
                    radius={[0, 4, 4, 0]}
                    isAnimationActive={false}
                  >
                    <LabelList
                      dataKey="label"
                      position="right"
                      fill="#1B2433"
                      fontSize={12}
                      fontWeight={600}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <Card
            title="Cross-border e-waste flow (2022)"
            subtitle="Global E-waste Monitor 2024 (ITU/UNITAR)"
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
              <div>
                <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['E-waste'] }}>
                  {xborderMt} Mt transboundary
                </div>
                <div className="muted" style={{ fontSize: '0.8125rem' }}>
                  E-waste crossing national borders in 2022
                </div>
              </div>
              <div>
                <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['Pollution/health'] }}>
                  ~{xborderPct}% high- to lower-income
                </div>
                <div className="muted" style={{ fontSize: '0.8125rem' }}>
                  Moved largely uncontrolled to lower-income countries lacking formal treatment
                </div>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
