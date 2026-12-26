#!/usr/bin/env bash
# Verifies the whole repo after a dependency change: install, build, typecheck,
# lint, tests (API against the Datastore emulator), screenshots of every route
# and story compared to references, and the generated PDFs compared page by page.
#
# Usage (from the repo root): pnpm run verify           compare to references
#                             pnpm run verify --update write new references
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

# shellcheck disable=SC1091
source "${NVM_DIR:-$HOME/.nvm}/nvm.sh"
nvm use >/dev/null

UPDATE=""
if [[ "${1:-}" == "--update" ]]; then UPDATE="--update"; fi

TALK_IDS=(highway-to-fail choice-must-go-on permissions-mysteries)
WEBSITE_URL="http://localhost:4173"
STORYBOOK_URL="http://localhost:6007"
API_URL="http://localhost:5001"
PIDS=()

step() { printf '\n\033[1m[VERIFY] %s\033[0m\n' "$*"; }
fail() { printf '\n\033[31m[VERIFY] FAILED: %s\033[0m\n' "$*" >&2; exit 1; }

# Servers run under pnpm exec and subshells: stop the whole process tree, not just its root.
kill_tree() {
  local child
  for child in $(pgrep -P "$1" 2>/dev/null); do kill_tree "$child"; done
  kill "$1" 2>/dev/null || true
}

cleanup() {
  local status=$?
  for pid in "${PIDS[@]:-}"; do
    [[ -n "$pid" ]] && kill_tree "$pid"
  done
  rm -f apps/website/.storybook/storybook.lock
  exit "$status"
}
trap cleanup EXIT

wait_for() {
  local url="$1" name="$2"
  for _ in $(seq 1 60); do
    curl -s -o /dev/null "$url" && return 0
    sleep 1
  done
  fail "$name did not start ($url)"
}

start_emulator() {
  if curl -s -o /dev/null localhost:8081; then return 0; fi
  if command -v docker >/dev/null; then
    docker compose up -d datastore-dsui
  elif command -v podman >/dev/null; then
    podman start datastore-dsui >/dev/null 2>&1 || podman run -d --name datastore-dsui \
      -p 8081:8081 -p 3000:3000 \
      -e DATASTORE_PROJECT_ID=celinelouvet-cv -e DATASTORE_LISTEN_ADDRESS=0.0.0.0:8081 \
      -e DATASTORE_DATASET=celinelouvet-cv -e DATASTORE_EMULATOR_HOST=localhost:8081 \
      -e PROJECT_ID=celinelouvet-cv docker.io/joemugen/datastore-dsui >/dev/null
  else
    fail "no docker or podman to run the Datastore emulator"
  fi
  wait_for localhost:8081 "Datastore emulator"
}

step "Install"
pnpm install --frozen-lockfile

step "Build, typecheck, lint"
# No turbo cache: a cached build skips the Chakra theme typegen that a fresh install wipes.
pnpm run build --force
pnpm run typecheck
pnpm run lint

step "Tests"
start_emulator
pnpm test
bash .claude/hooks/lint-edited-file.test.sh

step "Start API, website and Storybook"
DATASTORE_EMULATOR_HOST=localhost:8081 DATASTORE_PROJECT_ID=celinelouvet-cv \
  VERSION_NAME="visual-check-$(date +%s)" PORT=5001 node apps/api/dist/index.cjs >/tmp/verify-api.log 2>&1 &
PIDS+=($!)
wait_for "$API_URL/test" "API"
curl -sf -X POST "$API_URL/survey" -H 'content-type: application/json' \
  -d '{"surveyId":"lyoncraft_2024","title":"Highway to fail","values":{"question1":"yes","question2":"no","question3":"yes","question4":"Merci"}}' \
  >/dev/null || fail "could not seed survey results"

(cd apps/website && pnpm exec vite preview --port 4173 --strictPort >/tmp/verify-website.log 2>&1) &
PIDS+=($!)
wait_for "$WEBSITE_URL" "website preview"

# Storybook dev server, not the static build: the static build of v3 crashes in
# preview.js ("Cannot access 'zk' before initialization"), so no story would render.
(cd apps/website && pnpm exec storybook dev --ci --port 6007 --quiet >/tmp/verify-storybook.log 2>&1) &
PIDS+=($!)
wait_for "$STORYBOOK_URL/index.json" "Storybook"

step "Screenshots"
# New errors fail the run, but only after the PDFs are checked too.
SCREENSHOTS_OK=true
(cd tools/visual-check && node src/run.ts --baseUrl "$WEBSITE_URL" --storybookUrl "$STORYBOOK_URL" $UPDATE) ||
  SCREENSHOTS_OK=false

step "PDFs"
rm -rf tools/resume-generator/_generated tools/slides-generator/_generated
(cd tools/resume-generator && node src/run.ts --pageUrl "$WEBSITE_URL" --out _generated)
for language in FR EN; do
  file="tools/resume-generator/_generated/LOUVET_Celine_${language}.pdf"
  for _ in $(seq 1 30); do [[ -s "$file" ]] && break; sleep 1; done
  [[ $(wc -c <"$file" 2>/dev/null || echo 0) -gt 10240 ]] || fail "missing or empty $file"
done
for talk in "${TALK_IDS[@]}"; do
  (cd tools/slides-generator && node src/run.ts --pageUrl "$WEBSITE_URL" --out "_generated/$talk" "$talk") ||
    fail "slides PDF for $talk"
  [[ $(find "tools/slides-generator/_generated/$talk" -name '*.pdf' -size +10k | wc -l) -ge 1 ]] ||
    fail "no slides PDF for $talk"
done

step "PDF pages"
(cd tools/visual-check && node src/pdfCheck.ts $UPDATE) || fail "PDF check"

$SCREENSHOTS_OK || fail "pages with errors (see tools/visual-check/_generated/report.md)"

step "OK — review tools/visual-check/_generated/report.md and pdf-report.md for changes"
grep -A200 '^## Changed images' tools/visual-check/_generated/report.md | head -40
grep -A200 '^## Changed PDF pages' tools/visual-check/_generated/pdf-report.md | head -40
