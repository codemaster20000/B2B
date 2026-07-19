import { notFound } from "next/navigation";
import { OrganizationDetailOverview } from "../../../components/features/OrganizationDetailOverview";
import { getOrganizationDetail } from "../../../lib/organizations";

type OrganizationDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OrganizationDetailPage({ params }: OrganizationDetailPageProps) {
  const { slug } = await params;
  const organization = await getOrganizationDetail(slug);

  if (!organization) {
    notFound();
  }

  return <OrganizationDetailOverview organization={organization} />;
}
