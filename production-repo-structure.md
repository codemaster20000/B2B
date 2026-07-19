# Production-Grade Repository Blueprint
### How a real engineering org (Stripe/Vercel/Linear-style) structures a repo from day one

This isn't a tutorial layout. It's a repo built by twelve disciplines working in parallel, where every file has a clear owner and a clear reason to exist.

---

## PART 1 — File & Folder Catalog

Organized by discipline. Each entry: **Why → Owner → Contents → Interactions**.

### 1. Project Planning & Product

**`/docs/product/PRD.md`**
- *Why:* Single source of truth for what's being built and why. Prevents scope drift.
- *Owner:* Product Manager
- *Contents:* Problem statement, target users, user stories, success metrics, out-of-scope items, open questions.
- *Interacts with:* Feeds `ARCHITECTURE.md` (tech must serve these requirements) and `ROADMAP.md` (features get sequenced from here).

**`/docs/product/ROADMAP.md`**
- *Why:* Sequences work into phases so engineering isn't guessing priority.
- *Owner:* PM + Tech Lead
- *Contents:* Milestones, phase gates, dependencies between features.
- *Interacts with:* Drives `CHANGELOG.md` entries and sprint/issue tracking (Linear/Jira, referenced not duplicated).

**`/docs/product/user-personas.md`**, **`/docs/product/user-flows.md`**
- *Why:* Keeps design and engineering decisions grounded in real user behavior instead of assumption.
- *Owner:* PM + UI/UX Designer
- *Contents:* Persona profiles, journey maps, flow diagrams (can be Mermaid or linked Figma).
- *Interacts with:* Directly informs `ux-writing.md` and component design in `/design-system`.

### 2. Architecture

**`/docs/architecture/ARCHITECTURE.md`**
- *Why:* The technical constitution — what's built with what, and why, so decisions aren't relitigated every sprint.
- *Owner:* Staff Software Architect
- *Contents:* System diagram, tech stack table with justification, data flow, service boundaries, scaling strategy, tradeoffs explicitly stated.
- *Interacts with:* Constrains every folder under `/src`; referenced by onboarding docs.

**`/docs/architecture/adr/000X-title.md`** (Architecture Decision Records, one file per decision)
- *Why:* Captures *why* a decision was made at the time, so it isn't silently reversed by someone who lacks context six months later.
- *Owner:* Staff Architect, but any senior engineer can propose one
- *Contents:* Context, decision, alternatives considered, consequences. Immutable once merged — superseded by a new ADR, never edited.
- *Interacts with:* Linked from `ARCHITECTURE.md`; PRs referencing a major change should cite the relevant ADR.

**`/docs/architecture/system-diagram.md`** (or `.excalidraw` / `.drawio`)
- *Why:* Visual is faster than prose for onboarding and incident response.
- *Owner:* Staff Architect
- *Contents:* Service topology, data stores, external integrations, request flow.

### 3. Design System & UI/UX

**`/docs/design/design-system.md`**
- *Why:* Ensures visual and interaction consistency without engineers re-deciding spacing/color per component.
- *Owner:* UI/UX Designer
- *Contents:* Typography scale, color tokens, spacing scale, elevation, motion principles, component states (hover/focus/disabled/error).
- *Interacts with:* Directly maps to `/src/styles/tokens.*` and `/src/components/ui/*` — design tokens should be code, not just documentation.

**`/docs/design/accessibility-guidelines.md`**
- *Why:* Accessibility retrofits are expensive; baking it in from spec is cheap.
- *Owner:* Accessibility Specialist
- *Contents:* WCAG target level (usually AA), keyboard nav rules, color contrast minimums, screen-reader expectations, focus management patterns.
- *Interacts with:* Enforced via lint rules (`eslint-plugin-jsx-a11y`) and checked in `tests/a11y/*`.

**`/docs/design/ux-writing.md`**
- *Why:* Consistent voice/tone across error messages, empty states, CTAs — otherwise every engineer writes copy differently.
- *Owner:* UI/UX Designer + Technical Writer
- *Contents:* Voice/tone rules, terminology glossary, microcopy patterns for errors/empty states/confirmations.

