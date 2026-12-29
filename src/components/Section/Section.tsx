import React from 'react';
import { Heading, Text } from '../Typography';
import styles from './Section.module.css';

export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Section heading */
  title?: React.ReactNode;
  /** Short lead paragraph under the heading */
  description?: React.ReactNode;
  /** Heading level of the title */
  level?: 1 | 2 | 3;
  /** `inverted` swaps the theme's text and background colors in a full-width band */
  tone?: 'default' | 'inverted';
  /** Center the heading and lead */
  align?: 'left' | 'center';
  /** Maximum content width in pixels */
  maxWidth?: number;
}

/** A page section with a centered content column and an optional heading. */
export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ title, description, level = 2, tone = 'default', align = 'left', maxWidth = 1200, className, children, ...rest }, ref) => (
    <section
      ref={ref}
      className={[styles.section, tone === 'inverted' && styles.inverted, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className={styles.inner} style={{ maxWidth }}>
        {(title || description) && (
          <header className={[styles.header, align === 'center' && styles.center].filter(Boolean).join(' ')}>
            {title && <Heading level={level} align={align} noMargin>{title}</Heading>}
            {description && (
              <Text variant="secondary" size="lg" align={align} noMargin className={styles.lead}>
                {description}
              </Text>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  ),
);
Section.displayName = 'Section';
