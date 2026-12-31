# PR transfer report and CI format fix

- The `Thread Transfer Report` workflow comments after a PR CI run. This PR's changed paths made the CI change detector run all tests, including the server transfer benchmarks. The report passed its transfer ceilings.
- CI failed because `AGENTS.md` and `.aisteering/ARCHITECTURE_PROMOTION.md` did not match the pinned Oxfmt 0.81.0 format. The `Check` job reported the Lint failure; it was not a second independent failure.
- Formatted the architecture document with Oxfmt 0.81.0. Kept Agent Steering's exact authority block intact with an Oxfmt range ignore. Oxfmt check, Agent Steering project check, and `git diff --check` passed.
