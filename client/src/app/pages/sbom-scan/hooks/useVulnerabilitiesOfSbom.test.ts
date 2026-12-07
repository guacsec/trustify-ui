import { renderHook } from "@testing-library/react";
import { vi } from "vitest";

import type {
  AnalysisResponseV3,
  AnalysisPurlStatus,
  AdvisoryHead,
  VulnerabilityHead,
} from "@app/client";

import { useVulnerabilitiesOfSbomByPurls } from "./useVulnerabilitiesOfSbom";

const mocks = vi.hoisted(() => ({
  analysisResponse: {} as AnalysisResponseV3,
}));

vi.mock("@app/queries/vulnerabilities", () => ({
  useFetchVulnerabilitiesByPackageIds: () => ({
    analysisResponse: mocks.analysisResponse,
    isFetching: false,
    fetchError: undefined,
  }),
}));

const PURL = "pkg:maven/com.fasterxml.jackson.core/jackson-core@2.17.3";
const CVE = "CVE-2025-52999";

const advisoryHead = (identifier: string): AdvisoryHead => ({
  uuid: `uuid-${identifier}`,
  identifier,
  document_id: identifier,
  title: null,
  published: null,
  modified: null,
  withdrawn: null,
  issuer: null,
  labels: {},
});

const vulnerabilityHead = (
  overrides: Partial<VulnerabilityHead> = {},
): VulnerabilityHead => ({
  identifier: CVE,
  title: "Jackson core: stack overflow on deeply nested input",
  description: null,
  cwes: [],
  base_score: { type: "3.1", severity: "high", score: 7.5 },
  published: null,
  modified: null,
  discovered: null,
  released: null,
  reserved: null,
  withdrawn: null,
  normative: false,
  ...overrides,
});

const purlStatus = (
  advisory: AdvisoryHead,
  overrides: Partial<AnalysisPurlStatus> = {},
): AnalysisPurlStatus => ({
  advisory,
  context: null,
  fixed_versions: [],
  remediations: [],
  scores: [],
  status: "affected",
  version_range: null,
  vulnerability: vulnerabilityHead(),
  ...overrides,
});

const analysis = (statuses: AnalysisPurlStatus[]): AnalysisResponseV3 => ({
  [PURL]: {
    details: [{ ...vulnerabilityHead(), purl_statuses: statuses }],
    warnings: [],
  },
});

describe("useVulnerabilitiesOfSbomByPurls", () => {
  it("keeps a bundle's silence out of the scores it reports", () => {
    // A remediation bundle is reported under the CVE it addresses, but its own scores are
    // empty: the CVE's severity answers for the finding, and no score is invented for the
    // advisory that stated none.
    mocks.analysisResponse = analysis([
      purlStatus(advisoryHead("RHLW-2026-7dcb1a44e2edeb0e"), {
        fixed_versions: ["2.17.3.rhlw-00005"],
      }),
    ]);

    const { result } = renderHook(() =>
      useVulnerabilitiesOfSbomByPurls([PURL]),
    );

    const vulnerability = result.current.data.vulnerabilities[0]!;
    const bundle = vulnerability.advisories.get("RHLW-2026-7dcb1a44e2edeb0e")!;
    expect(bundle.scores).toEqual([]);
    expect(bundle.opinionatedScore).toBeNull();
    expect(bundle.opinionatedExtendedSeverity).toBe("high");

    expect(vulnerability.opinionatedAdvisory.extendedSeverity).toBe("high");
    expect(vulnerability.opinionatedAdvisory.score).toBeNull();
  });

  it("names the advisory that stated a score, not the one that stayed silent", () => {
    mocks.analysisResponse = analysis([
      purlStatus(advisoryHead("RHLW-2026-7dcb1a44e2edeb0e")),
      purlStatus(advisoryHead("GHSA-wfp6-f47h-hxc3"), {
        scores: [
          {
            type: "3.1",
            value: 5.5,
            severity: "medium",
            vector: "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N",
          },
        ],
      }),
    ]);

    const { result } = renderHook(() =>
      useVulnerabilitiesOfSbomByPurls([PURL]),
    );

    const vulnerability = result.current.data.vulnerabilities[0]!;
    expect(vulnerability.opinionatedAdvisory.advisory?.identifier).toBe(
      "GHSA-wfp6-f47h-hxc3",
    );
    expect(vulnerability.opinionatedAdvisory.score?.value).toBe(5.5);
    expect(vulnerability.opinionatedAdvisory.extendedSeverity).toBe("medium");
    // The silent bundle still carries the finding's severity for its own line.
    expect(
      vulnerability.advisories.get("RHLW-2026-7dcb1a44e2edeb0e")
        ?.opinionatedExtendedSeverity,
    ).toBe("high");
  });
});
