# POS database foundation

The Supabase project `routesync` was created in the `arena` organization (`ap-southeast-1`, free plan). The migration `supabase/migrations/20261214054730_pos_foundation.sql` was applied remotely with version `20261214054730`. No real business data was seeded.

## Tables and access

- `stores`: name and ISO-style three-letter currency code (actual currency and tax rules remain a business decision).
- `store_members`: user-to-store membership with owner, manager or cashier role.
- `products`: store-scoped SKU, name, category, price in minor units, stock and active status.
- `orders` and `order_items`: store-scoped historical order structures. Composite foreign keys prevent attaching an order line to another store's order or product.

RLS is enabled on all five tables. Authenticated users can call `create_store(name, currency)` to create a store and their owner membership in one transaction. Members may read their store's data; owners may update their store; owners and managers may insert and update products. There is no direct membership management, product deletion or client order writing policy. Orders must eventually be created by a carefully authorized transactional checkout that validates prices, inventory, totals and idempotency. Payment processing is not implemented. No service-role credentials should be placed in the browser.

## Integration status and next steps

The UI still uses in-memory demo data. The `/account` page supports email/password sign-in, registration, store creation and listing through Supabase. There is no member invitation flow, real checkout or inventory synchronization. Email confirmation redirects require deployment-specific Supabase Auth URL configuration. The tables and RLS flags/policy definitions were inspected after migration; automated cross-tenant, role and transaction tests have not yet been implemented. Add those tests, an audited administrative membership flow, stock concurrency, tax rules, and secure payment handling before production use. The `updated_at` product column currently has a creation default only; application code or a future trigger must update it on changes.

Use the dashboard's project URL and publishable key in `.env.local` (see `.env.example`). A generated database password was used during project creation; reset it in the dashboard if direct database access is needed. Keep credentials out of source control. Migration version must match remote migration history; review future migrations and verify security before applying them.
