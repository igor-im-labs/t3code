# Architecture maturity and work modes

## Purpose

Architecture maturity is derived from recorded evidence for one architecture or capability. Work mode controls how the current task proceeds. Delivery state is separate from both: a branch can be merged or deployed while its architecture remains an unproved hypothesis.

The managed `architecture-promotion` skill owns the current gate rubrics, mode classification, and mode-specific implementation guidance. This project owns its approved architecture, named plans, promotion records, validation evidence, and authority configuration.

## Architecture maturity

| Maturity              | Meaning                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `hypothesis`          | A falsifiable architectural claim and its thin scenario are recorded.                                            |
| `scenario-proven`     | One timestamped passing evidence record proves the whole scenario through every required real seam.              |
| `production-approved` | The scenario remains proved and security, failure behavior, migration, rollback, and observability are resolved. |

Stages are cumulative and assessed on each call. The result may decrease when evidence changes. Git, work mode, task tracker, build, deployment, and runtime state do not determine it.

## Work modes

| Mode               | Meaning                                                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `exploration`      | Understand the problem, compare approaches, define claims, or analyze readiness.                                       |
| `experimentation`  | Test a falsifiable claim through the smallest required real scenario and record the result.                            |
| `production`       | Make a production-approved result dependable and safe to operate under project authorities.                            |
| `vibe-engineering` | Work free-wheeling and feedback-first from broad intent while keeping irreversible and production boundaries explicit. |

Modes are not ranks and may change without changing maturity. No mode history is a maturity gate: experimentation is selected only when the current task is an experiment, and a scenario-proven architecture may use it again. Vibe-engineered work may be committed and reviewed, but must transition to production mode before deployment or critical-system dependence. Production mode requires `production-approved` maturity.

## Promotion record

Create one Markdown file per architecture under `.aisteering/architecture/`. Its YAML frontmatter must follow schema version 3:

```yaml
---
schemaVersion: 3
architectureId: orders-v2
architectureRefs:
  - .aisteering/adrs/001-orders-v2.md
hypothesis: A transactional outbox prevents accepted orders from losing their dispatch event.
thinScenario:
  id: accept-and-dispatch-order
  description: Accept one real order, persist it, publish its event, and observe dispatch.
  requiredRealSeams:
    - http-ingress
    - postgres-write
    - broker-publish
    - worker-consume
  allowedSubstitutions:
    - payment-sandbox
  evidence: []
productionReadiness:
  security:
    status: unresolved
  failureBehavior:
    status: unresolved
  migration:
    status: unresolved
  rollback:
    status: unresolved
  observability:
    status: unresolved
---
```

Use a falsifiable `hypothesis`. `requiredRealSeams` names boundaries that evidence must actually traverse. `allowedSubstitutions` may name substitutes only for non-required dependencies.

Each production-readiness gate has one disposition:

- `status: unresolved`
- `status: satisfied` plus a non-empty `evidence` list of project-relative paths
- `status: not-applicable` plus a project-specific `reason`

Existing version-2 architecture records are read without trusting their maturity declaration. To migrate, set schemaVersion to 3 and remove maturity. Preserve all other content. Version-1 architecture records require explicit migration to this shape.

## Validation evidence

Store one timestamped Markdown record per real scenario run under `.aisteering/evidence/`. Evidence records remain schema version 1:

```yaml
---
schemaVersion: 1
evidenceId: orders-v2-scenario-20260829
architectureId: orders-v2
scenarioId: accept-and-dispatch-order
recordedAt: 2026-08-29T19:30:00-05:00
sourceCommit: 0123456789abcdef0123456789abcdef01234567
environment: staging/orders-v2-proof
procedure: Run scripts/validate-orders-v2.sh against the named staging deployment.
result: passed
resultSummary: The accepted order was persisted, published, consumed, and marked dispatched.
realSeams:
  - http-ingress
  - postgres-write
  - broker-publish
  - worker-consume
substitutions:
  - payment-sandbox
---
```

Record observed results only. A plan, unit test, mocked interaction, build, merge, or deployment is not proof unless it actually runs the named scenario through every required real seam.

## Mechanical assessment and work modes

Models query maturity; they never set it. Assess without writing:

```bash
agent-steering architecture assess-maturity \
  --project <absolute-project-root> \
  --record <project-relative-architecture-record>

agent-steering architecture maturity-gaps \
  --project <absolute-project-root> \
  --record <project-relative-architecture-record> \
  --target production-approved
```

Assessment returns the highest cumulatively eligible stage, or null when hypothesis gates fail. Gaps list failed gates through the queried target and explain remediation. No stage setter exists. Invalid records fail schema validation. Evidence truth, approver identity, and freshness against current code remain review responsibilities; the CLI checks structure, identities, seams, substitutions, and referenced files deterministically.

Preview mode activation using the assessment:

```bash
agent-steering architecture transition \
  --project <absolute-project-root> \
  --record <project-relative-architecture-record> \
  --mode <exploration|experimentation|production|vibe-engineering>
```

Add `--apply` to activate the exact locked profile, require zero doctor findings, and reassess inputs. The operation leaves the architecture record unchanged. It rejects `--to` and does not derive catalog, cache, source, target, or provider inputs from a plan. If evidence changes during activation, inspect active profile and assess again. Historical records are never rewritten by assessment or activation.
