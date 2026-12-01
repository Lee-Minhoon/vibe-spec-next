import { describe, expect, it } from "vitest";

import { formatDate } from "./date";

describe("formatDate", () => {
  it("formats a date-only value", () => {
    expect(formatDate("2024-01-15")).toBe("Jan 15, 2024");
  });

  it("keeps the calendar day at year boundaries", () => {
    expect(formatDate("2025-12-31")).toBe("Dec 31, 2025");
    expect(formatDate("2026-01-01")).toBe("Jan 1, 2026");
  });
});
