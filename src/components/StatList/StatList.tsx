import React from 'react';
import styles from './StatList.module.css';

export interface Stat {
  value: React.ReactNode;
  label: React.ReactNode;
}

export interface StatListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: Stat[];
}

/** Large figures, each with a short explanation. */
export const StatList = React.forwardRef<HTMLDListElement, StatListProps>(
  ({ items, className, ...rest }, ref) => (
    <dl ref={ref} className={[styles.list, className].filter(Boolean).join(' ')} {...rest}>
      {items.map((item, i) => (
        <div key={i} className={styles.item}>
          <dt className={styles.value}>{item.value}</dt>
          <dd className={styles.label}>{item.label}</dd>
        </div>
      ))}
    </dl>
  ),
);
StatList.displayName = 'StatList';
