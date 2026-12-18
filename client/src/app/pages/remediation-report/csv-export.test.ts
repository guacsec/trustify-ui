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

  /** Verifies CSV uses the parsed package name and decoded recommendation. */
  it("exports the decoded name without qualifiers", async () => {
    // Given a versionless current package and a versioned recommendation.
    mockedSaveAs.mockClear();
    const pkg = makePackage({
      purl: "pkg:generic/example%20package?arch=x86",
      recommended_purl: "pkg:generic/example%20package@2.0%2Bbuild",
    });

    // When the report is exported.
    downloadCsv([pkg], new Map([["sbom-id-1", "my-sbom.json"]]));
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];

    // Then the package and version columns match the report's display fields.
    expect((await blob.text()).split("\n")[1]).toBe(
      "example package,,2.0+build,my-sbom.json,CVE-2021-44228",
    );
  });

  /** Verifies decoded formula/control prefixes are exported as quoted text. */
  it.each([
    ["%3D1%2B1", '"\t=1+1"'],
    ["%2B1%2B1", '"\t+1+1"'],
    ["-1%2B1", '"\t-1+1"'],
    ["%40SUM(1)", '"\t@SUM(1)"'],
    ["%EF%BC%9D1%2B1", '"\t＝1+1"'],
    ["%EF%BC%8B1", '"\t＋1"'],
    ["%EF%BC%8D1", '"\t－1"'],
    ["%EF%BC%A0SUM(1)", '"\t＠SUM(1)"'],
    ["%3D%22a%2Cb%22", '"\t=""a,b"""'],
  ])(
    "protects decoded version %s in both version columns",
    async (version, cell) => {
      // Given a serialized version that becomes spreadsheet-sensitive text.
      mockedSaveAs.mockClear();
      const packages = [
        makePackage({
          purl: `pkg:generic/example@${version}`,
          recommended_purl: `pkg:generic/example@${version}`,
        }),
      ];
      const originalPackages = structuredClone(packages);

      // When exporting the real CSV Blob.
      downloadCsv(packages, new Map([["sbom-id-1", "my-sbom.json"]]));
      const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
      const text = await blob.text();

      // Then both cells are quoted with a leading text marker, without mutation.
      expect(text).toBe(
        "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed\n" +
          `example,${cell},${cell},my-sbom.json,CVE-2021-44228`,
      );
      expect(packages).toEqual(originalPackages);
    },
  );

  /** Verifies whitespace/control prefixes in metadata cannot bypass protection. */
  it.each([
    [" =1+1", '"\t =1+1"'],
    ["\t=1+1", '"\t\t=1+1"'],
    ["\r=1+1", '"\t\r=1+1"'],
    ["\n=1+1", '"\t\n=1+1"'],
    ["\uFEFF=1+1", '"\t\uFEFF=1+1"'],
    ["\ttext", '"\t\ttext"'],
    ["\rtext", '"\t\rtext"'],
    ["\ntext", '"\t\ntext"'],
  ])("protects a metadata prefix in %j", async (value, cell) => {
    // Given metadata whose leading whitespace is not normalized by PURL parsing.
    mockedSaveAs.mockClear();
    const sbomNameById = new Map([["sbom-id-1", value]]);

    // When exporting the report.
    downloadCsv([makePackage()], sbomNameById);
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then the original text is retained after a quoted export-only marker.
    expect(text).toBe(
      "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed\n" +
        `log4j-core,2.14.0,2.17.1,${cell},CVE-2021-44228`,
    );
    expect(sbomNameById.get("sbom-id-1")).toBe(value);
  });

  /** Verifies formula protection applies to every exported data column. */
  it("protects formula-leading values in all CSV columns", async () => {
    // Given formula-leading package, version, SBOM, and vulnerability values.
    mockedSaveAs.mockClear();
    const packages = [
      makePackage({
        purl: "pkg:generic/=1+1@%3D2%2B2",
        recommended_purl: "pkg:generic/=1+1@%3D3%2B3",
        vulnerabilities: ["=5+5"],
      }),
    ];
    const originalPackages = structuredClone(packages);
    const sbomNameById = new Map([["sbom-id-1", "=4+4"]]);

    // When downloading the report.
    downloadCsv(packages, sbomNameById);
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then every data field is protected, without changing the source values.
    expect(text).toBe(
      "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed\n" +
        '"\t=1+1","\t=2+2","\t=3+3","\t=4+4","\t=5+5"',
    );
    expect(packages).toEqual(originalPackages);
    expect(sbomNameById.get("sbom-id-1")).toBe("=4+4");
  });

  /** Verifies internal CR and CRLF characters stay inside quoted CSV fields. */
  it("quotes carriage returns in versions and SBOM names", async () => {
    // Given version escapes and metadata containing internal record separators.
    mockedSaveAs.mockClear();
    const packages = [
      makePackage({
        purl: "pkg:generic/example@1.0%0Dbuild",
        recommended_purl: "pkg:generic/example@2.0%0D%0Abuild",
      }),
    ];

    // When exporting to CSV.
    downloadCsv(packages, new Map([["sbom-id-1", "sbom\rname"]]));
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then complete fields are quoted, rather than creating unquoted records.
    expect(text).toBe(
      "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed\n" +
        'example,"1.0\rbuild","2.0\r\nbuild","sbom\rname",CVE-2021-44228',
    );
  });

  /** Verifies ordinary Python/npm punctuation is not mistaken for a formula. */
  it("preserves internal plus/at signs and encoded npm scopes", async () => {
    // Given ordinary versions with internal plus/at signs and a scoped npm PURL.
    mockedSaveAs.mockClear();
    const packages = [
      makePackage({
        purl: "pkg:pypi/awscli@1.42.47%2Brhlw.1",
        recommended_purl: "pkg:pypi/awscli@1.42.61%2Brhlw.1",
      }),
      makePackage({
        purl: "pkg:npm/%40example/demo@1.0.0%2Bbuild.1",
        recommended_purl: "pkg:npm/%40example/demo@2.0.0%2Bbuild.2",
      }),
      makePackage({
        purl: "pkg:generic/example@1.0%40build",
        recommended_purl: "pkg:generic/example@%253D1%252B1",
      }),
    ];
    const originalPackages = structuredClone(packages);

    // When exporting these values with metadata containing an internal at sign.
    downloadCsv(packages, new Map([["sbom-id-1", "team@example.com"]]));
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then benign text receives no prefix and identifiers remain unchanged.
    expect(text.split("\n").slice(1)).toEqual([
      "awscli,1.42.47+rhlw.1,1.42.61+rhlw.1,team@example.com,CVE-2021-44228",
      "demo,1.0.0+build.1,2.0.0+build.2,team@example.com,CVE-2021-44228",
      "example,1.0@build,%3D1%2B1,team@example.com,CVE-2021-44228",
    ]);
    expect(packages).toEqual(originalPackages);
  });

  /** Verifies embedded delimiters and quotes cannot introduce a formula cell. */
  it("keeps delimiter-and-quote injection inside one CSV field", async () => {
    // Given a metadata value attempting to close a cell and start a formula.
    mockedSaveAs.mockClear();
    const sbomNameById = new Map([["sbom-id-1", 'safe",=1+1,"tail']]);

    // When downloading the CSV.
    downloadCsv([makePackage()], sbomNameById);
    const [blob] = mockedSaveAs.mock.calls[0] as [Blob, string];
    const text = await blob.text();

    // Then separators remain inside one quoted field and quotes are doubled.
    expect(text).toBe(
      "Package,Current Version,Recommended Version,Found in SBOMs,Vulnerabilities Addressed\n" +
        'log4j-core,2.14.0,2.17.1,"safe"",=1+1,""tail",CVE-2021-44228',
    );
  });

  /** Verifies malformed version escapes neither prevent export nor log errors. */
  it("exports safe empty versions without logging malformed percent escapes", async () => {
    // Given invalid percent escapes in both version fields.
    mockedSaveAs.mockClear();
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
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
    expect(consoleError).not.toHaveBeenCalled();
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
