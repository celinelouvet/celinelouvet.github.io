import { type Meta, type StoryObj } from '@storybook/react-vite';

import { PageContainer } from 'src/components/core';
import resume from 'src/data/data.fr';

import { Summary as SummaryComponent } from './Summary';

const meta = {
  title: 'Features/Resume/Below MD',
  component: SummaryComponent,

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
} satisfies Meta<typeof SummaryComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SummaryBelowMd: Story = {
  globals: { viewport: { value: 'mobile2' } },
};

export const SummaryBelowSm: Story = {
  globals: { viewport: { value: 'mobile1' } },
};
