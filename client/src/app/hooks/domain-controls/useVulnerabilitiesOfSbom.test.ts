import type {
  AdvisoryHead,
  SbomAdvisory,
  SbomPackage,
  SbomStatus,
} from "@app/client";

import type { ExtendedSeverity } from "@app/api/models";

import { advisoryToModels } from "./useVulnerabilitiesOfSbom";

// Values taken from GET /api/v3/sbom/{id}/advisory for sbom_2_17_3.cdx.json
// (TC-7959 Lightwell scenario "lightwell_build_collision_jackson_core").

const JACKSON_CORE: SbomPackage = {
  id: "jackson-core-2.17.3",
  name: "jackson-core",
  group: null,
  version: "2.17.3",
  purl: [
    {
      uuid: "ef2615db-228c-523b-b1d2-c2e709d2f1f2",
      purl: "pkg:maven/com.fasterxml.jackson.core/jackson-core@2.17.3",
      base: {
        uuid: "3d52e8ff-d4e2-5fff-b783-b9b09962cbcb",
        purl: "pkg:maven/com.fasterxml.jackson.core/jackson-core",
      },
      version: {
        uuid: "ef2615db-228c-523b-b1d2-c2e709d2f1f2",
        purl: "pkg:maven/com.fasterxml.jackson.core/jackson-core@2.17.3",
        version: "2.17.3",
      },
      qualifiers: {},
    },
  ],
  cpe: [],
  licenses: [],
  licenses_ref_mapping: [],
};

const TITLE =
  "jackson-core: Number Length Constraint Bypass in Async Parser Leads to Potential DoS Condition";
const DESCRIPTION =
  "### Summary\nThe non-blocking (async) JSON parser in `jackson-core` bypasses the `maxNumberLength` constraint (default: 1000 characters) defined in `StreamReadConstraints`.";
const SELECTED_SCORE = {
  type: "4.0",
  severity: "medium",
  score: 6.9,
} as const;
const GHSA_VECTOR = {
  type: "4.0",
  value: 6.9,
  severity: "medium",
  vector: "CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N",
} as const;

const ghsaHead: AdvisoryHead = {
  uuid: "urn:uuid:1cd6d8c1-fed6-412b-bc16-7249453c1385",
  identifier: "GHSA-72hv-8253-57qq",
  document_id: "GHSA-72hv-8253-57qq",
  issuer: null,
  published: "2026-02-28T02:01:05Z",
  modified: "2026-09-01T18:57:17Z",
  withdrawn: null,
  title: TITLE,
  labels: { type: "osv" },
};

const rhlwHead: AdvisoryHead = {
  uuid: "urn:uuid:10b38337-93ec-400b-a9bc-6336785c10b8",
  identifier: "RHLW-2026-7dcb1a44e2edeb0e",
  document_id: "RHLW-2026-7dcb1a44e2edeb0e",
  issuer: null,
  published: "2026-11-12T11:03:26Z",
  modified: "2026-11-12T11:03:26Z",
  withdrawn: null,
  title: "Lightwell Security Advisory: jackson-core 2.17.3.rhlw-00005",
  labels: { type: "osv" },
};

const cveStatus = (overrides: Partial<SbomStatus>): SbomStatus => ({
  normative: false,
  identifier: "CVE-2026-18401",
  title: TITLE,
  description: DESCRIPTION,
  reserved: null,
  published: "2026-08-04T14:23:27.174Z",
  modified: "2026-08-04T17:59:07.408Z",
  withdrawn: null,
  discovered: null,
  released: null,
  cwes: [],
  base_score: SELECTED_SCORE,
  status: "affected",
  context: null,
  packages: [JACKSON_CORE],
  scores: [],
  fixed_versions: [],
  ...overrides,
});

/** Upstream finding: establishes the vulnerability, score and description. */
const ghsaAdvisory = (overrides: Partial<SbomStatus> = {}): SbomAdvisory => ({
  ...ghsaHead,
  status: [
    cveStatus({
      scores: [GHSA_VECTOR],
      fixed_versions: ["2.18.6", "2.21.1"],
      ...overrides,
    }),
  ],
});

/** Lightwell remediation record: no native scores, vendor fixes only. */
const rhlwAdvisory: SbomAdvisory = {
  ...rhlwHead,
  status: [
    cveStatus({
      scores: [],
      fixed_versions: ["2.17.3.rhlw-00005", "2.17.3.rhlw-00006"],
    }),
  ],
};

