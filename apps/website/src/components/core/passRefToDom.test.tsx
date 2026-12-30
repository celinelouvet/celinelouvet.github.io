// @vitest-environment jsdom

import { ChakraProvider, Dialog } from '@chakra-ui/react';
import { cleanup, render } from '@testing-library/react';
import type * as React from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  CloseButton,
  DateFormatter,
  Failure,
  H1Heading,
  H2Heading,
  H3Heading,
  H4Heading,
  H5Heading,
  HeaderContainer,
  Link,
  PageContainer,
  Picture,
  QrCode,
  Question,
  Quote,
  RemoteText,
  ThumbsDown,
  ThumbsUp,
  TimeText,
  Tooltip,
} from 'src/components/core';
import { CollapsibleTrigger } from 'src/components/core/disclosure/moreLessCollapsible/CollapsibleTrigger';
import * as Drawer from 'src/components/core/override/drawer/Drawer.override';
import { customSystem } from 'src/theme';

type RefCallback = (node: HTMLElement | null) => void;

const cases: [name: string, element: (ref: RefCallback) => React.ReactElement, tag: string][] = [
  ['Link.External', (ref) => <Link.External ref={ref} href="https://example.com" />, 'A'],
  ['Link.Internal', (ref) => <Link.Internal ref={ref} to="/talks" />, 'A'],
  ['CloseButton', (ref) => <CloseButton ref={ref} />, 'BUTTON'],
  ['H1Heading', (ref) => <H1Heading ref={ref} />, 'H1'],
  ['H2Heading', (ref) => <H2Heading ref={ref} />, 'H2'],
  ['H3Heading', (ref) => <H3Heading ref={ref} />, 'H3'],
  ['H4Heading', (ref) => <H4Heading ref={ref} />, 'H4'],
  ['H5Heading', (ref) => <H5Heading ref={ref} />, 'H5'],
  ['PageContainer', (ref) => <PageContainer ref={ref} />, 'DIV'],
  ['HeaderContainer', (ref) => <HeaderContainer ref={ref} />, 'DIV'],
  ['Failure', (ref) => <Failure ref={ref} />, 'DIV'],
  ['Question', (ref) => <Question ref={ref} />, 'DIV'],
  ['Quote', (ref) => <Quote ref={ref} />, 'DIV'],
  ['ThumbsDown', (ref) => <ThumbsDown ref={ref} />, 'DIV'],
  ['ThumbsUp', (ref) => <ThumbsUp ref={ref} />, 'DIV'],
  ['Picture', (ref) => <Picture ref={ref} />, 'DIV'],
  ['QrCode', (ref) => <QrCode ref={ref} value="https://example.com" />, 'DIV'],
  [
    'DateFormatter',
    (ref) => <DateFormatter ref={ref} type="date" when="2026-12-30" dateFormat="yyyy" />,
    'SPAN',
  ],
  ['RemoteText', (ref) => <RemoteText ref={ref} remote="FULLTIME" />, 'SPAN'],
  ['TimeText', (ref) => <TimeText ref={ref} minutes={1} />, 'SPAN'],
  [
    'CollapsibleTrigger',
    (ref) => <CollapsibleTrigger ref={ref} open={false} onOpenChange={vi.fn()} />,
    'BUTTON',
  ],
  [
    'Tooltip, on its content',
    (ref) => (
      <Tooltip ref={ref} label="Label" open>
        <button type="button">Trigger</button>
      </Tooltip>
    ),
    'DIV',
  ],
  [
    'Drawer.Content',
    (ref) => (
      <Drawer.Root open>
        <Drawer.Content ref={ref} portalled={false} />
      </Drawer.Root>
    ),
    'DIV',
  ],
  [
    'Drawer.CloseTrigger, on its CloseButton',
    (ref) => (
      <Drawer.Root open>
        <Drawer.Content portalled={false}>
          <Drawer.CloseTrigger ref={ref} />
        </Drawer.Content>
      </Drawer.Root>
    ),
    'BUTTON',
  ],
  [
    'CloseButton as an asChild child',
    (ref) => (
      <Dialog.Root open>
        <Dialog.Content>
          <Dialog.CloseTrigger asChild ref={ref}>
            <CloseButton />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Root>
    ),
    'BUTTON',
  ],
];

afterEach(() => {
  cleanup();
});

describe('core components pass ref to their DOM element', () => {
  it.each(cases)('%s', (_, element, tag) => {
    let node: HTMLElement | null = null;

    render(
      <ChakraProvider value={customSystem}>
        <MemoryRouter>
          {element((received) => {
            node = received;
          })}
        </MemoryRouter>
      </ChakraProvider>,
    );

    expect(node).toBeInstanceOf(HTMLElement);
    expect((node as HTMLElement | null)?.tagName).toBe(tag);
  });
});
