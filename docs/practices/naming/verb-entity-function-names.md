---
id: verb-entity-function-names
title: Name functions verb + Entity
stage: standard
applies_to: [typescript]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
---

# Name functions verb + Entity

## Rule

Name functions `verb + Entity [+ ByX]` (`createSurveyResult`, `listSurveyResultsBySurveyId`). Name factories `createX` (`createServer`).

## Rationale

Exported handlers and factories all follow this pattern, so a name says the action, the entity and the filter, and stays unique when imported elsewhere.

## Examples

### Bad

```typescript
export const surveyResults: APIHandler = async (req, res) => { /* … */ };
export const server = (): Express => { /* … */ };
```

### Good

```typescript
// apps/api/src/surveyResults/listBySurveyId.ts
export const listSurveyResultsBySurveyId: APIHandler = async (req, res) => {

// apps/api/src/server.ts
export const createServer = (): Express => {
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks function names

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts`, check for:

- [ ] A new exported function not starting with a verb or not naming its entity
- [ ] A filter not expressed as `ByX`
- [ ] A factory not named `createX`
- [ ] Do not flag React components or hooks (`useX`), which follow their own naming

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
