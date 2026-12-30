import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { resolve } from 'node:path';
import { promisify } from 'node:util';

import { describe, test } from 'vitest';

import { apiDir, fixFixture, lintFixture, lintFixtureFiles, websiteDir } from './lintFixture.ts';
import type { Message } from './lintFixture.ts';

const warningsFor = (messages: Message[], docPath: string) =>
  messages.filter((m) => m.severity === 'warning' && m.message.includes(docPath));

describe('no-default-exports', () => {
  test('default export errors in a component', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/Fx.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      messages.some((m) => m.ruleId === 'import(no-default-export)' && m.severity === 'error'),
      JSON.stringify(messages),
    );
  });

  test('default export allowed in slides', async () => {
    const messages = await lintFixture(
      'src/components/slideDecks/__fx__/Fx1.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      !messages.some((m) => m.ruleId === 'import(no-default-export)'),
      JSON.stringify(messages),
    );
  });

  test('default export allowed in stories', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/Fx.stories.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      !messages.some((m) => m.ruleId === 'import(no-default-export)'),
      JSON.stringify(messages),
    );
  });
});

describe('storybook', () => {
  test('story without a default export errors', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/Fx.stories.tsx',
      'export const Primary = {};\n',
    );
    assert.ok(
      messages.some((m) => m.ruleId === 'storybook(default-exports)' && m.severity === 'error'),
      JSON.stringify(messages),
    );
  });
});

const ignorePatternsOf = async (packageDir: string): Promise<string[]> => {
  const { stdout } = await promisify(execFile)('pnpm', ['exec', 'oxlint', '--print-config'], {
    cwd: resolve(websiteDir, '../..', packageDir),
  });
  return (JSON.parse(stdout) as { ignorePatterns: string[] }).ignorePatterns;
};

describe('ignore patterns', () => {
  for (const packageDir of ['apps/website', 'apps/api', 'packages/models']) {
    test(`${packageDir} ignores dist`, async () => {
      assert.ok((await ignorePatternsOf(packageDir)).includes('dist'));
    });
  }

  test('apps/website ignores .storybook', async () => {
    assert.ok((await ignorePatternsOf('apps/website')).includes('.storybook'));
  });
});

describe('disable directives', () => {
  test('unused disable directive warns', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/fx.ts',
      '// oxlint-disable-next-line no-debugger\nexport const x = 1;\n',
    );
    assert.ok(
      messages.some(
        (m) => m.severity === 'warning' && m.message.includes('Unused oxlint-disable directive'),
      ),
      JSON.stringify(messages),
    );
  });
});

const expectError = async (code: string, ruleId: string) => {
  const messages = await lintFixture('src/components/core/__fx__/fx.ts', code);
  assert.ok(
    messages.some((m) => m.ruleId === ruleId && m.severity === 'error'),
    JSON.stringify(messages),
  );
};

describe('nursery rules', () => {
  test('useless assignment errors', () =>
    expectError(
      'export function f(n: number): number {\n  let x = n + 1;\n  x = n * 2;\n  return x;\n}\n',
      'eslint(no-useless-assignment)',
    ));

  test('duplicate export errors', () =>
    expectError('export const a = 1;\nconst b = 2;\nexport { b as a };\n', 'import(export)'));
});

const FEATURE = 'src/components/features/__fx__/Fx.tsx';
const UI = 'src/components/ui/__fx__/fx.tsx';

const expectWarning = async (relPath: string, code: string, docPath: string) => {
  const messages = await lintFixture(relPath, code);
  assert.ok(warningsFor(messages, docPath).length > 0, JSON.stringify(messages));
};

const expectNoWarning = async (relPath: string, code: string, docPath: string) => {
  const messages = await lintFixture(relPath, code);
  assert.equal(warningsFor(messages, docPath).length, 0, JSON.stringify(messages));
};

