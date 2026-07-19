import { ActionLink } from "../ui/ActionLink";
import { Card } from "../ui/Card";
import { PageShell } from "../ui/PageShell";
import { Pill } from "../ui/Pill";
import { StatCard } from "../ui/StatCard";

const highlights = [
  {
    title: "Foundation first",
    body: "The repo is organized around product, architecture, design, API, security, and operations so the stack can grow without chaos."
  },
  {
    title: "Clear contracts",
    body: "OpenAPI, database schema, and ADRs are documented up front so frontend and backend work can move in parallel."
  },
  {
    title: "Production posture",
    body: "CI, deploy, security, and observability files exist from day one so every feature lands in a system that can be operated."
  }
];

export function HomeHero() {
  return (
    <PageShell badge="Production repo scaffold in progress">
      <section className="hero">
        <div className="hero-copy">
          <Pill>Built from the repository blueprint</Pill>
          <h1>A repository structure that can survive real product growth.</h1>
          <p>
            This starter lays down the docs, contracts, source layout, tests, and delivery files that a production team
            needs before feature work begins. The next step is to lock the runtime stack and wire the first real domain flow.
          </p>

          <div className="hero-actions">
            <ActionLink href="/docs/product/PRD.md" variant="primary">
              Open PRD
            </ActionLink>
            <ActionLink href="/docs/architecture/ARCHITECTURE.md">Review architecture</ActionLink>
            <ActionLink href="/design-system">View design system</ActionLink>
            <ActionLink href="/organizations">Open organizations</ActionLink>
          </div>
        </div>

        <aside className="stats-card">
          <div className="stats-grid">
            <StatCard value="12" label="disciplines represented in the blueprint" />
            <StatCard value="3" label="validation layers already scoped: docs, source, and delivery" />
            <StatCard value="1" label="clear next decision: finalize the application runtime" />
          </div>
        </aside>
      </section>

      <section className="section">
        <h2>What is already in place</h2>
        <div className="feature-grid">
          {highlights.map((item) => (
            <Card key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
