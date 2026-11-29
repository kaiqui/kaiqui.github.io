import { describe, expect, it } from "vitest";
import { formatDuration } from "./format";

describe("formatDuration", () => {
  const now = new Date(Date.UTC(2026, 10, 29)); // nov 2026

  it("writes the short form used in the git log", () => {
    expect(formatDuration("2024-07", "2025-11", "pt")).toBe("1a 4m");
    expect(formatDuration("2024-02", "2024-07", "en")).toBe("5m");
  });

  it("writes the long form used in the résumé", () => {
    expect(formatDuration("2024-07", "2025-11", "pt", now, true)).toBe("1 ano e 4 meses");
    expect(formatDuration("2022-05", "2023-07", "pt", now, true)).toBe("1 ano e 2 meses");
    expect(formatDuration("2020-12", "2022-12", "en", now, true)).toBe("2 years");
    expect(formatDuration("2024-02", "2024-03", "en", now, true)).toBe("1 month");
  });

  it("counts an open job up to now", () => {
    expect(formatDuration("2025-11", null, "pt", now, true)).toBe("1 ano");
  });
});