describe('website practices (warnings)', () => {
  test('warns on default or named react import', () =>
    expectWarning(
      FEATURE,
      "import React, { useState } from 'react';\nexport const x = [React, useState];\n",
      'website/react-namespace-import.md',
    ));

  test('allows type-only react imports', () =>
    expectNoWarning(
      FEATURE,
      "import type { ReactNode } from 'react';\nimport type * as R from 'react';\nexport type X = ReactNode | R.ReactElement;\n",
      'website/react-namespace-import.md',
    ));

  test('warns on relative Loading import in slides', () =>
    expectWarning(
      'src/components/slideDecks/__fx__/a/b/Fx1.tsx',
      "import { Loading } from '../../../components/loading';\nexport const x = Loading;\n",
      'slide-decks/slide-loading-import.md',
    ));

  test('warns on ../ imports', () =>
    expectWarning(
      FEATURE,
      "import { Home } from '../home';\nexport const x = Home;\n",
      'website/src-alias-imports.md',
    ));

  test('warns on arrow React.FC', () =>
    expectWarning(
      FEATURE,
      "import type * as React from 'react';\nexport const Fx: React.FC = () => null;\n",
      'website/feature-component-named-function.md',
    ));

  test('allows named-function React.FC', () =>
    expectNoWarning(
      FEATURE,
      "import type * as React from 'react';\nexport const Fx: React.FC = function Fx() {\n  return null;\n};\n",
      'website/feature-component-named-function.md',
    ));

  test('warns on arrow hook', () =>
    expectWarning(
      FEATURE,
      'export const useFx = () => 1;\n',
      'website/hook-function-declaration.md',
    ));

  test('warns on ...rest', () =>
    expectWarning(
      FEATURE,
      'export function f({ a, ...rest }: { a: number; b: number }) {\n  return [a, rest];\n}\n',
      'website/name-rest-props-rest-props.md',
    ));

  test('no rest warning on non-props rest', () =>
    expectNoWarning(
      FEATURE,
      'export function f(...rest: number[]) {\n  const [h, ...tail] = rest;\n  const [, ...rest2] = tail;\n  return [h, rest2];\n}\nexport const g = (...rest: number[]) => rest;\n',
      'website/name-rest-props-rest-props.md',
    ));

  test('warns on ...rest in components/ui', () =>
    expectWarning(
      UI,
      'export function f({ a, ...rest }: { a: number; b: number }) {\n  return [a, rest];\n}\n',
      'website/name-rest-props-rest-props.md',
    ));

  test('ui override keeps enum and hook warnings', async () => {
    const messages = await lintFixture(
      UI,
      "export enum E {\n  A = 'A',\n}\nexport const useFx = () => 1;\n",
    );
    assert.ok(
      warningsFor(messages, 'website/string-literal-unions-over-enums.md').length > 0 &&
        warningsFor(messages, 'website/hook-function-declaration.md').length > 0,
      JSON.stringify(messages),
    );
  });

  test('warns on enum', () =>
    expectWarning(
      FEATURE,
      "export enum E {\n  A = 'A',\n}\n",
      'website/string-literal-unions-over-enums.md',
    ));
});

describe('ref as a prop', () => {
  const SHAPE_DOC = 'website/core-component-shape.md';
  const CORE = 'src/components/core/__fx__/Fx.tsx';
  const FORWARD_REF =
    "import * as React from 'react';\nexport const Fx = React.forwardRef<HTMLDivElement, object>(function Fx(props, ref) {\n  return <div ref={ref} {...props} />;\n});\n";
  const errorsFor = (messages: Message[]) =>
    messages.filter((m) => m.severity === 'error' && m.message.includes(SHAPE_DOC));

  test('reports React.forwardRef in a component', async () => {
    const messages = await lintFixture(CORE, FORWARD_REF);
    assert.ok(errorsFor(messages).length > 0, JSON.stringify(messages));
  });

  test('warns on a named forwardRef import', () =>
    expectWarning(
      CORE,
      "import { forwardRef } from 'react';\nexport const fx = forwardRef;\n",
      'website/react-namespace-import.md',
    ));

  test('accepts forwardRef in a vendored Chakra snippet', async () => {
    const messages = await lintFixture(UI, FORWARD_REF);
    assert.equal(errorsFor(messages).length, 0, JSON.stringify(messages));
  });

  test('accepts ref as a prop', async () => {
    const messages = await lintFixture(
      CORE,
      "import * as React from 'react';\nexport const Fx: React.FC<React.RefAttributes<HTMLDivElement>> = function Fx(props) {\n  const { ref, ...restProps } = props;\n  return <div ref={ref} {...restProps} />;\n};\n",
    );
    assert.equal(errorsFor(messages).length, 0, JSON.stringify(messages));
  });
});

