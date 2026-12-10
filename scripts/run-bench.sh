#!/usr/bin/env bash
# Re-run the benchmark: one fresh Next.js scaffold per (condition, model), generated with opencode.
# Usage:  ROOT=./runs ./run-bench.sh            (needs: node, npm, opencode with the opencode-go provider)
# Skills are fetched into $SKILLS (clone these two repos next to this script, at the commits listed in the README):
#   $SKILLS/anthropics-skills  -> https://github.com/anthropics/skills            @ c82f95bc9d46711013adb11f692bcd915f559ce0
#   $SKILLS/taste-skill        -> https://github.com/Leonxlnx/taste-skill          @ v2.5.1
set -uo pipefail
ROOT="${ROOT:-$PWD/runs}"; SKILLS="${SKILLS:-$PWD/skills-src}"; VARIANT="${VARIANT:-high}"; TIMEOUT_MIN="${TIMEOUT_MIN:-120}"
MODELS="${MODELS:-opencode-go/deepseek-v4.1-flash opencode-go/muse-ember-1.1-free}"
BASE="I want you to design the landing page for a note-taking application as essentially a second brain. You should design five iterations and each of them should be accessible within the /1, /2, /3, /4, and /5 pages. And then you should add a little button that lets me switch between them easily."
# Run no-skills with the host's global skills switched off, or the model may find skills you did not intend:
export OPENCODE_DISABLE_CLAUDE_CODE_SKILLS=1
mkdir -p "$ROOT"
run() {  # condition model port
  cond=$1; model=$2; port=$3; dir="$ROOT/$cond/${model//\//_}"
  [ -d "$dir" ] && { echo "skip $dir"; return; }
  npx --yes create-next-app@latest "$dir" --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --disable-git --yes >/dev/null 2>&1 || return
  case $cond in
    no-skills) prompt="$BASE Use port $port if needed.";;
    frontend-design) mkdir -p "$dir/.agents/skills"; cp -r "$SKILLS/anthropics-skills/skills/frontend-design" "$dir/.agents/skills/frontend-design"
                     prompt="Using frontend-design skill, $BASE Use port $port if needed.";;
    taste-v2) mkdir -p "$dir/.agents/skills"; cp -r "$SKILLS/taste-skill/skills/taste-skill" "$dir/.agents/skills/design-taste-frontend"
              prompt="Using design-taste-frontend skill, $BASE Use port $port if needed.";;
  esac
  start=$(date +%s)
  ( cd "$dir" && timeout "${TIMEOUT_MIN}m" opencode run --standalone --model "$model#$VARIANT" --auto --format json "$prompt" >opencode-events.jsonl 2>opencode-stderr.log )
  secs=$(( $(date +%s) - start ))
  ( cd "$dir" && npm run build >build.log 2>&1 ) && build=yes || build=no
  echo "$cond $model ${secs}s build=$build"
}
# Keep concurrency low: each run spawns installs, builds and dev servers (a 6-way parallel launch ran a 15 GB machine out of memory).
port=3391
for cond in no-skills frontend-design taste-v2; do for m in $MODELS; do run $cond $m $port; port=$((port+1)); done; done
