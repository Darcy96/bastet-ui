import React from 'react';
import styles from './ExpandingPanels.module.css';

export interface ExpandingPanel {
  id: string;
  /** Name shown on the panel and announced to assistive tech */
  label: React.ReactNode;
  /** Decorative artwork that fills the panel, e.g. an SVG */
  art?: React.ReactNode;
  /** Content shown only while the panel is open */
  content?: React.ReactNode;
  /** Panel background */
  background?: string;
  /** Styles of the label chip */
  labelStyle?: React.CSSProperties;
}

export interface ExpandingPanelsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: ExpandingPanel[];
  /** Id of the open panel; omit to keep all closed */
  value?: string;
  onValueChange: (id: string) => void;
}

/** A row of tall panels where one is open at a time. Stacks on small screens. */
export const ExpandingPanels = React.forwardRef<HTMLDivElement, ExpandingPanelsProps>(
  ({ items, value, onValueChange, className, ...rest }, ref) => (
    <div ref={ref} role="group" className={[styles.row, className].filter(Boolean).join(' ')} {...rest}>
      {items.map((item) => {
        const active = item.id === value;
        return (
          <div
            key={item.id}
            className={[styles.panel, active && styles.active].filter(Boolean).join(' ')}
            style={{ background: item.background }}
          >
            {item.art && <div className={styles.art} aria-hidden="true">{item.art}</div>}
            <button type="button" className={styles.door} aria-pressed={active} onClick={() => onValueChange(item.id)}>
              <span className={styles.label} style={item.labelStyle}>{item.label}</span>
            </button>
            {active && item.content && <div className={styles.content}>{item.content}</div>}
          </div>
        );
      })}
    </div>
  ),
);
ExpandingPanels.displayName = 'ExpandingPanels';
