import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { apiDir, lintFixtureFiles } from './lintFixture.ts';

const RULE = 'folder-interface(no-index-bypass)';

const bypassesIn = async (files: Record<string, string>, packageDir?: string) =>
  (await lintFixtureFiles(files, packageDir))
    .filter((m) => m.ruleId === RULE)
    .map(({ filename, severity, message }) => ({ filename, severity, message }))
    .sort((a, b) => a.filename.localeCompare(b.filename));

const bypass = (filename: string, specifier: string, folder: string) => ({
  filename,
  severity: 'error',
  message: `'${specifier}' reaches past the index of src/__fx__/${folder}: import from the folder. See docs/practices/naming/index-barrel-in-every-folder.md`,
});

const folderA = {
  'a/index.ts': "export { X } from './X';\n",
  'a/X.ts': 'export const X = 1;\n',
};

describe('no-index-bypass', () => {
  test('reports a file imported from outside its folder', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.ts': "export { X } from 'src/__fx__/a/X';\n",
    });

    assert.deepEqual(bypasses, [bypass('b/Y.ts', 'src/__fx__/a/X', 'a')]);
  });

  test('accepts an import of the folder itself', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.ts': "export { X } from 'src/__fx__/a';\n",
    });

    assert.deepEqual(bypasses, []);
  });

  test('reports a relative import reaching into a sub-folder', async () => {
    const bypasses = await bypassesIn({
      'a/index.ts': "export { X } from './X';\n",
      'a/X.ts': "export { Z as X } from './sub/Z';\n",
      'a/sub/index.ts': "export { Z } from './Z';\n",
      'a/sub/Z.ts': 'export const Z = 1;\n',
    });

    assert.deepEqual(bypasses, [bypass('a/X.ts', './sub/Z', 'a/sub')]);
  });

  test('accepts a relative import within the same folder', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'a/Y.ts': "export { X as Y } from './X';\n",
    });

    assert.deepEqual(bypasses, []);
  });

  test('accepts stories, tests and fixtures importing a file of another folder', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.stories.tsx': "export { X } from 'src/__fx__/a/X';\n",
      'b/Y.test.ts': "export { X } from 'src/__fx__/a/X';\n",
      'b/Y.test.tsx': "export { X } from 'src/__fx__/a/X';\n",
      'b/fixtures.ts': "export { X } from 'src/__fx__/a/X';\n",
      'b/fixtures/data.fixtures.ts': "export { X } from 'src/__fx__/a/X';\n",
    });

    assert.deepEqual(bypasses, []);
  });

  test('accepts a package import', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.ts': "export { useState } from 'react';\n",
    });

    assert.deepEqual(bypasses, []);
  });

  test('reports re-exports, dynamic imports and side-effect imports', async () => {
    const bypasses = await bypassesIn({
      'a/index.tsx': "export { X } from './X';\n",
      'a/X.tsx': 'export const X = 1;\n',
      'b/index.ts': "export * from 'src/__fx__/a/X';\n",
      'b/Lazy.ts': "export const lazyX = () => import('../a/X');\n",
      'b/Setup.ts': "import 'src/__fx__/a/X';\n",
    });

    assert.deepEqual(bypasses, [
      bypass('b/index.ts', 'src/__fx__/a/X', 'a'),
      bypass('b/Lazy.ts', '../a/X', 'a'),
      bypass('b/Setup.ts', 'src/__fx__/a/X', 'a'),
    ]);
  });

  test('reports a stylesheet imported from outside its folder', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'a/styles.css': '',
      'b/Y.ts': "import 'src/__fx__/a/styles.css';\n",
    });

    assert.deepEqual(bypasses, [bypass('b/Y.ts', 'src/__fx__/a/styles.css', 'a')]);
  });

  test('strips a query from the specifier', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'a/logo.svg': '<svg />',
      'b/Y.ts': "export { default as logoUrl } from 'src/__fx__/a/logo.svg?url';\n",
      'b/Z.ts': "export { X } from 'src/__fx__/a/index?inline';\n",
    });

    assert.deepEqual(bypasses, [bypass('b/Y.ts', 'src/__fx__/a/logo.svg?url', 'a')]);
  });

  test('accepts an import of a folder index file', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.ts': "export { X } from 'src/__fx__/a/index';\n",
    });

    assert.deepEqual(bypasses, []);
  });

  test('accepts a file of a folder without an index inside the importer folder', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'a/contents/Y.ts': "export { C } from '../components/C';\n",
      'a/components/C.ts': 'export const C = 1;\n',
    });

    assert.deepEqual(bypasses, []);
  });

  test('ignores comments and strings that look like imports', async () => {
    const bypasses = await bypassesIn({
      ...folderA,
      'b/Y.ts': [
        "// import { X } from 'src/__fx__/a/X';",
        'export const code = "import { X } from \'src/__fx__/a/X\';";',
        '',
      ].join('\n'),
    });

    assert.deepEqual(bypasses, []);
  });

  test('reports a relative import in the API', async () => {
    const bypasses = await bypassesIn(
      {
        ...folderA,
        'b/Y.ts': "export { X } from '../a/X';\n",
        'b/Z.ts': "export { X } from '../a';\n",
      },
      apiDir,
    );

    assert.deepEqual(bypasses, [bypass('b/Y.ts', '../a/X', 'a')]);
  });
});
