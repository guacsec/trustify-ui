import type { BaseScore, Score } from "@app/client";

import { extractSeverityForFinding } from "./model-utils";

const baseScore: BaseScore = { type: "3.1", severity: "medium", score: 6.8 };

const advisoryScore: Score = { type: "4.0", value: 8.7, severity: "high" };

describe("extractSeverityForFinding", () => {
  it("prefers the severity the assessment itself states", () => {
    expect(extractSeverityForFinding([advisoryScore], baseScore)).toBe("high");
  });

  it("falls back to the finding's base severity when the assessment states none", () => {
    // A remediation bundle carries no score of the finding: the finding is
    // described by its own base severity rather than by the bundle's vector.
    expect(extractSeverityForFinding([], baseScore)).toBe("medium");
  });

  it("reports an unknown severity when neither is available", () => {
    expect(extractSeverityForFinding([], null)).toBe("unknown");
    expect(extractSeverityForFinding([])).toBe("unknown");
  });
});
