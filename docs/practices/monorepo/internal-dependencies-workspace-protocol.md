---
id: internal-dependencies-workspace-protocol
title: Depend on internal packages with "workspace:*"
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

# Depend on internal packages with "workspace:*"

## Rule

Declare workspace dependencies as `"@repo/<name>": "workspace:*"`, never with a version number or a bare `"*"`.

## Rationale

Every internal dependency in the repo uses `workspace:*`, so pnpm always links the local package
(a bare `*` would be fetched from the registry) and internal version numbers never need to be kept
in sync.

## Examples

### Bad

```json
// illustrative
"devDependencies": {
  "@repo/oxlint-config": "1.0.0",
  "@repo/typescript-config": "*"
}
```

### Good

```json
// apps/api/package.json
"devDependencies": {
  "@repo/oxlint-config": "workspace:*",
  "@repo/typescript-config": "workspace:*",
  // …
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted

### AI Review Instructions

When reviewing a PR that touches files matching `apps/*/package.json`, `packages/*/package.json` or
`tools/*/package.json`, check for:

- [ ] An `@repo/*` dependency whose version is anything other than `"workspace:*"`
- [ ] Do not flag external dependencies (see `pin-exact-dependency-versions`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                           |
| -------- | ---------- | ----------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                             |
| Standard | 2026-12-26 | `*` becomes `workspace:*` with the move to pnpm |
