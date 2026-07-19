# Design System

## Principles

- Keep primitives small, composable, and free of feature-specific business logic.
- Prefer semantic HTML before adding ARIA attributes.
- Use visible labels and plain, direct interface copy.
- Design for a calm, trustworthy B2B workspace: clear hierarchy, restrained colour, and generous spacing.

## Foundations

The source of truth for visual tokens is `src/styles/tokens.css`.

| Foundation | Tokens | Use |
| --- | --- | --- |
| Surfaces | `--bg`, `--bg-elevated`, `--surface`, `--surface-strong` | Page, raised panels, and subtle emphasis |
| Text | `--text`, `--muted` | Primary and supporting content |
| Brand | `--accent`, `--accent-strong`, `--accent-soft` | Primary actions and selected states |
| Feedback | `--success`, `--warning`, `--danger` | Status feedback only; never as the only signal |
| Shape | `--radius-md`, `--radius-lg`, `--radius-xl` | Controls, cards, and larger panels |
| Layout | `--space-*`, `--container` | Consistent gaps, padding, and page width |

Typography uses the system sans-serif stack. Use headings to structure content rather than relying on font size alone. Body copy should be readable at the default browser size with a line-height near 1.6.

## Primitives

| Component | Purpose |
| --- | --- |
| `PageShell` / `Brand` | Consistent page frame and product identity |
| `Card` / `StatCard` | Group related content and summarized metrics |
| `Pill` | Compact neutral context label |
| `Button` / `ActionLink` | In-page actions and navigation respectively |
| `Input` / `Select` / `TextArea` / `Checkbox` / `FormField` | Accessible form controls with label, hint, and error support |
| `Alert` | Success, warning, and error feedback with an announced status |
| `EmptyState` | Useful, actionable no-data state |
| `DataTable` | Responsive semantic table for dense, comparable record data |
| `Tabs` | Keyboard-accessible navigation between related, in-page sections |

## Interaction states

Every interactive primitive must support default, hover, keyboard focus, disabled, and error states where applicable. Focus is always visible through `:focus-visible`; do not remove browser focus without a replacement. Motion is limited to short transitions and is disabled for users who request reduced motion.
