# Roadmap

Milestones are sequential planning gates, not estimates or commitments. Scope and ordering depend on the answers in [PRODUCT.md](PRODUCT.md).

## 0. Discovery and product definition — current

- Agree on primary workflow, users, tenant boundaries, markets, providers and success measures.
- Define privacy, payment, retention, offline and operational requirements.
- Approve a design direction and prioritized backlog.
- **Exit:** open decisions assigned owners; MVP and acceptance criteria agreed.

## 1. Foundation

- Scaffold Next.js with TypeScript, linting, formatting, tests, environment validation and CI.
- Establish design tokens, accessible component primitives, responsive application shell and honest sample-data conventions.
- Define authentication, authorization, tenant isolation, migrations and deployment environments.
- **Exit:** tested shell and deployment pipeline; authorized and unauthorized paths verified.

## 2. First end-to-end workflow

Choose POS checkout or fleet visibility based on discovery. For POS, implement catalog → cart → provider-hosted payment → receipt with server-side totals and payment idempotency. For fleet, implement authenticated location ingestion → persisted latest position → authorized live map/list with stale and reconnect states. Use a sandbox/simulator until integrations are approved.
- **Exit:** real end-to-end path works in a test environment, with error paths and auditability tested.

## 3. Fleet playback and geofencing

- Store and retrieve authorized, time-bounded location history; add playback, seek, speed and timestamp controls.
- Define fence geometry and membership; evaluate entry/exit with debounce/deduplication and record alerts. Specify out-of-order event handling and notification delivery semantics.
- Test boundary, GPS jitter, reconnect, no-history, privacy and load cases.
- **Exit:** playback and alerts match recorded events in documented scenarios; retention and access policies enforced.

## 4. Complete agreed POS and delivery workflows

- Add prioritized payment, inventory, refund, receipt, dispatch and order-to-delivery workflows as approved.
- Reconcile payment webhooks and support role-based audit and exception handling.
- **Exit:** agreed business acceptance scenarios pass with provider sandbox and authorized users.

## 5. Production readiness

- Accessibility and security review, performance and failure testing, monitoring, backup/restore exercise, support runbooks, privacy and legal review.
- Pilot with real users; measure task completion, stream freshness and error rates against agreed targets.
- **Exit:** risks accepted by owners, provider contracts in place, rollback and incident plans tested.

## Later candidates

Advanced route optimization, forecasting, multi-region deployment and native driver apps are explicitly uncommitted.
