import React from "react";

import {
  compareByScoreTypeFn,
  extractPriorityItemBasedOnScoresType,
} from "@app/api/model-utils";
import {
  type ExtendedSeverity,
  type VulnerabilityStatus,
  extendedSeverityFromSeverity,
} from "@app/api/models";
import type {
  AdvisoryHead,
  BaseScore,
  PurlSummary,
  SbomAdvisory,
  SbomPackage,
  SbomStatus,
  ScoredVector,
} from "@app/client";
import { useFetchSbomsAdvisory } from "@app/queries/sboms";

const areVulnerabilityOfSbomEqual = (
  a: FindingOfSbom,
  b: FindingOfSbom | FlatVulnerabilityOfSbom,
) => {
  return (
    a.vulnerability.identifier === b.vulnerability.identifier &&
    a.vulnerabilityStatus === b.vulnerabilityStatus
  );
};

interface FlatVulnerabilityOfSbom {
  vulnerability: SbomStatus;
  vulnerabilityStatus: VulnerabilityStatus;
  advisory: AdvisoryHead;
  packages: SbomPackage[];
  base_score: BaseScore | null;
  scores: ScoredVector[];
}

type AdvisoryFromAnalysis = {
  advisory: AdvisoryHead;
  base_score: BaseScore | null;
  scores: ScoredVector[];
  opinionatedScore: ScoredVector | null;
  opinionatedExtendedSeverity: ExtendedSeverity;
};

type PurlAnalysis =
  | { isOrphan: true; parentName: string }
  | { isOrphan: false; purlSummary: PurlSummary };

/**
 * Identifier prefix of Lightwell remediation records. Mirrors `RECORD_PREFIX`
 * in trustify's `modules/fundamental/src/lightwell.rs`.
 */
export const LIGHTWELL_ADVISORY_PREFIX = "RHLW-";

/**
 * Whether an advisory is a Lightwell remediation record. Such records only
 * supply fixed versions; they never establish a finding, a score or a
 * description.
 */
export const isLightwellAdvisory = (
  advisory: Pick<AdvisoryHead, "identifier">,
) => advisory.identifier.startsWith(LIGHTWELL_ADVISORY_PREFIX);

/** A Lightwell advisory offering fixes for a finding established elsewhere. */
export type RemediationFromAnalysis = {
  advisory: AdvisoryHead;
  fixedVersions: string[];
};

/** One vulnerability row of an SBOM, grouped by identifier and status. */
export interface VulnerabilityOfSbom {
  vulnerability: SbomStatus;
  vulnerabilityStatus: VulnerabilityStatus;
  /** Advisories that establish the finding; candidates for the score. */
  advisories: Map<string, AdvisoryFromAnalysis>;
  /** Lightwell advisories offering fixes for this finding, by identifier. */
  remediations: Map<string, RemediationFromAnalysis>;
  purls: Map<string, PurlAnalysis>;
  opinionatedAdvisory: {
    advisory: AdvisoryHead | null;
    score: ScoredVector | null;
    extendedSeverity: ExtendedSeverity;
  };
}

type FindingOfSbom = Omit<VulnerabilityOfSbom, "remediations">;

export type SeveritySummary = {
  total: number;
  severities: { [key in ExtendedSeverity]: number };
};

export interface VulnerabilityOfSbomSummary {
  vulnerabilityStatus: {
    [key in VulnerabilityStatus]: SeveritySummary;
  };
}

const DEFAULT_SEVERITY: SeveritySummary = {
  total: 0,
  severities: { unknown: 0, none: 0, low: 0, medium: 0, high: 0, critical: 0 },
};

export const DEFAULT_SUMMARY: VulnerabilityOfSbomSummary = {
  vulnerabilityStatus: {
    affected: { ...DEFAULT_SEVERITY },
    fixed: { ...DEFAULT_SEVERITY },
    not_affected: { ...DEFAULT_SEVERITY },
    known_not_affected: { ...DEFAULT_SEVERITY },
    under_investigation: { ...DEFAULT_SEVERITY },
  },
};

