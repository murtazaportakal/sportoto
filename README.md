# Weekly Sportoto predictor

Scope: a 15-match Sportoto ticket, 1/X/2 probabilities, system coupons, and historical model tuning. World Cup simulation and player awards are outside the current app. Original research is retained under docs/archive as reference only.

## Commands

- `npm start` — open the local app server at http://localhost:3000. In PowerShell use `npm.cmd start` if execution policy blocks npm.ps1. Requires Node; Python is not needed. Press Ctrl+C to stop.
- `npm ci` — install the locked dependencies (Node 24).
- `npm test` — validate live fixture coverage, controlled 15-match predictions, mappings, model parity, data imports and incomplete-coupon guards without network access.
- `npm run sync` — refresh the official round, standings, optional odds and a diagnostic tuning report.
- `npm run history` — explicitly refresh both historical datasets together; this is separate from the daily sync.
- `npm run tune` — print a tuning report without saving it. The sync saves research candidates to data/tuning_report.json; it does not change data/active_model.json.
- `npm run schedule` — optional Windows Task Scheduler registration; requires administrator access.
- `npm run test:browser` — run rendered Chrome smoke checks against the local server; set CHROME_PATH if needed.
- `npm run research` / `npm run research:final` — freeze a results-only chronological experiment and record its final evaluation once.
- `node walk_forward_evaluation.js` — evaluate expanding-window development folds without touching the final test.
- `node release_gate.js <evidence.json>` — check prospective release requirements; never changes the active model.
- `npm run evidence` — show the original incumbent stream and paired experiments, exclusions, pauses and progress toward the 500-match/100-per-league requirements. Thresholds alone do not authorize promotion; comparison results and review are also required.
- `npm run evaluate:paired` — replay and score the frozen prospective comparison; produces evidence in the format consumed by release_gate.js.
- `npm run evaluate:paired -- data/evaluation/paired/composite-v2-vs-baseline-v1` — report accuracy and log loss for the active model and the original baseline-v1 on the same prospectively recorded fixtures. Each sync captures eligible pre-kickoff forecasts and polls confirmed results.

After pulling the repository, run `npm ci` to install dependencies, `npm run sync` to refresh the data, and `npm start` to open the local app. Opening index.html directly can prevent data updates from loading. The local server exposes only browser assets, serves the saved preview with the published model, and reads current source files on refresh.

The match guide supports English/Turkish, team search, mobile match cards and a ticket shortcut. Coverage, selection style, entered column price and language are saved on the device. Ticket cost is an estimate based on your entered price. Copy or download the generated ticket; the app does not submit it. Model diagnostics are optional under About. Interface changes do not alter the frozen forecast experiment.

## Data flow and endpoints

| Source | Consumer | Purpose / outputs |
| --- | --- | --- |
| `webapi.sportoto.gov.tr/api/GameRound` | auto_sync.js | Find the latest published round |
| `webapi.sportoto.gov.tr/api/GameMatch/GetGameMatches/` | auto_sync.js | Write 15 fixtures and the round heading |
| `site.web.api.espn.com/apis/v2/sports/soccer/{league}/standings` | auto_stats_update.js | Refresh team statistics for supported leagues in data/sportoto_data.js |
| `site.web.api.espn.com/apis/v2/sports/soccer/uefa.nations/standings` | auto_stats_update.js | Current Nations League national-team statistics with labelled generic priors |
| `match.uefa.com/v5/matches?competitionId=2014&seasonYear={year}` | verified_kickoffs.js | Independently match national fixtures and preserve explicit UTC kickoff evidence |
| `site.api.espn.com/apis/site/v2/sports/soccer/{league}/scoreboard?dates={YYYYMMDD}` | club_kickoffs.js | Club UTC matching using team identities, available ESPN IDs, home/away, league and date |
| `api.the-odds-api.com/v4/sports/soccer/soccer_turkey_super_league/odds/` | auto_sync.js | Optional implied-probability refresh, enabled only by ODDS_API_KEY |
| `raw.githubusercontent.com/openfootball/football.json/master/{season}/tr.1.json` | fetch_historical_data.js | Explicit historical import for 2024-25 and 2020-21; writes historical_matches.json and historical_data.js |
| `fonts.googleapis.com` / `fonts.gstatic.com` | index.css | Display fonts only; no prediction data |

The dashboard fetches data/live.json on opening, every five minutes while visible, and when returning to the tab. This single validated snapshot contains fixtures, statistics and the active model. Bundled scripts provide an explicitly freshness-unverified fallback if the initial request fails. Subsequent failures retain the last successfully loaded snapshot. It does not contact fixture, standings or odds providers directly. team_mapping.js provides shared aliases for all imports. Unknown teams remain visible and block incomplete coupons.

The UI flags snapshots older than 90 minutes. The optional Windows scheduled task runs at 02:00 local time.

## Data quality

ESPN supplies standings statistics. The rating derived from points and goal difference is a heuristic, not official Elo. Inputs unavailable for newly imported teams use existing-dataset medians, recorded in dataQuality.estimatedFields and labelled in the dashboard. Per-team provenance includes source URL, season and retrieval time. Historical tuning scores are fitted results, not held-out estimates of future performance.

## Current status

