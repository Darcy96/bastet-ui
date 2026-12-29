import React from 'react';
import { Button } from '../Button';
import styles from './CodeBlock.module.css';

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onCopy'> {
  /** Source text to display */
  code: string;
  /** Shows a button that copies the code */
  copyable?: boolean;
  /** Text of the copy button */
  copyLabel?: string;
  /** Called after the code reaches the clipboard */
  onCopy?: () => void;
  /** Called when the browser refuses clipboard access */
  onCopyError?: (error: unknown) => void;
}

/** A block of code with optional copy button. */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  ({ code, copyable = false, copyLabel = 'Copy', onCopy, onCopyError, className, ...rest }, ref) => {
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(code);
        onCopy?.();
      } catch (error) {
        onCopyError?.(error);
      }
    };

    return (
      <div ref={ref} className={[styles.block, copyable && styles.copyable, className].filter(Boolean).join(' ')} {...rest}>
        {/* Focusable so keyboard users can scroll long lines */}
        <pre tabIndex={0} className={styles.pre}><code>{code}</code></pre>
        {copyable && (
          <Button size="sm" variant="secondary" className={styles.copy} onClick={copy}>{copyLabel}</Button>
        )}
      </div>
    );
  },
);
CodeBlock.displayName = 'CodeBlock';
