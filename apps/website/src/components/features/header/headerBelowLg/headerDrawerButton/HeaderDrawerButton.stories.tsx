import { Stack } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';

import { HeaderDrawerButton as HeaderDrawerButtonComponent } from './HeaderDrawerButton';

const meta = {
  title: 'Features/Header/BelowLg/Parts',
  component: HeaderDrawerButtonComponent,
} satisfies Meta<typeof HeaderDrawerButtonComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MenuButton: Story = {
  args: {
    section: {
      to: '/resume',
      slug: 'resume',
    },
  },

  render: () => (
    <Stack gap="8">
      <HeaderDrawerButtonComponent section={{ to: '/', slug: 'home' }} />
      <HeaderDrawerButtonComponent
        section={{ to: '/resume', slug: 'resume' }}
      />
    </Stack>
  ),
  globals: { viewport: { value: 'mobile2' } },
};
