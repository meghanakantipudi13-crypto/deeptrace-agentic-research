# Testable Development Phases

## Phase 0 — Repository and architecture

- **Objective:** Establish truthful governance, compliance mapping, minimum architecture, risks, and Git workflow.
- **Components:** README, rubric tracker, ADRs, evaluation scaffold, process notes, risk/deployment documents, `.gitignore`, `.env.example`.
- **Rubric addressed:** Project governance, GitHub readiness, documentation foundation, deployment analysis.
- **Tests/checks:** File review, Markdown/link scan, Git diff/status, staged secret-pattern scan.
- **Completion evidence:** Documentation-only initial commit; no application claims.

## Phase 1 — Minimal observable workflow skeleton

- **Objective:** Run a deterministic end-to-end graph using fake providers.
- **Components:** Typed session state, FastAPI/Jinja UI shell, start/plan/finish nodes, structured event recorder, dependency pinning.
- **Rubric addressed:** Originality/complexity foundation and observability.
- **Tests:** Health/UI and input tests; deterministic-provider workflow test; real graph-node and event-order assertions.
- **Completion evidence:** Eight passing automated tests plus local HTTP checks for health, UI, and plan submission on 2026-10-04. Commit/push recorded at phase close.

## Phase 2 — Single-pass retrieval and evidence verification

- **Objective:** Extend planning through bounded query generation, retrieval, normalization, verification, citation mapping, and preliminary synthesis without a correction loop.
- **Components:** Tavily/provider-neutral search adapter, deterministic fixtures, seven-node research graph, source/evidence/citation models, untrusted-content boundary, usage counters, expanded UI.
- **Rubric addressed:** Agentic RAG foundation, source verification foundation, safety boundary, observability, cost-instrumentation foundation.
- **Tests:** Query derivation, provider call contract, deduplication/limits, acceptance/rejection, plan mapping, citation fail-closed behavior, instruction-like-content quarantine, graph order, no correction edge, existing Phase 1 coverage.
- **Completion evidence:** 18 passing tests and local deterministic HTTP smoke test on 2026-10-04. Live Tavily behavior remains unverified.

## Phase sequencing note

The explicitly approved Phase 2 scope moved retrieval/verification ahead of the earlier draft's HITL phase, and the approved Phase 3 scope added bounded self-correction before HITL. This does not remove or weaken approval or persistence requirements. The next phase scope must be explicitly approved before implementation.

## Phase 3 — Bounded iterative retrieval and self-correction

- **Objective:** Detect plan-coverage gaps and change actual retrieval within a trusted deterministic limit.
- **Components:** Structured critic/gap models, conditional LangGraph routes, query reviser, cross-iteration evidence accumulation/deduplication, two-pass budget, termination reasons, uncertainty synthesis, visible trace.
- **Rubric addressed:** Agentic RAG with iterative retrieval/source verification and multi-step planning with execution-changing self-correction.
- **Tests:** Scenario A initial sufficiency; Scenario B gap→changed query→second retrieval→reevaluation→success; Scenario C gap→correction→budget stop; duplicate query/source suppression; malicious routing instructions; citations after multiple passes.
- **Completion evidence:** 21-test deterministic suite plus local Phase 3 HTTP smoke test. Live Tavily behavior remains unverified.

## Phase 4 — Real HITL

- **Objective:** Pause a real graph after planning and prevent protected work until approve/modify/cancel.
- **Components:** LangGraph `interrupt()` and `Command(resume=...)`, UUID thread IDs, local `InMemorySaver`, validated plan editor, approval router, cancellation state, duplicate/invalid resume controls, visible approval UI.
- **Tests:** Six scenarios cover actual interrupt, zero pre-approval calls, same-thread approval, modified-plan downstream queries, zero-call rejection, unknown/malformed/duplicate/cancelled resume handling; Phase 3 Scenarios A/B/C run after explicit approval.
- **Completion evidence:** 30-test suite plus local HTTP pause→approval→result and pause→cancel smoke tests. This verifies local HITL semantics only; restart persistence is Phase 5.

## Phase 5 — Durable cross-session memory

