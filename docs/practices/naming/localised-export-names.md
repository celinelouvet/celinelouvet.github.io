---
id: localised-export-names
title: Name localised exports by area
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/data/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/data/**/*.ts"
---

# Name localised exports by area

## Rule

Resume data parts suffix the language with an underscore (`experiences_fr`, `experiences_en`). Talk data exports are `<deck>TalkFr` / `<deck>SurveyFr`.

## Rationale

Both styles exist and were kept by area: resume parts sit side by side per language in one file, talk data is re-exported per deck from `talk.fr.ts` / `survey.fr.ts`.

## Examples

### Bad

```typescript
export const experiencesFr = [ /* … */ ];
export { talk as permissions_mysteries_talk_fr } from './talk.fr';
```

### Good

```typescript
// apps/website/src/data/parts/experiences.ts
export const experiences_fr = [

// apps/website/src/data/talks/highwayToFail/index.ts
export { survey as highwayToFailSurveyFr } from './survey.fr';
export { talk as highwayToFailTalkFr } from './talk.fr';
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks export names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/data/**/*.ts`, check for:

- [ ] A new localised resume data export not suffixed `_fr` / `_en`
- [ ] A new talk or survey data export not named `<deck>TalkFr` / `<deck>SurveyFr` (or the matching language)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