const ORDERS = [
  { order: "upstream first", lightwellFirst: false },
  { order: "Lightwell first", lightwellFirst: true },
];

const inOrder = (
  upstream: SbomAdvisory,
  lightwell: SbomAdvisory,
  lightwellFirst: boolean,
) => (lightwellFirst ? [lightwell, upstream] : [upstream, lightwell]);

describe("advisoryToModels with a Lightwell remediation record", () => {
  it.each(ORDERS)(
    "keeps the upstream finding and score ($order)",
    ({ lightwellFirst }) => {
      // Given the Jackson upstream finding and its scoreless Lightwell record
      const upstreamOnly = advisoryToModels([ghsaAdvisory()]);

      // When both advisories are in the response
      const { vulnerabilities, summary } = advisoryToModels(
        inOrder(ghsaAdvisory(), rhlwAdvisory, lightwellFirst),
      );

      // Then there is exactly one affected CVE-2026-18401 row
      expect(
        vulnerabilities.map((v) => [
          v.vulnerability.identifier,
          v.vulnerabilityStatus,
        ]),
      ).toEqual([["CVE-2026-18401", "affected"]]);
      const row = vulnerabilities[0]!;

      // And it is scored 6.9 / medium from GHSA-72hv-8253-57qq
      expect(row.opinionatedAdvisory.advisory?.identifier).toBe(
        "GHSA-72hv-8253-57qq",
      );
      expect(row.opinionatedAdvisory.score).toEqual(GHSA_VECTOR);
      expect(row.opinionatedAdvisory.extendedSeverity).toBe("medium");

      // And the description and severity counts are unchanged
      expect(row.vulnerability.description).toBe(DESCRIPTION);
      expect(row.vulnerability).toEqual(
        upstreamOnly.vulnerabilities[0]!.vulnerability,
      );
      expect(summary).toEqual(upstreamOnly.summary);
      expect(summary.vulnerabilityStatus.affected).toEqual({
        total: 1,
        severities: {
          unknown: 0,
          none: 0,
          low: 0,
          medium: 1,
          high: 0,
          critical: 0,
        },
      });

      // And no Lightwell advisory is a vulnerability or scoring source
      expect(
        [...row.advisories.values()].map((a) => a.advisory.identifier),
      ).toEqual(["GHSA-72hv-8253-57qq"]);

      // And the Lightwell advisory is kept as remediation evidence
      expect([...row.remediations.entries()]).toEqual([
        [
          "RHLW-2026-7dcb1a44e2edeb0e",
          {
            advisory: rhlwAdvisory,
            fixedVersions: ["2.17.3.rhlw-00005", "2.17.3.rhlw-00006"],
          },
        ],
      ]);
    },
  );

  it.each(ORDERS)(
    "leaves a scoreless upstream finding unknown with upstream provenance ($order)",
    ({ lightwellFirst }) => {
      // Given an upstream finding without any score
      const upstream = ghsaAdvisory({ scores: [], base_score: null });

      // When the Lightwell record is in the response too
      const { vulnerabilities, summary } = advisoryToModels(
        inOrder(upstream, rhlwAdvisory, lightwellFirst),
      );

      // Then the single row remains unknown and attributed to the upstream advisory
      expect(vulnerabilities).toHaveLength(1);
      const row = vulnerabilities[0]!;
      expect(row.opinionatedAdvisory).toEqual({
        advisory: upstream,
        score: null,
        extendedSeverity: "unknown",
      });
      expect(
        [...row.advisories.values()].map((a) => a.advisory.identifier),
      ).toEqual(["GHSA-72hv-8253-57qq"]);
      expect([...row.remediations.keys()]).toEqual([
        "RHLW-2026-7dcb1a44e2edeb0e",
      ]);
      expect(summary.vulnerabilityStatus.affected.severities.unknown).toBe(1);
    },
  );

  it("creates no row from a Lightwell record alone", () => {
    // Given only a Lightwell record
    // When it is converted
    const { vulnerabilities, summary } = advisoryToModels([rhlwAdvisory]);

    // Then no finding is presented
    expect(vulnerabilities).toEqual([]);
    expect(summary.vulnerabilityStatus.affected.total).toBe(0);
  });
});

/** An upstream advisory with its own identity scoring CVE-2026-18401 with `scores`. */
const scoredAdvisory = (
  uuid: string,
  identifier: string,
  scores: SbomStatus["scores"],
): SbomAdvisory => ({
  ...ghsaHead,
  uuid,
  identifier,
  document_id: identifier,
  status: [cveStatus({ scores })],
});

