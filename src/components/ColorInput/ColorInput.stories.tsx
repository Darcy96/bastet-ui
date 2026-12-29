import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorInput } from './ColorInput';

const meta: Meta<typeof ColorInput> = {
  title: 'Components/ColorInput',
  component: ColorInput,
  tags: ['autodocs'],
};

export default meta;

export const Detailed: StoryObj<typeof ColorInput> = {
  args: {
    label: 'Primary color',
    defaultValue: '#c25e3e',
    swatches: ['#c25e3e', '#1677ff', '#ff69b4', '#fa541c', '#3b6b35'],
  },
};

export const Simple: StoryObj<typeof ColorInput> = {
  args: { label: 'Primary color', defaultValue: '#c25e3e', variant: 'simple' },
};
