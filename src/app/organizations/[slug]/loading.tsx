import { LoadingState } from "../../../components/ui/LoadingState";
import { PageShell } from "../../../components/ui/PageShell";

export default function OrganizationDetailLoading() {
  return (
    <PageShell badge="Organization">
      <LoadingState label="Loading organization" />
    </PageShell>
  );
}
