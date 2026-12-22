---
id: pin-exact-dependency-versions
title: Pin exact dependency versions
stage: standard
applies_to: [json]
file_patterns: ["package.json", "apps/*/package.json", "packages/*/package.json", "tools/*/package.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "package.json"
  - "apps/*/package.json"
  - "packages/*/package.json"
  - "tools/*/package.json"
---

# Pin exact dependency versions

## Rule

Declare every external dependency with an exact version (`"zod": "4.3.6"`); never use `^` or `~` ranges.

## Rationale

Almost every dependency in the repo is pinned, so installs are reproducible and a version only changes
through an explicit `Upgrade <package>` commit. A range lets a fresh install pull a different version
than the one that was tested.

## Examples

### Bad

```json
// apps/website/package.json
"react-icons": "^5.5.0",
// …
"ts-jest": "^29.4.0",
```

### Good

```json
// apps/api/package.json
"dependencies": {
  "@google-cloud/datastore": "9.2.1",
  "@repo/models": "*",
  "express": "5.2.1",
  "zod": "4.3.6"
}
```

## Enforcement

### Automated

- Linter rule: `none`: package.json files are not linted. The root `.npmrc` sets `save-exact=true`, so `npm install` writes exact versions.

### AI Review Instructions

When reviewing a PR that touches files matching `package.json`, `apps/*/package.json`,
`packages/*/package.json` or `tools/*/package.json`, check for:

- [ ] A dependency, devDependency or peerDependency version starting with `^` or `~`, or any other
      range (`>=`, `x`, `latest`)
- [ ] Do not flag internal `"@repo/<name>": "*"` dependencies, nor `engines` ranges (`"node": "~24"`)
- [ ] Do not flag the existing `react-icons` and `ts-jest` ranges in `apps/website/package.json` unless
      the PR touches those lines

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
