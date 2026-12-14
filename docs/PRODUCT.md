# Product brief

## Intent

Build a modern Next.js point-of-sale experience alongside a real-time fleet and delivery tracker with an interactive map, streaming GPS, route playback, and geofence alerts. The initial request does not establish whether deliveries originate from POS orders or whether the two are independent modules.

## Proposed users and jobs

- **Cashier:** find products, build a cart, take payment through an approved provider, and issue a receipt.
- **Dispatcher:** locate vehicles, identify stale connections and delivery exceptions, inspect routes and respond to alerts.
- **Driver:** receive assigned work and share location with explicit, appropriate controls. A native/mobile app versus web experience is undecided.
- **Manager/admin:** manage access, catalog, locations, reporting, and operational policies as authorized.

## Candidate capabilities

- POS: catalog and search, cart, discounts/tax, payments, receipts, returns, inventory and reports. Final scope and fiscal rules depend on business and market.
- Fleet: list and map of vehicles, last-seen timestamps, live updates, status/connection indicators, historical route playback, configurable geofences and alert history.
- Delivery: assignments, stops, order status and proof of delivery if confirmed. Integration with POS orders is a proposal, not a requirement yet.

## Decisions needed before building

1. Is this primarily a POS with delivery, a fleet tracker with POS, or two modules? Which workflow is first?
2. Business type, geography, currency, tax/fiscal receipt rules, languages, and number of stores/tenants?
3. Who are the users, what roles and permission boundaries are needed, and what devices and screen sizes do they use?
4. How are GPS coordinates supplied (existing provider, driver app, hardware), at what frequency, and with what expected vehicle count and latency?
5. What geofence shapes, entry/exit rules, alert channels, retention period, and consent/visibility policies are required?
6. Which payment provider and hardware? Are offline checkout, refunds, split payments, or cash required? What are the compliance obligations?
7. What order-to-delivery lifecycle, dispatch rules, and external systems must be integrated?
8. Brand assets, visual references, accessibility targets, hosting, budget and delivery milestones?

## Scope boundary

No production credentials, live data, actual payments, location tracking, regulatory compliance, or delivery guarantees exist in this planning phase. Treat all future examples and seeded data as explicitly simulated.
