# Validation

For the fork integration workflow:

- Check `.github/workflows/sync-upstream.yml` with `actionlint` before committing.
- Execute its `gh api` and CI dispatch commands twice with a local GitHub CLI stub. Check the repository, endpoint, branch, and command order.
- Validate that the CI change detector selects a full run for `workflow_dispatch`.
- Run a local Git merge scenario with a fork-only workflow file and a newer upstream commit. Verify that the merge retains both changes. Repeat it.
- After the workflow reaches the default branch, dispatch `Sync upstream` on `main` and inspect its run and the resulting fork branch head. A scheduled run cannot be validated before it occurs.
- Read back the repository security settings and CodeQL default setup state from the GitHub API after enabling them.

For CI job selection:

- Run `node .github/scripts/ci-changes.test.cjs` and `actionlint .github/workflows/ci.yml` before committing.
- Run `.github/scripts/ci-changes.cjs --paths <NUL-separated-path-file>` with a policy-only change, an app change, and an unknown path. Inspect every gate.
- Run the `ci-changes` composite action shell locally for `workflow_dispatch` and verify that it selects every job.
- On a pull request, inspect `Changes`, `Check`, and the selected jobs. A PR with only policy or workflow changes must skip all app jobs. A push to `main` must run all jobs.

Record project-specific automated commands and real-scenario procedures here before reporting implementation complete.

After a clean checkout, run `agent-steering hydrate --profile all` with the explicit project and artifact-source inputs, then run `agent-steering doctor --project <absolute-project-root>`. Require zero findings before relying on locally installed guidance.

For architecture-affecting work, give the exact named plan to the managed `architecture-promotion` skill. Assess the applicable project-owned record and inspect gaps for the stage required by the work:

```bash
agent-steering architecture assess-maturity --project <absolute-project-root> --record <project-relative-architecture-record>
agent-steering architecture maturity-gaps --project <absolute-project-root> --record <project-relative-architecture-record> --target <hypothesis|scenario-proven|production-approved>
```

Both commands are read-only. The gap target is a query, not a maturity assignment. Resolve unmet gates before work that requires them.

Preview the selected work mode with `agent-steering architecture transition --project <absolute-project-root> --record <project-relative-architecture-record> --mode <exploration|experimentation|production|vibe-engineering>`. Add `--apply` to activate its existing locked profile. The transition uses assessed maturity and leaves architecture records unchanged. Verify stale local guidance is absent, `git status --short` has no generated installation changes, and doctor returns zero findings.

Record real-scenario evidence only after the named behavior traverses every required real seam. Include the exact commit, environment, procedure, observed result, and allowed substitutions used.

After evidence changes, run assessment and gap analysis again before work that requires a higher stage. Local tests, builds, merges, deployments, and task status do not determine architecture maturity.
