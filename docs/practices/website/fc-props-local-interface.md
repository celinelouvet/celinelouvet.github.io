---
id: fc-props-local-interface
title: Type React.FC component props as a local interface
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/components/**/*.tsx"]
created: 2026-12-22
enforcement: review
lint: typescript/consistent-type-definitions
paths:
  - "apps/website/src/components/**/*.tsx"
---

# Type React.FC component props as a local interface

## Rule

`React.FC` components whose props don't extend Chakra props type them with a local, non-exported
`interface XProps {...}`. Props that extend Chakra props follow `component-props-interface`.

## Rationale

FC component props are specific to the component and not reused elsewhere: keeping them local and
non-exported is the smallest public surface. They are an `interface`, like every object type
(`interface-for-object-types`), so adding Chakra props later is an `extends`, not a rewrite.

## Examples

### Bad

```tsx
export type HeaderProps = {
  convention: ConventionWithTalks;
};
```

### Good

```tsx
// apps/website/src/components/features/home/conventions/parts/Header.tsx
interface HeaderProps {
  convention: ConventionWithTalks;
}

export const Header: React.FC<HeaderProps> = function Header({ convention }) {
```

## Enforcement

### Automated

- Linter rule: `typescript/consistent-type-definitions` (`interface`): reports `type XProps = {…}`;
  `pnpm run lint:fix` turns it into an `interface`

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/components/**/*.tsx`, check for:

- [ ] FC props types exported without another module importing them
- [ ] Props typed inline in the signature (`({ a }: { a: string })`) instead of `XProps`
- [ ] Do not flag props that extend Chakra props (see `component-props-interface`) or
      `components/ui`

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                       |
| -------- | ---------- | ----------------------------------------------------------- |
| Standard | 2026-12-22 | Extracted from code                                         |
| Standard | 2026-12-30 | Scoped to props that don't extend Chakra props              |
| Standard | 2026-12-30 | Renamed from `fc-props-local-type`; `interface`, not `type` |
