import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExpandingPanels } from './ExpandingPanels';

const meta: Meta<typeof ExpandingPanels> = {
  title: 'Components/ExpandingPanels',
  component: ExpandingPanels,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof ExpandingPanels> = {
  args: { items: [{ id: 'a', label: 'First', content: 'Open content' }, { id: 'b', label: 'Second' }], value: 'a', onValueChange: () => {} },
};
