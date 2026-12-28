# Stack9ja architecture

```text
Marketing Next.js ─┐
                   ├── Fastify /api/v1 ── MySQL (Prisma)
Operations Next.js ┘         ├── Paystack (server-side)
                             └── SMTP (notifications)

packages/catalog ── shared defaults and types used by marketing, API seeding
```

The two frontends are independently deployable and share the same API. Business records and published catalogue values live in MySQL. The shared catalogue package contains seed defaults, not a second runtime database.

## Trust boundaries

- Public visitors can read the published catalogue, submit onboarding, save a private draft token, and check an order using its high-entropy reference.
- Staff authentication uses an HttpOnly session cookie. Each protected API handler checks the active staff account and role permission.
- Payments are initialized and verified by the API. Webhook signatures are checked against the raw request body. Order payment state is changed only by verified server-side results.
- Frontend visibility rules are convenience only; the API performs authorization checks.
- Customer order status lookup is intentionally limited to status, package snapshot, totals and order items. Full customer or payment records remain staff-only.

## Data and lifecycle

`apps/api/prisma/schema.prisma` contains customer, order, onboarding, project, task/activity, payment, subscription, support, notification and audit records. An onboarding submission writes the customer, order, items, submission, optional pending care subscription, and draft conversion in one transaction. Idempotency keys prevent repeat order creation. Payment records use unique provider references and webhook processing updates only pending records.

The initial package and care plan seed is defined once in `packages/catalog`. Admin edits are persisted in the database and returned by the API catalogue route. Migration and seed commands are documented in the root README.

## Current integration boundary

Secure private uploads, customer login, full task/comment editing, reporting exports, automated renewal charging, and end-to-end browser tests still need implementation. The onboarding form does not accept file uploads until private object storage is configured. Care-plan recurring support is manual renewal unless an administrator configures and verifies a supported Paystack plan and payment method.
