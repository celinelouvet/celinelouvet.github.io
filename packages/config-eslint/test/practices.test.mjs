//@ts-check

import assert from 'node:assert/strict';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';

const websiteDir = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../apps/website',
);

/**
 * Writes `code` to `apps/website/<relPath>`, lints it with the website's
 * ESLint config, then deletes the fixture.
 *
 * @param {string} relPath
 * @param {string} code
 */
const lintFixture = async (relPath, code) => {
  const filePath = join(websiteDir, relPath);
  const fixtureDir = join(websiteDir, relPath.split('/__fx__')[0], '__fx__');
  await mkdir(dirname(filePath), { recursive: true });
  try {
    await writeFile(filePath, code);
    // The website config uses `parserOptions.project`, whose cached program
    // relies on a file watcher that misses files in freshly created folders on
    // Linux CI. The project service opens each file on demand instead.
    const eslint = new ESLint({
      cwd: websiteDir,
      overrideConfig: {
        files: ['**/*.{ts,tsx,mts}'],
        languageOptions: {
          parserOptions: {
            project: false,
            projectService: true,
            tsconfigRootDir: websiteDir,
          },
        },
      },
    });
    const [result] = await eslint.lintFiles([filePath]);
    return result.messages.map(({ ruleId, severity, message }) => ({
      ruleId,
      severity,
      message,
    }));
  } finally {
    await rm(relPath.includes('/__fx__') ? fixtureDir : filePath, {
      recursive: true,
      force: true,
    });
  }
};

/**
 * @param {{ ruleId: string | null, severity: number, message: string }[]} messages
 * @param {string} docPath
 */
const warningsFor = (messages, docPath) =>
  messages.filter((m) => m.severity === 1 && m.message.includes(docPath));

describe('no-default-exports', () => {
  test('default export errors in a component', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/Fx.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      messages.some(
        (m) => m.ruleId === 'import-x/no-default-export' && m.severity === 2,
      ),
      JSON.stringify(messages),
    );
  });

  test('default export allowed in slides', async () => {
    const messages = await lintFixture(
      'src/components/slideDecks/__fx__/Fx1.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      !messages.some((m) => m.ruleId === 'import-x/no-default-export'),
      JSON.stringify(messages),
    );
  });

  test('default export allowed in stories', async () => {
    const messages = await lintFixture(
      'src/components/core/__fx__/Fx.stories.tsx',
      'const X = 1;\nexport default X;\n',
    );
    assert.ok(
      !messages.some((m) => m.ruleId === 'import-x/no-default-export'),
      JSON.stringify(messages),
    );
  });
});

const FEATURE = 'src/components/features/__fx__/Fx.tsx';
const UI = 'src/components/ui/__fx__/fx.tsx';

/** @param {string} relPath @param {string} code @param {string} docPath */
const expectWarning = async (relPath, code, docPath) => {
  const messages = await lintFixture(relPath, code);
  assert.ok(
    warningsFor(messages, docPath).length > 0,
    JSON.stringify(messages),
  );
};

/** @param {string} relPath @param {string} code @param {string} docPath */
const expectNoWarning = async (relPath, code, docPath) => {
  const messages = await lintFixture(relPath, code);
  assert.equal(
    warningsFor(messages, docPath).length,
    0,
    JSON.stringify(messages),
  );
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

  test('no rest warning in components/ui', () =>
    expectNoWarning(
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
      warningsFor(messages, 'website/string-literal-unions-over-enums.md')
        .length > 0 &&
        warningsFor(messages, 'website/hook-function-declaration.md').length >
          0,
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
