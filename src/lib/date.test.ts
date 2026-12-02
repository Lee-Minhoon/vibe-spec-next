import { describe, expect, it } from "vitest";

import { formatDate } from "./date";

describe("formatDate", () => {
  it("formats a date-only value in English", () => {
    expect(formatDate("2024-01-15", "en")).toBe("Jan 15, 2024");
  });

  it("formats a date-only value in Korean", () => {
    expect(formatDate("2024-01-15", "ko")).toBe("2024.01.15");
  });

  it("keeps the calendar day at year boundaries", () => {
    expect(formatDate("2025-12-31", "en")).toBe("Dec 31, 2025");
    expect(formatDate("2026-01-01", "en")).toBe("Jan 1, 2026");
  });
});
