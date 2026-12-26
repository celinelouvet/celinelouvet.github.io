import { type Meta, type StoryObj } from '@storybook/react-vite';

import { PdfDownloader as PdfDownloaderComponent } from './PdfDownloader';

const meta = {
  title: 'Features/Resume/Parts',
  component: PdfDownloaderComponent,
  globals: { viewport: { value: 'desktop' } },
} satisfies Meta<typeof PdfDownloaderComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PdfDownloader: Story = {};
