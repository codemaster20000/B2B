import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/organizations/:slug", () => {
  it("returns the organization and member list", async () => {
    const response = await GET(new Request("http://localhost/api/organizations/acme-b2b"), {
      params: Promise.resolve({ slug: "acme-b2b" })
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      organization: {
        name: "Acme B2B",
        members: [{ email: "admin@acme.test", role: "admin" }]
      }
    });
  });

  it("returns a documented error for an unknown organization", async () => {
    const response = await GET(new Request("http://localhost/api/organizations/missing"), {
      params: Promise.resolve({ slug: "missing" })
    });

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      code: "ORGANIZATION_NOT_FOUND",
      message: "Organization not found."
    });
  });
});
