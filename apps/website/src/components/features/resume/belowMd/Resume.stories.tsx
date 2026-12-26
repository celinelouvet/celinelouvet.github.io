import { type Meta, type StoryObj } from '@storybook/react-vite';

import { PageContainer } from 'src/components/core';
import resume from 'src/data/data.fr';

import { ResumeContent as ResumeComponent } from './Resume';

const meta = {
  title: 'Features/Resume/Below MD',
  component: ResumeComponent,

  args: {
    resume,
  },

  decorators: [
    (Story) => (
      <PageContainer>
        <Story />
      </PageContainer>
    ),
  ],
} satisfies Meta<typeof ResumeComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ResumeBelowMd: Story = {
  globals: { viewport: { value: 'mobile2' } },
};

export const ResumeBelowSm: Story = {
  globals: { viewport: { value: 'mobile1' } },
};
