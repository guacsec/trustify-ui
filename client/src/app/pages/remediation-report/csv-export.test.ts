import { afterEach, describe, expect, it, vi } from "vitest";

import type { RecommendReportPackage } from "@app/client";
import { downloadCsv } from "./csv-export";

const { mockedSaveAs } = vi.hoisted(() => ({ mockedSaveAs: vi.fn() }));

vi.mock("file-saver", () => ({
  saveAs: mockedSaveAs,
}));

const makePackage = (
  overrides: Partial<RecommendReportPackage> = {},
): RecommendReportPackage => ({
  purl: "pkg:maven/org.example/log4j-core@2.14.0",
  recommended_purl: "pkg:maven/com.vendor/log4j-core@2.17.1",
  vulnerabilities: ["CVE-2021-44228"],
  found_in: ["sbom-id-1"],
  advisory_id: null,
  ...overrides,
});

describe("downloadCsv", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  /** Verifies malformed version escapes do not prevent a CSV download. */
  it("exports safe empty versions for malformed percent escapes", async () => {
    // Given invalid percent escapes in both version fields.
    mockedSaveAs.mockClear();
    vi.spyOn(console, "error").mockImplementation(() => {});
    const packages = [
      makePackage({
        purl: "pkg:pypi/awscli@1.0%ZZ",
        recommended_purl: "pkg:pypi/awscli@2.0%",
      }),
    ];

    // When downloading the CSV.
    downloadCsv(packages, new Map([["sbom-id-1", "my-sbom.json"]]));
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then the export still contains the package, with empty version columns.
    expect(text.split("\n")[1]).toBe("awscli,,,my-sbom.json,CVE-2021-44228");
  });

  /** Verifies both CSV version columns decode Lightwell versions exactly once. */
  it("exports decoded current and recommended versions without changing PURLs", async () => {
    // Given encoded current/recommended PURLs, including an already-applied row.
    mockedSaveAs.mockClear();
    const packages = [
      makePackage({
        purl: "pkg:pypi/awscli@1.42.47%2Brhlw.1",
        recommended_purl: "pkg:pypi/awscli@1.42.61%2Brhlw.1?arch=src",
      }),
      makePackage({
        purl: "pkg:pypi/awscli@1.45.5%2Brhlw.1",
        recommended_purl: "pkg:pypi/awscli@1.45.26%2Brhlw.1",
      }),
      makePackage({
        purl: "pkg:pypi/awscli@1.45.26%2Brhlw.1",
        recommended_purl: "pkg:pypi/awscli@1.45.26%2Brhlw.1",
      }),
      makePackage({
        purl: "pkg:generic/example@1.0%252Bbuild",
        recommended_purl: "pkg:generic/example@2.0%252Bbuild",
      }),
    ];
    const originalPackages = structuredClone(packages);

    // When downloading the real CSV output.
    downloadCsv(packages, new Map([["sbom-id-1", "my-sbom.json"]]));
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then CSV columns contain display versions, while input identifiers stay raw.
    expect(text.split("\n").slice(1)).toEqual([
      "awscli,1.42.47+rhlw.1,1.42.61+rhlw.1,my-sbom.json,CVE-2021-44228",
      "awscli,1.45.5+rhlw.1,1.45.26+rhlw.1,my-sbom.json,CVE-2021-44228",
      "awscli,1.45.26+rhlw.1,1.45.26+rhlw.1,my-sbom.json,CVE-2021-44228",
      "example,1.0%2Bbuild,2.0%2Bbuild,my-sbom.json,CVE-2021-44228",
    ]);
    expect(packages).toEqual(originalPackages);
  });

  it("generates RFC 4180 CSV with correct headers and columns", async () => {
    mockedSaveAs.mockClear();

    const sbomNameById = new Map([["sbom-id-1", "my-sbom.json"]]);
    const packages = [makePackage()];

    downloadCsv(packages, sbomNameById);

    expect(mockedSaveAs).toHaveBeenCalledOnce();
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    const lines = text.split("\n");
    expect(lines[0]).toBe(
      "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed",
    );
    expect(lines[1]).toBe(
      "log4j-core,2.14.0,2.17.1,my-sbom.json,CVE-2021-44228",
    );
  });

  it("joins multi-value fields with semicolons", async () => {
    mockedSaveAs.mockClear();

    const sbomNameById = new Map([
      ["id-1", "sbom-a"],
      ["id-2", "sbom-b"],
    ]);
    const packages = [
      makePackage({
        found_in: ["id-1", "id-2"],
        vulnerabilities: ["CVE-2021-44228", "CVE-2022-0001"],
      }),
    ];

    downloadCsv(packages, sbomNameById);

    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();
    const dataLine = text.split("\n")[1] ?? "";

    expect(dataLine).toContain("sbom-a; sbom-b");
    expect(dataLine).toContain("CVE-2021-44228; CVE-2022-0001");
  });

  it("wraps fields containing double quotes per RFC 4180", async () => {
    mockedSaveAs.mockClear();

    // Package name contains a double-quote — e.g. a display name with inch symbol
    const sbomNameById = new Map([["sbom-id-1", 'sbom "primary"']]);
    const packages = [makePackage()];

    downloadCsv(packages, sbomNameById);

    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();
    // RFC 4180: field containing " must be enclosed in " and each " doubled
    expect(text).toContain('"sbom ""primary"""');
  });

  it("resolves unknown SBOM IDs to the raw ID when not in the name map", async () => {
    mockedSaveAs.mockClear();

    const sbomNameById = new Map<string, string>();
    const packages = [makePackage({ found_in: ["unknown-id"] })];

    downloadCsv(packages, sbomNameById);

    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();
    expect(text).toContain("unknown-id");
  });
});
