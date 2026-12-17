import { afterEach, describe, expect, it, vi } from "vitest";

import { extractName, extractVersion } from "./purl-utils";

describe("extractName", () => {
  it("extracts the package name from a standard maven PURL", () => {
    expect(extractName("pkg:maven/org.example/commons-compress@1.21.0")).toBe(
      "commons-compress",
    );
  });

  it("extracts the package name from a PURL with no namespace", () => {
    expect(extractName("pkg:npm/lodash@4.17.21")).toBe("lodash");
  });

  it("falls back to the full PURL when there is no @ separator", () => {
    const malformed = "not-a-purl";
    expect(extractName(malformed)).toBe(malformed);
  });
});

describe("extractVersion", () => {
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
      const version = extractVersion(purl);

      // Then the empty fallback does not emit an error for a handled failure.
      expect(version).toBe("");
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
