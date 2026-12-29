import React from 'react';
import styles from './Stack.module.css';

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `column` piles children; `row` lines them up and wraps */
  direction?: 'column' | 'row';
  /** Space between children in pixels */
  gap?: number;
}

/** Spaces its children vertically or horizontally. */
export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ direction = 'column', gap = 16, className, style, ...rest }, ref) => (
    <div
      ref={ref}
      className={[styles[direction], className].filter(Boolean).join(' ')}
      style={{ gap, ...style }}
      {...rest}
    />
  ),
);
Stack.displayName = 'Stack';
