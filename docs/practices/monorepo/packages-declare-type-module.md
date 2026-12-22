---
id: packages-declare-type-module
title: Declare "type": "module" in every package
stage: standard
applies_to: [json]
file_patterns: ["apps/*/package.json", "packages/*/package.json", "tools/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "tools/*/package.json"
---

# Declare "type": "module" in every package

## Rule

Every package's `package.json` sets `"type": "module"`.

## Rationale

Sources are ES modules (`import`/`export`, top-level `await` in tools, `import.meta.dirname` in ESLint
configs); `"type": "module"` makes Node treat `.js`/`.ts` files as ESM. CommonJS output, when needed,
is produced explicitly by tsup as `.cjs`.

## Examples

### Bad

```json
// illustrative
{
  "name": "@repo/foo",
  "private": true,
  "main": "./dist/index.js"
}
```

### Good

```json
// apps/api/package.json
{
  "name": "api",
  "version": "0.0.0",
  "private": true,
  "engines": { "node": "~24" },
  "type": "module",
  // …
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json` or
`tools/*/package.json`, check for:

- [ ] A new or edited package without `"type": "module"`, or with `"type": "commonjs"`
- [ ] Do not flag the config-only `packages/config-typescript` and `packages/jest-presets`, which
      currently have no `type` field, unless the PR touches them

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
