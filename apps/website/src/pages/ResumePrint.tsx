import { Box } from '@chakra-ui/react';
import type { BoxProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';

import { ResumePrint } from 'src/components/features';
import { useResume } from 'src/hooks';

interface ResumePrintPageProps
  extends Omit<BoxProps, 'children'>, React.RefAttributes<HTMLDivElement> {}

export const ResumePrintPage: React.FC<ResumePrintPageProps> = function ResumePrintPage(props) {
  const { ref, ...restProps } = props;

  const { language } = useParams();
  const resume = useResume();
  const { i18n } = useTranslation();

  React.useEffect(() => {
    void i18n.changeLanguage(language);
  }, [i18n, language]);

  if (!language) {
    return null;
  }
  if (language !== 'fr' && language !== 'en') {
    return null;
  }

  return (
    <Box ref={ref} {...restProps}>
      <ResumePrint resume={resume} />
    </Box>
  );
};