- The saved round has 15/15 supported fixtures, with national-team standings and independently matched UEFA UTC kickoffs. The first 15 pre-match forecasts are saved. Unavailable composite inputs use explicitly labelled generic priors; national strength across Nations League tiers remains uncalibrated.
- A separately registered prospective experiment has 15 paired records for the same upcoming fixtures. Each contains a newly computed incumbent, frozen shadow candidate, simple standings-rating baseline and uniform reference at one cutoff. The original 15 forecasts are preserved; these are not 30 distinct matches. No results have settled yet.
- The full live sync and regression suite passed locally on 7 November 2026.
- Endpoint cleanup preserves prediction outputs. Obsolete NosyAPI/CollectAPI clients, diagnostic scripts, alternate fixture writers and unused World Cup assets were removed.
- Live odds are optional and were skipped during verification because ODDS_API_KEY was absent.
- NosyAPI is retired at the user's request and is not used by the application. Provider-side revocation was not independently verified.

## Reliability work

See [the implementation status](docs/RELIABILITY_PLAN.md) and [operations runbook](docs/OPERATIONS.md). Implementation includes shared predictions, immutable snapshots and replay, staged sync/rollback, chronological research, calibrated probabilities, baseline comparisons, confidence intervals, release gates and browser checks. National-team coverage and verified UTC matching are operational. Live historical modifiers remain disabled. Sufficient settled prospective evidence remains open; passing tests is not proof of future prediction accuracy.

## Local data updates

Each `npm run sync` can switch the active model between `composite-v2` and `baseline-v1`. The head-to-head must have at least 500 confirmed matches and 100 per included league. The winner must improve log loss over both alternatives, with paired confidence intervals favoring the winner and no regression in pick accuracy, class recall, league log loss, Brier score, or calibration under the selection policy. The sync saves both the previous configuration and the evidence hash under `data/evaluation/model_switches/`. Other experiments follow the reviewed release process.

Sync also trains challengers automatically. It tunes home advantage and draw probability on at least 100 settled pre-kickoff records from eight older rounds and validates on at least 30 records from three later rounds. A challenger with lower validation log loss and at least the same pick accuracy enters a frozen prospective trial. Only that trial can earn an automatic switch under the same evidence rules. Sync runs one trained trial at a time, ends an inconclusive trial after 750 settled matches, and waits for three new eligible rounds before retrying training for the same active model. The current phase and sample counts are in `data/evaluation/training.json`.

The refresh contract is in live_data.js. Sync stages all working outputs, records rollback originals, replaces live.json last and recovers interrupted commits. Existing data remains available after source failure. Its timestamp means last successful refresh, not that every team has current source coverage. See the runbook for filesystem transaction limits and recovery.

The Windows scheduler can optionally refresh the local data once a day. Automation refreshes fixtures/statistics and polls final results for recorded forecasts; it is not a real-time score feed.

## Evaluation records

Sync now preserves provider match IDs, league/round IDs, raw kickoff timestamps and normalized final results. evaluation_records.js saves the first eligible forecast per match without overwriting it. Input snapshots and engine source code are content-addressed; forecasts reference both hashes and contain active parameters and full-precision probabilities. Result observations are separate and corrections append new records. Recorded rounds continue to be polled when they leave the active round; unsettled records do not expire, and settled records are checked for corrections for 30 days. Records are committed by the scheduled workflow but are excluded from the public site package.

Eligibility requires an explicitly timezone-qualified kickoff, capture strictly before kickoff, no known final result, a fresh snapshot, and source timestamps within 48 hours for both teams. Sportoto's raw timestamps have no verified timezone contract. For current national fixtures, verified_kickoffs.js matches the unique UEFA fixture by both team identities, home/away, competition, season and calendar date, and saves UEFA's explicit UTC timestamp and retrieval evidence. Ambiguous, conflicting or unmatched fixtures stay ineligible. The current sync captured 15 forecasts; none is settled yet. Postponement/status conflicts block capture. Unsupported future fixtures remain visible and block incomplete coupons.

## Settlement and postponement safeguards

`npm run evaluate` reports eligible recorded-forecast accuracy, multiclass Brier score, log loss and a uniform-probability reference. Sync saves the report to data/evaluation/report.json. Empty samples produce null metrics and insufficient-evidence status. This report is observational evidence, not a chronological training/validation split or a model promotion decision.

Schedule observations and result revisions are append-only and ordered. Repeated identical observations are deduplicated; A-to-B-to-A corrections remain distinct revisions. Any observed kickoff or team-identity change excludes the original forecast for review, even if later reverted. Unconfirmed/withdrawn finals are not scored and continue to be polled. Recent finals are rechecked for 30 days after their last result observation. Saved input/code hashes, exact prediction replay, timestamps and result consistency are checked before scoring. Chronological results-only replay and grouped intervals are implemented separately from the live model.

Timezone investigation on 7 November 2026: Sportoto's listing/bundle did not establish a timezone contract. The current national fixtures now use independently matched official UEFA timestamps with explicit UTC; no default Sportoto offset was inferred. See kickoffSource on each fixture for the retained evidence.

Regression tests handle unsupported teams explicitly, preserve browser parity, and test sourced identities, UTC matching, ambiguity, conflicts, postponements and frozen paired replay. All twelve Node test files pass locally; browser checks cover desktop/mobile UI, EN/TR, preferences, ticket export and failure states. Passing tests is not evidence of future accuracy. Settlement rejects invalid or non-post-kickoff result/final-confirmation times and verifies saved prediction replay.

See [prospective evaluation and review](docs/PROSPECTIVE_EVALUATION.md) for the immutable experiment, club kickoff coverage, pauses and evidence-bound approvals. The active model stays unchanged until sufficient favorable evidence is reviewed.
