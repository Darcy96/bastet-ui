import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Switch> = {
  args: { label: 'Notifications', defaultChecked: true },
};
