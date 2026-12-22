# Dependency Upgrades Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a local safety net, remove unused packages, then upgrade every dependency (and the runtime to Node 26) in risk order, delivered as a `gh stack` of PRs.

**Architecture:** One stacked branch per step (`deps-safety-net` → `deps-removals` → `deps-tier-1` → `deps-tier-2` → `deps-node-26` → `deps-tier-3` → `deps-tier-4`). Every upgrade step is verified by one script, `tools/visual-check/verify.sh`, which runs lint/typecheck/tests/build, the API tests against the Datastore emulator, a screenshot + story check, and the PDF generators.

**Tech Stack:** npm workspaces + turbo, Node 24 → 26, Express/Jest/supertest (api), React/Vite/Chakra/Storybook (website), Puppeteer (generators + visual-check), `gh stack`.

**Spec:** `docs/superpowers/specs/2026-12-22-dependency-upgrades-design.md`

## Global Constraints

- Prefix **every** shell command with `nvm use &&` from the repo root (shell default Node is 18).
- Local Node must be >=24.11 (tsup 9); Node 26 from Task 8 on.
- Only package versions published more than 3 days ago: root `.npmrc` `min-release-age=3`. Install with `npm install -E <pkg>@latest` (npm picks the newest tag-eligible version older than 3 days); within a major use `<pkg>@^N`.
- Exact pins (`-E`), same version of a package across all workspaces.
- **Jest stays in website and models (user decision)**, with their `test` scripts and the `@repo/jest-presets` `browser` preset, per `standard-package-scripts` and `jest-shared-presets`. Website `ts-jest` caret is pinned exactly in Tier 1.
- `@types/node`: latest 24.x until Task 8, latest 26.x from Task 8.
- TypeScript 7 out of scope (typescript-eslint <6.1, ts-jest <7).
- If a package's newest eligible version is incompatible with the rest of its step, stop at the highest compatible version and record it in the PR description; no workarounds.
- Safety-net checks run locally only; workflows are not changed to run them.
- `gh stack submit` / any push only after the user confirms (Task 11).
- Repo practices (`AGENTS.md`, `docs/practices/`): branch names lowercase letters/digits/hyphens only (they become App Engine versions); commit messages imperative, capitalised, no prefix, no trailing period.
- **One dependency per commit, titled `Upgrade <package>`** (across all workspaces using it). Exception (user decision): packages that only work together get one commit named after the main package, companions listed in the body: `Upgrade react` (react, react-dom), `Upgrade typescript-eslint` (typescript-eslint, @typescript-eslint/parser), `Upgrade jest` (jest, @jest/globals), `Upgrade storybook` (storybook, @storybook/*, eslint-plugin-storybook), `Upgrade eslint` (eslint, @eslint/js, @eslint/compat, globals, eslint-plugin-react-hooks, eslint-plugin-react-refresh, eslint-import-resolver-typescript), `Upgrade vite` (vite, @vitejs/plugin-react, vite-tsconfig-paths), `Upgrade i18next` (i18next, react-i18next, i18next-http-backend). Every commit must pass `npm run verify`.
- When a fact in `AGENTS.md` or `docs/practices/` changes (Node version, tsup target, tests existing), update that doc in the same commit.
- Visual diffs are shown to the user, never auto-accepted.

## Review Focus

1. **Hidden dependency on `uuid`:** api imports `uuid` (`create.ts`, `logger.ts`) but doesn't declare it; it comes transitively from `@google-cloud/datastore` 9, and datastore 11 no longer depends on it. Expected: API keeps generating ids after tier 2 → Task 5 replaces it with `node:crypto` `randomUUID`, pinned by the "POST /survey stores a result retrievable by id" test.
2. **Version isolation in API tests:** every query filters on `process.env.VERSION_NAME`; tests sharing the emulator with a dev run would see foreign data. Expected: tests set a unique `VERSION_NAME` per run → Task 2 test setup.
3. **Results pages with no API:** `/slides/:talk/results/:conv` and `/talks/:talk/:conv/results` call `__API_BASE_URL__` (`http://localhost:5001` from `apps/website/.env`). Expected: verify.sh starts the API, else those pages screenshot an error state and the check fails on console errors → Task 4.
4. **Resume generator doesn't await its PDFs** (`printPdf` loop in `tools/resume-generator/src/generate.ts` calls `printVersion` without `await`). Expected: the PDF check asserts the four files exist after the process exits rather than trusting the exit code → Task 4.
5. **Dark mode in screenshots:** the site uses next-themes with `attribute="class"`; emulating `prefers-color-scheme: dark` only works if no theme is stored. Expected: each capture uses a fresh browser context (empty localStorage) → Task 3 test "dark capture differs from light capture".

---

### Task 0: Baseline and stack setup

**Files:** none committed.

- [ ] **Step 1:** `nvm install 24 && nvm use && node -v` → v24.11 or later (don't change the nvm default alias). `npm config ls -l | grep min-release-age` → the key is listed (this npm supports the option); if not, stop and tell the user.
- [ ] **Step 2:** On `v3`: `nvm use && npm ci && npm run build && npm run typecheck && npm run lint && npm test`; `npm audit --json > /tmp/audit-before.json`. Record pass/fail per command (paste into the safety-net PR description later). A pre-existing failure is noted, not fixed.
- [ ] **Step 3:** `nvm use && gh stack init` then `gh stack add deps-safety-net`.

### Task 1: Release-age rule and npm version

**Files:**
- Modify: `.npmrc` — append `min-release-age=3` (keep the existing `save-exact=true`)
- Modify: `package.json` — `packageManager` → `npm@<version printed by npm -v>`

- [ ] **Step 1:** Write `.npmrc`, update `packageManager`.
- [ ] **Step 2:** Verify: `nvm use && npm config get min-release-age` → `3`. CI's `setup-node` with `24` installs the same latest Node 24 as Task 0, so the npm check from Task 0 covers CI.
- [ ] **Step 3:** Commit: `git add .npmrc package.json && git commit -m "Install only package versions older than 3 days"`

### Task 2: API tests against the Datastore emulator

**Files:**
- Create: `apps/api/src/server.test.ts`
- Create: `apps/api/jest.setup.ts` (env: `DATASTORE_EMULATOR_HOST=localhost:8081`, `DATASTORE_PROJECT_ID=celinelouvet-cv`, `VERSION_NAME=test-${Date.now()}`)
- Modify: `apps/api/package.json` — `jest.setupFiles: ["<rootDir>/jest.setup.ts"]` (keep the standard `test` script)
- Modify: `AGENTS.md` — `npm run test` line: API tests need the emulator (`docker compose up -d datastore-dsui`); drop "there are no tests yet"

**Interfaces:**
- Consumes: `createServer(): Express` from `apps/api/src/server.ts`.
- Produces: `npm test -w api` (requires emulator: `docker compose up -d datastore-dsui`).

- [ ] **Step 1: Write the tests** (supertest on `createServer()`, `@jest/globals`):
  - `GET /test` → 200, text `"Server started"`.
  - `POST /logger` `{message:"hello", metadata:{page:"home"}}` → 201; `{}` → 400.
  - `POST /survey` `{surveyId:"s1", title:"T", values:{q1:"yes"}}` → 201; then `GET /survey/s1` → 200, body array containing `{surveyId:"s1", title:"T", values:{q1:"yes"}}` (name: "POST /survey stores a result retrievable by id").
  - `POST /survey` `{surveyId:"s1"}` → 400.
  - `GET /survey` → 200, array containing the `s1` result.
  - `POST /survey/update` `{}` → 400; `{oldSurveyId:"s1", newSurveyId:"s2"}` → 200, then `GET /survey/s1` → `[]` and `GET /survey/s2` has length 1.
  - Emulator is eventually consistent for non-ancestor queries: poll a GET up to 2 s before asserting (small `waitFor` helper in the test file).
- [ ] **Step 2:** Run without emulator: `nvm use && npm test -w api` → FAIL (connection errors / 500s). Proves the tests hit Datastore for real.
- [ ] **Step 3:** `docker compose up -d datastore-dsui`, then `nvm use && npm test -w api` → PASS. No production code changes expected; if one fails on baseline, stop and report.
- [ ] **Step 4:** Commit: `git add apps/api && git commit -m "Add API tests against the Datastore emulator"`

### Task 3: Screenshot + story checker (`tools/visual-check`)

**Files:**
- Follow `docs/practices/monorepo/` (tools run `node src/run.ts`, `.ts` imports, `node:` built-ins, `parseArgs`, output in `_generated/`; standard config files `eslint.config.mjs`, `tsconfig.json`, `tsconfig.eslint.json`, `turbo.json`; standard scripts) — copy the shape of `tools/resume-generator`.
- Create: `tools/visual-check/package.json` (`name: "@repo/visual-check"`, `type: module`, deps: `puppeteer` same exact version as the generators, `pixelmatch`, `pngjs`; script `check: "node src/run.ts"`, `test: "node --test src/"`)
- Create: `tools/visual-check/src/routes.ts`
- Create: `tools/visual-check/src/stories.ts`
- Create: `tools/visual-check/src/capture.ts`
- Create: `tools/visual-check/src/compare.ts`
- Create: `tools/visual-check/src/run.ts`
- Create: `tools/visual-check/src/compare.test.ts`, `src/routes.test.ts`, `src/capture.test.ts`
- Modify: `.gitignore` — add `tools/visual-check/references/` (`_generated/` already ignored)

**Interfaces (Produces):**
- `routes.ts`: `export const TALK_IDS = ['highway-to-fail','choice-must-go-on','permissions-mysteries']`; `export function websiteRoutes(): string[]` — `/`, `/resume`, `/resume/print/fr`, `/resume/print/en`, `/talks`, `/slides`; per talk: `/talks/<t>`, `/slides/<t>/content`, `/slides/<t>/notes`, `/slides/<t>/print`, `/slides/<t>/print-notes`; per talk with a survey, using its first `conventionId` from `apps/website/src/data/talks/<talk>/survey.fr.ts`: `/talks/<t>/<c>`, `/talks/<t>/<c>/results`, `/talks/<t>/<c>/sankey`, `/slides/<t>/results/<c>`. Hard-coded list (no import from the website).
- `stories.ts`: `export async function storyIds(storybookUrl: string): Promise<string[]>` — reads `${storybookUrl}/index.json`, returns `entries` ids with `type === 'story'`.
- `capture.ts`: `export type CaptureResult = { name: string; errors: string[]; png: Buffer }`; `export async function capture(browser: Browser, url: string, name: string, scheme: 'light'|'dark'): Promise<CaptureResult>` — new incognito context per call, `emulateMediaFeatures` for `prefers-color-scheme`, viewport 1280×800, `goto` with `networkidle0`, collects `pageerror`, `console` type `error`, and any response with status >=400 into `errors`, full-page PNG.
- `compare.ts`: `export function diff(a: Buffer, b: Buffer): { changedPixels: number; diffPng: Buffer | null }` — size mismatch counts as all pixels changed; pixelmatch threshold 0.1.
- `run.ts` CLI (`node:util` `parseArgs`): `--baseUrl` (default `http://localhost:4173`), `--storybookUrl` (default `http://localhost:6007`), `--update` (write references), `--out` (default `_generated`). Names: `route-<slug>-<scheme>.png`, `story-<id>.png` (stories light only; addon-themes default). Writes `_generated/report.md` listing errors and every image with `changedPixels > 0` plus `*-diff.png`. Exit 1 on any `errors`; exit 0 with diffs (they're for the user to review).

- [ ] **Step 1: Write failing tests** (`node:test` + `node:assert`):
  - `compare.test.ts`: identical 10×10 PNGs → `changedPixels === 0`, `diffPng === null`; one pixel changed → `changedPixels === 1`; 10×10 vs 10×11 → `changedPixels === 110`.
  - `routes.test.ts`: `websiteRoutes()` includes `/`, `/resume/print/en`, `/slides/highway-to-fail/print`, `/talks/highway-to-fail/lyoncraft_2024/results`; no duplicates.
  - `capture.test.ts` (starts a `node:http` server serving three inline pages): page with `console.error('x')` → `errors` non-empty; page with `throw new Error()` → non-empty; page whose background depends on `prefers-color-scheme` → light and dark PNGs differ ("dark capture differs from light capture"); clean page → `errors` empty.
- [ ] **Step 2:** `nvm use && npm install && npm test -w @repo/visual-check` → FAIL (modules missing).
- [ ] **Step 3:** Implement the five modules per the Interfaces above.
- [ ] **Step 4:** `nvm use && npm test -w @repo/visual-check` → PASS.
- [ ] **Step 5:** Commit: `git add tools/visual-check .gitignore package-lock.json && git commit -m "Add screenshot and story checker"`

### Task 4: `verify.sh` orchestration + PDF check + references

**Files:**
- Create: `tools/visual-check/verify.sh` (bash, `set -euo pipefail`, run from repo root, starts with `source ~/.nvm/nvm.sh && nvm use`)
- Modify: root `package.json` — script `"verify": "bash tools/visual-check/verify.sh"`

**Interfaces:**
- Consumes: Task 2 tests, Task 3 `check` script, generators' `resume`/`slides` scripts.
- Produces: `npm run verify [-- --update]`, exit 0 = step is green (visual diffs listed in `tools/visual-check/_generated/report.md`).

Sequence (each failure aborts with a clear message; background processes killed via `trap … EXIT`):
1. `npm ci`; `npm run build`; `npm run typecheck`; `npm run lint`; `npm test -w @repo/eslint-config`; `bash .claude/hooks/lint-edited-file.test.sh` (same as CI).
2. `docker compose up -d datastore-dsui`, wait for `localhost:8081`; `npm test`.
3. Start API: `DATASTORE_EMULATOR_HOST=localhost:8081 DATASTORE_PROJECT_ID=celinelouvet-cv VERSION_NAME=visual PORT=5001 node apps/api/dist/index.cjs &`. Seed one `POST /survey` per talk/convention used in `routes.ts`, with the `surveyId` the website computes (read `useSurveyInfos` in `apps/website/src/hooks` for the format).
4. `npm run preview -w website -- --port 4173 --strictPort &`; `npm run build-storybook -w website -- -o storybook-static` (add `storybook-static/` to `.gitignore`), then from `apps/website`: `npx vite preview --outDir storybook-static --port 6007 --strictPort &`.
5. `npm run check -w @repo/visual-check -- ${UPDATE:+--update}`.
6. PDFs: `npx turbo run resume -- --pageUrl=http://localhost:4173 --out=_generated`; for each talk id `npx turbo run slides -- --pageUrl=http://localhost:4173 --out=_generated <id>`; then assert `tools/resume-generator/_generated/LOUVET_Celine_{FR,EN}.pdf` exist and are >10 kB, and each slides PDF exists in `tools/slides-generator/_generated/`.

- [ ] **Step 1:** Write `verify.sh` and the root script.
- [ ] **Step 2:** `nvm use && npm run verify -- --update` → exit 0, `tools/visual-check/references/` populated (routes ×2 schemes + all ~107 stories), PDFs present. These references are the baseline.
- [ ] **Step 3:** `nvm use && npm run verify` → exit 0, report shows 0 changed images (if a route is flaky — animations, timers like `SlideTimer` — mask it by waiting or disabling animations via `page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}])`, then re-run until two consecutive runs show 0 diffs).
- [ ] **Step 4:** Commit verify.sh, root script, **and the spec + this plan**: `git add tools/visual-check package.json docs/superpowers && git commit -m "Add verify script for dependency upgrades"`

### Task 5: Removals — `deps-removals`

- [ ] **Step 1:** `nvm use && gh stack add deps-removals`.
- [ ] **Step 2:** Replace `import { v4 as uuid } from 'uuid'` with `import { randomUUID } from 'node:crypto'` in `apps/api/src/surveyResults/create.ts` and `apps/api/src/logger.ts`.
- [ ] **Step 3:** `npm uninstall` (with `-w`):
  - website: `react-qr-code react-use-measure concurrently ts-node vite-plugin-dts tslib storybook-dark-mode @eslint/compat @eslint/eslintrc @eslint/js @typescript-eslint/parser eslint-import-resolver-typescript eslint-plugin-import eslint-plugin-import-x eslint-plugin-react-hooks eslint-plugin-react-refresh eslint-plugin-storybook globals`; remove `'storybook-dark-mode'` from `apps/website/.storybook/main.ts`.
  - `@repo/eslint-config`: `eslint-plugin-import eslint-config-turbo`.
  - resume-generator: `commander`.
- [ ] **Step 4:** `nvm use && npm run lint` → PASS. Then try `npm uninstall eslint-import-resolver-typescript -w @repo/eslint-config`; re-run lint; if it fails, reinstall the exact previous version.
- [ ] **Step 5:** `nvm use && npm run verify` → exit 0, 0 changed images (Storybook toolbar has no dark-mode button anymore; story canvases unchanged).
- [ ] **Step 6:** Commit: `git add -A apps packages tools package-lock.json && git commit -m "Remove unused dependencies"` (the uuid swap is its own earlier commit: `Replace uuid with node:crypto randomUUID`).

### Task 6: Tier 1 — patch/minor — `deps-tier-1`

- [ ] **Step 1:** `nvm use && gh stack add deps-tier-1`.
- [ ] **Step 2:** Install with `-E` into every workspace that declares the package: `@fontsource/inter @fontsource/noto-mono @fontsource/nunito @fontsource/pt-sans-narrow @fontsource/the-girl-next-door @types/cors @types/morgan @types/react @types/react-dom cors morgan express zod date-fns next-themes react react-dom @chakra-ui/react supertest ts-jest tsc-alias react-icons react-minimal-pie-chart i18next-browser-languagedetector @eslint/eslintrc eslint-plugin-import-x @typescript-eslint/parser typescript-eslint` at `@latest`; root `prettier turbo` at `@latest`; `@storybook/addon-essentials @storybook/addon-themes @storybook/react-vite @storybook/test storybook` at `@^8`; `@types/node` at `@^24`; `jest @jest/globals` at `@^30` in website only (`Upgrade jest`). Check each landed version is a minor/patch of the old one (else move it to Task 7 and pin `@^<old major>`).
- [ ] **Step 3:** One commit per package (or coupled group, see Global Constraints): install, `nvm use && npm run verify`, commit `Upgrade <package>`. Show the user every changed image (expected: possible small Chakra/React shifts). Fix real breakage; get user OK on intentional diffs, then `npm run verify -- --update`.

### Task 7: Tier 2 — isolated majors — `deps-tier-2`

- [ ] **Step 1:** `nvm use && gh stack add deps-tier-2`.
- [ ] **Step 2:** One commit each, `npm run verify` after each: `commander` (slides-generator); `puppeteer` (resume-generator, slides-generator, visual-check — same version); `@google-cloud/datastore` (api); `react-timer-hook` (website, check `SlideTimer.tsx` against its changelog); `@types/supertest`; `tsup` (api, website, config-eslint, models).
- [ ] **Step 3:** Commit messages: `Upgrade <package>`.

### Task 8: Node 26 — `deps-node-26`

- [ ] **Step 1:** `nvm install 26 && gh stack add deps-node-26`.
- [ ] **Step 2:** Set `26` in `.nvmrc`, `apps/api/.nvmrc`, `apps/website/.nvmrc`, `packages/models/.nvmrc`, `packages/config-eslint/.nvmrc`; `engines.node` → `~26` in root, api, website `package.json`; every `node: [24]` → `node: [26]` in both workflows; `runtime: nodejs24` → `nodejs26` in `.github/actions/turbo-deploy-gae/src/createAppFile.mjs`; tsup `target: 'node24'` → `'node26'` in `apps/api/tsup.config.ts`, `apps/website/tsup.config.ts` (and any other tsup config with a target); `@types/node@^26` in every workspace; `packageManager` → npm bundled with Node 26.
- [ ] **Step 3:** `grep -rn "24" .nvmrc */*/.nvmrc .github package.json apps/*/package.json apps/*/tsup.config.ts` → no Node-24 references left.
- [ ] **Step 4:** Also update Node 24 mentions in `AGENTS.md` and `target: 'node24'` in `docs/practices/monorepo/index.md` + `tsup-config-shape.md`. `nvm use && npm run verify` → exit 0. Commit: `Upgrade Node to 26` (`@types/node` as its own `Upgrade @types/node` commit right after).

### Task 9: Tier 3 — coupled majors — `deps-tier-3`

- [ ] **Step 1:** `nvm use && gh stack add deps-tier-3`.
- [ ] **Step 2:** One commit per group (titles from Global Constraints), in this order, `npm run verify` green before each commit, following each package's migration guide:
  1. `jest @jest/globals` (api, models: 29 → 30; website is already on 30 after Tier 1).
  2. ESLint (also re-run `npm test -w @repo/eslint-config`: the practice-rule tests use ESLint's RuleTester): `eslint @eslint/js @eslint/compat globals eslint-plugin-react-hooks eslint-plugin-react-refresh` (+ `eslint-import-resolver-typescript` if kept) in `@repo/eslint-config`; `eslint` in website/other workspaces that declare it. New lint errors from new rules (react-hooks 7) are fixed in code, not disabled, unless the fix changes behaviour — then ask the user.
  3. Storybook: `storybook @storybook/react-vite @storybook/addon-themes eslint-plugin-storybook` at latest; `npm uninstall @storybook/addon-essentials`, remove it from `.storybook/main.ts`; replace `@storybook/test` imports with the Storybook-11 equivalent (`storybook/test`) and uninstall it. Use `npx storybook@<same version> upgrade` / automigrations if helpful.
  4. Vite: `vite @vitejs/plugin-react vite-tsconfig-paths`.
  5. i18n: `i18next react-i18next i18next-http-backend`.
  6. `react-router`.
- [ ] **Step 3:** After the six commits, `npm run verify` once more and show the user all changed images.

### Task 10: Tier 4 — TypeScript — `deps-tier-4`

- [ ] **Step 1:** `nvm use && gh stack add deps-tier-4`.
- [ ] **Step 2:** `typescript@~6.0` with `-E` in every workspace that declares it; confirm `npm view typescript-eslint peerDependencies` still allows it.
- [ ] **Step 3:** `nvm use && npm run verify` → exit 0. Commit: `Upgrade typescript`.
- [ ] **Step 4:** `nvm use && npm audit --json > /tmp/audit-after.json`; summarise before/after counts for the PR description.

### Task 11: Submit the stack and watch CI

- [ ] **Step 1:** Write each PR description: what changed, versions held back and why, verify result, visual diffs accepted, (safety-net PR) baseline results.
- [ ] **Step 2:** Ask the user: "Want me to run gh stack submit to push the 7 branches and open the stacked PRs on GitHub (this deploys each branch to App Engine)?" — wait for yes.
- [ ] **Step 3:** `nvm use && gh stack submit`; then `gh run watch` each branch's `ci-appengine` run. Fix failures on the lowest failing branch, `gh stack rebase`, `gh stack push`.
- [ ] **Step 4:** Report to the user: PR links, CI status per branch, held-back packages, audit before/after.

## Execution notes (deviations)

- No Docker on the dev machine: `verify.sh` runs the emulator with `docker compose` when available, otherwise Podman (same image).
- The static Storybook build of `v3` crashes in `preview.js` (`Cannot access 'zk' before initialization`) for every story; `verify.sh` uses `storybook dev` instead (pre-existing bug, reported to the user).
- 11 pages log console errors on `v3` (Sankey `NaN`, missing React keys, `clip-path` prop, podcast image `undefined.jpg`). `--update` records each page's errors in `references/errors.json`; later runs fail only on new errors.
- Screenshots: animations and transitions disabled; pages taller than 30,000 px clipped (Chrome refuses ~100k+ px); diffs of 20 px or less are anti-aliasing noise; one capture warms up the Storybook dev server; the API seeds a fresh `VERSION_NAME` per run.
