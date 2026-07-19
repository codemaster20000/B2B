# Release Process

## Release gates

The current repo uses the following gates before a release is considered ready:

1. `npm run typecheck`
2. `npm test`
3. `npm run build`
4. `npm run e2e`

## Release flow

1. Merge the change into the main line after validation passes.
2. Ensure the Prisma schema and generated client are up to date if any data model changed.
3. Confirm the route table still contains the expected public pages and API endpoints.
4. Publish the release notes or changelog entry for the shipped change.

## Rollback guidance

- If the release changes only docs or tests, revert the commit directly.
- If the release changes schema or runtime code, prefer a forward fix that preserves the last known good behavior.
- For data model changes, keep migration scripts reversible and do not edit already-applied migrations.

## Ownership

- Dev and test gates are owned by engineering.
- Release approval is owned by the person responsible for the change and the repo maintainer.
- Production rollbacks should be documented alongside the release that introduced the change.
