---
id: no-default-exports
title: Use named exports, not default exports
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.ts", "apps/website/src/**/*.tsx"]
created: 2026-12-22
enforcement: lint
lint: import/no-default-export
paths:
  - "apps/website/src/**/*.ts"
  - "apps/website/src/**/*.tsx"
---

# Use named exports, not default exports

## Rule

Export with `export const` / `export function`, never `export default`, except in `App.tsx`, the i18n
config, data files, locale indexes, slide files, the Storybook `meta` and oxlint plugins (`*.plugin.ts`).

## Rationale

Named exports keep the same name at every import site and work with the named re-exports of the
barrels; the exceptions are files consumed by tools or by dynamic `import()` that expect a default.

## Examples

### Bad

```tsx
const Home: React.FC<HomeProps> = function Home({ resume }) {
  // …
};

export default Home;
```

### Good

```tsx
// apps/website/src/components/features/home/Home.tsx
export const Home: React.FC<HomeProps> = function Home({ resume }) {
  // …
};
```

## Enforcement

### Automated

- Linter rule: `import/no-default-export` (error), in `packages/config-oxlint/src/practices.config.ts`, off for config files, Storybook, slide decks, `src/data`, `src/locales`, `App.tsx`, `lib/i18n/config.ts` and `*.plugin.ts`. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.ts` or
`apps/website/src/**/*.tsx`, check for:

- [ ] `export default` in a component, hook, util or barrel
- [ ] Do not flag `App.tsx`, `lib/i18n/config.ts`, data files, locale `index.ts` files, slide files,
      oxlint plugins or `export default meta` in stories

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
