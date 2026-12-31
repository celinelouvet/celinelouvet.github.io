import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

const deckFolders = {
  'highway-to-fail': 'highwayToFail',
  'choice-must-go-on': 'choiceMustGoOn',
  'permissions-mysteries': 'permissionsMysteries',
} as const;

beforeAll(async () => {
  await import('./index');
}, 60_000);

beforeEach(() => {
  vi.resetModules();
});

describe('slideDecks', () => {
  it.each(Object.entries(deckFolders))(
    'lists the %s slides when its folder is loaded first',
    async (key, folder) => {
      await import(`./${folder}/index.ts`);
      const { slideDecks } = await import('./index');

      expect(slideDecks[key as keyof typeof deckFolders].slides).toBeTypeOf('function');
    },
  );
});
