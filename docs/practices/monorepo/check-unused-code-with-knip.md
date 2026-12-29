---
id: check-unused-code-with-knip
title: Check unused files, exports and dependencies with knip
stage: standard
applies_to: [typescript, json]
file_patterns: ["knip.json", "**/package.json", "apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts"]
created: 2026-12-29
enforcement: review
lint: none
paths:
  - "knip.json"
  - "**/package.json"
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
---

# Check unused files, exports and dependencies with knip

## Rule

`pnpm run knip` reports no issue. Fix a report by deleting the unused file, export or dependency.
Silence one only when it is a false positive or a deliberate keep, with the narrowest mechanism: a
`/** @public */` tag on the export, or a single entry in the root `knip.json`.

## Rationale

A folder's `index.ts` exports only what is used outside it (`index-barrel-in-every-folder`), and
dead code costs reading time. knip finds what nothing imports across the workspaces; stories and
tests count as users.

`knip.json` sets `ignoreExportsUsedInFile: true`: every slide file exports `content` and `note` and
uses them in its own default export. The blind spot: an export used only in its own file is not
reported. With the setting off, knip reported 1,018 exports on 2026-12-29: 994 slide `content` and
`note` exports and 24 others, none of them `XProps` types.

## Examples

### Bad

```jsonc
// knip.json
{ "workspaces": { "apps/website": { "ignore": ["src/components/**"] } } }
```

### Good

```typescript
// apps/website/src/components/core/feedback/index.ts
/** @public */
export { Question } from './question';
```

```jsonc
// knip.json: @fontsource packages are used through url() in fonts.css, which knip doesn't read
{ "workspaces": { "apps/website": { "ignoreDependencies": ["@fontsource/.+"] } } }
```

## Enforcement

### Automated

- Linter rule: `none`: knip runs on its own
- CI: the "Check unused code" step runs `pnpm run knip` and fails on any issue

### AI Review Instructions

When reviewing a PR that touches files matching `knip.json`, `**/package.json`, `apps/**/*.ts`,
`apps/**/*.tsx` or `packages/**/*.ts`, check for:

- [ ] A broad `ignore` glob, or an `ignoreDependencies` entry for a package that is really unused
- [ ] A `/** @public */` tag on an export that nothing is meant to use
- [ ] A new export used only in its own file: knip doesn't report it (`ignoreExportsUsedInFile`)
- [ ] Do not flag `slideDecks/permissionsMysteries/**`, ignored while the deck is a work in progress

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                  |
| -------- | ---------- | ---------------------- |
| Standard | 2026-12-29 | Added with knip 6.58.0 |
