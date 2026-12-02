import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
  id?: string;
  title?: string;
  subtitle?: string;
  headerRight?: ReactNode;
  highlighted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Card({
  id,
  title,
  subtitle,
  headerRight,
  highlighted = false,
  className = '',
  children,
}: CardProps) {
  return (
    <section
      id={id}
      className={`${styles.card} cardPrintBreak ${highlighted ? styles.cardHighlighted : ''} ${className}`}
    >
      {title || headerRight ? (
        <div className={styles.cardHeader}>
          <div>
            {title ? <h3>{title}</h3> : null}
            {subtitle ? <div className={styles.cardSubtitle}>{subtitle}</div> : null}
          </div>
          {headerRight ? <div>{headerRight}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
