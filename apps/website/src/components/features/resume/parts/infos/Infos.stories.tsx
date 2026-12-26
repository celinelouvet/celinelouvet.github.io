import { type Meta, type StoryObj } from '@storybook/react-vite';

import resume from 'src/data/data.fr';

import { Infos as InfosComponent } from './Infos';

const meta = {
  title: 'Features/Resume/Parts',
  component: InfosComponent,
  args: {
    resume,
  },
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof InfosComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Infos: Story = {};
