---
id: hooks-return-objects
title: Return an object from hooks
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.hook.ts"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.hook.ts"
---

# Return an object from hooks

## Rule

Hooks return an object (`{ log }`, `{ language, changeLanguage }`), not a bare value or a tuple.

## Rationale

Callers destructure only what they need by name, and adding a field later doesn't change existing call
sites.

## Examples

### Bad

```typescript
// apps/website/src/hooks/useResume.hook.ts
export const useResume = () => {
  const { i18n } = useTranslation();
  return React.useMemo(() => getResume(i18n.language), [i18n.language]);
};
```

### Good

```typescript
// apps/website/src/components/features/header/languageMenu/useLanguage.hook.ts
export function useLanguage({ onChange }: UseLanguageProps) {
  // …
  return { language, changeLanguage };
}
```

## Enforcement

### Automated

- Linter rule: `none`: return shapes are not checked by ESLint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.hook.ts`, check for:

- [ ] A new hook returning a bare value or an array tuple
- [ ] Do not flag untouched older hooks (`useResume`, `useHeadingSize`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
