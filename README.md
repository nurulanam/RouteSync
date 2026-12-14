# RouteSync

Planning workspace for a modern Next.js point-of-sale and real-time fleet and delivery tracker. The relationship between the POS and fleet workflows is a product decision, not yet an implemented feature.

**Status:** interactive POS prototype with local demo data. Supabase, real payments, production workflows and fleet tracking are not connected or implemented.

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

## Supabase setup (not connected yet)

The connected Supabase account returned no projects. Once a project is available, copy `.env.example` to `.env.local` and add its project URL and browser-safe publishable key. `lib/supabase.ts` provides an optional browser client, but the UI does not yet read or write Supabase. Never use a secret or service-role key in browser environment variables. Authentication, schema/migrations, row-level security, server-side authorization, persisted orders, and payment integration still need to be designed and tested before real transactions.
