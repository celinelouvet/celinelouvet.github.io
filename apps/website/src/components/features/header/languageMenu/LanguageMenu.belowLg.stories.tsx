import { Flex } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { LanguageMenuInner as LanguageMenuComponent } from './LanguageMenuInner';

const meta = {
  title: 'Features/Header/BelowLg/Parts',
  component: LanguageMenuComponent,
} satisfies Meta<typeof LanguageMenuComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LanguageMenu: Story = {
  args: {
    log: fn(),
  },

  decorators: [
    (Story) => (
      <Flex
        alignItems="stretch"
        justifyContent="center"
        direction="column"
        padding="6"
      >
        <Story />
      </Flex>
    ),
  ],
  globals: { viewport: { value: 'mobile2' } },
};
