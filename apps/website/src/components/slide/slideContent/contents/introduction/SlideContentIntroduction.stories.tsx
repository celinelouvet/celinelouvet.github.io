import { Box } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';

import { highwayToFailTalkFr as talk } from 'src/data/talks';

import { SlideContentTypes } from '../../types';
import { SlideContentIntroduction } from './SlideContentIntroduction';

const meta = {
  title: 'SlideDeck/SlideContent',
  component: SlideContentIntroduction,

  decorators: [
    (Story) => (
      <Box width="800px" height="450px">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof SlideContentIntroduction>;

export default meta;

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
type Story = StoryObj<typeof meta>;

export const Introduction: Story = {
  args: {
    type: SlideContentTypes.introduction,
    author: talk.author,
    descriptions: talk.descriptions,
    socials: talk.socials,
  },
};
