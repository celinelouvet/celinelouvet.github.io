---
id: jest-shared-presets
title: Configure Jest with the shared presets
stage: standard
applies_to: [json]
file_patterns: ["apps/*/package.json", "packages/*/package.json", "apps/*/jest.config.*", "packages/*/jest.config.*"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "apps/*/jest.config.*"
  - "packages/*/jest.config.*"
---

# Configure Jest with the shared presets

## Rule

Configure Jest in `package.json` with `"jest": { "preset": "@repo/jest-presets/node" }` (or
`@repo/jest-presets/browser`), and add `@repo/jest-presets` as a devDependency.

## Rationale

The presets in `packages/jest-presets` hold the `ts-jest` transform and module settings once, so packages do not
each maintain their own Jest config.

## Examples

### Bad

```javascript
// apps/website/jest.config.mjs (local config duplicating the preset)
const config = {
  roots: ['<rootDir>'],
  transform: { '^.+\\.tsx?$': 'ts-jest' },
  moduleNameMapper: { 'src/(.*)': '<rootDir>/src/$1' },
  preset: 'ts-jest',
  // …
};
```

### Good

```json
// apps/api/package.json
"jest": {
  "preset": "@repo/jest-presets/node"
},
```

## Enforcement

### Automated

- Linter rule: `none`: Jest configuration is not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json`,
`apps/*/jest.config.*` or `packages/*/jest.config.*`, check for:

- [ ] A new `jest.config.*` file, or a `jest` block that does not use an `@repo/jest-presets` preset
- [ ] A `jest` preset without `@repo/jest-presets` in `devDependencies`
- [ ] Do not flag the existing `apps/website/jest.config.mjs` unless the PR touches it

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
