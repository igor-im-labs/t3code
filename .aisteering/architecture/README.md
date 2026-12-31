# Architecture Records

Keep one schema-version-3 Markdown architecture record per `architectureId` in this directory. Follow `.aisteering/ARCHITECTURE_PROMOTION.md`; each record cites the approved ADRs/contracts, names one falsifiable thin scenario, and records evidence and readiness dispositions. Omit the maturity field: maturity is derived independently from work mode and delivery state.

Assess the record and inspect gaps without writing:

```bash
agent-steering architecture assess-maturity --project <absolute-project-root> --record <project-relative-architecture-record>
agent-steering architecture maturity-gaps --project <absolute-project-root> --record <project-relative-architecture-record> --target <hypothesis|scenario-proven|production-approved>
```

The gap target selects a stage to analyze; it does not set maturity. Resolve the reported gaps before work that requires that stage.

Preview a mode-only transition with `agent-steering architecture transition --project <absolute-project-root> --record <project-relative-architecture-record> --mode <exploration|experimentation|production|vibe-engineering>`. Add `--apply` to activate the locked profile after eligibility checks. The transition uses assessed maturity and leaves the architecture record unchanged.
