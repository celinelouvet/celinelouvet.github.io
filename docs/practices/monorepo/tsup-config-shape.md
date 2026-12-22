---
id: tsup-config-shape
title: Use the shared tsup config shape
stage: standard
applies_to: [typescript]
file_patterns: ["apps/*/tsup.config.ts", "packages/*/tsup.config.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/tsup.config.ts"
  - "packages/*/tsup.config.ts"
---

# Use the shared tsup config shape

## Rule

Write `defineConfig((options: Options) => ({ ..., clean: true, sourcemap: true, target: 'node24',
...options }))`. Apps build `format: ['cjs']` only; libraries build `format: ['cjs', 'esm']` with
`dts: true`.

## Rationale

Spreading `...options` last lets CLI flags such as `tsup --watch` override the file. Apps are run by
Node (`node dist/index.cjs`) and need only CJS, while libraries are consumed by both ESM and CJS
packages and need type declarations.

## Examples

### Bad

```typescript
// illustrative: object form, CLI options ignored, no sourcemap, no target
export default defineConfig({
  entryPoints: ['src/index.ts'],
  format: ['cjs', 'esm'],
});
```

### Good

```typescript
// packages/models/tsup.config.ts
export default defineConfig((options: Options) => ({
  entryPoints: ['src/index.ts'],
  clean: true,
  dts: true,
  sourcemap: true,
  format: ['cjs', 'esm'],
  target: 'node24',
  ...options,
}));
```

## Enforcement

### Automated

- Linter rule: `none`: config shape is not checked

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/tsup.config.ts` or `packages/*/tsup.config.ts`,
check for:

- [ ] `defineConfig` called with an object instead of `(options) => ({ … })`, or `...options` missing
      or not last
- [ ] Missing `clean: true`, `sourcemap: true` or `target: 'node24'`
- [ ] An app building ESM or `dts`, or a library missing `esm` or `dts: true`
- [ ] Do not flag the existing missing `sourcemap` in `packages/config-eslint/tsup.config.ts` unless
      the PR touches that file

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
