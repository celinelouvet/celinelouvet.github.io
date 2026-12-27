#!/usr/bin/env bash
# Tests for lint-edited-file.sh. Run from anywhere: bash .claude/hooks/lint-edited-file.test.sh
set -u

HOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(cd "$HOOK_DIR/../.." && pwd)"
HOOK="$HOOK_DIR/lint-edited-file.sh"
FX_DIR="$REPO/apps/website/src/components/features/__fx__"
TMP="$(mktemp -d)"
failures=0

cleanup() { rm -rf "$FX_DIR" "$TMP"; }
trap cleanup EXIT

# run_hook <project_dir> <file_path> → sets $status and $out
run_hook() {
  jq -n --arg f "$2" '{hook_event_name:"PostToolUse",tool_name:"Edit",tool_input:{file_path:$f}}' |
    CLAUDE_PROJECT_DIR="$1" bash "$HOOK" >"$TMP/out" 2>/dev/null
  status=$?
  out=$(cat "$TMP/out")
}

pass() { echo "ok   - $1"; }
fail() { echo "FAIL - $1: $2"; failures=$((failures + 1)); }

expect_empty() { # <name> <project_dir> <file>
  run_hook "$2" "$3"
  if [ "$status" -ne 0 ]; then fail "$1" "exit $status"
  elif [ -n "$out" ]; then fail "$1" "unexpected output: $out"
  else pass "$1"; fi
}

mkdir -p "$FX_DIR"

# bad file → context mentions the practice
printf 'export const useFx = () => 1;\n' > "$FX_DIR/Bad.tsx"
run_hook "$REPO" "$FX_DIR/Bad.tsx"
if [ "$status" -eq 0 ] && printf '%s' "$out" |
  jq -e '.hookSpecificOutput.hookEventName == "PostToolUse" and (.hookSpecificOutput.additionalContext | contains("hook-function-declaration"))' >/dev/null 2>&1; then
  pass "bad file"
else
  fail "bad file" "status=$status output=$out"
fi

# FORCE_COLOR (set by CI) must not colour oxlint's output and hide the problems
FORCE_COLOR=true run_hook "$REPO" "$FX_DIR/Bad.tsx"
if [ "$status" -eq 0 ] && printf '%s' "$out" |
  jq -e '.hookSpecificOutput.additionalContext | contains("hook-function-declaration") and (contains("\u001b[") | not)' >/dev/null 2>&1; then
  pass "bad file with FORCE_COLOR"
else
  fail "bad file with FORCE_COLOR" "status=$status output=$out"
fi

# unused disable directive only → reported
printf '// oxlint-disable-next-line no-debugger\nexport function useFx() {\n  return 1;\n}\n' > "$FX_DIR/Unused.tsx"
run_hook "$REPO" "$FX_DIR/Unused.tsx"
if [ "$status" -eq 0 ] && printf '%s' "$out" |
  jq -e '.hookSpecificOutput.additionalContext | contains("Unused oxlint-disable directive")' >/dev/null 2>&1; then
  pass "unused disable directive"
else
  fail "unused disable directive" "status=$status output=$out"
fi

# clean file → nothing
printf 'export function useFx() {\n  return 1;\n}\n' > "$FX_DIR/Clean.tsx"
expect_empty "clean file" "$REPO" "$FX_DIR/Clean.tsx"

# non-ts file → nothing
expect_empty "non-ts file" "$REPO" "$REPO/README.md"

# outside repo → nothing
printf 'export const useFx = () => 1;\n' > "$TMP/x.ts"
expect_empty "outside repo" "$REPO" "$TMP/x.ts"

# missing file → nothing
expect_empty "missing file" "$REPO" "$FX_DIR/Missing.tsx"

# file ignored by the oxlint config → nothing
expect_empty "ignored file" "$REPO" "$REPO/apps/website/.storybook/main.ts"

# no node_modules → nothing
SKEL="$TMP/skel"
mkdir -p "$SKEL/apps/website/src"
cp "$REPO/apps/website/package.json" "$REPO/apps/website/oxlint.config.ts" "$SKEL/apps/website/"
printf 'export const useFx = () => 1;\n' > "$SKEL/apps/website/src/Bad.tsx"
expect_empty "silent without oxlint" "$SKEL" "$SKEL/apps/website/src/Bad.tsx"

echo
if [ "$failures" -eq 0 ]; then echo "all passed"; else echo "$failures failed"; fi
exit "$failures"
