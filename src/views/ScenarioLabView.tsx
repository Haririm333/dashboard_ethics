import { useState } from 'react';
import { BookmarkPlus, Trash2 } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../components/Card';
import { ChartCard } from '../components/ChartCard';
import { ChartPatterns } from '../components/ChartPatterns';
import { ChartTooltip } from '../components/ChartTooltip';
import { DerivedBadge } from '../components/DerivedBadge';
import { SCENARIO_CONSTANTS, TOPIC_COLORS } from '../data/seed';
import { useEthicsStore } from '../store/useEthicsStore';
import {
  calcEwasteTargetGap,
  calcProjectedChemCapacity,
  calcRecycledEwaste,
  getEvidenceValue,
  getHatchFillForDomain,
} from '../utils/calculations';

interface ScenarioBarLabelProps {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  index?: number;
}

export function ScenarioLabView() {
  const evidence = useEthicsStore((s) => s.evidence);
  const savedScenarios = useEthicsStore((s) => s.savedScenarios);
  const saveScenario = useEthicsStore((s) => s.saveScenario);
  const renameScenario = useEthicsStore((s) => s.renameScenario);
  const deleteScenario = useEthicsStore((s) => s.deleteScenario);

  const [ewasteRate, setEwasteRate] = useState<number>(SCENARIO_CONSTANTS.ewasteDefaultRate);
  const [wastePathway, setWastePathway] = useState<'bau' | 'prevention' | 'circular'>('bau');
  const [chemMultiplier, setChemMultiplier] = useState<number>(
    SCENARIO_CONSTANTS.chemDefaultMultiplier
  );

  const [scenarioName, setScenarioName] = useState('');
  const [scenarioNotes, setScenarioNotes] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    savedScenarios.slice(0, 3).map((s) => s.id)
  );

  const ewaste2030Total = getEvidenceValue(evidence, 'ewaste-gen-2030');
  const cap2017 = getEvidenceValue(evidence, 'chem-cap-2017');
  const bauCost = getEvidenceValue(evidence, 'waste-cost-bau');
  const prevCost = getEvidenceValue(evidence, 'waste-cost-prev');
  const circCost = getEvidenceValue(evidence, 'waste-cost-circ');
  const benefit60 = getEvidenceValue(evidence, 'ewaste-benefit-60');

  const recycledTonnes = calcRecycledEwaste(ewasteRate, ewaste2030Total);
  const targetGapTonnes = calcEwasteTargetGap(
    ewasteRate,
    SCENARIO_CONSTANTS.ewasteTargetRate,
    ewaste2030Total
  );
  const targetTonnes = calcRecycledEwaste(SCENARIO_CONSTANTS.ewasteTargetRate, ewaste2030Total);
  const projectedChemCap = calcProjectedChemCapacity(chemMultiplier, cap2017);

  const pathwayCostMap = {
    bau: { label: 'Business as usual', cost: bauCost },
    prevention: { label: 'Prevention and management', cost: prevCost },
    circular: { label: 'Circular economy', cost: circCost },
  };
  const selectedPathway = pathwayCostMap[wastePathway];

  const pathwayChartData = [
    {
      id: 'bau',
      name: 'Business as usual',
      value: bauCost,
      displayLabel: `${bauCost}`,
      unit: 'US$ bn',
      color: TOPIC_COLORS.Waste,
      selected: wastePathway === 'bau',
    },
    {
      id: 'prevention',
      name: 'Prevention & mgmt',
      value: prevCost,
      displayLabel: `${prevCost}`,
      unit: 'US$ bn',
      color: TOPIC_COLORS.Chemicals,
      selected: wastePathway === 'prevention',
    },
    {
      id: 'circular',
      name: 'Circular economy',
      value: circCost,
      displayLabel: `${circCost} (net gain)`,
      unit: 'US$ bn',
      color: TOPIC_COLORS['E-waste'],
      selected: wastePathway === 'circular',
    },
  ];

  const gapChartData = [
    {
      name: 'Selected recycling*',
      value: recycledTonnes,
      displayLabel: `${recycledTonnes} Mt*`,
      unit: 'Mt',
      type: 'Derived',
      formula: `${ewasteRate}% × ${ewaste2030Total} Mt`,
      fill: getHatchFillForDomain('E-waste'),
    },
    {
      name: 'Gap to 60% target*',
      value: targetGapTonnes,
      displayLabel: `${targetGapTonnes} Mt*`,
      unit: 'Mt',
      type: 'Derived',
      formula: `${targetTonnes} Mt − ${recycledTonnes} Mt`,
      fill: '#CBD2DF',
    },
  ];

  const renderPathwayLabel = (props: ScenarioBarLabelProps) => {
    const xNum = Number(props.x ?? 0);
    const yNum = Number(props.y ?? 0);
    const wNum = Number(props.width ?? 0);
    const hNum = Number(props.height ?? 0);
    const datum = pathwayChartData[props.index ?? 0];
    if (!datum) return null;

    const isNegative = datum.value < 0;
    const barTop = Math.min(yNum, yNum + hNum);
    const barBottom = Math.max(yNum, yNum + hNum);

    return (
      <text
        x={xNum + wNum / 2}
        y={isNegative ? barBottom + 16 : barTop - 6}
        textAnchor="middle"
        fill="#1B2433"
        fontSize={12}
        fontWeight={datum.selected ? 700 : 500}
      >
        {datum.displayLabel}
      </text>
    );
  };

  const handleSaveScenario = () => {
    const trimmed = scenarioName.trim();
    if (!trimmed) return;
    saveScenario({
      name: trimmed,
      notes: scenarioNotes.trim(),
      ewasteRatePercent: ewasteRate,
      wastePathway,
      chemMultiplier,
    });
    setScenarioName('');
    setScenarioNotes('');
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedScenarios = savedScenarios.filter((s) => compareIds.includes(s.id)).slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <h1>Scenario Lab</h1>
        <p className="muted" style={{ marginTop: 4, marginBottom: 0 }}>
          Interactive analysis engine. All outputs are{' '}
          <strong>illustrative arithmetic from published figures, not a forecast</strong>.
        </p>
      </div>

      {/* Controls + Live Outputs */}
      <div className="grid2">
        <Card title="Scenario controls" subtitle="Adjust parameters to compute live downstream impacts">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <label htmlFor="scen-ewaste-slider" style={{ fontWeight: 600 }}>
                  2030 e-waste formal recycling rate
                </label>
                <span className="tabular" style={{ fontWeight: 700, color: TOPIC_COLORS['E-waste'] }}>
                  {ewasteRate}%
                </span>
              </div>
              <input
                id="scen-ewaste-slider"
                type="range"
                min={SCENARIO_CONSTANTS.ewasteMinRate}
                max={SCENARIO_CONSTANTS.ewasteMaxRate}
                step={1}
                value={ewasteRate}
                onChange={(e) => setEwasteRate(Number(e.target.value))}
                style={{ width: '100%', accentColor: TOPIC_COLORS['E-waste'] }}
              />
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Range: {SCENARIO_CONSTANTS.ewasteMinRate}% to {SCENARIO_CONSTANTS.ewasteMaxRate}%
                (at {SCENARIO_CONSTANTS.ewasteTargetRate}%, UN/ITU report net benefits &gt;US${benefit60} bn)
              </div>
            </div>

            <div>
              <span style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>
                2050 municipal waste pathway
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {(
                  [
                    { id: 'bau', label: 'Business as usual' },
                    { id: 'prevention', label: 'Prevention and management' },
                    { id: 'circular', label: 'Circular economy' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`btn btnSmall ${wastePathway === opt.id ? 'btnPrimary' : ''}`}
                    onClick={() => setWastePathway(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <label htmlFor="scen-chem-slider" style={{ fontWeight: 600 }}>
                  Chemical-growth multiplier (on 2017 capacity)
                </label>
                <span className="tabular" style={{ fontWeight: 700, color: TOPIC_COLORS.Chemicals }}>
                  {chemMultiplier.toFixed(1)}×
                </span>
              </div>
              <input
                id="scen-chem-slider"
                type="range"
                min={SCENARIO_CONSTANTS.chemMinMultiplier}
                max={SCENARIO_CONSTANTS.chemMaxMultiplier}
                step={0.1}
                value={chemMultiplier}
                onChange={(e) => setChemMultiplier(Number(e.target.value))}
                style={{ width: '100%', accentColor: TOPIC_COLORS.Chemicals }}
              />
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Range: {SCENARIO_CONSTANTS.chemMinMultiplier.toFixed(1)}× to{' '}
                {SCENARIO_CONSTANTS.chemMaxMultiplier.toFixed(1)}× (2017 baseline: {cap2017} bn t)
              </div>
            </div>
          </div>
        </Card>

        <Card
          title="Live scenario outputs"
          subtitle="Illustrative arithmetic from published figures, not a forecast"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ padding: 12, borderRadius: 6, background: '#F8FAFC', border: '1px solid #E2E6EE' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="muted">2030 formally recycled e-waste</span>
                <DerivedBadge formula={`${ewasteRate}% × ${ewaste2030Total} Mt`} />
              </div>
              <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS['E-waste'] }}>
                {recycledTonnes} Mt*
              </div>
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Illustrative arithmetic from published figures, not a forecast
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 6, background: '#F8FAFC', border: '1px solid #E2E6EE' }}>
              <div className="muted">2050 net annual waste cost ({selectedPathway.label})</div>
              <div
                className="tabular"
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: selectedPathway.cost < 0 ? TOPIC_COLORS['E-waste'] : TOPIC_COLORS['Pollution/health'],
                }}
              >
                {selectedPathway.cost < 0
                  ? `${selectedPathway.cost} US$ bn (net gain)`
                  : `US$${selectedPathway.cost} bn`}
              </div>
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Illustrative arithmetic from published figures, not a forecast
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 6, background: '#F8FAFC', border: '1px solid #E2E6EE' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="muted">Projected chemical production capacity</span>
                <DerivedBadge formula={`${chemMultiplier.toFixed(1)} × ${cap2017} bn t`} />
              </div>
              <div className="tabular" style={{ fontSize: '1.5rem', fontWeight: 700, color: TOPIC_COLORS.Chemicals }}>
                {projectedChemCap} bn t*
              </div>
              <div className="muted" style={{ fontSize: '0.75rem' }}>
                Illustrative arithmetic from published figures, not a forecast
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid2">
        <ChartCard
          id="scenario-pathways-chart"
          domain="Waste"
          title="2050 waste pathway comparison (US$ bn, 2020 prices)"
          takeaway={`Selected pathway (${selectedPathway.label}) yields ${
            selectedPathway.cost < 0
              ? `a net gain of US$${Math.abs(selectedPathway.cost)} bn/yr.`
              : `a net annual cost of US$${selectedPathway.cost} bn.`
          }`}
          source="UNEP/ISWA GWMO (2024)"
          ariaLabel="Bar chart comparing three 2050 waste pathways with selected pathway highlighted"
          tableColumns={[
            { key: 'name', header: 'Pathway' },
            { key: 'displayLabel', header: 'Net annual cost (US$ bn)' },
          ]}
          tableRows={pathwayChartData.map((d) => ({
            name: d.name,
            displayLabel: d.displayLabel,
          }))}
        >
          <ResponsiveContainer width="100%" height={270}>
            <BarChart
              data={pathwayChartData}
              margin={{ top: 26, right: 16, left: 4, bottom: 24 }}
            >
              <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#1B2433', fontSize: 12 }} />
              <YAxis domain={[-220, 740]} tick={{ fill: '#5B6475', fontSize: 12 }} />
              <ReferenceLine y={0} stroke="#1B2433" strokeWidth={1.5} />
              <Tooltip content={<ChartTooltip unitFallback="US$ bn" />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                {pathwayChartData.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.color}
                    fillOpacity={entry.selected ? 1 : 0.35}
                    stroke={entry.selected ? '#1B2433' : entry.color}
                    strokeWidth={entry.selected ? 2 : 1}
                  />
                ))}
                <LabelList content={renderPathwayLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          id="scenario-gap-chart"
          domain="E-waste"
          title="Gap to 60% 2030 e-waste recycling target (Mt)"
          takeaway={`At ${ewasteRate}%, ${recycledTonnes} Mt* is recycled, leaving a ${targetGapTonnes} Mt* gap to the 60% target (${targetTonnes} Mt*).`}
          source="Global E-waste Monitor 2024 (ITU/UNITAR)"
          ariaLabel="Stacked horizontal bar showing recycled e-waste vs gap to 60% target"
          derivedFormula={`Recycled* = ${ewasteRate}% × ${ewaste2030Total} Mt; Gap* = ${targetTonnes} Mt − ${recycledTonnes} Mt`}
          tableColumns={[
            { key: 'name', header: 'Component' },
            { key: 'displayLabel', header: 'Volume (Mt)' },
          ]}
          tableRows={gapChartData.map((d) => ({ name: d.name, displayLabel: d.displayLabel }))}
        >
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={gapChartData}
              layout="vertical"
              margin={{ top: 16, right: 64, left: 20, bottom: 16 }}
            >
              <ChartPatterns />
              <CartesianGrid stroke="#E2E6EE" strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[0, 60]} tick={{ fill: '#5B6475', fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fill: '#1B2433', fontSize: 12 }} />
              <Tooltip content={<ChartTooltip unitFallback="Mt" />} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                {gapChartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.fill}
                    stroke={TOPIC_COLORS['E-waste']}
                    strokeWidth={1.25}
                  />
                ))}
                <LabelList
                  dataKey="displayLabel"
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

      {/* Save and compare scenarios */}
      <Card title="Save & compare scenarios" subtitle="Save current settings and compare up to 3 saved scenarios side by side">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <input
            type="text"
            className="input"
            style={{ flex: '1 1 200px' }}
            placeholder="Scenario name (e.g. High Circularity 2030)"
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            aria-label="Scenario name"
          />
          <input
            type="text"
            className="input"
            style={{ flex: '2 1 260px' }}
            placeholder="Assumptions or notes"
            value={scenarioNotes}
            onChange={(e) => setScenarioNotes(e.target.value)}
            aria-label="Scenario notes"
          />
          <button
            type="button"
            className="btn btnPrimary"
            disabled={!scenarioName.trim()}
            onClick={handleSaveScenario}
          >
            <BookmarkPlus size={15} />
            Save scenario
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E6EE' }}>
                <th style={{ padding: 8, textAlign: 'left' }}>Compare</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Name</th>
                <th style={{ padding: 8, textAlign: 'left' }}>E-waste rate</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Recycled*</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Waste pathway</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Chem cap*</th>
                <th style={{ padding: 8, textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {savedScenarios.map((sc) => {
                const isChecked = compareIds.includes(sc.id);
                const rec = calcRecycledEwaste(sc.ewasteRatePercent, ewaste2030Total);
                const chem = calcProjectedChemCapacity(sc.chemMultiplier, cap2017);
                const pCost = pathwayCostMap[sc.wastePathway];
                return (
                  <tr key={sc.id} style={{ borderBottom: '1px solid #E2E6EE' }}>
                    <td style={{ padding: 8 }}>
                      <input
                        type="checkbox"
                        aria-label={`Compare ${sc.name}`}
                        checked={isChecked}
                        onChange={() => toggleCompare(sc.id)}
                      />
                    </td>
                    <td style={{ padding: 8 }}>
                      <input
                        type="text"
                        className="input"
                        aria-label={`Rename ${sc.name}`}
                        style={{ padding: '4px 6px', minWidth: 160 }}
                        value={sc.name}
                        onChange={(e) => renameScenario(sc.id, e.target.value)}
                      />
                    </td>
                    <td style={{ padding: 8 }} className="tabular">{sc.ewasteRatePercent}%</td>
                    <td style={{ padding: 8 }} className="tabular">{rec} Mt*</td>
                    <td style={{ padding: 8 }} className="tabular">
                      {pCost.label} ({pCost.cost})
                    </td>
                    <td style={{ padding: 8 }} className="tabular">{chem} bn t*</td>
                    <td style={{ padding: 8 }}>
                      <button
                        type="button"
                        className="btn btnSmall btnDanger"
                        aria-label={`Delete scenario ${sc.name}`}
                        onClick={() => deleteScenario(sc.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {comparedScenarios.length > 0 ? (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ marginBottom: 8 }}>Side-by-side comparison ({comparedScenarios.length} selected)</h3>
            <div className="grid3">
              {comparedScenarios.map((sc) => {
                const rec = calcRecycledEwaste(sc.ewasteRatePercent, ewaste2030Total);
                const chem = calcProjectedChemCapacity(sc.chemMultiplier, cap2017);
                const pCost = pathwayCostMap[sc.wastePathway];
                return (
                  <div
                    key={sc.id}
                    style={{
                      padding: 12,
                      border: '1px solid #E2E6EE',
                      borderRadius: 6,
                      background: '#F8FAFC',
                    }}
                  >
                    <div style={{ fontWeight: 700, marginBottom: 6 }}>{sc.name}</div>
                    <div className="tabular" style={{ fontSize: '0.8125rem' }}>
                      <div>E-waste recycled*: <strong>{rec} Mt*</strong> ({sc.ewasteRatePercent}%)</div>
                      <div>2050 waste net cost: <strong>{pCost.cost} US$ bn</strong></div>
                      <div>Chem capacity*: <strong>{chem} bn t*</strong> ({sc.chemMultiplier.toFixed(1)}×)</div>
                    </div>
                    {sc.notes ? (
                      <p className="muted" style={{ fontSize: '0.75rem', marginTop: 6, marginBottom: 0 }}>
                        {sc.notes}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}
