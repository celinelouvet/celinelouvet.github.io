import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const websiteDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../../apps/website');

interface Diagnostic {
  code: string;
  severity: string;
  message: string;
  help?: string;
}

interface Message {
  ruleId: string;
  severity: string;
  message: string;
}

const runOxlint = async (relPath: string): Promise<string> => {
  try {
    const { stdout } = await promisify(execFile)(
      'pnpm',
      ['exec', 'oxlint', '--type-aware', '--format', 'json', relPath],
      { cwd: websiteDir },
    );
    return stdout;
  } catch (error) {
    const { stdout } = error as { stdout?: string };
    if (!stdout) throw error;
    return stdout;
  }
};

const lintFixture = async (relPath: string, code: string): Promise<Message[]> => {
  const filePath = join(websiteDir, relPath);
  const fixtureDir = join(websiteDir, relPath.split('/__fx__')[0] ?? '', '__fx__');
  await mkdir(dirname(filePath), { recursive: true });
  try {
    await writeFile(filePath, code);
    const { diagnostics } = JSON.parse(await runOxlint(relPath)) as { diagnostics: Diagnostic[] };
    return diagnostics.map((d) => ({
      ruleId: d.code,
      severity: d.severity,
      message: `${d.message} ${d.help ?? ''}`,
    }));
  } finally {
    await rm(relPath.includes('/__fx__') ? fixtureDir : filePath, {
      recursive: true,
      force: true,
    });
  }
};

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
      "import { type ReactNode } from 'react';\nimport type * as R from 'react';\nexport type X = ReactNode | R.ReactElement;\n",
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
