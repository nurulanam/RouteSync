# Quality and testing strategy

Set numerical performance and coverage targets during discovery. No test infrastructure exists yet.

- **Unit:** money arithmetic using integer minor units or a suitable decimal library; cart/tax rules; GPS validation; freshness; out-of-order events; geofence boundary/jitter/deduplication; playback time calculations.
- **Integration:** database isolation, authorization, ingestion and reconnect/backfill, alert persistence, retention/deletion, payment webhook signature and idempotency, provider errors and retry behavior.
- **End-to-end:** cashier's successful and failed checkout using a payment sandbox; dispatcher map/list, stale/offline state, selection, history playback and fence alerts using explicitly simulated coordinates; role-denied flows.
- **Accessibility:** automated checks plus keyboard-only and screen-reader testing, visible focus, contrast, zoom, reduced motion and non-map access to fleet information. Aim for WCAG 2.2 AA; document findings.
- **Responsive/visual:** test agreed desktop, tablet and phone sizes with realistic dense content, loading, empty, offline, stale and error states; capture screenshots for review.
- **Reliability/security:** load-test expected vehicles, update rates and subscribers; exercise disconnect, duplicated/late points, rate limiting, cross-tenant access, payment retries, backup restoration and failure recovery.

CI should run lint, typecheck and applicable automated tests on each change after the application is scaffolded. Provider tests must use sandbox credentials and never production data.
