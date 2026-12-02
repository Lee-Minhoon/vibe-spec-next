import { describe, expect, it } from "vitest";

import { userUpdateSchema } from "./schemas";

describe("userUpdateSchema", () => {
  it("trims the name", () => {
    const result = userUpdateSchema.parse({
      name: "  Ada Lovelace ",
      role: "admin",
      status: "active",
    });

    expect(result.name).toBe("Ada Lovelace");
  });

  it("reports a blank name with an error code", () => {
    const result = userUpdateSchema.safeParse({
      name: "   ",
      role: "admin",
      status: "active",
    });

    expect(result.error?.issues[0]?.message).toBe("nameRequired");
  });

  it("rejects a role outside the list", () => {
    const result = userUpdateSchema.safeParse({
      name: "Ada",
      role: "owner",
      status: "active",
    });

    expect(result.success).toBe(false);
  });
});
