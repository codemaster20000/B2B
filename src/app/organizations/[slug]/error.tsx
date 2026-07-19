"use client";

import { PageShell } from "../../../components/ui/PageShell";
import { RouteErrorState } from "../../../components/ui/RouteErrorState";

export default function OrganizationDetailError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageShell badge="Organization">
      <RouteErrorState reset={reset} title="We couldn’t load this organization" />
    </PageShell>
  );
}
