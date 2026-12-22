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

export { lintFixture, warningsFor };
