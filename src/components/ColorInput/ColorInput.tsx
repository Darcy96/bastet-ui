import React, { useId, useImperativeHandle, useRef, useState } from 'react';
import styles from './ColorInput.module.css';

export interface ColorInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue'> {
  /** Visible label, also the accessible name */
  label: React.ReactNode;
  /** Controlled 6-digit hex color */
  value?: string;
  /** Initial 6-digit hex color when uncontrolled */
  defaultValue?: string;
  /** `detailed` shows the hex code and suggestions; `simple` is just the label and a color dot */
  variant?: 'detailed' | 'simple';
  /** Suggested 6-digit hex colors, offered as one-click dots. Only in `detailed` */
  swatches?: string[];
}

/** Turns what a person typed into `#rrggbb`, or null when it is not a color. */
function parseHex(text: string): string | null {
  const digits = text.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(digits)) return `#${[...digits].map((d) => d + d).join('')}`.toLowerCase();
  return /^[0-9a-f]{6}$/i.test(digits) ? `#${digits.toLowerCase()}` : null;
}

/** A color field: the native picker behind a swatch, with an editable hex code and presets when detailed. */
export const ColorInput = React.forwardRef<HTMLInputElement, ColorInputProps>(
  ({ label, id, className, value, defaultValue = '#000000', variant = 'detailed', swatches, onChange, disabled, ...rest }, ref) => {
    const generatedId = useId();
    const fieldId = id || generatedId;
    const picker = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => picker.current!);

    const [internal, setInternal] = useState(defaultValue);
    const color = (value ?? internal).toLowerCase();
    // Only set while the person is editing the code
    const [draft, setDraft] = useState<string | null>(null);

    // Routes typed and preset colors through the native input, so onChange stays a regular change event
    const commit = (next: string) => {
      const input = picker.current;
      if (!input || next === color) return;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, next);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const simple = variant === 'simple';

    const swatch = (
      <span className={[styles.swatch, disabled && simple && styles.disabled].filter(Boolean).join(' ')} style={{ background: color }}>
        <input
          ref={picker}
          id={fieldId}
          type="color"
          className={styles.picker}
          value={color}
          disabled={disabled}
          onChange={(event) => {
            setInternal(event.target.value);
            setDraft(null);
            onChange?.(event);
          }}
          {...rest}
        />
      </span>
    );

    if (simple) {
      return (
        <div className={[styles.simple, className].filter(Boolean).join(' ')}>
          <label htmlFor={fieldId} className={styles.label}>{label}</label>
          {swatch}
        </div>
      );
    }

    return (
      <div className={[styles.field, className].filter(Boolean).join(' ')}>
        <label htmlFor={fieldId} className={styles.label}>{label}</label>

        <div className={[styles.control, disabled && styles.disabled].filter(Boolean).join(' ')}>
          {swatch}
          <input
            type="text"
            className={styles.hex}
            aria-label={typeof label === 'string' ? `${label} (hex)` : 'Hex color'}
            value={draft ?? color.toUpperCase()}
            disabled={disabled}
            spellCheck={false}
            maxLength={7}
            onChange={(event) => {
              setDraft(event.target.value);
              // Apply once all six digits are there; the short form waits for blur
              const next = parseHex(event.target.value);
              if (next && event.target.value.replace('#', '').length === 6) commit(next);
            }}
            onBlur={() => {
              const next = draft === null ? null : parseHex(draft);
              if (next) commit(next);
              setDraft(null);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                event.currentTarget.blur();
              }
            }}
          />
        </div>

        {swatches && (
          <div className={styles.swatches}>
            {swatches.map((swatch) => (
              <button
                key={swatch}
                type="button"
                className={styles.dot}
                style={{ background: swatch }}
                aria-label={swatch}
                aria-pressed={swatch.toLowerCase() === color}
                disabled={disabled}
                onClick={() => commit(swatch.toLowerCase())}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);
ColorInput.displayName = 'ColorInput';
