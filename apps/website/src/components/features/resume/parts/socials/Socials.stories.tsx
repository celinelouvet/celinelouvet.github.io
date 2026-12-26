import { type Meta, type StoryObj } from '@storybook/react-vite';

import resume from 'src/data/data.fr';

import { Socials as SocialsComponent } from './Socials';

const meta = {
  title: 'Features/Resume/Parts',
  component: SocialsComponent,
  args: {
    socials: resume.socials,
  },
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof SocialsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Socials: Story = {};
