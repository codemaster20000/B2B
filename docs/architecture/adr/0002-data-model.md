# ADR 0002: Organization and membership data model

## Context

The application needs a minimal multi-tenant data model before feature work expands into accounts, permissions, and operational data.

## Decision

Model `Organization`, `User`, and `Membership` as the first Prisma entities. Organizations own memberships, users can belong to multiple organizations, and membership carries the role.

## Consequences

- The repo has a concrete foundation for auth and authorization work.
- Future product features can attach to organizations without reworking the core data model.
- Prisma migrations can evolve from this baseline as the product grows.