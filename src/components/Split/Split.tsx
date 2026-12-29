import React from 'react';
import styles from './Split.module.css';

export interface SplitProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width of the first column relative to the second */
  ratio?: 'even' | 'wide-start' | 'wide-end' | 'sidebar';
  /** Vertical alignment of the columns */
  align?: 'start' | 'center' | 'end';
  /** Shows the first child on the right on wide screens */
  reverse?: boolean;
}

/** Two columns that stack on narrow screens. Takes two children. */
export const Split = React.forwardRef<HTMLDivElement, SplitProps>(
  ({ ratio = 'even', align = 'center', reverse = false, className, ...rest }, ref) => (
    <div
      ref={ref}
      className={[styles.split, styles[ratio], styles[align], reverse && styles.reverse, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  ),
);
Split.displayName = 'Split';
