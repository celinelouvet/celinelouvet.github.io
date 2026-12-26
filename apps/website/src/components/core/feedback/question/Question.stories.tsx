import { For, Grid, GridItem, Stack, Text } from '@chakra-ui/react';
import { type Meta, type StoryObj } from '@storybook/react-vite';

import { H2Heading } from '../../typography';
import { Question as QuestionComponent } from './Question';

const meta = {
  title: 'Core/Feedback',
  component: QuestionComponent,
} satisfies Meta<typeof QuestionComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants = [
  'subtle',
  'surface',
  'solid',
  'outline',
  'slide',
  'rightSlide',
] as const;
type Variant = (typeof variants)[number];

type ItemProps = {
  variant: Variant;
};

export const Question: Story = {
  args: {
    children: 'This is a question.',
  },

  render: ({ children }) => {
    const Item = ({ variant }: ItemProps) => (
      <>
        <GridItem>
          <Text fontWeight="700">{variant}</Text>
        </GridItem>

        <GridItem>
          <QuestionComponent variant={variant}>{children}</QuestionComponent>
        </GridItem>
        <GridItem>
          <QuestionComponent title="Title" variant={variant}>
            {children}
          </QuestionComponent>
        </GridItem>
      </>
    );

    return (
      <Stack gap="4">
        <Grid templateColumns="100px 1fr 1fr" gap="8" alignItems="baseline">
          <GridItem colSpan={3}>
            <H2Heading>Variants</H2Heading>
          </GridItem>
          <For each={variants}>
            {(variant: Variant) => <Item key={variant} variant={variant} />}
          </For>
        </Grid>
      </Stack>
    );
  },
};
