import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';

const meta: Meta<typeof Stack> = {
  title: 'Components/Stack',
  component: Stack,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Stack> = {
  args: { direction: 'row', gap: 12, children: [<span key="a">One</span>, <span key="b">Two</span>] },
};
