import React, { useId } from 'react';
import styles from './ColorInput.module.css';

export interface ColorInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label, also the accessible name */
  label: React.ReactNode;
}

/** A native color picker with a themed frame. */
export const ColorInput = React.forwardRef<HTMLInputElement, ColorInputProps>(
  ({ label, id, className, ...rest }, ref) => {
    const generatedId = useId();
    const fieldId = id || generatedId;

    return (
      <div className={[styles.field, className].filter(Boolean).join(' ')}>
        <label htmlFor={fieldId}>{label}</label>
        <input ref={ref} id={fieldId} type="color" className={styles.input} {...rest} />
      </div>
    );
  },
);
ColorInput.displayName = 'ColorInput';
