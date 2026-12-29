import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BstThemeProvider } from './BstThemeProvider';
import { resolveTokens, themes, type BstSeedTokens } from './tokens';
import { Button } from '../components/Button';
import { Heading } from '../components/Typography';
import { contrastRatio, readableOn } from '../utils/colors';

const seed: BstSeedTokens = {
  colorPrimary: '#FFE066',
  colorBgBase: '#062B3A',
  colorTextBase: '#E3F8FF',
  borderRadius: 4,
  fontFamily: 'serif',
};

describe('custom themes', () => {
  it('infers dark mode from the background when mode is omitted', () => {
    expect(resolveTokens(seed).mode).toBe('dark');
    expect(resolveTokens({ ...seed, colorBgBase: '#FFD24A' }).mode).toBe('light');
  });

  it('respects an explicit mode', () => {
    expect(resolveTokens({ ...seed, mode: 'light' }).mode).toBe('light');
  });

  it('puts readable text on a primary button', () => {
    render(
      <BstThemeProvider theme={seed}>
        <Button variant="primary">Save</Button>
      </BstThemeProvider>,
    );
    expect(screen.getByRole('button').style.color).toBe('rgb(10, 10, 10)');
  });

  it('keeps the designed text color of the presets', () => {
    expect(themes.pink.colorTextLightSolid).toBe('#FFFFFF');
    expect(themes['black-metal'].colorTextLightSolid).toBe('#0A0A0A');
  });

  it('lets headings use their own font', () => {
    render(
      <BstThemeProvider theme={{ ...seed, headingFontFamily: 'Georgia' }}>
        <Heading level={2}>Title</Heading>
        <Button>Save</Button>
      </BstThemeProvider>,
    );
    expect(screen.getByRole('heading').style.fontFamily).toBe('Georgia');
    expect(screen.getByRole('button').style.fontFamily).toBe('serif');
    expect(resolveTokens(seed).headingFontFamily).toBe('serif');
  });

  it('exposes contrast helpers', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 0);
    expect(readableOn('#1668DC')).toBe('#FFFFFF');
  });
});
