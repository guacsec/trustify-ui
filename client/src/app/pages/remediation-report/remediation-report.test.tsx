import { RouterProvider, createMemoryRouter } from "react-router-dom";

import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import {
  type MockedFunction,
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import type {
  RecommendReportPackage,
  RecommendReportResponse,
} from "@app/client";
import { useFetchRemediationReport } from "@app/queries/recommendations";

import { downloadCsv } from "./csv-export";
import { RemediationReport } from "./remediation-report";

vi.mock("./csv-export");
vi.mock("@app/queries/recommendations", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@app/queries/recommendations")>();
  return { ...actual, useFetchRemediationReport: vi.fn() };
});

const mockedUseFetchRemediationReport =
  useFetchRemediationReport as MockedFunction<typeof useFetchRemediationReport>;
const mockedDownloadCsv = downloadCsv as MockedFunction<typeof downloadCsv>;

const REPORT_URL = "/sboms/remediation-report?ids=sbom-id-1";
const MODAL_HEADING = "Leave remediation report?";

const sampleReport: RecommendReportResponse = {
  impact_summary: {
    sboms_with_recommendations: 1,
    addressable_packages: 2,
  },
  sboms: [
    {
      id: "sbom-id-1",
      name: "my-sbom.json",
      addressable_packages: 2,
      vulnerability_count: 1,
    },
  ],
  packages: [
    {
      purl: "pkg:maven/org.example/log4j-core@2.14.0",
      recommended_purl: "pkg:maven/com.vendor/log4j-core@2.17.1",
      vulnerabilities: ["CVE-2021-44228"],
      found_in: ["sbom-id-1"],
      advisory_id: null,
    },
    {
      purl: "pkg:maven/org.example/commons-text@1.9",
      recommended_purl: "pkg:maven/com.vendor/commons-text@1.10",
      vulnerabilities: ["CVE-2022-42889"],
      found_in: ["sbom-id-1"],
      advisory_id: null,
    },
  ],
};

const makeHookResult = (
  overrides: Partial<ReturnType<typeof useFetchRemediationReport>> = {},
): ReturnType<typeof useFetchRemediationReport> => ({
  report: sampleReport,
  isFetching: false,
  fetchError: null,
  limitError: null,
  ...overrides,
});

/**
 * Renders RemediationReport inside a data router at the report URL with a
 * sibling /sboms route so navigation away can be tested.
 */
const renderReport = (url = REPORT_URL) => {
  window.history.pushState({}, "", url);
  const router = createMemoryRouter(
    [
      { path: "/sboms/remediation-report", element: <RemediationReport /> },
      { path: "/sboms", element: <div>SBOMs list page</div> },
    ],
    { initialEntries: [url] },
  );
  return { router, ...render(<RouterProvider router={router} />) };
};

/** Locate a package row and its cells within the remediation packages table. */
const getPackageRow = (name: string | RegExp) => {
  const table = screen.getByRole("grid", {
    name: "Packages with remediations",
  });
  const row = within(table).getByRole("row", { name });
  return { row, cells: within(row).getAllByRole("cell") };
};

const getDuplicateKeyWarnings = (calls: unknown[][]) =>
  calls.filter(([message]) =>
    String(message).includes("Encountered two children with the same key"),
  );