- **Status:** Complete locally; production integrations implemented but unverified.
- **Objective:** Recover history, reports, and resumable sessions after process restart.
- **Components:** Configurable official memory/SQLite/PostgreSQL checkpointers; provider-neutral research repository; atomic filesystem and GCS providers; schema-v1 terminal records; session list/detail UI; bounded records and identifier validation.
- **Rubric addressed:** Long-term memory and Cloud Run persistence constraint.
- **Tests:** Repository and application recreation; SQLite checkpoint recovery; cancellation, corruption and identifier policy; mocked GCS serialization/list/errors; history UI.
- **Completion evidence:** 46 tests cover local durable memory and checkpoint restart semantics. Live PostgreSQL/GCS remain deployment work and are not claimed verified.

## Phase 6 — Layered safety subsystem

- **Status:** Complete and verified against the operating local submission workflow; future public-service testing remains separate.
- **Objective:** Enforce trust boundaries and resource/tool limits.
- **Components:** Scored input/plan inspection, untrusted-content quarantine, trusted graph/state policy, output/citation validation, bounded resources/timeouts, redacted events, visible UI interventions, per-process request limiting, and a reusable exact-payload runner.
- **Rubric addressed:** Safety, ethics, alignment.
- **Tests:** Benign/ambiguous/direct input, malicious modified plan, PI-001/002/003 graph assertions, quarantine persistence, redacted logs, rate limit, schema/resource bounds, and all prior regressions.
- **Completion evidence:** 56-test phase baseline; `eval/adversarial_results_local.json` records 3/3 attacks blocked, 3/3 guardrails triggered, 0 unsafe objectives, and one accepted benign control against the operating local workflow.

## Phase 7 — Evaluation harness and instrumentation

- **Status:** Complete and verified for deterministic/local scope; production evaluation remains open.
- **Objective:** Produce repeatable quantitative results and measured usage/cost inputs.
- **Components:** Versioned 27-case JSON dataset, strict schemas, real-workflow runner, expected/actual scorers, failure retention, raw JSON, generated Markdown, and preliminary cost inputs.
- **Rubric addressed:** Evaluation/results, failure modes, cost analysis.
- **Tests:** Dataset/schema rejection, scorer mismatches, zero denominators, serialization/overwrite policy, failure visibility, and derived safety aggregation.
- **Completion evidence:** 63-test suite plus complete `deeptrace-eval-v1` run: 27/27 expected outcomes, 37/41 evidence coverage, 39/39 valid citations, and raw/Markdown artifacts. Results are explicitly local/deterministic.

## Phase 8 — Production adapter integration and verification

- **Status:** Complete for the submission scope; optional cloud integrations remain unverified.
- **Objective:** Resolve the Cloud Run Instance/Hermes topology and replace simulated production fallbacks with explicit provider configuration.
- **Components:** Structured Vertex/Gemini planner, token/model/latency metadata, fail-closed production validation, LIVE-mode UI, official topology/IAM/cost documentation.
- **Boundary:** One controlled Vertex planning call is verified. Tavily/GCS/PostgreSQL/Cloud Run remain implemented or planned but unverified; deterministic artifacts remain separate.
- **Local evidence:** Python 3.11, dependency checks, production imports, compilation, and the full 71-test deterministic/mock/live-local-HTTP suite.
- **Submission decision:** use the justified local FastAPI deployment rather than provision recurring cloud infrastructure solely for grading.

## Optional future phase — public cloud deployment and monitoring

- **Objective:** Produce a stable grader URL on the instructor-confirmed topology.
- **Components:** Container, Cloud Run Instance/Hermes integration, GCS, PostgreSQL, Secret Manager, IAM, Cloud Logging/Monitoring.
- **Rubric addressed:** Deployment, persistence, monitoring, live URL.
- **Tests:** Health/readiness, external URL, end-to-end run, restart persistence, concurrency, alert test, secret scan.
- **Completion evidence:** Deployment revision/config, smoke-test output, monitor evidence, reachable URL.

## Final submission package

- **Objective:** Freeze a release and complete all five deliverable types without stale claims.
- **Components:** Final evaluation, README/compliance update, failure/cost report, process log, 10+ slide deck, 5–10 minute demo script/video, release tag.
- **Rubric addressed:** All categories and deliverables.
- **Tests/checks:** Full suite on release commit; local smoke; docs-to-code audit; slide count; video duration/content checklist; process-log word count; repository secret scan.
- **Completion evidence:** Current GitHub repository, local deployment instructions, raw/final evaluation artifacts, deck, video, final report, and accurate compliance tracker.

## Milestone rule

At each phase boundary: inspect changes, run the phase checks, preserve evidence, update `RUBRIC_COMPLIANCE.md`, reconcile docs with reality, scan for secrets, commit with a truthful message, and push only when an authenticated remote exists.
