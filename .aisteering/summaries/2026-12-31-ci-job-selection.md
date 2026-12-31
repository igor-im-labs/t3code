# CI job selection

- Status: `branch`. Commit `e326915788` is on `chore/nightly-upstream-security`.
- PRs with only policy or workflow files run the common checks and skip app jobs. Release workflow changes also run release smoke. Unknown code paths run all jobs. Pushes to `main` and manual runs run all jobs.
- PR server shards skip the two transfer measurement tests. Full runs execute them without cache. The separate client wire measurement step runs only on full runs.
- Regression tests were red before the selector and test exclusion fixes. All five tests pass after the fixes. Oxfmt, actionlint 1.7.12, Agent Steering project check, and `git diff --check` pass.
- Real scenario: On local Node 25.2.1, I ran the composite action shell for a PR event and a manual event. The PR event with policy files selected no app jobs. The manual event selected all app jobs. CLI scenarios for a server change and an unknown path selected the expected gates.
- Hosted CI run `52971005456` passed on commit `b6697c34d5`. `Check` passed. Ghostty, Rust, and native mobile jobs skipped. The PR run produced no transfer measurement artifacts.
