import { describe, expect, it } from "vitest";

import { resolveErrorCode } from "./error-code";

const codes = ["nameRequired", "unknown"] as const;

describe("resolveErrorCode", () => {
  it("returns a message that is a known code", () => {
    expect(resolveErrorCode(codes, "nameRequired", "unknown")).toBe(
      "nameRequired",
    );
  });

  it("falls back for a message that is not a code", () => {
    expect(resolveErrorCode(codes, "Invalid input", "unknown")).toBe("unknown");
  });

  it("falls back when there is no message", () => {
    expect(resolveErrorCode(codes, undefined, "unknown")).toBe("unknown");
  });
});
