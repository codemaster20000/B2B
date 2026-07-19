"use client";

import { PageShell } from "../../components/ui/PageShell";
import { RouteErrorState } from "../../components/ui/RouteErrorState";

export default function OrganizationsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageShell badge="Organizations">
      <RouteErrorState reset={reset} />
    </PageShell>
  );
}
