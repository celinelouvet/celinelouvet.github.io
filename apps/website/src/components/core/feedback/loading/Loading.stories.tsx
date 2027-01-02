import type { Meta, StoryObj } from '@storybook/react-vite';

import { PageContainer } from 'src/components/core';

import { Loading as LoadingComponent } from './Loading';

const meta = {
  title: 'Core/Feedback',
  component: LoadingComponent,
  args: { withText: true },
} satisfies Meta<typeof LoadingComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Loading: Story = {};

export const LoadingWithoutText: Story = {
  args: { withText: false },
};

export const LoadingPage: Story = {
  args: { width: '100%', height: '80vh' },
  decorators: [
    (Story) => (
      <PageContainer>
        <Story />
      </PageContainer>
    ),
  ],
};
