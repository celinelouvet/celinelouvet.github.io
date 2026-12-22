#!/usr/bin/env bash
# Claude Code PostToolUse hook: lints the file Claude just wrote or edited and
# hands ESLint's problems back to Claude as additional context.
# Never blocks: on any failure or missing tool it exits 0 with no output.

set +e

project_dir="${CLAUDE_PROJECT_DIR:-}"
[ -n "$project_dir" ] && [ -d "$project_dir" ] || exit 0
command -v jq >/dev/null 2>&1 || exit 0

file=$(jq -r '.tool_input.file_path // empty' 2>/dev/null)
[ -n "$file" ] && [ -f "$file" ] || exit 0

case "$file" in
  *.ts | *.tsx | *.mts | *.mjs) ;;
  *) exit 0 ;;
esac

# Only files inside the project (compare physical paths).
project_real=$(cd "$project_dir" && pwd -P) || exit 0
file_dir_real=$(cd "$(dirname "$file")" && pwd -P) || exit 0
file_real="$file_dir_real/$(basename "$file")"
case "$file_real" in
  "$project_real"/*) ;;
  *) exit 0 ;;
esac

# Node 24 via nvm (the default Node may be older).
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$NVM_DIR/nvm.sh" >/dev/null 2>&1
  cd "$project_real" && nvm use >/dev/null 2>&1
fi

# Nearest package owning an ESLint config.
pkg_dir="$file_dir_real"
while [ "$pkg_dir" != "$project_real" ] && [ "$pkg_dir" != "/" ]; do
  [ -f "$pkg_dir/package.json" ] && [ -f "$pkg_dir/eslint.config.mjs" ] && break
  pkg_dir=$(dirname "$pkg_dir")
done
[ -f "$pkg_dir/package.json" ] && [ -f "$pkg_dir/eslint.config.mjs" ] || exit 0

eslint_bin=""
for candidate in "$pkg_dir/node_modules/.bin/eslint" "$project_real/node_modules/.bin/eslint"; do
  if [ -x "$candidate" ]; then
    eslint_bin="$candidate"
    break
  fi
done
[ -n "$eslint_bin" ] || exit 0

timeout_cmd=""
if command -v timeout >/dev/null 2>&1; then
  timeout_cmd="timeout 30"
elif command -v gtimeout >/dev/null 2>&1; then
  timeout_cmd="gtimeout 30"
fi

# FORCE_COLOR (set by CI and some terminals) overrides --no-color.
output=$(cd "$pkg_dir" && FORCE_COLOR=0 $timeout_cmd "$eslint_bin" --no-color --no-warn-ignored --format stylish "$file_real" 2>/dev/null)
[ -n "$output" ] || exit 0
# ESLint crashed or timed out rather than reporting problems.
printf '%s' "$output" | grep -qE '[1-9][0-9]*:[0-9]+ +(error|warning)' || exit 0

relpath="${file_real#"$project_real"/}"
context=$(printf 'ESLint on %s:\n%s\nFix errors now; fix warnings in code you touched.' \
  "$relpath" "$(printf '%s' "$output" | head -c 9000)")

jq -n --arg ctx "$context" \
  '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext: $ctx}}'
exit 0