const vector = (type: "2.0" | "3.0" | "3.1" | "4.0", value: number) =>
  ({
    type,
    value,
    severity:
      value >= 9
        ? "critical"
        : value >= 7
          ? "high"
          : value >= 4
            ? "medium"
            : "low",
    vector: `CVSS:${type}/test`,
  }) as const;

const severities = (bucket: ExtendedSeverity) => ({
  unknown: 0,
  none: 0,
  low: 0,
  medium: 0,
  high: 0,
  critical: 0,
  [bucket]: 1,
});

describe("advisoryToModels upstream score selection", () => {
  const scoreless = scoredAdvisory("urn:uuid:scoreless", "GHSA-scoreless", []);
  const v31High = scoredAdvisory("urn:uuid:v31", "GHSA-v31", [
    vector("3.1", 8.0),
  ]);
  const v40Low = scoredAdvisory("urn:uuid:v40", "GHSA-v40", [
    vector("4.0", 2.0),
  ]);
  const v31Medium = scoredAdvisory("urn:uuid:v31-medium", "GHSA-v31-medium", [
    vector("3.1", 5.0),
  ]);

  it.each([
    {
      name: "a scored advisory beats a scoreless one",
      advisories: [scoreless, v31High],
      winner: v31High,
      score: vector("3.1", 8.0),
      bucket: "high",
    },
    {
      name: "the newest CVSS version beats a higher older score",
      advisories: [v31High, v40Low],
      winner: v40Low,
      score: vector("4.0", 2.0),
      bucket: "low",
    },
    {
      name: "within one version, the higher score wins",
      advisories: [v31Medium, v31High],
      winner: v31High,
      score: vector("3.1", 8.0),
      bucket: "high",
    },
  ] as const)(
    "$name, in either order",
    ({ advisories, winner, score, bucket }) => {
      for (const order of [advisories, [...advisories].reverse()]) {
        // When the advisories are converted in this order
        const { vulnerabilities, summary } = advisoryToModels([...order]);

        // Then the row is scored from the winning advisory
        expect(vulnerabilities).toHaveLength(1);
        const row = vulnerabilities[0]!;
        expect(row.opinionatedAdvisory.advisory?.uuid).toBe(winner.uuid);
        expect(row.opinionatedAdvisory.score).toEqual(score);
        expect(row.opinionatedAdvisory.extendedSeverity).toBe(bucket);

        // And the severity summary counts it in the same bucket
        expect(summary.vulnerabilityStatus.affected).toEqual({
          total: 1,
          severities: severities(bucket),
        });
      }
    },
  );

  it("selects within one advisory's scores by version, then score", () => {
    // Given one advisory with an older higher score and a newer lower one
    const mixed = scoredAdvisory("urn:uuid:mixed", "GHSA-mixed", [
      vector("3.1", 8.0),
      vector("2.0", 9.5),
      vector("4.0", 2.0),
      vector("4.0", 3.0),
    ]);

    // When it is converted
    const { vulnerabilities } = advisoryToModels([mixed]);

    // Then the newest version's highest score is selected
    expect(vulnerabilities[0]!.opinionatedAdvisory.score).toEqual(
      vector("4.0", 3.0),
    );
  });

  it("keeps two publishers sharing a tracking ID apart", () => {
    // Given two CSAF advisories from different publishers with the same tracking ID
    const first = scoredAdvisory("urn:uuid:publisher-a", "RHSA-2026:0001", [
      vector("3.1", 5.0),
    ]);
    const second = scoredAdvisory("urn:uuid:publisher-b", "RHSA-2026:0001", [
      vector("3.1", 9.1),
    ]);

    for (const order of [
      [first, second],
      [second, first],
    ]) {
      // When both are converted
      const { vulnerabilities } = advisoryToModels(order);

      // Then both advisories are sources of the row
      const row = vulnerabilities[0]!;
      expect(
        [...row.advisories.values()].map((a) => a.advisory.uuid).sort(),
      ).toEqual(["urn:uuid:publisher-a", "urn:uuid:publisher-b"]);

      // And the winning score is attributed to the publisher that stated it
      expect(row.opinionatedAdvisory.advisory?.uuid).toBe(
        "urn:uuid:publisher-b",
      );
      expect(row.opinionatedAdvisory.score).toEqual(vector("3.1", 9.1));
    }
  });
});
