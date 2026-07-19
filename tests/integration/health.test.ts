import { describe, expect, it } from "vitest";
import { createHealthStatus } from "../../src/lib/health";

describe("createHealthStatus", () => {
  it("returns a healthy status payload", () => {
    const status = createHealthStatus("b2b");

    expect(status.ok).toBe(true);
    expect(status.service).toBe("b2b");
    expect(new Date(status.timestamp).toString()).not.toBe("Invalid Date");
  });
});
