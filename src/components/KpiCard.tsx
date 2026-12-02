import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { TOPIC_COLORS, type DomainKey } from '../data/seed';
import styles from './KpiCard.module.css';

interface KpiCardProps {
  domain: DomainKey;
  value: string;
  unit: string;
  label: string;
  source: string;
  sparkData: number[];
  onClick?: () => void;
}

export function KpiCard({
  domain,
  value,
  unit,
  label,
  source,
  sparkData,
  onClick,
}: KpiCardProps) {
  const color = TOPIC_COLORS[domain];
  const chartPoints = sparkData.map((v, i) => ({ i, v }));

  return (
    <article
      className={`${styles.kpiCard} cardPrintBreak`}
      style={{
        borderTop: `3px solid ${color}`,
        cursor: onClick ? 'pointer' : 'default',
      }}
      onClick={onClick}
    >
      <div>
        <div className={styles.kpiTop}>
          <span className={styles.kpiDomain}>
            <span className={styles.domainDot} style={{ backgroundColor: color }} />
            {domain}
          </span>
        </div>

        <div className={styles.kpiValueRow}>
          <span className={styles.kpiValue}>{value}</span>
          <span className={styles.kpiUnit}>{unit}</span>
        </div>

        <div className={styles.kpiLabel}>{label}</div>
      </div>

      <div className={styles.sparkWrap} aria-hidden="true">
        <ResponsiveContainer width="100%" height={34}>
          <LineChart data={chartPoints}>
            <Line
              type="monotone"
              dataKey="v"
              stroke={color}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div>
        <span className={styles.sourceChip} title={source}>
          {source}
        </span>
      </div>
    </article>
  );
}
