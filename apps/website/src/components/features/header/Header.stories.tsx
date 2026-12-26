import { Stack, Text } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';

import { PageContainer } from 'src/components/core';

import { Header as HeaderComponent } from './Header';

const meta = {
  title: 'Features/Header',
  component: HeaderComponent,

  decorators: [
    (Story) => (
      <Stack>
        <Story />
        <PageContainer>
          <Text>Content</Text>
        </PageContainer>
      </Stack>
    ),
  ],
} satisfies Meta<typeof HeaderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HeaderBelowLg: Story = {
  globals: { viewport: { value: 'tablet' } },
};

export const HeaderAboveLg: Story = {
  globals: { viewport: { value: 'desktop' } },
};
