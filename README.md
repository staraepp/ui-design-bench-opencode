# Skill Bench — design skills on opencode

A small, independent dashboard comparing what two models ship from one prompt under three conditions. Not affiliated with, derived from, or containing code from WhichAI.dev or its repository.

Open `index.html` in a browser (data is inline; no server needed) to browse screenshots of every page, run times and edit counts.

## Setup
- **Task:** one prompt (see `prompts/`), five landing-page directions for a "second brain" note app, with a switcher between them, built as a Next.js app.
- **Harness:** opencode 2.4.5, `opencode run --standalone`, reasoning variant `high`, one attempt per cell.
- **Models:** `opencode-go/deepseek-v4.1-flash`, `opencode-go/muse-ember-1.1-free`
- **Conditions:** no skill; Anthropic `frontend-design` (anthropics/skills @ `c82f95b`, Apache-2.0); taste-skill v2 (`design-taste-frontend`, taste-skill @ `f6b7657`, MIT).

## Results
| Condition | Model | Time | Build | Pages |
|---|---|---|---|---|
| No skill | DeepSeek V4.1 Flash | 2h 0m (hit my 2h limit) | pass | 5/5 |
| No skill | Muse Ember 1.1 Free | 107 s | pass | 5/5 |
| frontend-design | DeepSeek V4.1 Flash | 1833 s | pass | 5/5 |
| frontend-design | Muse Ember 1.1 Free | 146 s | pass | 5/5 |
| taste-skill v2 | DeepSeek V4.1 Flash | 6584 s | pass | 5/5 |
| taste-skill v2 | Muse Ember 1.1 Free | 587 s | pass | 5/5 |

## Caveats
- One attempt per cell, no repeats: differences are anecdotes, not statistics.
- My first no-skills runs were **invalid**: opencode also loads skills from the home directory, and the DeepSeek run called an older `frontend-design` from there. They were discarded and rerun with `OPENCODE_DISABLE_CLAUDE_CODE_SKILLS=1`; the reruns made zero skill calls. Only the clean reruns are shown.
- The clean no-skills DeepSeek run was killed by my 2-hour timeout (exit 124) but had already produced a building 5/5 app, so its time is a ceiling, not a finish time.
- Runs were throttled to low concurrency on one machine, so wall-clock times are not a clean speed comparison.
- Screenshots are 1440px-wide captures; `sites/` holds each generated app's source (no `node_modules`).

## Running a generated site
`cd sites/<condition>/<model> && npm install && npm run build && npm start`

To reproduce the generation, see `scripts/run-bench.sh`.

## Licenses
Skill texts are used under their licenses: see `LICENSES/`. Generated sites are model output.
