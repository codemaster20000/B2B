import { ActionLink } from "../ui/ActionLink";
import { DataTable, type DataTableColumn } from "../ui/DataTable";
import { PageShell } from "../ui/PageShell";
import { Pill } from "../ui/Pill";
import { StatCard } from "../ui/StatCard";
import type { OrganizationDetail } from "../../lib/organizations";

type OrganizationDetailOverviewProps = {
  organization: OrganizationDetail;
};

export function OrganizationDetailOverview({ organization }: OrganizationDetailOverviewProps) {
  const memberColumns: DataTableColumn<OrganizationDetail["members"][number]>[] = [
    {
      header: "Member",
      cell: (member) => <strong>{member.displayName ?? member.email}</strong>
    },
    {
      header: "Email",
      cell: (member) => member.email
    },
    {
      header: "Role",
      cell: (member) => <Pill>{member.role}</Pill>
    }
  ];

  return (
    <PageShell badge="Organization">
      <section className="section organization-header">
        <div className="hero-copy">
          <Pill>Organization workspace</Pill>
          <h1>{organization.name}</h1>
          <p>Manage the people and roles that have access to the {organization.slug} organization.</p>
          <div className="hero-actions">
            <ActionLink href="/organizations">Back to organizations</ActionLink>
          </div>
        </div>
        <aside className="stats-card" aria-label="Organization summary">
          <div className="stats-grid">
            <StatCard value={String(organization.memberCount)} label="members" />
            <StatCard value={String(organization.adminCount)} label="administrators" />
          </div>
        </aside>
      </section>

      <section className="section" aria-labelledby="members-heading">
        <h2 id="members-heading">Members</h2>
        <DataTable
          caption={`Members of ${organization.name}`}
          columns={memberColumns}
          getRowKey={(member) => member.email}
          rows={organization.members}
        />
      </section>
    </PageShell>
  );
}
