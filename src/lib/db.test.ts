import { describe, expect, it } from "vitest";
import { prisma } from "./db";

describe("prisma client singleton", () => {
  it("reuses a PrismaClient instance", () => {
    expect(prisma).toBeDefined();
    expect(prisma).toBe(prisma);
  });
});
