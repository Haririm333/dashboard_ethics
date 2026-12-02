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
import { ChartBox } from '../components/ChartBox';
import { MonoTooltip } from '../components/MonoTooltip';
import { SECTION_B_DATA } from '../data/data';

interface SectionBProps {
  highlightedChartId: string | null;
}

export function SectionB({ highlightedChartId }: SectionBProps) {
  const { deathsByTypeChart, chemDeathsChart } = SECTION_B_DATA;

  return (
    <section className="section-block" aria-labelledby="section-b-heading">
      <h2 id="section-b-heading" className="section-heading">
        {SECTION_B_DATA.sectionTitle}
      </h2>

      <div className="two-col-grid">
        <ChartBox
          id={deathsByTypeChart.id}
          title={deathsByTypeChart.title}
          takeaway={deathsByTypeChart.takeaway}
          source={deathsByTypeChart.source}
          ariaLabel="Bar chart of global premature deaths by pollution type in 2019"
          highlighted={highlightedChartId === deathsByTypeChart.id}
          note={`${deathsByTypeChart.overlapNote} ${deathsByTypeChart.extraFact}`}
          tableColumns={[
            { key: 'cause', header: 'Pollution type' },
            { key: 'deaths', header: 'Deaths (millions)' },
          ]}
          tableRows={deathsByTypeChart.data.map((d) => ({
            cause: d.cause,
            deaths: d.deaths,
          }))}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={deathsByTypeChart.data}
              layout="vertical"
              margin={{ top: 10, right: 44, left: 24, bottom: 10 }}
            >
              <CartesianGrid stroke="#D9D9D9" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                type="number"
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
                domain={[0, 8]}
              />
              <YAxis
                type="category"
                dataKey="cause"
                width={118}
                stroke="#000000"
                tick={{ fill: '#000000', fontSize: 12 }}
              />
              <Tooltip content={<MonoTooltip unitFallback={deathsByTypeChart.unit} />} />
              <Bar
                dataKey="deaths"
                fill="#808080"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="deaths"
                  position="right"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        <ChartBox
          id={chemDeathsChart.id}
          title={chemDeathsChart.title}
          takeaway={chemDeathsChart.takeaway}
          source={chemDeathsChart.source}
          ariaLabel="Column chart of chemical-pollution deaths in 2000, 2015, and 2019"
          highlighted={highlightedChartId === chemDeathsChart.id}
          tableColumns={[
            { key: 'year', header: 'Year' },
            { key: 'deaths', header: 'Deaths (millions)' },
          ]}
          tableRows={chemDeathsChart.data.map((d) => ({
            year: d.year,
            deaths: d.deaths,
          }))}
        >
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={chemDeathsChart.data}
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
                domain={[0, 2.2]}
              />
              <Tooltip content={<MonoTooltip unitFallback={chemDeathsChart.unit} />} />
              <Bar
                dataKey="deaths"
                fill="#000000"
                stroke="#000000"
                strokeWidth={1.25}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="deaths"
                  position="top"
                  fill="#000000"
                  fontSize={12}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>
    </section>
  );
}
