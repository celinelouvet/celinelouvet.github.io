import { Drawer as ChakraDrawer, Portal } from '@chakra-ui/react';
import * as React from 'react';

import { CloseButton } from '../closeButton';

interface ContentProps extends ChakraDrawer.ContentProps, React.RefAttributes<HTMLDivElement> {
  portalled?: boolean;
  portalRef?: React.RefObject<HTMLElement | null>;
  offset?: ChakraDrawer.ContentProps['padding'];
}

export const Content: React.FC<ContentProps> = function DrawerContent(props) {
  const { children, portalled = true, portalRef, offset, ref, ...restProps } = props;
  return (
    <Portal disabled={!portalled} container={portalRef}>
      <ChakraDrawer.Positioner padding={offset}>
        <ChakraDrawer.Content ref={ref} {...restProps} asChild={false}>
          {children}
        </ChakraDrawer.Content>
      </ChakraDrawer.Positioner>
    </Portal>
  );
};

interface CloseTriggerProps
  extends ChakraDrawer.CloseTriggerProps, React.RefAttributes<HTMLButtonElement> {}

export const CloseTrigger: React.FC<CloseTriggerProps> = function DrawerCloseTrigger(props) {
  const { ref, ...restProps } = props;

  return (
    <ChakraDrawer.CloseTrigger position="absolute" top="2" insetEnd="2" {...restProps} asChild>
      <CloseButton size="sm" ref={ref} />
    </ChakraDrawer.CloseTrigger>
  );
};

export const Backdrop = ChakraDrawer.Backdrop;
export const Body = ChakraDrawer.Body;
export const Header = ChakraDrawer.Header;
export const Root = ChakraDrawer.Root;
export const Title = ChakraDrawer.Title;
export const Trigger = ChakraDrawer.Trigger;