describe('type-only imports', () => {
  const SPECIFIER_STYLE = 'import(consistent-type-specifier-style)';
  const hasError = (messages: Message[], ruleId: string) =>
    messages.some((m) => m.ruleId === ruleId && m.severity === 'error');
  const hasRule = (messages: Message[], ruleId: string) =>
    messages.some((m) => m.ruleId === ruleId);

  test('lint:fix writes import type for type-only names in one pass', async () => {
    const fixed = await fixFixture(
      FEATURE,
      "import { ReactNode } from 'react';\nexport const f = (n: ReactNode) => n;\n",
    );
    assert.match(fixed, /^import type \{ ReactNode ?\} from 'react';$/m);
  });

  test('lint:fix splits a mixed import into import type and a value import', async () => {
    const fixed = await fixFixture(
      FEATURE,
      "import { ReactNode, useState } from 'react';\nexport const f = (n: ReactNode) => useState(n);\n",
    );
    assert.match(fixed, /^import type \{ ReactNode ?\} from 'react';$/m);
    assert.match(fixed, /^import \{ useState \} from 'react';$/m);
  });

  test('inline type on every name errors', async () => {
    const messages = await lintFixture(
      FEATURE,
      "import { type ReactNode } from 'react';\nexport const f = (n: ReactNode) => n;\n",
    );
    assert.ok(hasError(messages, SPECIFIER_STYLE), JSON.stringify(messages));
  });

  test('inline type in a mixed import errors', async () => {
    const messages = await lintFixture(
      FEATURE,
      "import { type ReactNode, useState } from 'react';\nexport const f = (n: ReactNode) => useState(n);\n",
    );
    assert.ok(hasError(messages, SPECIFIER_STYLE), JSON.stringify(messages));
  });

  test('lint:fix moves inline types of a mixed import to import type', async () => {
    const fixed = await fixFixture(
      FEATURE,
      "import { type ReactNode, useState } from 'react';\nexport const f = (n: ReactNode) => useState(n);\n",
    );
    assert.match(fixed, /^import type \{ ReactNode ?\} from 'react';$/m);
    assert.match(fixed, /^import \{ useState \} from 'react';$/m);
  });

  test('import type is allowed', async () => {
    const messages = await lintFixture(
      FEATURE,
      "import type { ReactNode } from 'react';\nexport const f = (n: ReactNode) => n;\n",
    );
    assert.ok(
      !hasRule(messages, SPECIFIER_STYLE) &&
        !hasRule(messages, 'typescript(consistent-type-imports)'),
      JSON.stringify(messages),
    );
  });

  test('namespace type import is allowed', async () => {
    const messages = await lintFixture(
      FEATURE,
      "import type * as React from 'react';\nexport const f = (n: React.ReactNode) => n;\n",
    );
    assert.ok(!hasRule(messages, SPECIFIER_STYLE), JSON.stringify(messages));
  });
});

describe('type-only exports', () => {
  const DOC = 'website/type-only-imports.md';

  test('inline type in a re-export warns', () =>
    expectWarning(FEATURE, "export { type ReactNode } from 'react';\n", DOC));

  test('inline type in a mixed re-export warns', () =>
    expectWarning(FEATURE, "export { type ReactNode, useState } from 'react';\n", DOC));

  test('inline type in a re-export warns outside the React sources', () =>
    expectWarning('server/__fx__/fx.ts', "export { type Express } from 'express';\n", DOC));

  test('export type is allowed', () =>
    expectNoWarning(FEATURE, "export type { ReactNode } from 'react';\n", DOC));

  test('lint:fix splits a mixed re-export into export type and a value export', async () => {
    const fixed = await fixFixture(FEATURE, "export { ReactNode, useState } from 'react';\n");
    assert.match(fixed, /^export type \{ ReactNode ?\} from 'react';$/m);
    assert.match(fixed, /^export \{ useState \} from 'react';$/m);
  });
});

