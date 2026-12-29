import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorInput } from './ColorInput';

const meta: Meta<typeof ColorInput> = {
  title: 'Components/ColorInput',
  component: ColorInput,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof ColorInput> = {
  args: {
    label: 'Primary color',
    defaultValue: '#c25e3e',
    swatches: ['#c25e3e', '#1677ff', '#ff69b4', '#fa541c', '#3b6b35'],
  },
};
