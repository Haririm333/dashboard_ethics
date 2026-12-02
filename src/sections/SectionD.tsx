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
import { ChartBox } from '../components/ChartBox';
import { MonochromePatterns, PatternSwatch } from '../components/MonochromePatterns';
import { MonoTooltip } from '../components/MonoTooltip';
import { SECTION_D_DATA } from '../data/data';

interface SectionDProps {
  highlightedChartId: string | null;
}

interface CustomLabelProps {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  index?: number;
}

export function SectionD({ highlightedChartId }: SectionDProps) {
  const { scenariosChart } = SECTION_D_DATA;

  const renderScenarioLabel = (props: CustomLabelProps) => {
    const xNum = Number(props.x ?? 0);
    const yNum = Number(props.y ?? 0);
    const wNum = Number(props.width ?? 0);
    const hNum = Number(props.height ?? 0);
    const idx = props.index ?? 0;
    const datum = scenariosChart.data[idx];
    if (!datum) return null;

    const isNegative = datum.netCost < 0;
    const barTop = Math.min(yNum, yNum + hNum);
    const barBottom = Math.max(yNum, yNum + hNum);
    const textY = isNegative ? barBottom + 15 : barTop - 6;

    return (
      <text
        x={xNum + wNum / 2}
        y={textY}
        textAnchor="middle"
        fill="#000000"
        fontSize={12}
        fontWeight={700}
      >
        {datum.displayLabel}
      </text>
    );
  };

  return (
    <section className="section-block" aria-labelledby="section-d-heading">
      <h2 id="section-d-heading" className="section-heading">
        {SECTION_D_DATA.sectionTitle}
      </h2>

      <ChartBox
        id={scenariosChart.id}
        title={scenariosChart.title}
        takeaway={scenariosChart.takeaway}
        source={scenariosChart.source}
        ariaLabel="Bar chart of 2050 waste scenarios showing BAU at 640.3, prevention and management at 270.2, and circular economy at -108.5 net gain"
        highlighted={highlightedChartId === scenariosChart.id}
        tableColumns={[
          { key: 'scenario', header: '2050 scenario' },
          { key: 'netCost', header: 'Net annual cost (US$ billion, 2020 prices)' },
        ]}
        tableRows={scenariosChart.data.map((d) => ({
          scenario: d.scenario,
          netCost: d.displayLabel,
        }))}
      >
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={scenariosChart.data}
            margin={{ top: 28, right: 24, left: 10, bottom: 24 }}
          >
            <MonochromePatterns />
            <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="scenario"
              stroke="#000000"
              tick={{ fill: '#000000', fontSize: 12 }}
            />
            <YAxis
              stroke="#000000"
              tick={{ fill: '#000000', fontSize: 12 }}
              domain={[-220, 740]}
            />
            <ReferenceLine y={0} stroke="#000000" strokeWidth={1.5} />
            <Tooltip content={<MonoTooltip unitFallback={scenariosChart.unit} />} />
            <Bar
              dataKey="netCost"
              stroke="#000000"
              strokeWidth={1.25}
              isAnimationActive={false}
            >
              {scenariosChart.data.map((entry) => (
                <Cell
                  key={entry.scenario}
                  fill={entry.netCost < 0 ? 'url(#pattern-dots)' : entry.netCost > 500 ? '#000000' : '#808080'}
                />
              ))}
              <LabelList content={renderScenarioLabel} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <ul className="legend-list" aria-label="2050 scenarios legend">
          <li className="legend-item">
            <PatternSwatch fill="#000000" />
            <span>BAU net cost</span>
          </li>
          <li className="legend-item">
            <PatternSwatch fill="#808080" />
            <span>Prevention &amp; management cost</span>
          </li>
          <li className="legend-item">
            <PatternSwatch fill="url(#pattern-dots)" />
            <span>Circular economy (-108.5 net gain)</span>
          </li>
        </ul>
      </ChartBox>
    </section>
  );
}
