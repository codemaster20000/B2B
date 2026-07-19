import { describe, expect, it } from "vitest";
import { getFieldDescribedBy } from "./FormField";

describe("getFieldDescribedBy", () => {
  it("links an input to its hint and validation error", () => {
    expect(getFieldDescribedBy("email", { hint: "Use your work address", error: "Enter a valid email" })).toBe(
      "email-hint email-error"
    );
  });

  it("omits the attribute when there is no supporting text", () => {
    expect(getFieldDescribedBy("email", {})).toBeUndefined();
  });
});
