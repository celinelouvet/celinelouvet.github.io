type StorybookIndex = { entries: Record<string, { id: string; type: string }> };

export async function storyIds(storybookUrl: string): Promise<string[]> {
  const response = await fetch(`${storybookUrl}/index.json`);
  if (!response.ok) {
    throw new Error(`Cannot read Storybook index: ${response.status}`);
  }

  const index = (await response.json()) as StorybookIndex;
  return Object.values(index.entries)
    .filter(({ type }) => type === 'story')
    .map(({ id }) => id);
}
