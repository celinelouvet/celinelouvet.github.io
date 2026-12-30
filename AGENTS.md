# celine.louvet.me

Céline Louvet's personal site: resume, talks and slide decks, with audience surveys. TypeScript monorepo (pnpm workspaces + turbo):

- `apps/website` — React + Chakra UI + Storybook (Vite), plus a small Express server for production
- `apps/api` — Express API on Google Cloud Datastore
- `packages/*` — shared `@repo/models` (zod), oxlint/TypeScript configs
- `tools/*` — Puppeteer generators for slide and resume PDFs

## Commands

Prefix every command with `nvm use` (Node 26, see `.nvmrc`).

- `nvm use && pnpm run dev` — build the libraries, then run the apps in watch mode (after editing a library, run its `build:watch` too)
- `nvm use && pnpm run build` — build all packages
- `nvm use && pnpm run typecheck` — `tsc --noEmit` everywhere
- `nvm use && pnpm run lint` / `pnpm run lint:fix` — oxlint everywhere (type-aware)
- `nvm use && pnpm run format` / `pnpm run format:check` — oxfmt everywhere (writes / checks)
- `nvm use && pnpm run knip` — unused files, exports and dependencies (knip)
- `nvm use && pnpm run test` — Vitest in apps and packages, `node --test` in tools; the API tests start GCP's Datastore emulator with Testcontainers (Docker, or podman with `DOCKER_HOST=unix://$(podman machine inspect --format '{{.ConnectionInfo.PodmanSocket.Path}}')` and `TESTCONTAINERS_RYUK_DISABLED=true`); the optional `datastore-dsui` compose service is a data viewer whose emulator they reuse with `DATASTORE_EMULATOR_HOST=localhost:8081`
- `nvm use && pnpm run storybook` — Storybook on port 6006
- `nvm use && pnpm run slides -- <talkSubjectId>` — print a slide deck to PDF in `_generated/`
- `nvm use && pnpm run resume` — print the resume to PDF in `_generated/`

After each edit, a Claude Code hook lints the file and reports problems: fix errors now, fix warnings in code you touched.

Run `pnpm run format` before committing: CI fails on unformatted files.

CI runs build, typecheck, lint, knip, the website and API tests and a format check. oxlint, oxfmt and TypeScript already enforce import order, type-only imports, quotes, strictness and promise handling: don't restate or fight them.

## Always

- Follow the existing patterns; when old and new code differ, copy the newest (e.g. the `permissionsMysteries` deck).
- Named exports only; default exports only in `App.tsx`, data files, locale indexes, slide files, Storybook `meta` and oxlint plugins.
- Import across modules with the `src/...` alias (website); `./` within a module; avoid `../`.
- Pin exact dependency versions (no `^`/`~`).
- Validate untrusted data with the `asX` zod helpers from `@repo/models`.
- Naming: folders camelCase; component files PascalCase; hooks `useX.hook.ts`; props `XProps`; data ids snake_case, URL segments kebab-case.
- Use the glossary terms in `docs/practices/naming/use-glossary-terms.md` (e.g. "talk subject", "convention", "survey"), not synonyms.

## Git

- Commit messages: imperative, capitalised, no prefix, no trailing period (`Add …`, `Fix …`, `Upgrade …`).
- Small commits, one per step or section (`<Feature> - Add <Section>`); PRs are merged with a merge commit `<Title> (#NNN)`.
- Branch names: lowercase letters, digits and hyphens only (no `/`, at most 35 characters); the branch name becomes the App Engine version and part of its staging hostname.
- Default branch is `v3`. Pushing any other branch deploys to staging; pushing `v3` deploys to production.
- Details: `docs/practices/git/index.md`.

## Before you start

Each folder in `docs/practices/` has one file per practice and an `index.md` listing them. Before working in these paths, read the matching index, then the practices relevant to your change:

- `apps/website/src/components`, `apps/website/src/hooks`, `apps/website/src/pages`, `apps/website/src/theme`, `apps/website/src/lib`, `apps/website/src/App.tsx` → `docs/practices/website/index.md`
- `apps/website/src/components/slideDecks`, `apps/website/src/components/slide`, `apps/website/src/data/talks` → `docs/practices/slide-decks/index.md`
- any `*.stories.tsx` → `docs/practices/storybook/index.md`
- `apps/website/src/locales`, `apps/website/src/lib/i18n`, or any text shown to users → `docs/practices/i18n/index.md`
- `apps/website/src/data`, any fixtures → `docs/practices/data/index.md`
- `apps/api`, `apps/website/server`, `packages/models` → `docs/practices/api/index.md`
- any `package.json`, config file, or `tools/` → `docs/practices/monorepo/index.md`
- Before creating or renaming a file, folder, exported identifier, key or id → `docs/practices/naming/index.md`
