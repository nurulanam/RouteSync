# Architecture proposal

No implementation or provider has been selected. Validate this design against volume, latency, geography, budget and compliance requirements before committing.

## Components

- **Next.js + TypeScript:** server-rendered application shell and authenticated operational views. Server-side APIs/BFF validate inputs and enforce authorization. Use a browser-accessible same-origin API; do not expose private backend addresses or secrets.
- **Transactional store:** a relational database such as PostgreSQL for tenants, identities/roles, catalog, orders, payments, vehicles, deliveries, fences, location events and alerts. Spatial extensions may help, subject to hosting and workload.
- **Location ingest:** authenticated source sends timestamped positions over HTTPS or a managed stream. Validate device/tenant identity, ranges, time and payload size; rate-limit and deduplicate where possible.
- **Realtime distribution:** a managed pub/sub or WebSocket/SSE service delivers authorized updates to clients. Specify scaling, reconnect/backfill, freshness and delivery guarantees when choosing a provider. Next.js hosting may not support persistent sockets directly; deploy a separate service or choose managed infrastructure if needed.
- **Maps:** evaluate Leaflet plus an appropriate tile provider versus Mapbox based on licensing, cost, accessibility, coverage, privacy and features. Leaflet is a map library, not a tile service. Keep provider credentials and usage restrictions appropriate for their exposure.
- **Payment:** use a vetted provider's hosted/tokenized flow and signed webhooks. Never store raw card data. PCI scope still needs professional assessment; idempotency and server-side price calculations are essential.

## Location flow

1. A trusted, authenticated device/provider submits a position with source time and event ID where available.
2. Ingest validates, authorizes and persists the event with tenant and vehicle identity. Handle duplicates and out-of-order events explicitly; do not let an older point overwrite a newer latest position.
3. Authorized subscribers receive the current point and connection/freshness status. On reconnect, recover from persisted state rather than assuming no events were missed.
4. A background evaluator processes events against authorized fences. Record deduplicated transitions; define behavior for boundary points, jitter, late events and retries before implementation.
5. Playback reads an authorized, bounded time range of stored points in timestamp order. Missing points are gaps, not proof of a precise traveled path.

## Proposed domain boundaries

Tenant → users/roles and stores; store → products, inventory and orders; order → line items and payment attempts; tenant → vehicles, drivers, deliveries and geofences; vehicle → timestamped position events; geofence transitions → alerts. Association between order and delivery is optional until confirmed. Every query and subscription must enforce tenant and role scope server-side.

## Non-functional decisions to make

Availability and latency targets, throughput, retention/aggregation, geofence evaluation semantics, offline behavior, observability, disaster recovery, deployment topology and provider budgets. Avoid premature claims of exactly-once delivery or instantaneous tracking.
