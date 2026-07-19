import { describe, expect, it } from "vitest";
import { buildOrganizationSummaries } from "./organizations";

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
