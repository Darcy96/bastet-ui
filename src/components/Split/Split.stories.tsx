import type { Meta, StoryObj } from '@storybook/react-vite';
import { Split } from './Split';

const meta: Meta<typeof Split> = {
  title: 'Components/Split',
  component: Split,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Split> = {
  args: { children: [<div key="a">First column</div>, <div key="b">Second column</div>] },
};
