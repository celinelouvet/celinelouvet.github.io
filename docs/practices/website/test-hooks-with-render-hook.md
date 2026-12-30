---
id: test-hooks-with-render-hook
title: Test website hooks with renderHook in jsdom
stage: standard
applies_to: [typescript]
file_patterns: ["apps/website/src/**/*.hook.test.ts", "apps/website/src/**/*.hook.test.tsx"]
created: 2026-12-25
enforcement: review
lint: none
paths:
  - "apps/website/src/**/*.hook.test.ts"
  - "apps/website/src/**/*.hook.test.tsx"
---

# Test website hooks with renderHook in jsdom

## Rule

Test a hook in `useX.hook.test.ts` next to `useX.hook.ts` (`.tsx` when the test renders a provider).
Start the file with `// @vitest-environment jsdom` and render the hook with `renderHook` from
`@testing-library/react`: pass a `wrapper` for the providers it needs, and `initialProps` with
`rerender` to change its arguments. Wrap updates in `act`, or wait for them with `waitFor`. Stub
`fetch` with `vi.stubGlobal`. In `afterEach`, call `cleanup()` to unmount the rendered hooks and
`vi.unstubAllGlobals()` to restore `fetch`.

## Rationale

The website has no `vitest.config` (see `monorepo/vitest-default-config`), so each test file picks its
environment: only the files that need a DOM pay for jsdom. `renderHook` runs the hook through React,
with its effects and state updates, the way a component uses it. Stubbing `fetch` keeps `useApi` and
the request URL in the test. Without test globals, `@testing-library/react` can't register its own
cleanup, so a hook rendered by one test stays mounted, with its effects and pending requests, until
`cleanup()` runs.

## Examples

### Bad

```typescript
// illustrative: a website-wide environment and a mocked useApi
export default defineConfig({ test: { environment: 'jsdom' } });

vi.mock('src/hooks/useApi.hook', () => ({ useApi: () => ({ get: vi.fn() }) }));
```

### Good

```typescript
// adapted from apps/website/src/components/features/talkSurvey/useSurveyResults.hook.test.ts
// @vitest-environment jsdom

import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useSurveyResults } from './useSurveyResults.hook';

const respondWith = (body: unknown) =>
  vi.fn(() => Promise.resolve(new Response(JSON.stringify(body))));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useSurveyResults', () => {
  it('reads the results of the convention survey', async () => {
    const fetch = respondWith([]);
    vi.stubGlobal('fetch', fetch);

    const { result } = renderHook(() =>
      useSurveyResults('highway_to_fail', 'lyoncraft_2024'),
    );

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/survey\/lyoncraft_2024$/),
      expect.anything(),
    );
  });
});
```

## Enforcement

### Automated

- Linter rule: `none`: test setup is not checked by oxlint

### AI Review Instructions

When reviewing a PR that touches files matching `apps/website/src/**/*.hook.test.ts` or
`apps/website/src/**/*.hook.test.tsx`, check for:

- [ ] A hook test missing `// @vitest-environment jsdom`, or a `vitest.config` setting it for the website
- [ ] A hook called outside `renderHook`, or state updates neither wrapped in `act` nor awaited with `waitFor`
- [ ] An `afterEach` without `cleanup()`, or a `vi.stubGlobal` without `vi.unstubAllGlobals()`
- [ ] `useApi` mocked instead of `fetch` stubbed
- [ ] A hook test file not next to its hook

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes                                                               |
| -------- | ---------- | ------------------------------------------------------------------- |
| Standard | 2026-12-25 | Added with the website's first tests                                |
| Standard | 2026-12-28 | `fetch` stub returns `Promise.resolve` (`typescript/require-await`) |
