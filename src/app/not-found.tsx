import { ActionLink } from "../components/ui/ActionLink";
import { EmptyState } from "../components/ui/EmptyState";
import { PageShell } from "../components/ui/PageShell";

export default function NotFound() {
  return (
    <PageShell badge="Page not found">
      <section className="section">
        <EmptyState title="We couldn’t find that page" action={<ActionLink href="/organizations" variant="primary">View organizations</ActionLink>}>
          The page may have moved, or the organization link may no longer be available.
        </EmptyState>
      </section>
    </PageShell>
  );
}
