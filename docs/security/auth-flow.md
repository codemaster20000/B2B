# Auth Flow

## Overview

The application currently uses a lightweight auth boundary in `src/middleware/auth.ts` and `src/middleware/rbac.ts`.

## Authentication boundary

- Request handlers should resolve a user context before any protected action.
- `requireAuth()` rejects requests with no authenticated user identifier.
- The auth layer should keep the user identity separate from authorization decisions.

## Authorization boundary

- `requireRole()` validates the user's organization or platform role against the required role for the action.
- Membership role is the current authorization primitive for multi-tenant access.
- Protected screens and routes should call the authorization boundary close to the action being performed.

## Current implementation notes

- The repo does not yet persist sessions or issue tokens.
- The current middleware helpers are intentionally small so they can be replaced by a real session provider later.
- Once a real identity provider is introduced, keep the same contract shape where possible so protected code paths do not need to change.

## Future additions

- Session lifecycle and expiration rules.
- Token refresh or rotation behavior.
- Organization-scoped role mapping.
- Audit events for sign-in, sign-out, and role changes.
