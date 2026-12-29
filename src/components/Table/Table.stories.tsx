import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table } from './Table';
import { Badge } from '../Badge';

interface Member {
  name: string;
  role: string;
  active: boolean;
}

const meta: Meta<typeof Table<Member>> = {
  title: 'Components/Table',
  component: Table<Member>,
  tags: ['autodocs'],
};

export default meta;

const columns = [
  { key: 'name', header: 'Name' },
  { key: 'role', header: 'Role' },
  {
    key: 'status',
    header: 'Status',
    align: 'right' as const,
    render: (m: Member) => <Badge color={m.active ? 'success' : 'default'}>{m.active ? 'Active' : 'Away'}</Badge>,
  },
];

export const Default: StoryObj<typeof Table<Member>> = {
  args: {
    caption: 'Team',
    columns,
    rowKey: (m: Member) => m.name,
    rows: [
      { name: 'Ana', role: 'Design', active: true },
      { name: 'Luis', role: 'Frontend', active: false },
    ],
  },
};

export const Empty: StoryObj<typeof Table<Member>> = {
  args: { caption: 'Team', columns, rowKey: (m: Member) => m.name, rows: [], emptyMessage: 'No members yet' },
};
