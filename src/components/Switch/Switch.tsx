import React, { useId } from 'react';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label, also the accessible name */
  label: React.ReactNode;
}

/** An on/off control. */
export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, id, className, ...rest }, ref) => {
    const generatedId = useId();
    const fieldId = id || generatedId;

    return (
      <div className={[styles.field, className].filter(Boolean).join(' ')}>
        <label htmlFor={fieldId}>{label}</label>
        <input ref={ref} id={fieldId} type="checkbox" className={styles.input} role="switch" {...rest} />
      </div>
    );
  },
);
Switch.displayName = 'Switch';
