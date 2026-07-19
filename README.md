# B2B

Production-grade repository scaffold based on the repo blueprint in `production-repo-structure.md`.

## Current state

This workspace now has the initial folder structure, core docs, starter config files, and a Next.js app shell.

## Included so far

- Core project docs under `docs/`
- Source skeleton under `src/`
- Test folders under `tests/`
- CI and deployment placeholders under `.github/workflows/`
- Database and seed placeholders under `db/`
- Executable unit tests for the auth and error helpers
- A first health-check API route plus an integration test for the shared health helper
- An organizations overview page backed by the seeded multi-tenant data
- Prisma is wired as the future data client with `db/schema.prisma` and `src/lib/db.ts`
- The organizations page now prefers Prisma and falls back to seed data when a database is unavailable
- Playwright e2e coverage exists for the home page, organizations page, and health route
- Auth flow and release process docs now reflect the current repo behavior
- Prisma migration workflow is documented in `docs/engineering/prisma-migrations.md` and backed by `db/migrations/`
- Prisma seed execution is wired through `db/seed-run.ts`
- Prisma config now lives in `prisma.config.ts` instead of the deprecated `package.json` Prisma block
- The organizations data is also exposed through `/api/organizations`
- `npm run db:bootstrap` applies migrations and seeds the local database in one step
- Reusable UI primitives now live in `src/components/ui` and feature compositions in `src/components/features`

## Next step

Run the Prisma migration and seed workflow against a live local Postgres instance, or connect the migration commands into deploy automation.
