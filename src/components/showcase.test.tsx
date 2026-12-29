import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Section, Split, Stack, StatList, CodeBlock, ColorInput, Slider, Switch, ExpandingPanels } from '../index';

describe('layout components', () => {
  it('Section renders its heading at the requested level', () => {
    render(<Section title="Work" level={1} description="Lead">body</Section>);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Work');
    expect(screen.getByText('Lead')).toBeDefined();
  });

  it('Split and Stack render their children', () => {
    render(<Split><Stack gap={4}>a</Stack><div>b</div></Split>);
    expect(screen.getByText('a').style.gap).toBe('4px');
  });

  it('StatList pairs values with labels', () => {
    render(<StatList items={[{ value: 6, label: 'themes' }]} />);
    expect(screen.getByRole('term').textContent).toBe('6');
    expect(screen.getByRole('definition').textContent).toBe('themes');
  });
});

describe('CodeBlock', () => {
  it('copies the code and reports it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onCopy = vi.fn();
    render(<CodeBlock code="const a = 1;" copyable onCopy={onCopy} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    await waitFor(() => expect(onCopy).toHaveBeenCalled());
    expect(writeText).toHaveBeenCalledWith('const a = 1;');
  });
});

describe('controls', () => {
  it('are reachable by their label and report changes', () => {
    const onColor = vi.fn();
    const onRange = vi.fn();
    const onSwitch = vi.fn();
    render(
      <>
        <ColorInput label="Color" onChange={onColor} />
        <Slider label="Radius" min={0} max={20} defaultValue={4} onChange={onRange} />
        <Switch label="Eco" onChange={onSwitch} />
      </>,
    );
    fireEvent.change(screen.getByLabelText('Color'), { target: { value: '#ff0000' } });
    fireEvent.change(screen.getByLabelText('Radius'), { target: { value: '9' } });
    fireEvent.click(screen.getByRole('switch', { name: 'Eco' }));
    expect(onColor).toHaveBeenCalled();
    expect(onRange).toHaveBeenCalled();
    expect(onSwitch).toHaveBeenCalled();
  });
});

describe('ColorInput', () => {
  const setup = () => {
    const onChange = vi.fn();
    render(<ColorInput label="Brand" defaultValue="#000000" swatches={['#ff0000']} onChange={(e) => onChange(e.target.value)} />);
    return { onChange, hex: screen.getByLabelText('Brand (hex)') as HTMLInputElement };
  };

  it('applies a typed hex code, including the short form on blur', () => {
    const { onChange, hex } = setup();
    fireEvent.change(hex, { target: { value: '#1677ff' } });
    expect(onChange).toHaveBeenLastCalledWith('#1677ff');
    fireEvent.change(hex, { target: { value: '0f0' } });
    fireEvent.blur(hex);
    expect(onChange).toHaveBeenLastCalledWith('#00ff00');
  });

  it('ignores invalid text and restores the current color', () => {
    const { onChange, hex } = setup();
    fireEvent.change(hex, { target: { value: 'nope' } });
    fireEvent.blur(hex);
    expect(onChange).not.toHaveBeenCalled();
    expect(hex.value).toBe('#000000');
  });

  it('simple variant shows only the label and the picker', () => {
    const onChange = vi.fn();
    render(<ColorInput label="Accent" variant="simple" swatches={['#ff0000']} onChange={onChange} />);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    fireEvent.change(screen.getByLabelText('Accent'), { target: { value: '#123456' } });
    expect(onChange).toHaveBeenCalled();
  });

  it('picks a suggested color', () => {
    const { onChange, hex } = setup();
    fireEvent.click(screen.getByRole('button', { name: '#ff0000' }));
    expect(onChange).toHaveBeenCalledWith('#ff0000');
    expect(hex.value).toBe('#FF0000');
  });
});

describe('ExpandingPanels', () => {
  it('shows only the open content and reports the chosen panel', () => {
    const onValueChange = vi.fn();
    render(
      <ExpandingPanels
        value="a"
        onValueChange={onValueChange}
        items={[{ id: 'a', label: 'A', content: 'open A' }, { id: 'b', label: 'B', content: 'open B' }]}
      />,
    );
    expect(screen.getByText('open A')).toBeDefined();
    expect(screen.queryByText('open B')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'B' }));
    expect(onValueChange).toHaveBeenCalledWith('b');
  });
});
