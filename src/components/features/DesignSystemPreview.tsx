import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Checkbox } from "../ui/Checkbox";
import { EmptyState } from "../ui/EmptyState";
import { FormField, getFieldDescribedBy } from "../ui/FormField";
import { Input } from "../ui/Input";
import { PageShell } from "../ui/PageShell";
import { Pill } from "../ui/Pill";
import { Select } from "../ui/Select";
import { TextArea } from "../ui/TextArea";
import { Tabs } from "../ui/Tabs";

export function DesignSystemPreview() {
  const emailHint = "We’ll send an invitation to this address.";
  const emailError = "Enter a valid work email address.";

  return (
    <PageShell badge="Design system">
      <section className="section">
        <div className="hero-copy">
          <Pill>Foundations and primitives</Pill>
          <h1>Build consistent product screens from a small set of accessible parts.</h1>
          <p>
            These examples are live components, not static mockups. Use them as the starting point for the organization
            and member-management flows.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="actions-heading">
        <h2 id="actions-heading">Actions and feedback</h2>
        <div className="preview-stack">
          <div className="preview-actions">
            <Button>Save changes</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="danger">Remove member</Button>
            <Button disabled>Saving changes</Button>
          </div>
          <Alert>Your organization details were saved.</Alert>
          <Alert tone="warning">This member has not accepted their invitation yet.</Alert>
          <Alert tone="danger">We could not remove this member. Try again.</Alert>
        </div>
      </section>

      <section className="section" aria-labelledby="forms-heading">
        <h2 id="forms-heading">Form controls</h2>
        <Card className="preview-card">
          <form className="preview-form">
            <FormField htmlFor="member-email" label="Member email" hint={emailHint}>
              <Input
                aria-describedby={getFieldDescribedBy("member-email", { hint: emailHint })}
                id="member-email"
                name="member-email"
                placeholder="name@company.com"
                type="email"
              />
            </FormField>
            <FormField htmlFor="invalid-member-email" label="Member email" error={emailError}>
              <Input
                aria-describedby={getFieldDescribedBy("invalid-member-email", { error: emailError })}
                aria-invalid="true"
                id="invalid-member-email"
                name="invalid-member-email"
                type="email"
                value="not-an-email"
                readOnly
              />
            </FormField>
            <FormField htmlFor="member-role" label="Role" hint="Roles control what a member can do in this organization.">
              <Select id="member-role" name="member-role" defaultValue="member">
                <option value="admin">Administrator</option>
                <option value="member">Member</option>
              </Select>
            </FormField>
            <FormField htmlFor="invite-message" label="Personal message" hint="Optional; include context for the invitation.">
              <TextArea id="invite-message" name="invite-message" placeholder="Welcome to the team." rows={3} />
            </FormField>
            <Checkbox id="send-copy" name="send-copy">Send me a copy of this invitation</Checkbox>
            <Button type="submit">Send invitation</Button>
          </form>
        </Card>
      </section>

      <section className="section" aria-labelledby="empty-heading">
        <h2 id="empty-heading">Empty states</h2>
        <EmptyState title="No members yet" action={<Button>Invite a member</Button>}>
          Invite a teammate to give them access to this organization.
        </EmptyState>
      </section>

      <section className="section" aria-labelledby="tabs-heading">
        <h2 id="tabs-heading">Tabs</h2>
        <Tabs
          label="Organization workspace sections"
          items={[
            { id: "overview", label: "Overview", content: <p className="tab-copy">View the organization’s key details and activity.</p> },
            { id: "members", label: "Members", content: <p className="tab-copy">Manage membership and roles from one focused workspace.</p> },
            { id: "settings", label: "Settings", content: <p className="tab-copy">Update organization details and notification preferences.</p> }
          ]}
        />
      </section>
    </PageShell>
  );
}
