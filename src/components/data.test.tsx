import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs, Table } from '../index';

const items = [
  { value: 'a', label: 'A', content: <input aria-label="field" /> },
  { value: 'b', label: 'B', content: 'panel B' },
];

// Radix activates tabs on mouse down and on focus, not on click
const open = (name: string) => fireEvent.mouseDown(screen.getByRole('tab', { name }), { button: 0 });

describe('Tabs', () => {
  it('opens the first tab by default and reports changes', () => {
    const onValueChange = vi.fn();
    render(<Tabs label="Sections" items={items} onValueChange={onValueChange} />);
    expect(screen.getByRole('tab', { name: 'A' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.queryByText('panel B')).toBeNull();
    open('B');
    expect(onValueChange).toHaveBeenCalledWith('b');
    expect(screen.getByText('panel B')).toBeDefined();
  });

  it('keeps what was typed when keepMounted', () => {
    render(<Tabs items={items} keepMounted />);
    fireEvent.change(screen.getByLabelText('field'), { target: { value: 'hola' } });
    open('B');
    open('A');
    expect((screen.getByLabelText('field') as HTMLInputElement).value).toBe('hola');
  });
});

describe('Table', () => {
  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'upper', header: 'Upper', render: (row: { name: string }) => row.name.toUpperCase() },
  ];

  it('renders headers, plain and custom cells', () => {
    render(<Table caption="People" columns={columns} rows={[{ name: 'ana' }]} rowKey={(r) => r.name} />);
    expect(screen.getByRole('table', { name: 'People' })).toBeDefined();
    expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Name', 'Upper']);
    expect(screen.getByRole('cell', { name: 'ana' })).toBeDefined();
    expect(screen.getByRole('cell', { name: 'ANA' })).toBeDefined();
  });

  it('shows the empty message', () => {
    render(<Table caption="People" columns={columns} rows={[]} rowKey={(r) => r.name} emptyMessage="Nobody" />);
    expect(screen.getByRole('cell', { name: 'Nobody' })).toBeDefined();
  });
});
