# Bastet UI

An accessible, thematic UI component library built with React 18, TypeScript, Vite, Radix UI Primitives, and CSS Custom Properties.

---

## Installation

You can install the library via npm or bun:

```bash
npm install @darcysm/bastet-ui
# or using bun
bun add @darcysm/bastet-ui
```

## Documentation & Components

Explore the interactive component catalog and read the full documentation here:
👉 **[bastet-ui.vercel.app](https://bastet-ui.vercel.app)**

## Quick Start

Wrap your application with the `BstThemeProvider` to enable the global design system and component styling.

```tsx
import { BstThemeProvider } from '@darcysm/bastet-ui';
import '@darcysm/bastet-ui/styles.css';

function App() {
  return (
    <BstThemeProvider theme="light">
      <YourApp />
    </BstThemeProvider>
  );
}
```

## Available Themes

Bastet UI provides multiple built-in themes that can be dynamically switched through the provider:

- `light`: Default clean light theme
- `dark`: Elegant dark theme
- `oriental`: Warm rice-paper backgrounds with terracotta accents
- `black-metal`: High contrast black backgrounds with ash red accents
- `pink`: Blush backgrounds with magenta details
- `white-city`: Premium light aesthetic

---

## Layout, Data & Controls

```tsx
<Section title="Work" description="Selected projects" tone="inverted">
  <Split ratio="wide-start" align="center">
    <Stack gap={12}>…</Stack>
    <StatList items={[{ value: 6, label: 'built-in themes' }]} />
  </Split>
</Section>
```

- `Section`: `title`, `description`, `level` (1-3), `tone` (`default` | `inverted`), `align`, `maxWidth`.
- `Split`: two children; `ratio` (`even` | `wide-start` | `wide-end` | `sidebar`), `align`, `reverse`. Stacks under 860px.
- `Stack`: `direction` (`column` | `row`), `gap` in pixels.
- `StatList`: `items` of `{ value, label }`.
- `CodeBlock`: `code`, `copyable`, `copyLabel`, `onCopy`, `onCopyError`.
- `ColorInput`, `Slider`, `Switch`: native input props plus a required `label`. `ColorInput` has `variant` `detailed` (default: editable hex code and optional `swatches`) or `simple` (label and color dot).
- `ExpandingPanels`: `items` of `{ id, label, art?, content?, background?, labelStyle? }`, `value`, `onValueChange`.
- `Tabs`: `items` of `{ value, label, content }`, `keepMounted`.
- `Table`: `columns`, `rows`, `rowKey`, `caption`.
- `contrastRatio(a, b)` and `readableOn(background)`: WCAG helpers for 6-digit hex colors.

## Custom Themes

```tsx
const myTheme: BstSeedTokens = {
  colorPrimary: '#B83200',
  colorBgBase: '#FFD24A',
  colorTextBase: '#2E1300',
  borderRadius: 8,
  fontFamily: "'Fredoka', sans-serif",
};

<BstThemeProvider theme={myTheme}>…</BstThemeProvider>
```

Type the object as `BstSeedTokens`. `mode` is inferred from the background, and the text color on the primary is chosen for contrast.

---

## Using Your Own Font

Load the font in your app (Google Fonts, `@font-face` or `@fontsource/*`), then name it in the theme. `fontFamily` styles text, buttons and fields; `headingFontFamily` is optional and styles `Heading`.

```tsx
const brand: BstSeedTokens = {
  colorPrimary: '#1677FF',
  colorBgBase: '#FFFFFF',
  colorTextBase: '#111111',
  borderRadius: 8,
  fontFamily: "'Poppins', sans-serif",
  headingFontFamily: "'Playfair Display', serif",
};
```

## For AI Assistants

The package ships [`llms.txt`](./llms.txt), a reference of what the library can and cannot do. Assistants do not always open it on their own, so add this to your project's `AGENTS.md` or `CLAUDE.md`:

```md
Before using @darcysm/bastet-ui, read node_modules/@darcysm/bastet-ui/llms.txt and use only the props it lists.
```

## Development & Build Scripts

If you are contributing to or developing the library locally:

### Install Dependencies
```bash
bun install
```

### Development Environment (Storybook)
Starts Storybook on `http://localhost:6006` with the interactive component catalog and dynamic theme selector.
```bash
bun run dev
```

### Build Library
Generates production bundles in ESM, CJS, TypeScript types (`.d.ts`), and compiled CSS in the `dist/` folder.
```bash
bun run build
```

### Validate TypeScript
Verifies that there are no TypeScript compilation errors in the project:
```bash
bun run lint
```