describe("RemediationReport", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseFetchRemediationReport.mockReturnValue(makeHookResult());
  });

  /** Verifies parsed names are used in the real report table. */
  it("displays the decoded name of a versionless package without its qualifiers", () => {
    // Given a package whose raw PURL contains an encoded name and a qualifier.
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: {
          ...sampleReport,
          packages: [
            {
              purl: "pkg:generic/example%20package?arch=x86",
              recommended_purl: "pkg:generic/example%20package@2.0%2Bbuild",
              vulnerabilities: ["CVE-2021-44228"],
              found_in: ["sbom-id-1"],
              advisory_id: null,
            },
          ],
        },
      }),
    );

    // When the report renders.
    renderReport();

    // Then the name is decoded and the qualifier is excluded.
    const { cells } = getPackageRow(/example package/);
    expect(cells[0]).toHaveTextContent(/^example package$/);
  });

  it("renders impact summary with correct counts from the API response", () => {
    // Given a loaded report with 1 addressable SBOM and 2 addressable packages
    renderReport();

    // Then the impact summary shows the SBOM and package counts.
    // After the redesign the fraction is split across two child elements
    // (.rr-report__stat-value + .rr-report__stat-suffix), so we match the
    // container's full text content with whitespace stripped.
    expect(
      screen.getByText(
        (_, element) =>
          element?.className === "rr-report__stat-value" &&
          (element.textContent ?? "").replace(/\s/g, "") === "1/1",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/1 of 1 SBOMs/i)).toBeInTheDocument();
    expect(screen.getByText(/2 related packages/i)).toBeInTheDocument();
  });

  it("renders SBOMs table with correct row values", () => {
    // Given a loaded report
    renderReport();

    // Then the SBOM name appears in the rendered output
    const allCells = screen.getAllByRole("cell");
    const sbomNameCells = allCells.filter(
      (c) => c.textContent === "my-sbom.json",
    );
    expect(sbomNameCells.length).toBeGreaterThan(0);
  });

  it("renders all packages in the packages table", () => {
    // Given a report with two package entries
    renderReport();

    // Then both packages appear in the table
    expect(screen.getByText("log4j-core")).toBeInTheDocument();
    expect(screen.getByText("commons-text")).toBeInTheDocument();
  });

  it("uses one SBOM name filter option to keep only packages from matching SBOMs", async () => {
    const consoleError = vi.spyOn(console, "error");
    try {
      mockedUseFetchRemediationReport.mockReturnValue(
        makeHookResult({
          report: {
            ...sampleReport,
            impact_summary: {
              sboms_with_recommendations: 3,
              addressable_packages: 3,
            },
            sboms: [
              { ...sampleReport.sboms[0]!, addressable_packages: 1 },
              {
                ...sampleReport.sboms[0]!,
                id: "sbom-id-2",
                addressable_packages: 1,
              },
              {
                id: "sbom-id-3",
                name: "other-sbom.json",
                addressable_packages: 1,
                vulnerability_count: 1,
              },
            ],
            packages: [
              sampleReport.packages[0]!,
              { ...sampleReport.packages[1]!, found_in: ["sbom-id-2"] },
              {
                purl: "pkg:maven/org.example/commons-io@2.6",
                recommended_purl: "pkg:maven/com.vendor/commons-io@2.7",
                vulnerabilities: ["CVE-2021-29425"],
                found_in: ["sbom-id-3"],
                advisory_id: null,
              },
            ],
          },
        }),
      );
      renderReport(`${REPORT_URL},sbom-id-2,sbom-id-3`);
      expect(screen.getByText("commons-io")).toBeInTheDocument();
      fireEvent.click(screen.getByPlaceholderText("Filter by SBOM..."));

      const options = await screen.findAllByRole("checkbox", {
        name: "my-sbom.json",
      });
      expect(options).toHaveLength(1);
      fireEvent.click(options[0]!);

      expect(options[0]).toBeChecked();
      expect(screen.getByText("log4j-core")).toBeInTheDocument();
      expect(screen.getByText("commons-text")).toBeInTheDocument();
      expect(screen.queryByText("commons-io")).not.toBeInTheDocument();
      expect(getDuplicateKeyWarnings(consoleError.mock.calls)).toEqual([]);
    } finally {
      consoleError.mockRestore();
    }
  });

  it("renders filter toolbar for the packages table", () => {
    // Given a loaded report with both SBOM and CVE filter categories configured
    renderReport();

    // Then at least one filter toggle button is rendered by FilterToolbar
    const filterButtons = screen.getAllByRole("button");
    expect(filterButtons.length).toBeGreaterThan(0);
    // And both package rows are visible before filtering
    expect(screen.getByText("log4j-core")).toBeInTheDocument();
    expect(screen.getByText("commons-text")).toBeInTheDocument();
  });

  /** Verifies that packages where purl equals recommended_purl render with an "Applied" badge instead of being hidden. */
  it("renders Applied badge for packages where recommended_purl equals purl", () => {
    // Given a report where one package has the same purl and recommended_purl
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: {
          ...sampleReport,
          packages: [
            ...sampleReport.packages,
            {
              purl: "pkg:maven/org.example/unchanged@1.0.0",
              recommended_purl: "pkg:maven/org.example/unchanged@1.0.0",
              vulnerabilities: ["CVE-2099-0001"],
              found_in: ["sbom-id-1"],
              advisory_id: null,
            },
          ],
        },
      }),
    );
    renderReport();

    // Then the applied package appears in the table with an "Applied" badge
    expect(screen.getByText("unchanged")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    // And the packages with real upgrades still appear
    expect(screen.getByText("log4j-core")).toBeInTheDocument();
  });

  /** Verifies that packages with a different recommended version render the version Label (not Applied). */
  it("renders version Label for packages with a different recommended version", () => {
    // Given the default report where packages have different purl and recommended_purl
    renderReport();

    // Then the recommended versions are shown as Labels (not Applied)
    expect(screen.getByText("2.17.1")).toBeInTheDocument();
    expect(screen.getByText("1.10")).toBeInTheDocument();
    expect(screen.queryByText("Applied")).not.toBeInTheDocument();
  });

  /** Verifies decoded versions reach both table columns without mutating PURLs. */
  it.each([
    ["1.42.47", "1.42.61"],
    ["1.42.61", "1.42.47"],
    ["1.45.26", "1.45.5"],
    ["1.45.5", "1.45.26"],
  ])("displays Lightwell versions %s and %s", (current, recommended) => {
    // Given serialized PURLs with encoded version components.
    const report: RecommendReportResponse = {
      ...sampleReport,
      packages: [
        {
          ...sampleReport.packages[0]!,
          purl: `pkg:pypi/awscli@${current}%2Brhlw.1`,
          recommended_purl: `pkg:pypi/awscli@${recommended}%2Brhlw.1`,
        },
      ],
    };
    const originalReport = structuredClone(report);
    mockedUseFetchRemediationReport.mockReturnValue(makeHookResult({ report }));

    // When rendering the real report table.
    renderReport();

    // Then only the display versions are decoded, in the appropriate columns.
    const { row, cells } = getPackageRow(/awscli/);
    expect(cells[1]).toHaveTextContent(`${current}+rhlw.1`);
    expect(cells[2]).toHaveTextContent(`${recommended}+rhlw.1`);
    expect(within(row).queryByText(/%2B/)).not.toBeInTheDocument();
    expect(within(row).queryByText("Applied")).not.toBeInTheDocument();
    expect(report).toEqual(originalReport);
  });

  /** Verifies Applied still depends on raw PURL equality, not decoded versions. */
  it("preserves Applied behavior for equal and differently encoded PURLs", () => {
    // Given equal Lightwell identifiers and equivalent but nonidentical PURLs.
    const report: RecommendReportResponse = {
      ...sampleReport,
      packages: [
        {
          ...sampleReport.packages[0]!,
          purl: "pkg:pypi/awscli@1.45.26%2Brhlw.1",
          recommended_purl: "pkg:pypi/awscli@1.45.26%2Brhlw.1",
        },
        {
          ...sampleReport.packages[0]!,
          purl: "pkg:generic/other@1.45.26%2Brhlw.1",
          recommended_purl: "pkg:generic/other@1.45.26+rhlw.1",
        },
      ],
    };
    const originalReport = structuredClone(report);
    mockedUseFetchRemediationReport.mockReturnValue(makeHookResult({ report }));

    // When rendering the report.
    renderReport();

    // Then equal raw identifiers show Applied; decoded equality alone does not.
    const { cells: appliedCells } = getPackageRow(/awscli/);
    expect(appliedCells[1]).toHaveTextContent("1.45.26+rhlw.1");
    expect(appliedCells[2]).toHaveTextContent("Applied");
    const { cells: otherCells } = getPackageRow(/other/);
    expect(otherCells[1]).toHaveTextContent("1.45.26+rhlw.1");
    expect(otherCells[2]).toHaveTextContent("1.45.26+rhlw.1");
    expect(otherCells[2]).not.toHaveTextContent("Applied");
    expect(report).toEqual(originalReport);
  });

  /** Verifies raw recommendation context, not display versions, identifies rows. */
  it.each<{
    name: string;
    changes: Partial<RecommendReportPackage>;
    order?: number[];
  }>([
    {
      name: "mixed recommendation encodings",
      changes: { recommended_purl: "pkg:pypi/awscli@1.42.61+rhlw.1" },
    },
    {
      name: "different recommendations with the same version",
      changes: { recommended_purl: "pkg:pypi/other@1.42.61%2Brhlw.1" },
    },
    {
      name: "different advisory provenance",
      changes: { advisory_id: "RHSA-2099:0002" },
    },
    {
      name: "different SBOM IDs with the same display name",
      changes: { found_in: ["sbom-id-2"] },
    },
    {
      name: "different vulnerability groups",
      changes: { vulnerabilities: ["CVE-2099-0002"] },
    },
    { name: "identical serialized payloads", changes: {}, order: [0, 1] },
  ])(
    "assigns distinct row identities for $name",
    async ({ changes, order = [1, 0] }) => {
      // Given rows that share a current PURL and displayed recommendation.
      const pkg: RecommendReportPackage = {
        purl: "pkg:pypi/awscli@1.42.47%2Brhlw.1",
        recommended_purl: "pkg:pypi/awscli@1.42.61%2Brhlw.1",
        advisory_id: "RHSA-2099:0001",
        found_in: ["sbom-id-1"],
        vulnerabilities: ["CVE-2099-0001"],
      };
      const report: RecommendReportResponse = {
        ...sampleReport,
        sboms: [
          sampleReport.sboms[0]!,
          { ...sampleReport.sboms[0]!, id: "sbom-id-2" },
        ],
        packages: [pkg, { ...pkg, ...changes }],
      };
      const originalReport = structuredClone(report);
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
      mockedUseFetchRemediationReport.mockReturnValue(
        makeHookResult({ report }),
      );

      // When rendering the real table and its identity-based controls.
      const { router } = renderReport();

      // Then both rows retain decoded values and distinct, nonempty identities.
      const table = screen.getByRole("grid", {
        name: "Packages with remediations",
      });
      const rows = within(table).getAllByRole("row", { name: /awscli/ });
      const ids = rows.map((row) => row.id);
      expect(rows).toHaveLength(2);
      expect(new Set(ids).size).toBe(2);
      for (const row of rows) {
        expect(row.id).not.toBe("");
        const cells = within(row).getAllByRole("cell");
        expect(cells[0]).toHaveTextContent("awscli");
        expect(cells[1]).toHaveTextContent("1.42.47+rhlw.1");
        expect(cells[2]).toHaveTextContent("1.42.61+rhlw.1");
        expect(cells[4]).toHaveTextContent("my-sbom.json");
      }
      expect(within(rows[0]!).getByText("CVE-2099-0001")).toBeInTheDocument();
      expect(
        within(rows[1]!).getByText(
          changes.vulnerabilities?.[0] ?? "CVE-2099-0001",
        ),
      ).toBeInTheDocument();

      // When the response order changes, distinguishable rows keep their IDs.
      const refreshedReport = structuredClone(report);
      refreshedReport.packages.reverse();
      const originalRefreshedReport = structuredClone(refreshedReport);
      mockedUseFetchRemediationReport.mockReturnValue(
        makeHookResult({ report: refreshedReport }),
      );
      await act(async () => {
        await router.navigate(REPORT_URL);
      });
      expect(
        within(table)
          .getAllByRole("row", { name: /awscli/ })
          .map((row) => row.id),
      ).toEqual(order.map((index) => ids[index]));
      expect(consoleError).not.toHaveBeenCalled();
      expect(report).toEqual(originalReport);
      expect(refreshedReport).toEqual(originalRefreshedReport);
    },
  );

  /** Verifies row identity survives source ordering and presentation changes. */
  it("keeps row identities stable across report refreshes and sorting", async () => {
    const consoleError = vi.spyOn(console, "error");
    // Given distinct rows whose context arrays are intentionally unsorted.
    const report: RecommendReportResponse = {
      ...sampleReport,
      sboms: [
        sampleReport.sboms[0]!,
        { ...sampleReport.sboms[0]!, id: "sbom-id-2", name: "other-sbom.json" },
      ],
      packages: [
        {
          ...sampleReport.packages[0]!,
          found_in: ["sbom-id-2", "sbom-id-1"],
          vulnerabilities: ["CVE-2099-0002", "CVE-2099-0001"],
        },
        {
          ...sampleReport.packages[1]!,
          vulnerabilities: ["CVE-2099-0003"],
        },
      ],
    };
    const originalReport = structuredClone(report);
    mockedUseFetchRemediationReport.mockReturnValue(makeHookResult({ report }));
    const { router } = renderReport();
    const originalFirstRow = getPackageRow(/log4j-core/).row;
    const firstId = originalFirstRow.id;
    const secondId = getPackageRow(/commons-text/).row.id;
    const firstLabel = within(originalFirstRow).getByText("other-sbom.json");
    const secondLabel = within(originalFirstRow).getByText("my-sbom.json");

    // When sorting, then refreshing with reordered rows/sets and renamed SBOMs.
    const table = screen.getByRole("grid", {
      name: "Packages with remediations",
    });
    fireEvent.click(within(table).getByRole("button", { name: "Package" }));
    expect(getPackageRow(/log4j-core/).row.id).toBe(firstId);
    expect(getPackageRow(/commons-text/).row.id).toBe(secondId);
    const refreshedReport: RecommendReportResponse = {
      ...structuredClone(report),
      packages: [...report.packages].reverse().map((pkg) => ({
        ...pkg,
        found_in: [...pkg.found_in].reverse(),
        vulnerabilities: [...pkg.vulnerabilities].reverse(),
      })),
      sboms: report.sboms.map((sbom) => ({
        ...sbom,
        name: "renamed-sbom.json",
      })),
    };
    const originalRefreshedReport = structuredClone(refreshedReport);
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({ report: refreshedReport }),
    );
    await act(async () => {
      await router.navigate(REPORT_URL);
    });

    // Then identity stays with the same raw row, not its position or labels.
    const firstRow = getPackageRow(/log4j-core/).row;
    expect(firstRow).toBe(originalFirstRow);
    expect(firstRow).toHaveTextContent("renamed-sbom.json");
    const renamedLabels = within(firstRow).getAllByText("renamed-sbom.json");
    expect(renamedLabels).toHaveLength(2);
    expect(renamedLabels[0]).toBe(secondLabel);
    expect(renamedLabels[1]).toBe(firstLabel);
    expect(firstRow.id).toBe(firstId);
    expect(getPackageRow(/commons-text/).row.id).toBe(secondId);
    expect(report).toEqual(originalReport);
    expect(refreshedReport).toEqual(originalRefreshedReport);
    expect(getDuplicateKeyWarnings(consoleError.mock.calls)).toEqual([]);
  });

  /** Verifies malformed version escapes neither prevent rendering nor log errors. */
  it("renders safe empty versions without logging malformed percent escapes", () => {
    // Given invalid percent escapes in both version fields.
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: {
          ...sampleReport,
          packages: [
            {
              ...sampleReport.packages[0]!,
              purl: "pkg:pypi/awscli@1.0%ZZ",
              recommended_purl: "pkg:pypi/awscli@2.0%",
            },
          ],
        },
      }),
    );

    // When rendering the report.
    renderReport();

    // Then the package still renders with safe empty version cells.
    const { cells } = getPackageRow(/awscli/);
    expect(cells[1]).toBeEmptyDOMElement();
    expect(cells[2]).toHaveTextContent(/^$/);
    expect(consoleError).not.toHaveBeenCalled();
  });

  /** Verifies that all packages from the API response appear in the table (no hidden rows). */
  it("renders all packages including applied ones in the table", () => {
    // Given a report with 3 packages: 2 upgrades + 1 applied
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: {
          ...sampleReport,
          packages: [
            ...sampleReport.packages,
            {
              purl: "pkg:maven/org.example/applied-pkg@3.0.0",
              recommended_purl: "pkg:maven/org.example/applied-pkg@3.0.0",
              vulnerabilities: ["CVE-2099-0002"],
              found_in: ["sbom-id-1"],
              advisory_id: null,
            },
          ],
        },
      }),
    );
    renderReport();

    // Then all 3 packages are visible in the table
    expect(screen.getByText("log4j-core")).toBeInTheDocument();
    expect(screen.getByText("commons-text")).toBeInTheDocument();
    expect(screen.getByText("applied-pkg")).toBeInTheDocument();
  });

  it("shows package-limit advice for multiple SBOMs when package limit is exceeded", () => {
    // Given the server rejected multiple SBOMs for exceeding the package limit
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: null,
        limitError: {
          reason: "package",
          message: "Total packages (12500) exceeds maximum (10000).",
        },
        fetchError: { message: "413", response: { status: 413 } } as never,
      }),
    );
    renderReport("/sboms/remediation-report?ids=sbom-id-1,sbom-id-2");

    // Then package-limit guidance and server detail are shown
    expect(screen.getByText(/Package limit exceeded/i)).toBeInTheDocument();
    expect(screen.getByText(/Select fewer SBOMs/i)).toBeInTheDocument();
    expect(
      screen.getByText("Total packages (12500) exceeds maximum (10000)."),
    ).toBeInTheDocument();
  });

  it("omits selecting fewer SBOMs when a single SBOM exceeds the package limit", () => {
    // Given a single SBOM exceeded the package limit
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: null,
        limitError: {
          reason: "package",
          message: "Total packages (10001) exceeds maximum (10000).",
        },
        fetchError: { message: "413", response: { status: 413 } } as never,
      }),
    );
    renderReport("/sboms/remediation-report?ids=sbom-id-1");

    // Then it reports the package limit without impossible multi-SBOM advice
    expect(screen.getByText(/Package limit exceeded/i)).toBeInTheDocument();
    expect(screen.queryByText(/Select fewer SBOMs/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Contact your administrator/i)).toBeInTheDocument();
  });

  it("shows candidate-limit advice instead of package-limit advice when candidate evaluations exceed their limit", () => {
    // Given the server returned 413 due to candidate evaluations, not package count
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: null,
        limitError: {
          reason: "candidate",
          message:
            "Remediation report candidate targets exceed maximum (20000)",
        },
        fetchError: { message: "413", response: { status: 413 } } as never,
      }),
    );
    renderReport("/sboms/remediation-report?ids=sbom-id-1,sbom-id-2");

    // Then candidate-limit guidance is shown rather than package-count advice
    expect(
      screen.getByText(/Candidate evaluation limit exceeded/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Package limit exceeded/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/too many packages/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/remediation candidate evaluations/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Remediation report candidate targets exceed maximum (20000)",
      ),
    ).toBeInTheDocument();
  });

  it("omits selecting fewer SBOMs when a single SBOM exceeds the candidate limit", () => {
    // Given a single SBOM exceeded the candidate evaluation limit
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: null,
        limitError: {
          reason: "candidate",
          message:
            "Remediation report candidate targets exceed maximum (20000)",
        },
        fetchError: { message: "413", response: { status: 413 } } as never,
      }),
    );
    renderReport("/sboms/remediation-report?ids=sbom-id-1");

    // Then it reports the candidate limit without impossible multi-SBOM advice
    expect(
      screen.getByText(/Candidate evaluation limit exceeded/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/selecting fewer SBOMs/i),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/Contact your administrator/i)).toBeInTheDocument();
  });

  it("shows generic report-limit guidance for unrecognized 413 responses", () => {
    // Given a 413 response without a recognized limit error code
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({
        report: null,
        limitError: { reason: "unknown" },
        fetchError: { message: "413", response: { status: 413 } } as never,
      }),
    );
    renderReport("/sboms/remediation-report?ids=sbom-id-1,sbom-id-2");

    // Then a generic report-limit alert is shown without misattributing to packages
    expect(screen.getByText(/Report limit exceeded/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/Package limit exceeded/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/too many packages/i)).not.toBeInTheDocument();
  });

  it("shows a warning when no SBOMs are selected", () => {
    // Given the page is opened with no SBOM IDs in the URL
    renderReport("/sboms/remediation-report");

    // Then a guidance alert is shown
    expect(screen.getByText(/No SBOMs selected/i)).toBeInTheDocument();
  });

  it("shows the leave-warning modal when navigating away with an unsaved report", async () => {
    // Given a loaded, not-yet-downloaded report
    renderReport();

    // When the user clicks an in-app link that leaves the page
    fireEvent.click(screen.getByRole("link", { name: "SBOMs" }));

    // Then the confirmation modal appears
    await waitFor(() => {
      expect(screen.getByText(MODAL_HEADING)).toBeInTheDocument();
    });
    expect(
      screen.getByText(/not saved and will be unavailable/i),
    ).toBeInTheDocument();
  });

  it("does not block navigation when the report is still loading", async () => {
    // Given the report has not loaded yet
    mockedUseFetchRemediationReport.mockReturnValue(
      makeHookResult({ report: null, isFetching: true }),
    );
    renderReport();

    // When the user navigates away
    fireEvent.click(screen.getByRole("link", { name: "SBOMs" }));

    // Then navigation proceeds without a modal
    await waitFor(() => {
      expect(screen.getByText("SBOMs list page")).toBeInTheDocument();
    });
    expect(screen.queryByText(MODAL_HEADING)).not.toBeInTheDocument();
  });

  it("does not block navigation after the CSV has been downloaded", async () => {
    // Given the user has already downloaded the report
    renderReport();
    fireEvent.click(screen.getByRole("button", { name: /Download CSV/i }));
    expect(mockedDownloadCsv).toHaveBeenCalledOnce();

    // When the user navigates away
    fireEvent.click(screen.getByRole("link", { name: "SBOMs" }));

    // Then navigation proceeds without a modal
    await waitFor(() => {
      expect(screen.getByText("SBOMs list page")).toBeInTheDocument();
    });
    expect(screen.queryByText(MODAL_HEADING)).not.toBeInTheDocument();
  });
});
