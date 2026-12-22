# Dependency upgrades — design

## Intent
Bring every outdated npm dependency in the monorepo to its latest version, lowest-risk first, so any breakage is easy to attribute and revert. Keep the site, API and PDF tooling maintainable and secure. Add a small safety net first so upgrades can be verified, and drop packages nobody uses.

## Goals / non-goals / anti-goals
- **Goals:** a safety net of automated checks; unused packages removed; all workspaces (root, apps/api, apps/website, packages/*, tools/*) on latest compatible versions; runtime on Node 26.
- **Non-goals:** refactors or features beyond what an upgrade forces; TypeScript 7 (see step 7).
- **Anti-goals:** a step that "builds" but breaks the website at runtime, the storybook, the API or PDF generation; mixing a risky major into a low-risk step.

## Constraints
- Run `nvm use` before every command (shell default Node is 18). Local Node must be >=24.11 (tsup 9 engines); run `nvm install 24` before starting, `nvm install 26` at step 5.
- App Engine supports Node 24 and 26 (confirmed by the user).
- `@types/node` tracks the runtime major: latest 24.x until step 5, then latest 26.x.
- Exact version pins are the repo convention; keep them. Normalize the two stray carets (`react-icons`, website `ts-jest`).
- Same package = same version across workspaces.
- **Release-age rule (user):** only use package versions published more than 3 days ago. Enforced by a committed root `.npmrc` with `min-release-age=3` (npm >=11 option; applies to transitive deps too), added in the safety-net step. Target versions are chosen from registry publish times (newest version >=3 days old at install time), not the `latest` tag, so the versions listed below are indicative. `packageManager` is updated from `npm@10.9.0` (which ignores the option) to the npm 11 bundled with the Node in use (builder call); confirm CI's npm honours the option.

## Approaches considered (delivery)
1. **One PR per risk tier, one commit per package group inside the coupled-majors tier** — *chosen by the user.* Safe bumps can land fast; failures stay isolated and revertable by commit.
2. One PR per package group (~12 PRs) — cleanest review, slowest to land.
3. Single branch, commit per group — fastest, but one failure blocks the safe bumps.

PRs are delivered as a stack with `gh stack` (github/gh-stack v0.3.0, installed): `gh stack init` on `v3`, then one `gh stack add deps-<step>` branch per step below, in order. Each branch builds on the previous one. Fixes to a lower step are followed by `gh stack rebase`. `gh stack submit` creates the PRs on GitHub and runs **only after the user confirms**.

## Steps (versions as of 2026-12-22)

### 0. Baseline (no branch)
On `v3`: `npm ci`, lint, typecheck, test, build, `npm audit`. Record results so pre-existing failures aren't blamed on upgrades.

### 1. Safety net — `deps-safety-net`
- **Screenshot + story check** (one Puppeteer script, new workspace `tools/visual-check`, using the same puppeteer version as the generators):
  - Visits every website route (from `apps/website/src/App.tsx`: home, `/resume` fr/en, each slide deck's content/notes/print/print-notes/results pages for each talk id) in light and dark mode, against the built site served locally (`vite preview` or the built server).
  - Visits every Storybook story, listing them from the static build's `index.json` and loading each `iframe.html?id=…` — independent of Storybook's own test tooling, so it survives Storybook 8 → 11.
  - Results pages call the API (`VITE_API_BASE_URL`): run the built API locally against the Datastore emulator with seeded survey data (builder call).
  - Fails on page errors, console errors, or non-200 responses.
  - Takes full-page screenshots; `--update` writes reference images, default mode compares to references with a pixel-diff and writes a diff report (images + list). Visual diffs are **reported to the user for review**, not auto-failed, since minor Chakra/React upgrades can legitimately shift pixels.
  - Reference images are generated on the baseline and are not committed (kept in a git-ignored folder); regenerated only when the user accepts a diff.
- **API tests** (Jest + supertest in apps/api) covering all 6 endpoints: `GET /test`, `POST /logger`, `GET /survey`, `GET /survey/:surveyId`, `POST /survey`, `POST /survey/update`, run against the Datastore emulator from `docker-compose.yml` (not mocked, so the datastore 9 → 11 upgrade is really exercised). Also cover zod validation of bad payloads, which exercises `@repo/models`.
- **PDF check:** run both generators (`resume`, `slides` for each talk id) against the locally served build; success = PDFs produced without errors.

### 2. Removals — `deps-removals`
- Website: `react-qr-code`, `react-use-measure`, `concurrently`, `ts-node`, `vite-plugin-dts`, `tslib`; the 10 ESLint packages duplicated from `@repo/eslint-config` (`@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@typescript-eslint/parser`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-storybook`, `globals`) — keep `eslint` and `typescript-eslint`; `storybook-dark-mode` (also remove from `.storybook/main.ts`; dark mode is handled by addon-themes).
- **Kept (user decision):** Jest in website and models (no tests yet), their `test` scripts and the `browser` preset, as the practices `standard-package-scripts` and `jest-shared-presets` require. They are upgraded like other packages.
- tools/resume-generator: `commander` (it uses `node:util` `parseArgs`).
- packages/config-eslint + website: `eslint-plugin-import` (only `import-x` used), `eslint-config-turbo` (unreferenced).
- `eslint-import-resolver-typescript` in config-eslint: remove only if `npm run lint` still passes; otherwise keep.

### 3. Tier 1 — patch/minor — `deps-tier-1`
@fontsource/*, @types/cors, @types/morgan, @types/react(-dom), cors, morgan, express 5.3, zod 4.6, date-fns 4.4, next-themes, prettier, turbo, react/react-dom 19.3, @chakra-ui/react 3.38, supertest, ts-jest (api), tsc-alias, react-icons, react-minimal-pie-chart, i18next-browser-languagedetector, @eslint/eslintrc, eslint-plugin-import-x, @typescript-eslint/parser + typescript-eslint 8.x, @storybook/* to latest 8.x, @types/node latest 24.x.

### 4. Tier 2 — isolated majors — `deps-tier-2`
commander 15 (slides-generator), puppeteer 26 (generators + visual-check), @google-cloud/datastore 11 (api), react-timer-hook 4, @types/supertest 7, tsup 9.

### 5. Node 26 runtime — `deps-node-26`
`.nvmrc` (root, apps/api, apps/website, packages/models, packages/config-eslint) → 26; `engines` → `~26` (root, api, website); node matrices in `.github/workflows/ci-appengine.yml` and `cd-appengine.yml` → 26; `runtime: nodejs26` in `.github/actions/turbo-deploy-gae/src/createAppFile.mjs`; tsup `target: 'node26'` where set; @types/node latest 26.x. Engines of upgraded packages checked: tsup 9, puppeteer 26, datastore 11, react-router 8 all accept Node 26.

### 6. Tier 3 — coupled majors — `deps-tier-3`, one commit per group
1. jest 30 + @jest/globals 30 in api and models (website: latest 30.x in tier 1).
2. ESLint 10 + @eslint/js 10, @eslint/compat 2, eslint-plugin-react-hooks 7, eslint-plugin-react-refresh 0.5, eslint-import-resolver-typescript 4 (if kept), globals 17.
3. Storybook 11 (storybook, @storybook/react-vite, @storybook/addon-themes, eslint-plugin-storybook); drop `@storybook/addon-essentials` (no release past 8.6, merged into core); replace `@storybook/test` with its Storybook 11 equivalent.
4. Vite 8 + @vitejs/plugin-react 6 + vite-tsconfig-paths 6.
   (Builder call: Storybook before Vite, since Storybook 8 likely doesn't support Vite 8; keeps every commit green.)
5. i18next 27 + react-i18next 18 + i18next-http-backend 4.
6. react-router 8 (needs React >=19.2.7, provided by tier 1).

### 7. Tier 4 — TypeScript — `deps-tier-4`
Latest TypeScript 6.0.x everywhere. TypeScript 7 is out of scope: typescript-eslint (<6.1) and ts-jest (<7) don't support it yet.

Tier assignment of a borderline package may move if its changelog shows a breaking change.

## Verification per step
`npm ci`, `npm run lint`, `npm run typecheck`, `npm test` (API tests with emulator running), `npm run build`, website `build-storybook`, the visual-check script (routes + stories), the PDF check. `npm audit` before and after the whole stack. Visual diffs are shown to the user before the step is considered done.

## Repo practices (landed on v3 2026-12-22)
- Branch names: lowercase letters, digits, hyphens (`deps-<step>`); they become App Engine versions.
- Commits: one dependency per commit, `Upgrade <package>`. **User decision:** packages that only work together get one commit named after the main package (`Upgrade storybook`, `Upgrade eslint`, `Upgrade vite`, `Upgrade i18next`, plus `react`/`react-dom`, `typescript-eslint`/`@typescript-eslint/parser`, `jest`/`@jest/globals`), companions listed in the body. Every commit builds and passes verification.
- `.npmrc` already has `save-exact=true`; `min-release-age=3` is appended.
- Verification also runs `npm test -w @repo/eslint-config` and the lint-hook test (as CI does).
- `AGENTS.md` and `docs/practices/` are updated in the same commit when a fact they state changes.

## Decisions on CI and deploys (user)
- The safety-net checks (API tests, visual check, PDF check) run **locally only** for now; workflows are not changed to run them. Results are reported in each PR description.
- Pushing the stack deploys every branch to App Engine as an unpromoted version (existing `ci-appengine.yml` behaviour) — **accepted**. After `gh stack submit`, watch each branch's CI run and fix failures; this is the real validation of the `nodejs26` runtime.

## Left to the builder
- Exact pixel-diff library and threshold.
- How the visual-check script serves the build locally.
- If a package's latest is incompatible with the rest of its step, stop at the highest compatible version and report it rather than hacking around it.
- The design doc lands in the safety-net PR.
