// ═══════════════════════════════════════════════════════════════
// Bastet UI — Semantic Color Constants
//
// Hardcoded contrast colors used across components when Ant Design
// tokens don't provide the exact shade needed (e.g., text on a
// bone-white primary button in black-metal theme).
// ═══════════════════════════════════════════════════════════════

/** Pure white — used for text on dark/colored backgrounds */
export const CONTRAST_LIGHT = '#FFFFFF';

/** Near-black — used for text on light/bone-white backgrounds (black-metal theme) */
export const CONTRAST_DARK = '#0A0A0A';

/** Danger hover shade */
export const DANGER_HOVER = '#C00000';

/** Danger active shade */
export const DANGER_ACTIVE = '#800000';

/**
 * luminance
 *
 * WCAG 2 relative luminance of a 6-digit hex color.
 */
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex)
    .split(',')
    .map((n) => Number(n) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two hex colors, from 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** White or near-black, whichever reads better on the given color. */
export function readableOn(background: string): string {
  return contrastRatio(background, CONTRAST_LIGHT) >= contrastRatio(background, CONTRAST_DARK)
    ? CONTRAST_LIGHT
    : CONTRAST_DARK;
}

/**
 * hexToRgb
 *
 * Converts a hex color string (e.g. '#1677FF' or '#fff') to an
 * RGB triplet string (e.g. '22, 119, 255') suitable for use in
 * CSS `rgba(var(--color-rgb), alpha)` patterns.
 *
 * Returns '0, 0, 0' as fallback for invalid input.
 */
export function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const fullHex =
    clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean;

  const num = parseInt(fullHex, 16);

  if (isNaN(num)) return '0, 0, 0';

  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;

  return `${r}, ${g}, ${b}`;
}

