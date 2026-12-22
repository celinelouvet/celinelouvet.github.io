---
id: repo-package-naming
title: Name packages @repo/name; leave apps bare
stage: standard
applies_to: [json]
file_patterns: ["packages/*/package.json", "tools/*/package.json", "apps/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "packages/*/package.json"
  - "tools/*/package.json"
  - "apps/*/package.json"
---

# Name packages @repo/name; leave apps bare

## Rule

Name shared packages and tools `@repo/<name>` in their `package.json`; apps use a bare name (`website`, `api`).

## Rationale

The `@repo/` scope marks a workspace dependency at the import site and keeps internal names from clashing with npm packages. Apps are never imported, so they need no scope.

## Examples

### Bad

```json
{
  "name": "models"
}
```

### Good

```json
// packages/models/package.json
{
  "name": "@repo/models"
}
// apps/website/package.json
{
  "name": "website"
}
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks package names

### AI Review Instructions

When reviewing a PR that touches files matching `packages/*/package.json` or `tools/*/package.json` or `apps/*/package.json`, check for:

- [ ] A new package or tool without the `@repo/` scope
- [ ] A new app with a scoped name

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
