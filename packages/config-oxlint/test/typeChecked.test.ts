import assert from 'node:assert/strict';

import { describe, test } from 'vitest';

import { lintFixture } from './lintFixture.ts';
import type { Message } from './lintFixture.ts';

const hasError = (messages: Message[], ruleId: string) =>
  messages.some((m) => m.ruleId === ruleId && m.severity === 'error');

describe('type-checked rules', () => {
  test('floating promise errors in a component', async () => {
    const messages = await lintFixture(
      'src/components/features/__fx__/Fx.tsx',
      'async function p() {}\nexport function F() {\n  p();\n  return null;\n}\n',
    );
    assert.ok(hasError(messages, 'typescript(no-floating-promises)'), JSON.stringify(messages));
  });

  test('floating promise errors in the server', async () => {
    const messages = await lintFixture(
      'server/__fx__/fx.ts',
      'async function p() {}\np();\nexport {};\n',
    );
    assert.ok(hasError(messages, 'typescript(no-floating-promises)'), JSON.stringify(messages));
  });

  test('unsafe member access errors', async () => {
    const messages = await lintFixture(
      'src/components/features/__fx__/fx.ts',
      'export function f(x: any) {\n  return x.y;\n}\n',
    );
    assert.ok(hasError(messages, 'typescript(no-unsafe-member-access)'), JSON.stringify(messages));
  });

  test('Array<T> errors', async () => {
    const messages = await lintFixture(
      'src/components/features/__fx__/fx.ts',
      'export const a: Array<string> = [];\n',
    );
    assert.ok(hasError(messages, 'typescript(array-type)'), JSON.stringify(messages));
  });

  test('type alias for an object is not flagged yet', async () => {
    const messages = await lintFixture(
      'src/components/features/__fx__/fx.ts',
      'export type X = { a: string };\n',
    );
    assert.ok(
      !messages.some((m) => m.ruleId === 'typescript(consistent-type-definitions)'),
      JSON.stringify(messages),
    );
  });
});
