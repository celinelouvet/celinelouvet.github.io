import { type Meta, type StoryObj } from '@storybook/react-vite';

import resume from 'src/data/data.fr';

import { Skills as SkillsComponent } from './Skills';

const meta = {
  title: 'Features/Resume/Parts',
  component: SkillsComponent,
  args: {
    skills: resume.skills,
  },
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof SkillsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Skills: Story = {};
