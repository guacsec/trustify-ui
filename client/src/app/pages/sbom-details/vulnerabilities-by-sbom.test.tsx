import React from "react";
import { MemoryRouter } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import type { GetSbomAdvisoriesData } from "@app/client";

const affectedPurl = "pkg:maven/org.apache.log4j/log4j-core@2.14.1";
const affectedStatus = {
  identifier: "CVE-2024-12345",
  status: "affected",
  packages: [{ purl: [{ purl: affectedPurl, uuid: "uuid-1" }] }],
  fixed_versions: [] as string[],
};

const mockRecommendationsMap = new Map<
  string,
  {
    package: string;
    vulnerabilities: {
      id: string;
      status?: string | null;
      remediations: [];
    }[];
  }[]
>();

const { mockGetSbomAdvisories } = vi.hoisted(() => ({
  mockGetSbomAdvisories: vi.fn(),
}));

vi.mock("@app/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@app/client")>()),
  getSbom: () => ({ data: { name: "test-sbom", described_by: [] } }),
  getSbomAdvisories: mockGetSbomAdvisories,
}));

vi.mock("@app/queries/recommendations", () => ({
  useFetchRecommendations: () => ({
    recommendationsMap: mockRecommendationsMap,
    isFetching: false,
    fetchError: null,
  }),
}));

vi.mock("@app/queries/trustifyInfo", () => ({
  useIsExploitIntelligenceEnabled: () => false,
}));

vi.mock("@app/hooks/domain-controls/useExploitIntelligenceOfSbom", () => ({
  useExploitIntelligenceOfSbom: () => ({
    stateMap: {},
    trackJob: vi.fn(),
  }),
}));

vi.mock("@app/queries/exploit-intelligence", () => ({
  useSubmitExploitAnalysisMutation: () => ({
    mutate: vi.fn(),
    isPending: false,
  }),
}));

vi.mock("@app/components/SbomVulnerabilitiesDonutChart", () => ({
  SbomVulnerabilitiesDonutChart: () => null,
}));

vi.mock("@app/components/WithPackage", () => ({
  WithPackage: ({
    children,
  }: {
    children: (pkg: null, isFetching: boolean) => React.ReactNode;
  }) => <>{children(null, false)}</>,
}));

vi.mock("@app/components/LoadingWrapper", () => ({
  LoadingWrapper: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

import { VulnerabilitiesBySbom } from "./vulnerabilities-by-sbom";

describe("VulnerabilitiesBySbom remediation column", () => {
  const renderComponent = async (
    resolvedStatuses: (typeof affectedStatus)[] = [],
  ) => {
    mockGetSbomAdvisories.mockImplementation(
      ({ query }: GetSbomAdvisoriesData) => ({
        data: [
          {
            identifier: "test-advisory",
            labels: {},
            status: [
              affectedStatus,
              ...(query?.include_resolved ? resolvedStatuses : []),
            ],
          },
        ],
      }),
    );
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <VulnerabilitiesBySbom sbomId="test-sbom-id" />
        </MemoryRouter>
      </QueryClientProvider>,
    );
    await screen.findByRole("link", { name: affectedStatus.identifier });
  };

  beforeEach(() => {
    mockRecommendationsMap.clear();
  });

  /** Verifies the "Remediations" column header renders in the vulnerabilities table. */
  it("renders the Remediations column header", async () => {
    await renderComponent();
    expect(
      screen.getByRole("columnheader", { name: "Remediations" }),
    ).toBeInTheDocument();
  });

  /** Verifies that a CVE row counts packages with recommendations that have Fixed status for the CVE. */
  it("renders count of packages with Fixed recommendations for a CVE row", async () => {
    // Given a recommendation with Fixed status for the affected CVE
    mockRecommendationsMap.set(affectedPurl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [
          { id: "CVE-2024-12345", status: "Fixed", remediations: [] },
        ],
      },
    ]);

    // When rendering the vulnerabilities table
    await renderComponent();

    // Then the count shows 1 package with a remediation (singular)
    expect(screen.getByText("1 Remediation")).toBeInTheDocument();
  });

  /** A resolved assertion can supply a fix for an affected CVE/PURL without adding a row. */
  it("counts an upstream fix found only in a resolved status and displays only affected rows", async () => {
    await renderComponent([
      { ...affectedStatus, status: "fixed", fixed_versions: ["2.17.2"] },
    ]);

    expect(screen.getByText("1 Remediation")).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: affectedStatus.identifier }),
    ).toHaveLength(1);
  });

  /** Verifies that a recommendation with Affected status is not counted in the remediation count. */
  it("does not count recommendations with Affected status", async () => {
    // Given a recommendation with Affected status for the CVE
    mockRecommendationsMap.set(affectedPurl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [
          { id: "CVE-2024-12345", status: "Affected", remediations: [] },
        ],
      },
    ]);

    // When rendering the vulnerabilities table
    await renderComponent();

    // Then the count shows 0 (Affected status does not count as remediation)
    expect(screen.getByText("0 Remediations")).toBeInTheDocument();
  });

  /** Verifies that a recommendation with empty vulnerabilities array is not counted. */
  it("does not count recommendations with empty vulnerabilities array", async () => {
    // Given a recommendation with an empty vulnerabilities array
    mockRecommendationsMap.set(affectedPurl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [],
      },
    ]);

    // When rendering the vulnerabilities table
    await renderComponent();

    // Then the count shows 0 (no VEX proof for this CVE)
    expect(screen.getByText("0 Remediations")).toBeInTheDocument();
  });

  /** Verifies that a CVE row with no recommendations renders "0 Remediations". */
  it("renders 0 Remediations when no packages have recommendations", async () => {
    await renderComponent();
    expect(screen.getByText("0 Remediations")).toBeInTheDocument();
  });
});
