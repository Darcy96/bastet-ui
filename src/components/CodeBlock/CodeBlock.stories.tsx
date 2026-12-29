import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock } from './CodeBlock';

const meta: Meta<typeof CodeBlock> = {
  title: 'Components/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<typeof CodeBlock> = {
  args: { code: 'npm install @darcysm/bastet-ui', copyable: true },
};
