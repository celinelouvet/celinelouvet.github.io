import { Box, useBreakpointValue } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';

import type { Resume } from 'src/data';

import { ResumeContent as ResumeAboveLg } from './aboveLg';
import { ResumeContent as ResumeBelowMd } from './belowMd';
import { ResumeContent as ResumeBetweenMdAndLg } from './betweenMdAndLg';

const resumeLayouts = {
  belowMd: ResumeBelowMd,
  betweenMdAndLg: ResumeBetweenMdAndLg,
  aboveLg: ResumeAboveLg,
};

export interface ResumeProps
  extends
    Omit<BoxProps, 'children'>,
    React.PropsWithChildren<{
      resume: Resume;
    }> {}

export const ResumeLayout = React.forwardRef<HTMLDivElement, ResumeProps>(
  function ResumeLayout(props, ref) {
    const { resume, ...restProps } = props;

    const layout = useBreakpointValue({
      base: 'belowMd',
      md: 'betweenMdAndLg',
      lg: 'aboveLg',
    } as const);

    if (!layout) {
      return null;
    }

    const ResumeContent = resumeLayouts[layout];

    return (
      <Box ref={ref} {...restProps}>
        <ResumeContent resume={resume} />
      </Box>
    );
  },
);
