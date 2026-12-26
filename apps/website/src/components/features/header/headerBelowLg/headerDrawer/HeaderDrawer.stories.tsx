import { type Meta, type StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { HeaderDrawer as HeaderDrawerComponent } from './HeaderDrawer';

const meta = {
  title: 'Features/Header/BelowLg/Parts',
  component: HeaderDrawerComponent,
} satisfies Meta<typeof HeaderDrawerComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Menu: Story = {
  args: {
    title: 'Céline Louvet',
    open: true,
    toggle: fn(),
  },
  globals: { viewport: { value: 'mobile2' } },
};
