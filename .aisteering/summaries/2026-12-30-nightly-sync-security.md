# Nightly upstream sync and security setup

- Cloned `igor-im-labs/t3code` and added `pingdotgg/t3code` as the local `upstream` Git remote.
- Initialized the repository authority map with Agent Steering. Project check found no issues. Managed skill initialization could not run because this repository already tracks skills under `.agents/`; those files were preserved.
- Added a nightly and manual upstream merge workflow. It dispatches a full CI run after the merge because GitHub does not run push workflows for changes made with `GITHUB_TOKEN`.
- Enabled Dependabot alerts and security updates, secret scanning with push protection, non-provider patterns and validity checks, and CodeQL default setup on the fork.
- Local checks passed: `actionlint`, two command smoke runs, two fork merge smoke runs, CI dispatch change detection, and `git diff --check`. The upstream fetch succeeded.
- The workflow is on a feature branch in PR #7. It will not run on a schedule until the PR is merged to `main`.
- The first CodeQL setup run had a Java/Kotlin build detection failure. See the matching scratchpad for the coverage decision.
