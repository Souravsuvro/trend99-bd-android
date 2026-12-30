# REQ-T99-005: Web storefront foundation

Status: NOT_STARTED (implementation proposed in draft PR; pending register update and review)

## Scope

Build a separate React/TypeScript storefront under `web/` while keeping Android Java code and controlled-response CI untouched. The initial milestone is an offline, accessible catalog/cart demonstration with no real transactions.

## Acceptance

- Web app builds with TypeScript strict mode and Vite.
- Responsive product listing, search, cart quantities, BDT formatting, English/Bangla interface toggle.
- Clear preview notice; no credentials, customer data, production APIs, checkout, or payment.
- Reviewed requirement-register amendment and passing web CI are prerequisites to merge.

## Later milestones (separate PRs)

1. Product data contract, backend RLS and safe staging fixtures.
2. Web CI with locked dependencies and tests.
3. Real catalog and images.
4. Authentication and persistent cart.
5. Server-validated checkout, inventory concurrency and idempotency.
6. Order history, administration and localization quality.
7. Security review, accessibility testing, staging and production deployment.

Do not reinterpret preview-only REQ-T99-001/002 as permission to deploy live services. They require explicit amendment before production work.
