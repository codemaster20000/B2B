import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/organizations", () => {
  it("returns organizations as JSON", async () => {
    const response = await GET();
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(Array.isArray(payload.organizations)).toBe(true);
    expect(payload.organizations[0]).toMatchObject({
      name: "Acme B2B",
      slug: "acme-b2b",
      memberCount: 1,
      adminCount: 1
    });
  });
});
