import React, { useId } from 'react';
import styles from './Slider.module.css';

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label, also the accessible name */
  label: React.ReactNode;
}

/** A native range input tinted with the theme's primary color. */
export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ label, id, className, ...rest }, ref) => {
    const generatedId = useId();
    const fieldId = id || generatedId;

    return (
      <div className={[styles.field, className].filter(Boolean).join(' ')}>
        <label htmlFor={fieldId}>{label}</label>
        <input ref={ref} id={fieldId} type="range" className={styles.input} {...rest} />
      </div>
    );
  },
);
Slider.displayName = 'Slider';
