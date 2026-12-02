import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../components/Card';
import { ChartCard } from '../components/ChartCard';
import { ChartPatterns } from '../components/ChartPatterns';
import { ChartTooltip } from '../components/ChartTooltip';
import { DataTable } from '../components/DataTable';
import { DerivedBadge } from '../components/DerivedBadge';
import { TOPIC_COLORS } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import {
  getEvidenceRecord,
  getEvidenceValue,
  getHatchFillForDomain,
} from '../utils/calculations';

export function ChemicalsView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const updateEvidence = useEthicsStore((s) => s.updateEvidence);
  const regionFilter = useEthicsStore((s) => s.regionFilter);
  const yearFilter = useEthicsStore((s) => s.yearFilter);

  const cap2000 = getEvidenceRecord(evidence, 'chem-cap-2000');
  const cap2017 = getEvidenceRecord(evidence, 'chem-cap-2017');
  const cap2030 = getEvidenceRecord(evidence, 'chem-cap-2030');

  const regTotal = getEvidenceRecord(evidence, 'chem-reg-total');
  const regPrior = getEvidenceRecord(evidence, 'chem-reg-prior');
  const idPublic = getEvidenceRecord(evidence, 'chem-id-public');
  const idAmbig = getEvidenceRecord(evidence, 'chem-id-ambig');
  const idConf = getEvidenceRecord(evidence, 'chem-id-conf');

  const indValue = getEvidenceValue(evidence, 'chem-ind-value');
  const apacShare = getEvidenceValue(evidence, 'chem-apac-share');

  const capacityData = [cap2000, cap2017, cap2030]
    .filter((r): r is NonNullable<typeof r> => Boolean(r))
    .filter((r) => (yearFilter === 'All' ? true : String(r.year) === yearFilter))
    .map((r) => ({
      year: r.type === 'Derived' ? `${r.year}*` : String(r.year),
      value: r.value,
      displayLabel: r.type === 'Derived' ? `${r.value}*` : String(r.value),
      unit: r.unit,
      type: r.type,
      formula: r.formula,
    }));

  const identityData = [
    {
      name: 'Publicly identified*',
      value: idPublic?.value ?? 0,
      unit: 'thousand',
      type: 'Derived',
      formula: idPublic?.formula,
      fill: getHatchFillForDomain('Chemicals'),
    },
    {
      name: 'Ambiguous / mixtures',
      value: idAmbig?.value ?? 0,
      unit: 'thousand',
      type: 'Published',
      fill: '#6A94D4',
    },
    {
      name: 'Confidential',
      value: idConf?.value ?? 0,
      unit: 'thousand',
      type: 'Published',
      fill: TOPIC_COLORS.Chemicals,
    },
  ];

  const chemRecords = evidence.filter(
    (e) =>
      e.domain === 'Chemicals' &&
      (regionFilter === 'All' || e.region === regionFilter) &&
      (yearFilter === 'All' || String(e.year) === yearFilter)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1>Chemicals</h1>
        <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
          Production capacity growth, market shift, and chemical identity transparency.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid3">
        <Card title="Global chemical industry value" subtitle="2017 · UNEP GCO II">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS.Chemicals }}>
            US${indValue} trillion
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Global production capacity doubled between 2000 and 2017.
          </p>
        </Card>

        <Card title="Asia-Pacific 2030 sales share" subtitle="Projected · UNEP GCO II">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS.Chemicals }}>
            &gt;{apacShare}% (two-thirds)
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Manufacturing and regulatory governance demands shift rapidly toward Asia-Pacific.
          </p>
        </Card>

        <Card title="20-year chemical diversity growth" subtitle="Wang et al. (2020)">
          <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS.Chemicals }}>
            ~3× ({((regPrior?.value ?? 0) * 1000).toLocaleString()} to {((regTotal?.value ?? 0) * 1000).toLocaleString()}+)
          </div>
          <p className="muted" style={{ marginTop: 6, marginBottom: 0 }}>
            Registered chemicals roughly tripled over twenty years.
          </p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid2">
        <ChartCard
          id="chem-capacity-chart"
          domain="Chemicals"
          title="Chemical production capacity (bn t)"
          takeaway="Capacity grew from 1.2 to 2.3 bn t and is projected to double to 4.6 bn t* by 2030."
          source={cap2017?.source ?? 'UNEP GCO II (2019)'}
          ariaLabel="Bar chart of chemical production capacity in 2000, 2017, and derived 2030"
          derivedFormula={cap2030?.formula}
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'value', header: 'Capacity (bn t)' },
            { key: 'type', header: 'Basis' },
          ]}
          tableRows={capacityData.map((d) => ({
            year: d.year,
            value: d.displayLabel,
            type: d.type,
          }))}
        >
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={capacityData} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
              <ChartPatterns />
              <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" tick={{ fill: '#1B2433', fontSize: 12 }} />
              <YAxis tick={{ fill: '#5B6475', fontSize: 12 }} domain={[0, 5.5]} />
              <Tooltip content={<ChartTooltip unitFallback="bn t" />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                {capacityData.map((entry) => (
                  <Cell
                    key={entry.year}
                    fill={
                      entry.type === 'Derived'
                        ? getHatchFillForDomain('Chemicals')
                        : TOPIC_COLORS.Chemicals
                    }
                    stroke={TOPIC_COLORS.Chemicals}
                    strokeWidth={1.5}
                  />
                ))}
                <LabelList
                  dataKey="displayLabel"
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
          id="chem-identity-chart"
          domain="Chemicals"
          title="Chemical identity transparency (thousands)"
          takeaway="Over 120,000 registered substances remain confidential or ambiguous mixtures."
          source={regTotal?.source ?? 'Wang et al. (2020)'}
          ariaLabel="Doughnut chart showing identity transparency across 350,000 registered chemicals"
          derivedFormula={idPublic?.formula}
          tableColumns={[
            { key: 'name', header: 'Category' },
            { key: 'value', header: 'Count (thousands)' },
            { key: 'type', header: 'Basis' },
          ]}
          tableRows={identityData.map((d) => ({
            name: d.name,
            value: d.value,
            type: d.type,
          }))}
        >
          <div style={{ position: 'relative', height: 260 }}>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <ChartPatterns />
                <Tooltip content={<ChartTooltip unitFallback="thousand" />} />
                <Legend verticalAlign="bottom" height={32} />
                <Pie
                  data={identityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={56}
                  outerRadius={84}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  isAnimationActive={false}
                >
                  {identityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '45%',
                transform: 'translateY(-50%)',
                textAlign: 'center',
                pointerEvents: 'none',
              }}
            >
              <div className="tabular" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {((regTotal?.value ?? 0) * 1000).toLocaleString()}
              </div>
              <div className="muted" style={{ fontSize: '0.7rem' }}>
                registered
              </div>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Inline-editable datasets table */}
      <Card
        title="Backing datasets (inline edit)"
        subtitle="Changes here update the Evidence Register and charts live"
      >
        <DataTable
          rows={chemRecords}
          rowKey={(r) => r.id}
          columns={[
            { key: 'metric', header: 'Metric', render: (r) => <strong>{r.metric}</strong> },
            {
              key: 'value',
              header: 'Value',
              render: (r) => (
                <input
                  type="number"
                  step="any"
                  aria-label={`Edit value for ${r.metric}`}
                  className="input tabular"
                  style={{ width: 96, padding: '4px 6px' }}
                  value={r.value}
                  onChange={(e) => {
                    const num = Number(e.target.value);
                    if (!Number.isNaN(num)) updateEvidence(r.id, { value: num });
                  }}
                />
              ),
            },
            { key: 'unit', header: 'Unit', render: (r) => r.unit },
            { key: 'year', header: 'Year', render: (r) => r.year },
            {
              key: 'type',
              header: 'Type',
              render: (r) =>
                r.type === 'Derived' ? (
                  <DerivedBadge formula={r.formula} />
                ) : (
                  <span className="badge">Published</span>
                ),
            },
            {
              key: 'verified',
              header: 'Verified',
              render: (r) => (
                <input
                  type="checkbox"
                  aria-label={`Verified status for ${r.metric}`}
                  checked={r.verified}
                  onChange={(e) => updateEvidence(r.id, { verified: e.target.checked })}
                />
              ),
            },
            { key: 'source', header: 'Source', render: (r) => r.source },
          ]}
        />
      </Card>
    </div>
  );
}
