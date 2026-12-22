---
id: localised-data-export-suffix
title: Suffix localised resume data with _fr and _en
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
---

# Suffix localised resume data with _fr and _en

## Rule

Localised resume data parts are exported with a `_fr` / `_en` suffix (`experiences_fr`) and assembled in
`data/data.fr.ts` / `data/data.en.ts`. Talk data uses `<deck>TalkFr` / `<deck>SurveyFr` instead.

## Rationale

Each `data.<lang>.ts` picks the parts of its language, next to the language-neutral parts (`conventions`,
`talks`). Talk data is exported per deck from `data/talks/<deck>/index.ts`, where a camelCase
`<deck>TalkFr` name reads as one identifier.

## Examples

### Bad

```typescript
export const experiencesFr = [ /* … */ ];
export const permissions_mysteries_talk_fr = { /* … */ };
```

### Good

```typescript
// apps/website/src/data/data.en.ts
import {
  conventions,
  educations_en,
  experiences_en,
  // …
} from './parts';
// …
  experiences: experiences_en,
```

```typescript
// apps/website/src/data/talks/highwayToFail/index.ts
export { survey as highwayToFailSurveyFr } from './survey.fr';
export { talk as highwayToFailTalkFr } from './talk.fr';
```

## Enforcement

### Automated

- Linter rule: `none`: `naming-convention` is not configured for these exports

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`, check for:

- [ ] A localised resume part exported without `_fr` / `_en`, or with another suffix (`Fr`, `FR`)
- [ ] A localised part added in one language only, or not wired into both `data.fr.ts` and `data.en.ts`
- [ ] Talk data exported as `<deck>_fr` instead of `<deck>TalkFr` / `<deck>SurveyFr`
- [ ] Do not flag language-neutral parts (`conventions`, `talks`, `remotes`, `socials`), which have no suffix

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
