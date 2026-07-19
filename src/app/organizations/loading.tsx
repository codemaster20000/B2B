import { LoadingState } from "../../components/ui/LoadingState";
import { PageShell } from "../../components/ui/PageShell";

export default function OrganizationsLoading() {
  return (
    <PageShell badge="Organizations">
      <LoadingState label="Loading organizations" />
    </PageShell>
  );
}
