---
id: fc-props-local-type
title: Type React.FC component props as a local type
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Type React.FC component props as a local type

## Rule

`React.FC` components type their props with a local, non-exported `type XProps = {...}`.

## Rationale

FC component props are specific to the component and not reused elsewhere, so a local `type` is the
smallest public surface; exported interfaces are kept for forwardRef components that wrap Chakra.

## Examples

### Bad

```tsx
export interface HeaderProps {
  convention: ConventionWithTalks;
}
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/parts/Header.tsx
type HeaderProps = {
  convention: ConventionWithTalks;
};

export const Header: React.FC<HeaderProps> = function Header({ convention }) {
```

## Enforcement

### Automated

- Linter rule: `none`: `@typescript-eslint/consistent-type-definitions` is not enabled

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] An `interface` for the props of a `React.FC` component
- [ ] FC props types exported without another module importing them
- [ ] Props typed inline in the signature (`({ a }: { a: string })`) instead of `XProps`
- [ ] Do not flag forwardRef components (see `forward-ref-props-interface`) or `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
|----------|------------|---------------------|
| Standard | 2026-12-22 | Extracted from code |
