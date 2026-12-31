---
id: interface-for-object-types
title: Declare object types as interfaces, composed with extends
stage: standard
applies_to: [typescript]
file_patterns: ["**/*.ts", "**/*.tsx"]
created: 2026-12-30
enforcement: review
lint: typescript/consistent-type-definitions, eslint-js/no-restricted-syntax
paths:
  - "**/*.ts"
  - "**/*.tsx"
---

# Declare object types as interfaces, composed with extends

## Rule

Object types are an `interface`, props included; compose them with `extends`, not `&`. Use `type`
for unions, mapped, conditional, function, `typeof` and indexed types, `z.infer`, and for
intersections an interface can't extend (a union member, `typeof X`, a type parameter). An interface's own fields go
in its body, never in an object literal inside `extends`.

## Rationale

One keyword for every object type keeps declarations uniform. `extends` reports a member that
clashes with a base type at the declaration (TS2320, TS2430), where `&` silently narrows it, and
TypeScript caches interface relations, so they check faster than intersections.

## Examples

### Bad

```tsx
type SlideDeckForContentProps = BoxProps &
  React.RefAttributes<HTMLDivElement> &
  React.PropsWithChildren<Content>;

export type Period = {
  from: string;
  to?: string;
};

type NoteProps = React.PropsWithChildren<{ slides: Slide[]; position: number }>;

interface MoreLessCollapsibleProps
  extends CollapsibleRootProps, React.PropsWithChildren<{ shown?: boolean }> {}
```

### Good

```tsx
// apps/website/src/components/slide/slideDeck/SlideDeckForContent.tsx
interface SlideDeckForContentProps
  extends BoxProps, React.RefAttributes<HTMLDivElement>, React.PropsWithChildren<Content> {}
```

```tsx
// apps/website/src/data/models.ts
export interface Period {
  from: string;
  to?: string | undefined;
}

export interface Education extends Period {
```

`All` is a union, which an interface can't extend, so `SlideDeckProps` stays a `type`:

```tsx
// apps/website/src/components/slide/slideDeck/SlideDeck.tsx
type SlideDeckProps = BoxProps & React.RefAttributes<HTMLDivElement> & React.PropsWithChildren<All>;
```

When an intersection with a union also needs its own fields, declare them as an interface and
intersect the two names: `interface XExtraProps {…}`, then `type XProps = A & XExtraProps;`.

Own fields go in the body, next to `React.PropsWithChildren` when the component takes `children`,
without it when it doesn't:

```tsx
// apps/website/src/components/core/disclosure/moreLessCollapsible/MoreLessCollapsible.tsx
interface MoreLessCollapsibleProps extends CollapsibleRootProps, React.PropsWithChildren {
  shown?: boolean;
  logMetadata?: Record<string, string | boolean | null | undefined>;
}
```

```tsx
// apps/website/src/components/slide/slideDeck/SlideDeckForNotes.tsx
interface NoteProps {
  slides: Slide[];
  position: number;
}
```

## Enforcement

### Automated

- Linter rule: `typescript/consistent-type-definitions` (`interface`): reports `type X = {…}`;
  `pnpm run lint:fix` turns it into an `interface`
- Linter rule: `eslint-js/no-restricted-syntax` (warning): reports an intersection with an object
  literal (`type X = A & {…}`), except with `typeof` or in a generic type; rewrite it by hand as
  `interface X extends A {…}`, or, when `A` is a union, as `type X = A & XExtraProps`
- Linter rule: `eslint-js/no-restricted-syntax` (warning): reports
  `type X = React.PropsWithChildren<{…}>`, alone or in an intersection; rewrite it by hand as
  `interface X extends React.PropsWithChildren {…}`
- Linter rule: `eslint-js/no-restricted-syntax` (warning): reports an object literal in
  `React.PropsWithChildren` inside `extends` (`extends React.PropsWithChildren<{…}>`); move its fields to the body

### AI Review Instructions

When reviewing a PR that touches TypeScript files, check for:

- [ ] An intersection of object types without a literal (`type X = A & B`) that an interface could
      extend
- [ ] An `Omit` added only to silence a member clash, when the clashing member reaches the DOM
- [ ] Do not flag unions, mapped, conditional, function, `typeof`, indexed or `z.infer` types, or
      intersections with a union, `typeof X` or a type parameter

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                        |
| -------- | ---------- | ------------------------------------------------------------ |
| Standard | 2026-12-30 | Adopted (design #9)                                          |
| Standard | 2026-12-31 | `Period.to` accepts `undefined` (`members-accept-undefined`) |
