import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Slider> = {
  args: { label: 'Radius', min: 0, max: 28, defaultValue: 8 },
};
