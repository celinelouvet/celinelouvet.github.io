import { Button } from '@chakra-ui/react';
import type { ButtonProps } from '@chakra-ui/react';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { BsChevronContract, BsChevronExpand } from 'react-icons/bs';

type CollapsibleTriggerVariantProps = {
  open: boolean;
  onOpenChange: (newState: boolean) => void;
};

export interface CollapsibleTriggerProps
  extends
    ButtonProps,
    React.RefAttributes<HTMLButtonElement>,
    React.PropsWithChildren<CollapsibleTriggerVariantProps> {}

export const CollapsibleTrigger: React.FC<CollapsibleTriggerProps> = function CollapsibleTrigger(
  props,
) {
  const { open, onOpenChange, ref, ...restProps } = props;

  const { t } = useTranslation('components', {
    keyPrefix: 'moreLessCollapsible',
  });

  const text = open ? t('less') : t('more');
  const icon = open ? <BsChevronContract /> : <BsChevronExpand />;

  return (
    <Button
      onClick={() => onOpenChange(!open)}
      variant="outline"
      size="sm"
      {...restProps}
      ref={ref}
    >
      {text} {icon}
    </Button>
  );
};
