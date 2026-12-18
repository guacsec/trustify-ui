import { afterEach, describe, expect, it, vi } from "vitest";

import { getRemediationPackageDisplay } from "./purl-utils";

const extractVersion = (purl: string) =>
  getRemediationPackageDisplay(purl, purl).version;

describe("getRemediationPackageDisplay names", () => {
  /** Verifies valid names are parsed and invalid names retain the legacy fallback. */
  it.each([
    ["pkg:maven/org.example/commons-compress@1.21.0", "commons-compress"],
    ["pkg:npm/lodash@4.17.21", "lodash"],
    ["pkg:generic/example?arch=x86", "example"],
    ["pkg:generic/example%20package", "example package"],
    ["not-a-purl", "not-a-purl"],
    ["pkg:generic/example@1.0%ZZ", "example"],
  ])("displays %s as %s", (purl, name) => {
    expect(getRemediationPackageDisplay(purl, purl).name).toBe(name);
  });
});

describe("getRemediationPackageDisplay versions", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  /** Reproduces TC-7851: serialized PURL escapes must not leak into versions. */
  it("decodes the Lightwell version from a serialized PURL", () => {
    expect(extractVersion("pkg:pypi/awscli@1.42.47%2Brhlw.1")).toBe(
      "1.42.47+rhlw.1",
    );
  });

  /** Verifies the other reported versions and standard PURL component parsing. */
  it.each([
    ["pkg:pypi/awscli@1.42.61%2Brhlw.1", "1.42.61+rhlw.1"],
    ["pkg:pypi/awscli@1.45.26%2Brhlw.1", "1.45.26+rhlw.1"],
    ["pkg:pypi/awscli@1.45.5%2Brhlw.1", "1.45.5+rhlw.1"],
    ["pkg:pypi/awscli@1.42.47+rhlw.1", "1.42.47+rhlw.1"],
    ["pkg:pypi/awscli@1.42.47%2brhlw.1?arch=src", "1.42.47+rhlw.1"],
    ["pkg:generic/example@1.0%252Bbuild", "1.0%2Bbuild"],
    [
      "pkg:generic/example@1.0%3Fpreview%23build%40test#src",
      "1.0?preview#build@test",
    ],
    ["pkg:npm/%40example/demo@1.2.3", "1.2.3"],
    ["pkg:pypi/awscli", ""],
  ])("extracts the decoded version of %s", (purl, expected) => {
    expect(extractVersion(purl)).toBe(expected);
  });

  /** Verifies malformed identifiers return a silent, safe display fallback. */
  it.each(["", "not-a-purl", "pkg:pypi/awscli@1.0%ZZ", "pkg:pypi/awscli@1.0%"])(
    "returns an empty version without logging for malformed input %s",
    (purl) => {
      // Given malformed input whose parse failure is expected and handled.
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      // When extracting its display version.
      const display = getRemediationPackageDisplay(purl, "not-a-purl");

      // Then the empty fallback does not emit an error for a handled failure.
      expect(display.version).toBe("");
      expect(display.recommendedVersion).toBe("");
      expect(consoleError).not.toHaveBeenCalled();
    },
  );

  it("extracts the version from a standard PURL", () => {
    expect(extractVersion("pkg:maven/org.example/log4j-core@2.14.0")).toBe(
      "2.14.0",
    );
  });

  it("strips PURL qualifiers from the version", () => {
    expect(
      extractVersion(
        "pkg:maven/org.apache.commons/commons-compress@1.21.0.redhat-00001?repository_url=https://maven.redhat.com&type=jar",
      ),
    ).toBe("1.21.0.redhat-00001");
  });
});
