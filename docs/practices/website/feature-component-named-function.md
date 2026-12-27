---
id: feature-component-named-function
title: Declare feature components as a named function typed React.FC
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/features/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: eslint-js/no-restricted-syntax
paths:
  - "apps/website/src/components/features/**/*.tsx"
---

# Declare feature components as a named function typed React.FC

## Rule

Write feature components as `export const X: React.FC<XProps> = function X({...}) {...}`: a named
function expression, not an arrow function.

## Rationale

This is the newer variant (75 files, 2025-03→06) replacing arrow `React.FC = () =>` components; the
named function gives the component a stable name in React DevTools and stack traces.

## Examples

### Bad

```tsx
// apps/website/src/components/features/header/colorModeMenu/ColorModeMenu.tsx (older variant)
export const ColorModeMenu: React.FC = () => {
  const { log } = useLogger();

  return <ColorModeMenuInner log={log} />;
};
```

### Good

```tsx
// apps/website/src/components/features/home/Home.tsx
export const Home: React.FC<HomeProps> = function Home({ resume }) {
  const [summaryWidth] = useToken('spacing', ['summary.space']);
  // …
};
```

## Enforcement

### Automated

- Linter rule: `eslint-js/no-restricted-syntax` (warn; ESLint's rule run through `oxlint-plugin-eslint`) on arrow functions assigned to a `React.FC` / `FC` const, in `packages/config-oxlint/src/practices.config.ts`. Warning only, because existing code still violates it; fix it in code you touch. The lint-on-edit hook (`.claude/hooks/lint-edited-file.sh`) reports it to Claude after each edit.

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/features/**/*.tsx`,
check for:

- [ ] A new or rewritten feature component declared as an arrow function
- [ ] A feature component declared as `function X()` without the `React.FC<XProps>` annotation
- [ ] Do not flag untouched older arrow components, stories, or components needing `forwardRef`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
