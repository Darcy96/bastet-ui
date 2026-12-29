import type { Meta, StoryObj } from '@storybook/react-vite';
import { Section } from './Section';

const meta: Meta<typeof Section> = {
  title: 'Components/Section',
  component: Section,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof Section> = {
  args: { title: 'Selected work', description: 'A heading, a lead and content.', tone: 'default' },
};
