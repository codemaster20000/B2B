import { describe, expect, it } from "vitest";
import { requireAuth } from "./auth";
import { requireRole } from "./rbac";

describe("auth middleware helpers", () => {
  it("allows an authenticated context", () => {
    const context = { userId: "user-123", roles: ["member"] };

    expect(() => requireAuth(context)).not.toThrow();
  });

  it("rejects missing authentication", () => {
    const context = { userId: null, roles: [] };

    expect(() => requireAuth(context)).toThrow("Unauthorized");
  });

  it("allows a matching role", () => {
    expect(() => requireRole(["admin", "member"], "admin")).not.toThrow();
  });

  it("rejects a missing role", () => {
    expect(() => requireRole(["member"], "admin")).toThrow("Forbidden");
  });
});