describe('interface for object types', () => {
  const DOC = 'website/interface-for-object-types.md';
  const RULE = 'typescript(consistent-type-definitions)';
  const hasError = (messages: Message[]) =>
    messages.some((m) => m.ruleId === RULE && m.severity === 'error');
  const INTERSECTION =
    "import type { BoxProps } from '@chakra-ui/react';\nexport type XProps = BoxProps & { a: string };\n";

  test('reports a type alias for an object', async () => {
    const messages = await lintFixture(FEATURE, 'export type XProps = { a: string };\n');
    assert.ok(hasError(messages), JSON.stringify(messages));
  });

  test('lint:fix turns a type alias for an object into an interface', async () => {
    const fixed = await fixFixture(FEATURE, 'export type XProps = { a: string };\n');
    assert.match(fixed, /^export interface XProps \{/m);
  });

  test('reports a type alias for an object in the API', async () => {
    const messages = await lintFixtureFiles(
      { 'fx.ts': 'export type X = { a: string };\n' },
      apiDir,
    );
    assert.ok(hasError(messages), JSON.stringify(messages));
  });

  test('warns on an intersection with an object literal', () =>
    expectWarning(FEATURE, INTERSECTION, DOC));

  test('warns on an intersection with an object literal outside the React sources', () =>
    expectWarning('server/__fx__/fx.ts', INTERSECTION, DOC));

  test('warns on a PropsWithChildren alias of an object literal', () =>
    expectWarning(
      FEATURE,
      "import type * as React from 'react';\nexport type XProps = React.PropsWithChildren<{ a: string }>;\n",
      DOC,
    ));

  test('warns on an intersection with a PropsWithChildren of an object literal', () =>
    expectWarning(
      FEATURE,
      "import type { BoxProps } from '@chakra-ui/react';\nimport type * as React from 'react';\nexport type XProps = BoxProps & React.PropsWithChildren<{ a: string }>;\n",
      DOC,
    ));

  test('warns on an imported PropsWithChildren alias of an object literal', () =>
    expectWarning(
      FEATURE,
      "import type { PropsWithChildren } from 'react';\nexport type XProps = PropsWithChildren<{ a: string }>;\n",
      DOC,
    ));

  test('accepts a generic intersection with its type parameter', () =>
    expectNoWarning(FEATURE, 'export type X<P> = P & { d: string };\n', DOC));

  test('accepts an interface extending PropsWithChildren', () =>
    expectNoWarning(
      FEATURE,
      "import type * as React from 'react';\nexport interface XProps extends React.PropsWithChildren {\n  a: string;\n}\n",
      DOC,
    ));

  test('warns on an object literal inside extends', () =>
    expectWarning(
      FEATURE,
      "import type * as React from 'react';\nexport interface XProps extends React.PropsWithChildren<{ a: string }> {}\n",
      DOC,
    ));

  test('warns on an object literal inside an imported PropsWithChildren in extends', () =>
    expectWarning(
      FEATURE,
      "import type { PropsWithChildren } from 'react';\nexport interface XProps extends PropsWithChildren<{ a: string }> {}\n",
      DOC,
    ));

  test('accepts an object literal as a type argument of another type in extends', () =>
    expectNoWarning(FEATURE, 'export interface I extends Map<string, { a: string }> {}\n', DOC));

  test('accepts a named type inside extends', () =>
    expectNoWarning(
      FEATURE,
      "import type * as React from 'react';\ninterface V {\n  size?: string;\n}\nexport interface XProps extends React.PropsWithChildren<V> {\n  a: string;\n}\n",
      DOC,
    ));

  test('accepts typeof intersections, unions, mapped and function types', async () => {
    const messages = await lintFixture(
      FEATURE,
      "declare const X: object;\nexport type P = typeof X & { a: string };\nexport type U = 'a' | 'b';\nexport type M = { [K in U]: string };\nexport type F = () => void;\n",
    );
    assert.ok(
      !messages.some((m) => m.ruleId === RULE) && warningsFor(messages, DOC).length === 0,
      JSON.stringify(messages),
    );
  });

  test('applies the rule to vendored Chakra snippets', async () => {
    const messages = await lintFixture(UI, 'export type X = { a: string };\n');
    assert.ok(hasError(messages), JSON.stringify(messages));
  });
});
