import { renderHook } from "@testing-library/react";
import { vi } from "vitest";

import type {
  AdvisoryHead,
  SbomAdvisory,
  SbomStatus,
  VulnerabilityHead,
} from "@app/client";

import { useVulnerabilitiesOfSbom } from "./useVulnerabilitiesOfSbom";

const mocks = vi.hoisted(() => ({ advisories: [] as SbomAdvisory[] }));

vi.mock("@app/queries/sboms", () => ({
  useFetchSbomsAdvisory: () => ({
    advisories: mocks.advisories,
    isFetching: false,
    fetchError: null,
  }),
}));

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

const sbomStatus = (overrides: Partial<SbomStatus> = {}): SbomStatus => ({
  ...vulnerabilityHead(),
  status: "affected",
  context: null,
  packages: [],
  scores: [],
  fixed_versions: [],
  ...overrides,
});

const sbomAdvisory = (
  identifier: string,
  status: SbomStatus[],
): SbomAdvisory => ({
  ...advisoryHead(identifier),
  status,
});

describe("useVulnerabilitiesOfSbom", () => {
  it("describes a CVE reported only by remediation bundles", () => {
    // Two bundles rebuild the same package for the same CVE and, by design, state no
    // vector of their own: the CVE keeps the severity of its own record.
    mocks.advisories = [
      sbomAdvisory("RHLW-2026-7dcb1a44e2edeb0e", [
        sbomStatus({ fixed_versions: ["2.17.3.rhlw-00005"] }),
      ]),
      sbomAdvisory("RHLW-2026-18cc190ee66fb1ed", [
        sbomStatus({ fixed_versions: ["2.17.3.rhlw-00006"] }),
      ]),
    ];

    const { result } = renderHook(() => useVulnerabilitiesOfSbom("sbom-1"));

    expect(result.current.data.vulnerabilities).toHaveLength(1);
    const vulnerability = result.current.data.vulnerabilities[0]!;
    expect(vulnerability.opinionatedAdvisory.extendedSeverity).toBe("high");
    // The severity crosses over; the score does not, because no bundle stated one.
    expect(vulnerability.opinionatedAdvisory.score).toBeNull();
    expect(vulnerability.advisories.size).toBe(2);

    const summary = result.current.data.summary.vulnerabilityStatus.affected;
    expect(summary.severities).toMatchObject({ high: 1, unknown: 0 });
  });

  it("keeps the severity stated by an assessment that reports the same CVE", () => {
    mocks.advisories = [
      sbomAdvisory("RHLW-2026-7dcb1a44e2edeb0e", [sbomStatus()]),
      sbomAdvisory("GHSA-wfp6-f47h-hxc3", [
        sbomStatus({
          scores: [
            {
              type: "3.1",
              value: 5.5,
              severity: "medium",
              vector: "CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N",
            },
          ],
        }),
      ]),
    ];

    const { result } = renderHook(() => useVulnerabilitiesOfSbom("sbom-1"));

    const vulnerability = result.current.data.vulnerabilities[0]!;
    // The group names the source that stated something, not the silent one.
    expect(vulnerability.opinionatedAdvisory.advisory?.identifier).toBe(
      "GHSA-wfp6-f47h-hxc3",
    );
    expect(vulnerability.opinionatedAdvisory.score?.value).toBe(5.5);
    expect(vulnerability.opinionatedAdvisory.extendedSeverity).toBe("medium");

    const summary = result.current.data.summary.vulnerabilityStatus.affected;
    expect(summary.severities).toMatchObject({ medium: 1, unknown: 0 });
  });

  it("reports an unknown severity when no document describes the CVE", () => {
    mocks.advisories = [
      sbomAdvisory("RHLW-2026-7dcb1a44e2edeb0e", [
        sbomStatus({ base_score: null }),
      ]),
    ];

    const { result } = renderHook(() => useVulnerabilitiesOfSbom("sbom-1"));

    const vulnerability = result.current.data.vulnerabilities[0]!;
    expect(vulnerability.opinionatedAdvisory.extendedSeverity).toBe("unknown");

    const summary = result.current.data.summary.vulnerabilityStatus.affected;
    expect(summary.severities).toMatchObject({ unknown: 1 });
  });
});
