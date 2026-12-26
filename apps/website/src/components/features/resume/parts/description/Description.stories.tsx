import { type Meta, type StoryObj } from '@storybook/react-vite';

import resume from 'src/data/data.fr';

import { Description as DescriptionComponent } from './Description';

const meta = {
  title: 'Features/Resume/Parts',
  component: DescriptionComponent,
  args: {
    descriptions: resume.descriptions,
  },
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof DescriptionComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Description: Story = {};
