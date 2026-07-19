# Prisma Migrations

## Current workflow

The repo uses Prisma with the schema stored in `db/schema.prisma`, Prisma config in `prisma.config.ts`, and initial migration SQL in `db/migrations/`.

## Local development

1. Start Postgres from `docker-compose.yml`.
2. Run `npm run prisma:migrate:dev` to apply schema changes and generate a new migration.
3. Run `npm run prisma:generate` if the client needs to be refreshed separately.
4. Seed local data with `npm run prisma:seed` after the migration completes, or run `npm run db:bootstrap` to apply migrations and seed in one step.
5. Use `npm run prisma:studio` for local inspection when needed.
6. If Docker is unavailable, you can still run the Prisma commands against any accessible PostgreSQL instance by setting `DATABASE_URL` in `.env`.

## Deployment

- Run `npm run prisma:migrate:deploy` during release automation.
- Keep migrations forward-only in the repo.
- Never edit an already-applied migration; add a new one instead.

## Notes

- The repo keeps seed fixtures in `db/seed.ts` so development can still proceed when no database is running.
- The organizations flow falls back to seed data if Prisma cannot read from the database.
- The executable seed command lives in `db/seed-run.ts` and is configured through Prisma's `seed` hook.
- `docker-compose.yml` includes a Postgres healthcheck so app startup can wait for the database to be ready.
