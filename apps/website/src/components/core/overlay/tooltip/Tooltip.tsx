import { Tooltip as ChakraTooltip, Portal } from '@chakra-ui/react';
import * as React from 'react';

export interface TooltipProps extends ChakraTooltip.RootProps, React.RefAttributes<HTMLDivElement> {
  portalled?: boolean;
  portalRef?: React.RefObject<HTMLElement | null>;
  label: React.ReactNode;
  labelProps?: ChakraTooltip.ContentProps;
  disabled?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = function Tooltip(props) {
  const { children, disabled, portalled, label, labelProps, portalRef, ref, ...restProps } = props;

  if (disabled) return children;

  return (
    <ChakraTooltip.Root {...restProps}>
      <ChakraTooltip.Trigger asChild>{children}</ChakraTooltip.Trigger>
      <Portal disabled={!portalled} container={portalRef}>
        <ChakraTooltip.Positioner>
          <ChakraTooltip.Content ref={ref} {...labelProps}>
            {label}
          </ChakraTooltip.Content>
        </ChakraTooltip.Positioner>
      </Portal>
    </ChakraTooltip.Root>
  );
};