### 4. API & Data

**`/docs/api/openapi.yaml`** (or `schema.graphql` for GraphQL)
- *Why:* Contract-first development — frontend and backend can build in parallel against an agreed contract, and it auto-generates docs/clients.
- *Owner:* Senior Backend Engineer, reviewed by Tech Lead
- *Contents:* Every endpoint, request/response schemas, auth requirements, error codes.
- *Interacts with:* Source for generated TypeScript types in `/src/types/api.ts`; validated in CI against actual route implementations.

**`/docs/api/error-codes.md`**
- *Why:* Consistent, documented error taxonomy so frontend error handling isn't guesswork.
- *Owner:* Backend Engineer
- *Contents:* Error code, HTTP status, meaning, expected client handling.

**`/prisma/schema.prisma`** or **`/db/schema.sql`** + **`/db/migrations/*`**
- *Why:* Single source of truth for the data model; migrations make schema changes auditable and reversible.
- *Owner:* Backend Engineer
- *Contents:* Tables/models, relations, indexes, constraints. Migration files are timestamped and never edited after merge.
- *Interacts with:* Generates types consumed by `/src/types`; referenced in `ARCHITECTURE.md`.

**`/db/seed.ts`**
- *Why:* Reproducible local/staging environments for the whole team.
- *Owner:* Backend Engineer

### 5. Application Source (`/src`)

```
src/
  app/ or pages/        — routing (framework-dependent)
  components/
    ui/                 — primitive, design-system-driven components
    features/           — feature-specific composed components
  lib/                  — framework-agnostic business logic
  hooks/                — reusable stateful logic
  state/                — global state (store, slices/atoms)
  services/             — API clients, third-party SDK wrappers
  types/                — shared TypeScript interfaces
  utils/                — pure helper functions
  styles/               — design tokens, global CSS
  middleware/           — auth, rate-limiting, request logging
  config/               — env-driven runtime config
```

- **`components/ui/`** — *Owner:* Senior Frontend Engineer. Dumb, reusable, no business logic. Mirrors `design-system.md` 1:1.
- **`components/features/`** — *Owner:* Frontend Engineer. Composed, page-specific, allowed to know about business logic.
- **`state/`** — *Owner:* Frontend Engineer. Why it exists: prevents prop-drilling and keeps data flow predictable at scale (Zustand/Redux/Jotai — documented choice lives in an ADR).
- **`middleware/auth.ts`**, **`middleware/rbac.ts`** — *Owner:* Backend + Security Engineer. Session/token validation, role-based access control. Every protected route passes through here — single enforcement point instead of scattered checks.
- **`lib/errors/`** — *Owner:* Backend Engineer. Custom error classes, centralized error handler that maps internal errors to the `error-codes.md` taxonomy.
- **`lib/logger.ts`** — *Owner:* DevOps/Backend. Structured logging (JSON, correlation IDs) — feeds observability stack, not `console.log` scattered everywhere.

### 6. Testing

```
tests/
  unit/          — pure function & component logic (Vitest/Jest)
  integration/   — API routes + DB interaction
  e2e/           — Playwright/Cypress full user flows
  a11y/          — automated accessibility checks (axe-core)
  performance/   — Lighthouse CI / load test configs
```
- *Owner:* QA Automation Engineer (unit/integration owned jointly with the engineer who wrote the feature — tests aren't QA's job alone).
- *Interacts with:* All run in `.github/workflows/test.yml` on every PR; e2e also gates deploy.

### 7. DevOps, CI/CD, Deployment

**`.github/workflows/ci.yml`**
- *Why:* Automated lint/type-check/test on every push — catches regressions before review.
- *Owner:* DevOps Engineer

**`.github/workflows/deploy.yml`**
- *Why:* Repeatable, auditable deployment — no manual "works on my machine" deploys.
- *Owner:* DevOps Engineer
- *Contents:* Build, test gate, deploy steps per environment (staging/prod), rollback trigger.

