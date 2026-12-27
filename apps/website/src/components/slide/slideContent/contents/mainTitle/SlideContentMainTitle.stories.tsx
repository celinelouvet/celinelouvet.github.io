import { Box } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';

import { highwayToFailTalkFr as talk } from 'src/data/talks';

import { SlideContentTypes } from '../../types';
import { SlideContentMainTitle } from './SlideContentMainTitle';

const meta = {
  title: 'SlideDeck/SlideContent',
  component: SlideContentMainTitle,

  decorators: [
    (Story) => (
      <Box width="800px" height="450px">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof SlideContentMainTitle>;

export default meta;

// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-ignore
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    type: SlideContentTypes.title,
    title: talk.title,
    author: talk.author,
  },
};
