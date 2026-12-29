import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';
import { Input } from '../FormField';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Tabs> = {
  args: {
    label: 'Settings',
    keepMounted: true,
    items: [
      { value: 'profile', label: 'Profile', content: <Input label="Name" /> },
      { value: 'team', label: 'Team', content: 'Team members' },
      { value: 'billing', label: 'Billing', content: 'Billing', disabled: true },
    ],
  },
};
