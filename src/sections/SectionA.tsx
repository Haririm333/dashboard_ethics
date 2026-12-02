import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartBox } from '../components/ChartBox';
import { MonochromePatterns, PatternSwatch } from '../components/MonochromePatterns';
import { MonoTooltip } from '../components/MonoTooltip';
import { SECTION_A_DATA } from '../data/data';

interface SectionAProps {
  showDerived: boolean;
  highlightedChartId: string | null;
}

export function SectionA({ showDerived, highlightedChartId }: SectionAProps) {
  const { capacityChart, identityChart } = SECTION_A_DATA;

  const visibleCapacityData = showDerived
    ? capacityChart.data
    : capacityChart.data.filter((d) => !d.derived);

  const visibleIdentityData = showDerived
    ? identityChart.data
    : identityChart.data.filter((d) => !d.derived);

  return (
    <section className="section-block" aria-labelledby="section-a-heading">
      <h2 id="section-a-heading" className="section-heading">
        {SECTION_A_DATA.sectionTitle}
      </h2>

      <div className="two-col-grid">
        <ChartBox
          id={capacityChart.id}
          title={capacityChart.title}
          takeaway={capacityChart.takeaway}
          source={capacityChart.source}
          ariaLabel="Bar chart of global chemical production capacity in 2000, 2017, and projected 2030"
          highlighted={highlightedChartId === capacityChart.id}
          note={capacityChart.contextNote}
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'value', header: 'Capacity (billion t)' },
            { key: 'basis', header: 'Basis' },
          ]}
          tableRows={visibleCapacityData.map((d) => ({
            year: d.year,
            value: d.displayLabel,
            basis: d.derived ? 'Derived*' : 'Reported',
          }))}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={visibleCapacityData}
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
                domain={[0, 5.5]}
              />
              <Tooltip content={<MonoTooltip unitFallback={capacityChart.unit} />} />
              <Bar dataKey="value" stroke="#000000" strokeWidth={1.25} isAnimationActive={false}>
                {visibleCapacityData.map((entry) => (
                  <Cell
                    key={entry.year}
                    fill={entry.derived ? 'url(#pattern-hatch)' : '#000000'}
                  />
                ))}
                <LabelList
                  dataKey="displayLabel"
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
          id={identityChart.id}
          title={identityChart.title}
          takeaway={identityChart.takeaway}
          source={identityChart.source}
          ariaLabel="Doughnut chart of chemical identity transparency out of 350,000 registered chemicals"
          highlighted={highlightedChartId === identityChart.id}
          note={identityChart.contextNote}
          tableColumns={[
            { key: 'name', header: 'Category' },
            { key: 'value', header: 'Count (thousands)' },
            { key: 'note', header: 'Basis / Detail' },
          ]}
          tableRows={visibleIdentityData.map((d) => ({
            name: d.name,
            value: d.value,
            note: d.reportedNote,
          }))}
        >
          <div style={{ position: 'relative', width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <MonochromePatterns />
                <Tooltip content={<MonoTooltip unitFallback={identityChart.unit} />} />
                <Pie
                  data={visibleIdentityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={86}
                  stroke="#000000"
                  strokeWidth={1.25}
                  isAnimationActive={false}
                >
                  {visibleIdentityData.map((entry) => (
                    <Cell key={entry.name} fill={`url(#${entry.patternId})`} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="chart-center-overlay">
              <div className="chart-center-num">{identityChart.centerNumber}</div>
              <div className="chart-center-caption">{identityChart.centerCaption}</div>
            </div>
          </div>

          <ul className="legend-list" aria-label="Chemical identity legend">
            {visibleIdentityData.map((item) => (
              <li key={item.name} className="legend-item">
                <PatternSwatch fill={`url(#${item.patternId})`} />
                <span>
                  <strong>{item.name}:</strong> {item.value}k ({item.reportedNote})
                </span>
              </li>
            ))}
          </ul>
        </ChartBox>
      </div>
    </section>
  );
}