**`Dockerfile`**, **`docker-compose.yml`**
- *Why:* Environment parity between dev, CI, and prod.
- *Owner:* DevOps Engineer

**`infra/`** (Terraform/Pulumi if used)
- *Why:* Infrastructure as code — reproducible, reviewable infra changes instead of manual cloud-console clicking.
- *Owner:* DevOps Engineer

**`.env.example`**
- *Why:* Documents every required env var without leaking secrets.
- *Owner:* DevOps, updated by whoever adds a new var.

**`vercel.json` / `netlify.toml` / platform config**
- *Why:* Deployment behavior (redirects, headers, regions) as versioned code.
- *Owner:* DevOps

### 8. Monitoring, Analytics, Performance

**`/docs/ops/monitoring.md`** + `/src/lib/observability/*`
- *Why:* Defines what "healthy" looks like before something breaks, not after.
- *Owner:* DevOps + Performance Engineer
- *Contents:* Error tracking setup (Sentry), uptime checks, alert thresholds, dashboards.

**`/docs/ops/analytics-plan.md`**
- *Why:* Tracks product usage against the metrics defined in `PRD.md` — otherwise analytics events get added ad hoc and become unreliable.
- *Owner:* PM + Frontend Engineer
- *Contents:* Event taxonomy, naming convention, what triggers each event.

**`/docs/ops/performance-budget.md`**
- *Why:* Explicit budgets (bundle size, LCP/TTI targets) prevent slow, silent regression.
- *Owner:* Performance Engineer
- *Contents:* Target metrics, enforcement (bundle analyzer in CI, Lighthouse CI thresholds).

### 9. Security

**`SECURITY.md`**
- *Why:* Tells researchers how to responsibly report vulnerabilities; required by most compliance frameworks.
- *Owner:* Security Engineer

**`/docs/security/threat-model.md`**
- *Why:* Proactively maps attack surface (auth, data exposure, injection points) instead of discovering it via incident.
- *Owner:* Security Engineer
- *Contents:* Assets, trust boundaries, STRIDE-style threat list, mitigations.

**`/docs/security/auth-flow.md`**
- *Why:* Documents session/token lifecycle so auth bugs are diagnosable and reviewable.
- *Owner:* Security + Backend Engineer

### 10. Standards & Workflow

**`CONTRIBUTING.md`**
- *Why:* Onboards new contributors (human or AI) to the actual working conventions.
- *Owner:* Tech Lead
- *Contents:* Branching model, commit message format, PR template expectations, code review checklist.

**`/docs/engineering/coding-standards.md`**
- *Why:* Reduces review friction — style debates settled once, not per PR.
- *Owner:* Tech Lead
- *Contents:* Naming conventions, file organization rules, allowed patterns/anti-patterns.

**`CLAUDE.md`** (or equivalent AI-agent instruction file)
- *Why:* If AI tools are part of the workflow, this is the onboarding doc for them — conventions, "don't touch" zones, test-before-commit rules.
- *Owner:* Tech Lead

**`.github/PULL_REQUEST_TEMPLATE.md`**, **`.github/ISSUE_TEMPLATE/*`**
- *Why:* Structured PRs/issues are faster to review and triage.
- *Owner:* Tech Lead

### 11. Documentation & Release

**`README.md`**
- *Why:* First file anyone reads — must get a new engineer from clone to running app.
- *Owner:* Technical Writer, kept current by whoever changes setup steps.
- *Contents:* Setup, scripts, folder overview, links to deeper docs.

**`CHANGELOG.md`**
- *Why:* Human-readable record of what shipped, for users and for the team.
- *Owner:* Tech Lead / release manager
- *Contents:* Follows Keep a Changelog format, grouped by version.

**`/docs/release/release-process.md`**
- *Why:* Removes "who's allowed to deploy and how" ambiguity.
- *Owner:* DevOps + Tech Lead

