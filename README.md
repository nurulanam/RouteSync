# RouteSync

Planning workspace for a modern Next.js point-of-sale and real-time fleet and delivery tracker. The relationship between the POS and fleet workflows is a product decision, not yet an implemented feature.

**Status:** interactive POS prototype with local demo data. A Supabase project and POS database foundation exist, but the UI is not connected to them. Real payments, production workflows and fleet tracking are not implemented.

## Start here

- [Product brief and open decisions](docs/PRODUCT.md)
- [Roadmap and acceptance gates](docs/ROADMAP.md)
- [Proposed architecture and data flows](docs/ARCHITECTURE.md)
- [Design direction and UI principles](DESIGN.md)
- [Security, privacy, and operations](docs/SECURITY.md)
- [Quality and testing strategy](docs/TESTING.md)
- [Installed design skills](docs/SKILLS.md)
- [Decision log](docs/DECISIONS.md)

Before implementation, confirm the questions in the product brief. The documents are proposals, not claims that particular providers, regulatory requirements, or features have been approved.

## POS preview

Run `npm install` and `npm run dev`, then open the local Next.js server. The register, search, category filters, cart, demo checkout, session order list, and read-only sample inventory are interactive. Everything is in memory and resets on refresh. Currency is illustrative USD, tax is not configured, stock is sample data and does not decrement, and no real payment is taken. This is a prototype, **not a production-ready POS**.

## Supabase database foundation

The `routesync` project is provisioned in the `arena` organization, Singapore (`ap-southeast-1`), on the free plan. Its POS foundation migration is in `supabase/migrations/20261214054730_pos_foundation.sql` and has been applied to that project. It creates stores, store membership, products, orders and order items with row-level security. Authenticated users can create a store using `create_store(name, currency)`, which atomically creates their owner membership. Members can read their store's records; owners/managers can manage products. There is deliberately no direct client order-write policy or payment integration.

For local configuration, copy `.env.example` to `.env.local` and set the project URL and **publishable** key from the Supabase dashboard. An ignored `.env.local` was configured in this workspace. Never use a secret or service-role key in browser environment variables. The UI still uses sample data and does **not** use Supabase for authentication, products, or orders. Before real transactions, implement and test sign-in, onboarding, membership administration, tenant isolation, secure transactional checkout, stock handling, tax, payments, and auditing.

The project was created with a generated database password; reset it in the Supabase dashboard before direct database access. Do not commit passwords or API secrets. See [database setup](docs/DATABASE.md) for the schema and boundaries.
