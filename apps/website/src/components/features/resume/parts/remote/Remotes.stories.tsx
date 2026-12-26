import { type Meta, type StoryObj } from '@storybook/react-vite';

import resume from 'src/data/data.fr';

import { Remotes as RemotesComponent } from './Remotes';

const meta = {
  title: 'Features/Resume/Parts',
  component: RemotesComponent,
  args: {
    remotes: resume.remotes,
  },
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof RemotesComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Remotes: Story = {};
