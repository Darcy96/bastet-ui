import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatList } from './StatList';

const meta: Meta<typeof StatList> = {
  title: 'Components/StatList',
  component: StatList,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof StatList> = {
  args: { items: [{ value: 6, label: 'built-in themes' }] },
};
