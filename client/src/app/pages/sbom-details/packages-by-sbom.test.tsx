import React from "react";
import { MemoryRouter } from "react-router-dom";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

import type { HubRequestParams } from "@app/api/models";
import type { PurlSummary, SbomPackage } from "@app/client";
import { FILTER_TEXT_CATEGORY_KEY } from "@app/Constants";

const makePurl = (purl: string, uuid: string): PurlSummary =>
  ({ purl, uuid }) as unknown as PurlSummary;

const makePackage = (
  overrides: Partial<SbomPackage> & { id: string; name: string },
): SbomPackage => ({
  id: overrides.id,
  name: overrides.name,
  purl: overrides.purl ?? [],
  cpe: overrides.cpe ?? [],
  licenses: overrides.licenses ?? [],
  licenses_ref_mapping: overrides.licenses_ref_mapping ?? [],
  version: overrides.version ?? null,
  group: overrides.group ?? null,
});

const packageWithPurl = makePackage({
  id: "pkg-1",
  name: "log4j-core",
  version: "2.14.1",
  purl: [makePurl("pkg:maven/org.apache.log4j/log4j-core@2.14.1", "uuid-1")],
});

const packageWithoutPurl = makePackage({
  id: "pkg-2",
  name: "commons-lang3",
  version: "3.12.0",
  purl: [],
});

const mockUseFetchPackagesBySbomId = vi.fn();

vi.mock("@app/queries/packages", () => ({
  useFetchPackagesBySbomId: (...args: unknown[]) => {
    mockUseFetchPackagesBySbomId(...args);
    return {
      result: {
        data: [packageWithPurl, packageWithoutPurl],
        total: 2,
      },
      isFetching: false,
      fetchError: null,
    };
  },
}));

vi.mock("@app/queries/sboms", () => ({
  useFetchSbomsLicenseIds: () => ({ licenseIds: [] }),
}));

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

vi.mock("@app/queries/recommendations", () => ({
  useFetchRecommendations: () => ({
    recommendationsMap: mockRecommendationsMap,
    isFetching: false,
    fetchError: null,
  }),
}));

vi.mock("@app/components/WithPackage", () => ({
  WithPackage: ({ children }: { children: (pkg: null) => React.ReactNode }) =>
    children(null),
}));

vi.mock("../package-list/components/PackageVulnerabilities", () => ({
  PackageVulnerabilities: () => null,
}));

vi.mock("@app/components/VulnerabilityGallery", () => ({
  VulnerabilityGallery: () => null,
}));

import { PackagesBySbom } from "./packages-by-sbom";

describe("PackagesBySbom", () => {
  const renderComponent = () =>
    render(
      <MemoryRouter>
        <PackagesBySbom sbomId="test-sbom-id" />
      </MemoryRouter>,
    );

  beforeEach(() => {
    mockRecommendationsMap.clear();
    mockUseFetchPackagesBySbomId.mockClear();
  });

  /** Verifies the "Remediations" column header is rendered. */
  it("renders the Remediations column header", () => {
    renderComponent();
    expect(screen.getByText("Remediations")).toBeInTheDocument();
  });

  /** Verifies that a package with Fixed recommendation shows the CVE count. */
  it("renders remediation count when recommendation has Fixed status", () => {
    // Given a recommendation with Fixed status for the package
    const purl = "pkg:maven/org.apache.log4j/log4j-core@2.14.1";
    mockRecommendationsMap.set(purl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [
          { id: "CVE-2021-44228", status: "Fixed", remediations: [] },
        ],
      },
    ]);

    // When rendering the SBOM packages table
    renderComponent();

    // Then the count of CVEs with remediations is shown
    expect(screen.getByText("1 Remediation")).toBeInTheDocument();
  });

  /** Verifies that a recommendation with Affected status is not counted. */
  it("does not count recommendations with Affected status", () => {
    // Given a recommendation with Affected status
    const purl = "pkg:maven/org.apache.log4j/log4j-core@2.14.1";
    mockRecommendationsMap.set(purl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [
          { id: "CVE-2021-44228", status: "Affected", remediations: [] },
        ],
      },
    ]);

    // When rendering the SBOM packages table
    renderComponent();

    // Then the count is 0 (Affected status does not count as remediation)
    expect(screen.queryByText("1 Remediation")).not.toBeInTheDocument();
    expect(screen.getAllByText("0 Remediations").length).toBeGreaterThan(0);
  });

  /** Verifies that a recommendation with empty vulnerabilities array is not counted. */
  it("does not count recommendations with empty vulnerabilities array", () => {
    // Given a recommendation with empty vulnerabilities
    const purl = "pkg:maven/org.apache.log4j/log4j-core@2.14.1";
    mockRecommendationsMap.set(purl, [
      {
        package: "pkg:maven/org.apache.log4j/log4j-core@2.17.2",
        vulnerabilities: [],
      },
    ]);

    // When rendering the SBOM packages table
    renderComponent();

    // Then the count is 0 (no VEX proof for any CVE)
    expect(screen.queryByText("1 Remediation")).not.toBeInTheDocument();
    expect(screen.getAllByText("0 Remediations").length).toBeGreaterThan(0);
  });

  /** Verifies that a package with no recommendations renders "0 Remediations". */
  it("renders 0 Remediations when no recommendations exist", () => {
    renderComponent();
    expect(screen.getAllByText("0 Remediations").length).toBeGreaterThan(0);
  });

  /**
   * Verifies that the toolbar labels the text-search category as "Search"
   * while retaining the "License" filter and applies/clears search queries.
   */
  it("uses Search as the text-search label and applies/clears search queries", () => {
    // Given the SBOM packages table rendered with default state
    renderComponent();
    const toolbar = screen.getByLabelText("Package toolbar");

    // When inspecting the filter category dropdown
    const categoryToggle = within(toolbar).getByRole("button", {
      name: "filtered-by",
    });
    expect(categoryToggle).toHaveTextContent("Search");
    expect(categoryToggle).not.toHaveTextContent("Filter text");

    fireEvent.click(categoryToggle);
    expect(
      screen.getByRole("menuitem", { name: "Search" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: "License" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Search" }));

    // When entering a search query and pressing Enter
    const searchInput = within(toolbar).getByLabelText("Search filter");
    fireEvent.change(searchInput, { target: { value: "log4j" } });
    fireEvent.keyDown(searchInput, { key: "Enter" });

    // Then the request params contain the search filter and the Search chip renders
    const lastParams = (mockUseFetchPackagesBySbomId.mock.calls.at(-1)?.[1] ??
      {}) as HubRequestParams;
    expect(lastParams.filters).toEqual([
      {
        field: FILTER_TEXT_CATEGORY_KEY,
        operator: "~",
        value: "log4j",
      },
    ]);
    expect(within(toolbar).getByText("log4j")).toBeInTheDocument();

    // When clearing all filters
    mockUseFetchPackagesBySbomId.mockClear();
    fireEvent.click(
      within(toolbar).getByRole("button", { name: "Clear all filters" }),
    );

    // Then the filter is removed from the query parameters
    const clearedParams = (mockUseFetchPackagesBySbomId.mock.calls.at(
      -1,
    )?.[1] ?? {}) as HubRequestParams;
    expect(clearedParams.filters).toBeUndefined();
  });
});
