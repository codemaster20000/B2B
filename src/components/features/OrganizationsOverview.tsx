import { PageShell } from "../ui/PageShell";
import { Pill } from "../ui/Pill";
import { Card } from "../ui/Card";
import { ActionLink } from "../ui/ActionLink";

type OrganizationSummary = {
  name: string;
  slug: string;
  memberCount: number;
  adminCount: number;
};

type OrganizationsOverviewProps = {
  organizations: OrganizationSummary[];
};

export function OrganizationsOverview({ organizations }: OrganizationsOverviewProps) {
  return (
    <PageShell badge="Organizations">
      <section className="section">
        <div className="hero-copy">
          <Pill>Multi-tenant foundation</Pill>
          <h1>Organizations and membership are now wired into the app.</h1>
          <p>
            This page reads the tenant model and surfaces the organization name, slug, and member counts that the next real
            product screens can build on.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="feature-grid">
          {organizations.map((organization) => (
            <Card key={organization.slug}>
              <h3>{organization.name}</h3>
              <p>Slug: {organization.slug}</p>
              <p>Members: {organization.memberCount}</p>
              <p>Admins: {organization.adminCount}</p>
              <div className="card-action">
                <ActionLink href={`/organizations/${organization.slug}`}>View organization</ActionLink>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
