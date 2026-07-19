import { describe, expect, it } from "vitest";
import { seedOrganizations, seedUsers } from "../../db/seed";

describe("seed fixtures", () => {
  it("include a default organization and admin user", () => {
    expect(seedOrganizations).toHaveLength(1);
    expect(seedOrganizations[0]?.slug).toBe("acme-b2b");
    expect(seedUsers).toHaveLength(1);
    expect(seedUsers[0]?.organizationSlug).toBe("acme-b2b");
    expect(seedUsers[0]?.role).toBe("admin");
  });
});
