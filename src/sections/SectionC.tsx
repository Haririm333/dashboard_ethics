import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartBox } from '../components/ChartBox';
import { MonochromePatterns, PatternSwatch } from '../components/MonochromePatterns';
import { MonoTooltip } from '../components/MonoTooltip';
import { SECTION_C_DATA } from '../data/data';

interface SectionCProps {
  showDerived: boolean;
  highlightedChartId: string | null;
}

export function SectionC({ showDerived, highlightedChartId }: SectionCProps) {
  const { mswChart, wasteCostChart, ewasteCompareChart, ewasteRateChart, whatIfBox } =
    SECTION_C_DATA;

  const [whatIfRate, setWhatIfRate] = useState<number>(whatIfBox.defaultRatePercent);

  const ewastePlotData = ewasteCompareChart.data.map((row) => ({
    year: row.year,
    generated: row.generated,
    recycled: !showDerived && row.recycledDerived ? null : row.recycled,
    recycledLabel:
      !showDerived && row.recycledDerived
        ? ''
        : row.recycledDerived
          ? `${row.recycled}*`
          : `${row.recycled}`,
    recycledDerived: row.recycledDerived,
    unit: row.unit,
  }));

  const divisor = 100;
  const computedTonnes = Number(
    ((whatIfRate / divisor) * whatIfBox.projected2030GeneratedMt).toFixed(1)
  );
  const targetCaseTonnes = Number(
    ((whatIfBox.targetRatePercent / divisor) * whatIfBox.projected2030GeneratedMt).toFixed(1)
  );

  const whatIfChartData = [
    {
      label: `${whatIfRate}% scenario`,
      tonnes: computedTonnes,
      displayLabel: `${computedTonnes} Mt*`,
      unit: 'Mt',
      derived: true,
    },
    {
      label: '2030 generated',
      tonnes: whatIfBox.projected2030GeneratedMt,
      displayLabel: `${whatIfBox.projected2030GeneratedMt} Mt`,
      unit: 'Mt',
      derived: false,
    },
  ];

  return (
    <section className="section-block" aria-labelledby="section-c-heading">
      <h2 id="section-c-heading" className="section-heading">
        {SECTION_C_DATA.sectionTitle}
      </h2>

      <div className="two-col-grid">
        <ChartBox
          id={mswChart.id}
          title={mswChart.title}
          takeaway={mswChart.takeaway}
          source={mswChart.source}
          ariaLabel="Bar chart of global municipal solid waste generation in 2023 and projected 2050"
          highlighted={highlightedChartId === mswChart.id}
          note={`${mswChart.uncontrolledNote} ${mswChart.editionNote}`}
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'tonnes', header: 'Tonnes (billion)' },
          ]}
          tableRows={mswChart.data.map((d) => ({
            year: d.year,
            tonnes: d.tonnes,
          }))}
        >
          <ResponsiveContainer width="100%" height={230}>
            <BarChart
              data={mswChart.data}
              margin={{ top: 24, right: 16, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="year"
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
              />
              <YAxis
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
                domain={[0, 4.5]}
              />
              <Tooltip content={<MonoTooltip unitFallback={mswChart.unit} />} />
              <Bar
                dataKey="tonnes"
                fill="#000000"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="tonnes"
                  position="top"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox
          id={wasteCostChart.id}
          title={wasteCostChart.title}
          takeaway={wasteCostChart.takeaway}
          source={wasteCostChart.source}
          ariaLabel="Bar chart of annual global cost of waste across 2020 direct, 2020 with hidden costs, and 2050 business as usual"
          highlighted={highlightedChartId === wasteCostChart.id}
          tableColumns={[
            { key: 'scenario', header: 'Cost basis' },
            { key: 'cost', header: 'Cost (US$ billion, 2020 prices)' },
          ]}
          tableRows={wasteCostChart.data.map((d) => ({
            scenario: d.scenario,
            cost: d.cost,
          }))}
        >
          <ResponsiveContainer width="100%" height={230}>
            <BarChart
              data={wasteCostChart.data}
              margin={{ top: 24, right: 16, left: 4, bottom: 8 }}
            >
              <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="scenario"
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 11 }}
              />
              <YAxis
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
                domain={[0, 720]}
              />
              <Tooltip content={<MonoTooltip unitFallback={wasteCostChart.unit} />} />
              <Bar
                dataKey="cost"
                fill="#808080"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="cost"
                  position="top"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox
          id={ewasteCompareChart.id}
          title={ewasteCompareChart.title}
          takeaway={ewasteCompareChart.takeaway}
          source={ewasteCompareChart.source}
          ariaLabel="Clustered column chart comparing e-waste generated and formally recycled in 2010, 2022, and projected 2030"
          highlighted={highlightedChartId === ewasteCompareChart.id}
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'generated', header: 'Generated (Mt)' },
            { key: 'recycled', header: 'Formally recycled (Mt)' },
          ]}
          tableRows={ewastePlotData.map((d) => ({
            year: d.year,
            generated: d.generated,
            recycled: d.recycled === null ? 'Hidden (derived)' : d.recycledLabel,
          }))}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={ewastePlotData}
              margin={{ top: 24, right: 16, left: 0, bottom: 8 }}
            >
              <MonochromePatterns />
              <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="year"
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
              />
              <YAxis
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
                domain={[0, 95]}
              />
              <Tooltip content={<MonoTooltip unitFallback={ewasteCompareChart.unit} />} />
              <Bar
                dataKey="generated"
                name="Generated"
                fill="#000000"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="generated"
                  position="top"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
              <Bar
                dataKey="recycled"
                name="Formally recycled"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                {ewastePlotData.map((entry) => (
                  <Cell
                    key={entry.year}
                    fill={entry.recycledDerived ? 'url(#pattern-hatch)' : '#D9D9D9'}
                  />
                ))}
                <LabelList
                  dataKey="recycledLabel"
                  position="top"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <ul className="legend-list" aria-label="E-waste generated vs recycled legend">
            <li className="legend-item">
              <PatternSwatch fill="#000000" />
              <span>Generated</span>
            </li>
            <li className="legend-item">
              <PatternSwatch fill="#D9D9D9" />
              <span>Formally recycled (reported)</span>
            </li>
            {showDerived ? (
              <li className="legend-item">
                <PatternSwatch fill="url(#pattern-hatch)" />
                <span>2030 formally recycled (derived*)</span>
              </li>
            ) : null}
          </ul>
        </ChartBox>

        <ChartBox
          id={ewasteRateChart.id}
          title={ewasteRateChart.title}
          takeaway={ewasteRateChart.takeaway}
          source={ewasteRateChart.source}
          ariaLabel="Horizontal bar chart of formal e-waste recycling rates in Europe, World, and Africa in 2022"
          highlighted={highlightedChartId === ewasteRateChart.id}
          note={ewasteRateChart.crossBorderNote}
          tableColumns={[
            { key: 'region', header: 'Region' },
            { key: 'rate', header: 'Formal recycling rate' },
          ]}
          tableRows={ewasteRateChart.data.map((d) => ({
            region: d.region,
            rate: d.displayLabel,
          }))}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={ewasteRateChart.data}
              layout="vertical"
              margin={{ top: 16, right: 56, left: 12, bottom: 10 }}
            >
              <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                type="number"
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
                domain={[0, 50]}
              />
              <YAxis
                type="category"
                dataKey="region"
                width={76}
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
              />
              <Tooltip content={<MonoTooltip unitFallback={ewasteRateChart.unit} />} />
              <Bar
                dataKey="rate"
                fill="#808080"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="displayLabel"
                  position="right"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      {/* Interactive what-if box */}
      <div style={{ marginTop: 16 }}>
        <ChartBox
          id={whatIfBox.id}
          title={whatIfBox.title}
          takeaway={whatIfBox.takeaway}
          source={whatIfBox.source}
          ariaLabel="Interactive 2030 e-waste recycling rate what-if calculator"
          highlighted={highlightedChartId === whatIfBox.id}
          note={`${whatIfBox.disclaimer} ${whatIfBox.targetNote}`}
          tableColumns={[
            { key: 'scenario', header: 'Scenario' },
            { key: 'rate', header: 'Rate' },
            { key: 'tonnes', header: 'Recycled volume (Mt)' },
          ]}
          tableRows={[
            {
              scenario: 'Selected slider rate',
              rate: `${whatIfRate}%`,
              tonnes: showDerived ? `${computedTonnes}*` : `${computedTonnes}`,
            },
            {
              scenario: 'Target case (UN/ITU)',
              rate: `${whatIfBox.targetRatePercent}%`,
              tonnes: `${targetCaseTonnes}*`,
            },
            {
              scenario: '2030 projected total generated',
              rate: '—',
              tonnes: `${whatIfBox.projected2030GeneratedMt}`,
            },
          ]}
        >
          <div className="slider-row">
            <label htmlFor="ewaste-whatif-slider" style={{ fontWeight: 700 }}>
              2030 formal recycling rate: <span className="tabular">{whatIfRate}%</span>
            </label>
            <input
              id="ewaste-whatif-slider"
              type="range"
              className="range-input"
              min={whatIfBox.minRatePercent}
              max={whatIfBox.maxRatePercent}
              step={1}
              value={whatIfRate}
              onChange={(e) => setWhatIfRate(Number(e.target.value))}
            />
            <span className="whatif-result">
              {computedTonnes} Mt{showDerived ? '*' : ''}
            </span>
          </div>

          <p className="chart-note">
            Formula: {whatIfRate}% × {whatIfBox.projected2030GeneratedMt} Mt ={' '}
            <strong>
              {computedTonnes} Mt{showDerived ? '*' : ''}
            </strong>{' '}
            ({whatIfBox.disclaimer}) · At {whatIfBox.targetRatePercent}%:{' '}
            <strong>{targetCaseTonnes} Mt*</strong> (benefits exceed costs by more than US$
            {whatIfBox.benefitExceedsCostsUsdBn} bn).
          </p>

          {showDerived ? (
            <ResponsiveContainer width="100%" height={135}>
              <BarChart
                data={whatIfChartData}
                layout="vertical"
                margin={{ top: 8, right: 72, left: 20, bottom: 8 }}
              >
                <MonochromePatterns />
                <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="#000000"
                  tick={{ fill: '#000000', fontSize: 12 }}
                  domain={[0, 95]}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={110}
                  stroke="#000000"
                  tick={{ fill: '#000000', fontSize: 12 }}
                />
                <Tooltip content={<MonoTooltip unitFallback="Mt" />} />
                <Bar
                  dataKey="tonnes"
                  stroke="#000000"
                  strokeWidth={1.25}
                  isAnimationActive={false}
                >
                  {whatIfChartData.map((entry) => (
                    <Cell
                      key={entry.label}
                      fill={entry.derived ? 'url(#pattern-hatch)' : '#D9D9D9'}
                    />
                  ))}
                  <LabelList
                    dataKey="displayLabel"
                    position="right"
                    fill="#000000"
                    fontSize={12}
                    fontWeight={700}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : null}
        </ChartBox>
      </div>
    </section>
  );
}
