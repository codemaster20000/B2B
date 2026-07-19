import { describe, expect, it } from "vitest";
import { buildOrganizationDetail, buildOrganizationSummaries } from "./organizations";

describe("getOrganizationSummaries", () => {
  it("builds member counts from the seeded tenant data", () => {
    const summaries = buildOrganizationSummaries(
      [
        {
          name: "Acme B2B",
          slug: "acme-b2b"
        }
      ],
      [
        {
          organizationSlug: "acme-b2b",
          role: "admin"
        }
      ]
    );

    expect(summaries).toEqual([
      {
        name: "Acme B2B",
        slug: "acme-b2b",
        memberCount: 1,
        adminCount: 1
      }
    ]);
  });
});

describe("buildOrganizationDetail", () => {
  it("includes members for an organization", () => {
    expect(
      buildOrganizationDetail(
        "acme-b2b",
        [{ name: "Acme B2B", slug: "acme-b2b" }],
        [{ email: "admin@acme.test", displayName: "Admin User", organizationSlug: "acme-b2b", role: "admin" }]
      )
    ).toEqual({
      name: "Acme B2B",
      slug: "acme-b2b",
      memberCount: 1,
      adminCount: 1,
      members: [{ email: "admin@acme.test", displayName: "Admin User", role: "admin" }]
    });
  });

  it("returns null for an unknown organization", () => {
    expect(buildOrganizationDetail("missing", [], [])).toBeNull();
  });
});
