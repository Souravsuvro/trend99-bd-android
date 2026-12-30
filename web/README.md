# Trend99 BD web storefront preview

React + TypeScript + Vite prototype inside the existing Android repository. All products, prices, and cart state are **demonstration-only**. No backend calls, login, checkout, payment, or order submission. No customer information is collected.

## Local development

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
cd web
npm install
npm run typecheck
npm run build
npm run dev
```

## Next steps

- Replace demonstration catalog with authenticated, RLS-protected read-only Supabase product queries.
- Add tests, API contracts, security review, and localization coverage before checkout.
- Add a pinned lockfile from a verified install before enabling CI or deployment.
- Keep Android and web releases separate. Do not publish this preview as a production store.

Tracked by GitHub issue #6. Requirement REQ-T99-005 is proposed for the engineering register.
