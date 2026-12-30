# REQ-T99-005: Web storefront foundation

Status: PARTIAL (draft PR #7; not ready to merge)

## Scope

Build a separate React/TypeScript storefront under `web/` while keeping Android Java code and controlled-response CI untouched. The initial milestone is an offline, accessible catalog/cart demonstration with no real transactions.

## Acceptance

- [x] React/TypeScript/Vite source and responsive catalog/cart prototype committed (`web/`).
- [x] No credentials, customer data, production APIs, checkout, or payment.
- [x] Web PR workflow added (`.github/workflows/web.yml`), with typecheck, smoke checks, and build. Execution not yet verified.
- [ ] Lockfile committed and workflow switched to `npm ci`.
- [ ] Independent browser, accessibility, and mobile viewport tests.
- [ ] Passing GitHub web and Android checks.
- [ ] Requirement register amended before merge.

## Later milestones (separate PRs)

1. Product data contract, backend RLS and safe staging fixtures.
2. Real catalog and images.
3. Authentication and persistent cart.
4. Server-validated checkout, inventory concurrency and idempotency.
5. Order history, administration and localization quality.
6. Security review, accessibility testing, staging and production deployment.

Do not reinterpret preview-only REQ-T99-001/002 as permission to deploy live services. They require explicit amendment before production work.
