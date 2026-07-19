import { getOrganizationSummaries } from "../../lib/organizations";
import { OrganizationsOverview } from "../../components/features/OrganizationsOverview";

export default async function OrganizationsPage() {
  const organizations = await getOrganizationSummaries();

  return <OrganizationsOverview organizations={organizations} />;
}