const enrichPurlMapWithPackages = (
  purls: Map<string, PurlAnalysis>,
  packages: SbomPackage[],
) => {
  const packagePurls = packages.flatMap((pkg) => {
    const hasNoPurlsButOnlyName = pkg.name && pkg.purl.length === 0;
    const result: PurlAnalysis[] = hasNoPurlsButOnlyName
      ? [
          {
            isOrphan: true,
            parentName: pkg.name,
          },
        ]
      : pkg.purl.map((p) => ({
          isOrphan: false,
          purlSummary: p,
        }));
    return result;
  });
  packagePurls.forEach((item) => {
    if (item.isOrphan) {
      purls.set(item.parentName, item);
    } else {
      purls.set(item.purlSummary.uuid, item);
    }
  });
};

/**
 * Groups the SBOM advisory statuses into vulnerability rows and summarizes
 * them by status and severity.
 *
 * Lightwell advisories (see {@link isLightwellAdvisory}) are not finding
 * sources: they never create a row, never provide its description and never
 * compete for its score. Their statuses are attached as remediation evidence
 * to the row with the same identifier and status, when one exists.
 */
export const advisoryToModels = (advisories: SbomAdvisory[]) => {
  const findingAdvisories = advisories.filter((a) => !isLightwellAdvisory(a));
  const lightwellAdvisories = advisories.filter(isLightwellAdvisory);

  const findings = findingAdvisories
    .flatMap((advisory) => {
      return (advisory.status ?? []).map((sbomStatus) => {
        const result: FlatVulnerabilityOfSbom = {
          vulnerability: sbomStatus,
          vulnerabilityStatus: sbomStatus.status as VulnerabilityStatus,
          advisory: advisory,
          packages: sbomStatus.packages,
          base_score: sbomStatus.base_score ?? null,
          scores: sbomStatus.scores || [],
        };
        return result;
      });
    })
    // group
    .reduce((prev, current) => {
      const existingElement = prev.find((item) => {
        return areVulnerabilityOfSbomEqual(item, current);
      });

      let result: FindingOfSbom[];

      if (existingElement) {
        const arrayWithoutExistingItem = prev.filter(
          (item) => !areVulnerabilityOfSbomEqual(item, existingElement),
        );

        const score = extractPriorityItemBasedOnScoresType(
          current.scores,
          (item) => item.type,
        );
        const extendedSeverity = extendedSeverityFromSeverity(score?.severity);

        // new advisories
        const advisories = new Map<string, AdvisoryFromAnalysis>(
          existingElement.advisories,
        );
        advisories.set(current.advisory.identifier, {
          advisory: current.advisory,
          base_score: current.base_score,
          scores: current.scores,
          opinionatedScore: score,
          opinionatedExtendedSeverity: extendedSeverity,
        });

        // new purls
        const purls = new Map<string, PurlAnalysis>(existingElement.purls);
        enrichPurlMapWithPackages(purls, current.packages);

        // new opinionated advisory
        let opinionatedAdvisory: AdvisoryHead | null;
        let opinionatedScore: ScoredVector | null;
        if (existingElement.opinionatedAdvisory.score?.type !== score?.type) {
          const preferedAdvisoryScore = [
            {
              advisory: existingElement.opinionatedAdvisory.advisory,
              score: existingElement.opinionatedAdvisory.score,
            },
            {
              advisory: current.advisory,
              score: score,
            },
          ].sort(compareByScoreTypeFn((item) => item.score?.type ?? null))[0]!;

          opinionatedAdvisory = preferedAdvisoryScore.advisory;
          opinionatedScore = preferedAdvisoryScore.score;
        } else {
          const {
            advisory: newOpinionatedAdvisory,
            score: newOpinionatedScore,
          } =
            (score?.value ?? 0) >
            (existingElement.opinionatedAdvisory.score?.value ?? 0)
              ? {
                  score: score,
                  advisory: current.advisory,
                }
              : {
                  score: existingElement.opinionatedAdvisory.score,
                  advisory: existingElement.opinionatedAdvisory.advisory,
                };

          opinionatedAdvisory = newOpinionatedAdvisory;
          opinionatedScore = newOpinionatedScore;
        }

        const opinionatedExtendedSeverity = extendedSeverityFromSeverity(
          opinionatedScore?.severity,
        );

        const updatedItemInArray: FindingOfSbom = {
          // existing element
          vulnerability: existingElement.vulnerability,
          vulnerabilityStatus: existingElement.vulnerabilityStatus,
          // new values,
          advisories,
          purls,
          opinionatedAdvisory: {
            advisory: opinionatedAdvisory,
            score: opinionatedScore,
            extendedSeverity: opinionatedExtendedSeverity,
          },
        };

        result = [...arrayWithoutExistingItem, updatedItemInArray];
      } else {
        const score = extractPriorityItemBasedOnScoresType(
          current.scores,
          (item) => item.type,
        );
        const extendedSeverity = extendedSeverityFromSeverity(score?.severity);

        // advisories
        const advisories = new Map<string, AdvisoryFromAnalysis>();
        advisories.set(current.advisory.identifier, {
          advisory: current.advisory,
          base_score: current.base_score,
          scores: current.scores,
          opinionatedExtendedSeverity: extendedSeverity,
          opinionatedScore: score,
        });

        // purls
        const purls = new Map<string, PurlAnalysis>();
        enrichPurlMapWithPackages(purls, current.packages);

        const newItemInArray: FindingOfSbom = {
          vulnerability: current.vulnerability,
          vulnerabilityStatus: current.vulnerabilityStatus,
          advisories,
          purls,
          opinionatedAdvisory: {
            advisory: current.advisory,
            score: score,
            extendedSeverity: extendedSeverity,
          },
        };
        result = [...prev.slice(), newItemInArray];
      }

      return result;
    }, [] as FindingOfSbom[]);

  const vulnerabilities: VulnerabilityOfSbom[] = findings.map((finding) => {
    const remediations = new Map<string, RemediationFromAnalysis>();
    for (const advisory of lightwellAdvisories) {
      for (const status of advisory.status ?? []) {
        if (
          status.identifier === finding.vulnerability.identifier &&
          status.status === finding.vulnerabilityStatus
        ) {
          const existing = remediations.get(advisory.identifier);
          const fixedVersions = [
            ...(existing?.fixedVersions ?? []),
            ...(status.fixed_versions ?? []),
          ].filter((v, i, all) => all.indexOf(v) === i);
          remediations.set(advisory.identifier, { advisory, fixedVersions });
        }
      }
    }
    return { ...finding, remediations };
  });

  const summary = vulnerabilities.reduce(
    (prev, current) => {
      const vulnStatus = current.vulnerabilityStatus;
      const severity = current.opinionatedAdvisory.extendedSeverity;

      const prevVulnStatusValue = prev.vulnerabilityStatus[vulnStatus];

      const result: VulnerabilityOfSbomSummary = Object.assign(prev, {
        vulnerabilityStatus: {
          ...prev.vulnerabilityStatus,
          [vulnStatus]: {
            total: prevVulnStatusValue.total + 1,
            severities: {
              ...prevVulnStatusValue.severities,
              [severity]: prevVulnStatusValue.severities[severity] + 1,
            },
          },
        },
      });
      return result;
    },
    { ...DEFAULT_SUMMARY } as VulnerabilityOfSbomSummary,
  );

  return {
    vulnerabilities,
    summary,
  };
};

export const useVulnerabilitiesOfSbom = (sbomId: string) => {
  const {
    advisories,
    isFetching: isFetchingAdvisories,
    fetchError: fetchErrorAdvisories,
  } = useFetchSbomsAdvisory(sbomId);

  const result = React.useMemo(() => {
    return advisoryToModels(advisories || []);
  }, [advisories]);

  return {
    data: result,
    advisories: advisories || [],
    isFetching: isFetchingAdvisories,
    fetchError: fetchErrorAdvisories,
  };
};
