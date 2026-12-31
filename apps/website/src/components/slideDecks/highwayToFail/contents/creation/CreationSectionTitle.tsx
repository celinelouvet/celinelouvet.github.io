import * as React from 'react';

import { Loading } from 'src/components/core';
import { SlideContent, SlideContentTypes, SlideNote } from 'src/components/slide';

const VerticalTimelineCreation = React.lazy(() =>
  import('./components/VerticalTimelineCreation').then((module) => ({
    default: module.VerticalTimelineCreation,
  })),
);

export const content = (
  <SlideContent
    type={SlideContentTypes.sectionTitleWithThinColumn}
    title="La création"
    column1={
      <React.Suspense fallback={<Loading withText={false} />}>
        <VerticalTimelineCreation />
      </React.Suspense>
    }
  />
);

export const note = <SlideNote>Finalement, j’ai une autre opportunité.</SlideNote>;

const slide = { content, note };
export default slide;