**`LICENSE`**
- *Why:* Legal clarity on usage rights.
- *Owner:* PM/legal

---

## PART 2 — Full Folder Tree

```
project-root/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy.yml
│   │   └── security-scan.yml
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── docs/
│   ├── product/
│   │   ├── PRD.md
│   │   ├── ROADMAP.md
│   │   ├── user-personas.md
│   │   └── user-flows.md
│   ├── architecture/
│   │   ├── ARCHITECTURE.md
│   │   ├── system-diagram.md
│   │   └── adr/
│   │       └── 0001-use-postgres.md
│   ├── design/
│   │   ├── design-system.md
│   │   ├── accessibility-guidelines.md
│   │   └── ux-writing.md
│   ├── api/
│   │   ├── openapi.yaml
│   │   └── error-codes.md
│   ├── security/
│   │   ├── threat-model.md
│   │   └── auth-flow.md
│   ├── ops/
│   │   ├── monitoring.md
│   │   ├── analytics-plan.md
│   │   └── performance-budget.md
│   ├── engineering/
│   │   └── coding-standards.md
│   └── release/
│       └── release-process.md
│
├── db/  (or /prisma)
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── infra/
│   └── terraform/ (or pulumi/)
│
├── src/
│   ├── app/                    # routes/pages
│   ├── components/
│   │   ├── ui/
│   │   └── features/
│   ├── lib/
│   │   └── errors/
│   ├── hooks/
│   ├── state/
│   ├── services/
│   ├── types/
│   ├── styles/
│   ├── middleware/
│   └── config/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── a11y/
│   └── performance/
│
├── public/
├── scripts/                    # one-off maintenance/build scripts
│
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── vercel.json                 # or platform-equivalent
├── package.json
├── tsconfig.json
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── SECURITY.md
├── CLAUDE.md
└── LICENSE
```

---

## PART 3 — Prioritization

### Mandatory for every project (no exceptions)
`README.md` · `.gitignore` · `.env.example` · `ARCHITECTURE.md` · `PRD.md` · `openapi.yaml` (or GraphQL schema) · DB schema + migrations · `ci.yml` · `coding-standards.md` · `CONTRIBUTING.md` · `SECURITY.md` · basic `tests/unit` + `tests/integration` · error handling layer (`lib/errors`) · auth middleware if the app has users.

### Optional / scale-dependent
ADRs (invaluable past ~3 engineers, overkill for a solo prototype) · `infra/` Terraform (only once you're managing real cloud infra, not a single Vercel deploy) · `analytics-plan.md` (once product decisions start depending on usage data) · dedicated `performance-budget.md` (once you have real users and real bundle bloat) · `threat-model.md` (mandatory once you handle sensitive data/payments, optional for an internal tool) · `system-diagram.md` (valuable once the system has more than 2-3 services).

### Create at project start (day 0–1)
`README.md`, `.gitignore`, `.env.example`, `PRD.md`, `ARCHITECTURE.md`, initial `ADR-0001`, `design-system.md` skeleton, `openapi.yaml` skeleton, DB schema v1, `ci.yml`, `coding-standards.md`, `CONTRIBUTING.md`, `LICENSE`, `CLAUDE.md`.

### Added as the project grows
`CHANGELOG.md` (once you ship v1), `e2e` tests (once core flows stabilize), `deploy.yml` + `infra/` (once you have a real staging/prod split), `monitoring.md` + observability code (once you have real traffic), `analytics-plan.md`, `performance-budget.md`, `threat-model.md`, `release-process.md` (once more than one person can deploy), additional ADRs (as decisions accumulate — never written retroactively in bulk, always at the moment of the decision).

---

**The core principle:** every file above exists because *without it, a specific kind of mistake becomes likely* — undocumented decisions get reversed, untested auth gets exploited, unmeasured performance silently degrades, unspecified APIs cause frontend/backend drift. Skip files based on actual project size and risk, not out of laziness — a 2-person weekend project doesn't need a threat model, but it still needs a README and an `.env.example` on day one.
