import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Card } from '../components/Card';
import { ChartCard } from '../components/ChartCard';
import { ChartPatterns } from '../components/ChartPatterns';
import { ChartTooltip } from '../components/ChartTooltip';
import { KpiCard } from '../components/KpiCard';
import { NAV_ITEMS } from '../data/nav';
import { RISK_BENCHMARKS, TOPIC_COLORS } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import { buildRiskRadarSeries, getEvidenceRecord, getEvidenceValue } from '../utils/calculations';

export function OverviewView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const navigate = useNavigate();

  const totalDeaths = getEvidenceRecord(evidence, 'health-total-2019');
  const chemDeaths = getEvidenceRecord(evidence, 'health-chem-2019');
  const chemReg = getEvidenceRecord(evidence, 'chem-reg-total');
  const ewaste2022 = getEvidenceRecord(evidence, 'ewaste-gen-2022');
  const ewasteRate = getEvidenceRecord(evidence, 'ewaste-rate-world');
  const wasteBau = getEvidenceRecord(evidence, 'waste-cost-bau');

  const chem2000 = getEvidenceValue(evidence, 'chem-cap-2000');
  const chem2017 = getEvidenceValue(evidence, 'chem-cap-2017');
  const chem2030 = getEvidenceValue(evidence, 'chem-cap-2030');
  const chemDeaths2000 = getEvidenceValue(evidence, 'health-chem-2000');
  const chemDeaths2015 = getEvidenceValue(evidence, 'health-chem-2015');
  const ewaste2010 = getEvidenceValue(evidence, 'ewaste-gen-2010');
  const ewaste2030 = getEvidenceValue(evidence, 'ewaste-gen-2030');
  const ewasteEu = getEvidenceValue(evidence, 'ewaste-rate-europe');
  const ewasteAf = getEvidenceValue(evidence, 'ewaste-rate-africa');
  const waste2020Dir = getEvidenceValue(evidence, 'waste-cost-direct');
  const waste2020Hid = getEvidenceValue(evidence, 'waste-cost-hidden');
  const wasteCirc = getEvidenceValue(evidence, 'waste-cost-circ');
  const regPrior = getEvidenceValue(evidence, 'chem-reg-prior');

  const radarData = buildRiskRadarSeries(evidence, RISK_BENCHMARKS);

  const verifiedCount = evidence.filter((e) => e.verified && e.source.trim().length > 0).length;
  const completenessPct = evidence.length > 0 ? Math.round((verifiedCount / evidence.length) * 100) : 0;

  const keyFindings = [
    `Global chemical production capacity rose from ${chem2000} bn t (2000) to ${chem2017} bn t (2017) and is projected to double to ${chem2030} bn t* by 2030 across ${chemReg?.value ?? 0}k+ registered substances.`,
    `Pollution caused ${totalDeaths?.value ?? 0} M premature deaths in 2019, while toxic chemical-pollution deaths grew from ${chemDeaths2000} M (2000) to ${chemDeaths?.value ?? 0} M (2019).`,
    `Only ${ewasteRate?.value ?? 0}% of ${ewaste2022?.value ?? 0} Mt of e-waste was formally recycled in 2022, while 2050 waste costs diverge from US$${wasteBau?.value ?? 0} bn under BAU to US$${wasteCirc} bn (net gain) under a circular economy.`,
  ];

  // Progress ring geometry
  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (completenessPct / 100) * ringCircumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1>Overview</h1>
        <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
          Capstone synthesis under the 2025 ISP-CWP science-policy framework. All figures read live
          from the Evidence Register.
        </p>
      </div>

      {/* 6 KPI cards */}
      <div className="grid6">
        <KpiCard
          domain="Pollution/health"
          value={totalDeaths ? totalDeaths.value.toFixed(1) : '0.0'}
          unit={totalDeaths?.unit ?? 'M deaths'}
          label="Pollution deaths (2019)"
          source={totalDeaths?.source ?? ''}
          sparkData={[chemDeaths2000, chemDeaths2015, totalDeaths?.value ?? 0]}
          onClick={() => navigate('/health')}
        />
        <KpiCard
          domain="Pollution/health"
          value={chemDeaths ? chemDeaths.value.toFixed(1) : '0.0'}
          unit={chemDeaths?.unit ?? 'M deaths'}
          label="Chemical-pollution deaths (2019)"
          source={chemDeaths?.source ?? ''}
          sparkData={[chemDeaths2000, chemDeaths2015, chemDeaths?.value ?? 0]}
          onClick={() => navigate('/health')}
        />
        <KpiCard
          domain="Chemicals"
          value={`${((chemReg?.value ?? 0) * 1000).toLocaleString()}+`}
          unit="chemicals"
          label="Chemicals registered"
          source={chemReg?.source ?? ''}
          sparkData={[regPrior, chemReg?.value ?? 0]}
          onClick={() => navigate('/chemicals')}
        />
        <KpiCard
          domain="E-waste"
          value={`${ewaste2022?.value ?? 0} Mt`}
          unit="generated (2022)"
          label="Global e-waste"
          source={ewaste2022?.source ?? ''}
          sparkData={[ewaste2010, ewaste2022?.value ?? 0, ewaste2030]}
          onClick={() => navigate('/waste')}
        />
        <KpiCard
          domain="E-waste"
          value={`${ewasteRate?.value ?? 0}%`}
          unit="formally recycled"
          label="E-waste recycled (2022)"
          source={ewasteRate?.source ?? ''}
          sparkData={[ewasteAf, ewasteRate?.value ?? 0, ewasteEu]}
          onClick={() => navigate('/waste')}
        />
        <KpiCard
          domain="Waste"
          value={`US$${wasteBau?.value ?? 0} bn`}
          unit="/yr by 2050"
          label="Waste cost if nothing changes"
          source={wasteBau?.source ?? ''}
          sparkData={[waste2020Dir, waste2020Hid, wasteBau?.value ?? 0]}
          onClick={() => navigate('/scenario')}
        />
      </div>

      {/* Risk Radar + Key Findings & Completeness */}
      <div className="grid2">
        <ChartCard
          id="overview-risk-radar"
          domain="Ethics"
          title="Cross-domain Risk Radar (0–100 index)"
          takeaway="All five domains score near or above 50 on benchmarked pressure, led by Chemicals and Waste."
          source="Computed from Evidence Register & seed benchmarks"
          ariaLabel="Radar chart comparing five risk domains on a 0 to 100 derived index"
          derivedFormula="index = min(100, (value / benchmark) × 100). Derived from seed benchmarks."
          tableColumns={[
            { key: 'domain', header: 'Domain' },
            { key: 'value', header: 'Current value' },
            { key: 'benchmark', header: 'Benchmark' },
            { key: 'index', header: 'Risk index* (0–100)' },
          ]}
          tableRows={radarData.map((r) => ({
            domain: r.label,
            value: `${r.value} ${r.unit}`,
            benchmark: `${r.benchmark} ${r.unit}`,
            index: `${r.index}*`,
          }))}
        >
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData} outerRadius="72%">
              <ChartPatterns />
              <PolarGrid stroke="#E2E6EE" />
              <PolarAngleAxis
                dataKey="label"
                tick={{ fill: '#1B2433', fontSize: 12, fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: '#5B6475', fontSize: 10 }}
              />
              <Tooltip content={<ChartTooltip unitFallback="/ 100 index" />} />
              <Radar
                name="Risk index*"
                dataKey="index"
                stroke={TOPIC_COLORS.Ethics}
                strokeWidth={2}
                fill="url(#hatch-ethics)"
                fillOpacity={0.75}
                isAnimationActive={false}
              />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Key findings" subtitle="Auto-generated from live Evidence Register figures">
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {keyFindings.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </Card>

          <Card
            title="Data completeness"
            subtitle="Share of Evidence Register rows with a source and verified flag"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <svg width="104" height="104" viewBox="0 0 104 104" aria-label={`Data completeness ${completenessPct}%`}>
                <circle
                  cx="52"
                  cy="52"
                  r={ringRadius}
                  fill="none"
                  stroke="#E2E6EE"
                  strokeWidth="10"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={ringRadius}
                  fill="none"
                  stroke={TOPIC_COLORS['E-waste']}
                  strokeWidth="10"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 52 52)"
                />
                <text
                  x="52"
                  y="56"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="700"
                  fill="#1B2433"
                >
                  {completenessPct}%
                </text>
              </svg>

              <div>
                <div className="tabular" style={{ fontWeight: 700, fontSize: '1rem' }}>
                  {verifiedCount} of {evidence.length} datasets verified
                </div>
                <p className="muted" style={{ fontSize: '0.8125rem', marginTop: 4 }}>
                  Verify or edit metrics in the Evidence Register to update charts and completeness
                  live.
                </p>
                <Link to="/register" className="btn btnSmall">
                  Open Evidence Register
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Quick links */}
      <Card title="Quick navigation" subtitle="Jump directly to any workspace view">
        <div className="grid4">
          {NAV_ITEMS.filter((n) => n.to !== '/').map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="btn"
                style={{ justifyContent: 'space-between', textDecoration: 'none' }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Icon size={15} color="#1F5FBF" />
                  <span>{item.label}</span>
                </span>
                <ArrowRight size={14} color="#5B6475" />
              </Link>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
